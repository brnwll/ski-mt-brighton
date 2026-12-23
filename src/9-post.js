/* ---------- Rendering pipeline ----------
   The scene is drawn into a high dynamic range buffer, then:
     composite  ambient occlusion (contact shadows where things meet the snow) + atmosphere (aerial perspective, sun glow, valley haze)
     TAA        temporal anti-aliasing: the camera is jittered by a fraction of a pixel each frame and frames are blended,
                reprojected with the depth buffer, with neighbourhood clamping so moving things don't smear
     blur       motion blur from camera movement (also reconstructed from depth); the skier, chairs and people are masked out
     bloom      a soft glow from anything brighter than white (sun, lamps at night, sparkle), from a chain of half-size buffers
     final      exposure, filmic (ACES) tone mapping, grading, vignette, sharpening, fine grain, dithering
   Image-based lighting: the sky (with a snowfield below it) is rendered into a prefiltered environment map (PMREM) whenever the
   time of day or snow changes, so every material is lit and reflects the actual sky.
   Graphics setting: High (everything), Medium (no occlusion, lighter bloom and blur), Low (no post-processing), Auto picks by device.
   Render resolution adapts to keep the frame rate up. In VR none of this runs: the headset draws straight to its own screen. */
var PP=null;
function draw(){if(!PP||!PP.post||VR.on||gl.xr.isPresenting){if(PP)PP.plain();gl.render(scene,cam);return}PP.render()}
{
const GFX={low:{post:0,ao:0,mb:0,bloom:0,max:1,shadow:1024},medium:{post:1,ao:0,mb:1,bloom:4,max:.85,shadow:1024},high:{post:1,ao:1,mb:1,bloom:6,max:1,shadow:2048}};
const canPost=gl.capabilities.isWebGL2&&(gl.extensions.has('EXT_color_buffer_float')||gl.extensions.has('EXT_color_buffer_half_float'));
let gfxK=store.get('gfx','auto');
const pick=k=>k!='auto'?k:HEADSET?'low':TOUCH?'medium':'high';
gl.toneMapping=THREE.ACESFilmicToneMapping;gl.toneMappingExposure=1; // used when there is no post-processing (Low, VR)

// sky and falling snow get tone mapped too when drawn straight to the screen; the sun can now be brighter than white
for(const m of[sky.material,flM]){m.fragmentShader=m.fragmentShader.replace('#include <colorspace_fragment>','#include <tonemapping_fragment>\n#include <colorspace_fragment>');m.needsUpdate=true}
skyU.hd={value:1};sky.material.fragmentShader=sky.material.fragmentShader.replace('uniform float gl,ni;','uniform float gl,ni,hd;').replace('c+=sc*smoothstep(.99955,.9998,m)*(ni>.5?.8:1.5);','c+=sc*smoothstep(.99955,.9998,m)*(ni>.5?.8:1.5)*hd;c+=sc*gl*pow(m,900.)*2.*hd;');

/* ---- full-screen passes ---- */
const fsG=new THREE.BufferGeometry();fsG.setAttribute('position',new THREE.Float32BufferAttribute([-1,-1,0,3,-1,0,-1,3,0],3));
const fsM=new THREE.Mesh(fsG),fsS=new THREE.Scene(),fsC=new THREE.OrthographicCamera(-1,1,1,-1,0,1);fsM.frustumCulled=false;fsS.add(fsM);
const VSQ='varying vec2 vU;void main(){vU=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}';
const sh=(fs,u)=>new THREE.ShaderMaterial({uniforms:u,vertexShader:VSQ,fragmentShader:fs,depthTest:false,depthWrite:false,toneMapped:false});
const pass=(m,t)=>{fsM.material=m;gl.setRenderTarget(t);gl.render(fsS,fsC)};
const RT=(w,h,o={})=>{const t=new THREE.WebGLRenderTarget(w,h,Object.assign({type:THREE.HalfFloatType,depthBuffer:false,minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter},o));t.texture.generateMipmaps=false;return t};
const DEPTH=`uniform sampler2D tD;uniform mat4 iP;float vz(vec2 u){float d=texture2D(tD,u).r;vec4 p=iP*vec4(u*2.-1.,d*2.-1.,1.);return p.z/p.w;}vec3 vp(vec2 u){float d=texture2D(tD,u).r;vec4 p=iP*vec4(u*2.-1.,d*2.-1.,1.);return p.xyz/p.w;}`;
const REPRO=`uniform mat4 iVP,pVP;vec2 prevUV(vec2 u,float d){vec4 w=iVP*vec4(u*2.-1.,d*2.-1.,1.);w/=w.w;vec4 p=pVP*w;return p.xy/p.w*.5+.5;}`;

// ambient occlusion: 10 samples on a spiral, radius in metres, normals from the depth buffer; then a depth-aware blur
const aoM=sh(`varying vec2 vU;uniform vec2 px;uniform float rad,fr,uP;${DEPTH}
 float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
 void main(){float d=texture2D(tD,vU).r;if(d>=1.){gl_FragColor=vec4(1.);return;}vec3 p=vp(vU);
  vec3 n=normalize(cross(vp(vU+vec2(px.x,0.))-p,vp(vU+vec2(0.,px.y))-p));
  float r=rad/-p.z*uP*.5,a=h(gl_FragCoord.xy+fr)*6.283,o=0.;
  for(int i=0;i<10;i++){float t=(float(i)+.5)/10.;vec2 off=vec2(cos(a),sin(a))*r*t;a+=2.4;vec3 q=vp(vU+off*vec2(1.,px.x/px.y))-p;float l=length(q);
   o+=max(0.,dot(n,q)/(l+1e-3)-.08)*(1.-smoothstep(rad*.5,rad*1.6,l));}
  gl_FragColor=vec4(vec3(clamp(1.-o/10.*1.9,0.,1.)),1.);}`,{tD:{value:null},iP:{value:new THREE.Matrix4()},px:{value:new THREE.Vector2()},rad:{value:.9},fr:{value:0},uP:{value:1}});
const aoB=sh(`varying vec2 vU;uniform sampler2D tA;uniform vec2 px;${DEPTH}
 void main(){float z=vz(vU),s=0.,w=0.;for(int j=-2;j<=2;j++)for(int i=-2;i<=2;i++){vec2 u=vU+vec2(i,j)*px;float k=exp(-abs(vz(u)-z)*4./max(1.,-z*.06));s+=texture2D(tA,u).r*k;w+=k;}gl_FragColor=vec4(vec3(s/w),1.);}`,
 {tA:{value:null},tD:{value:null},iP:{value:new THREE.Matrix4()},px:{value:new THREE.Vector2()}});

// composite: occlusion + atmosphere (aerial perspective toward the sun, haze pooling low in the valley)
const coM=sh(`varying vec2 vU;uniform sampler2D tC,tA;uniform float ao,hz,night;uniform vec3 sd,sc,fc,cp;${DEPTH}${REPRO}
 void main(){vec4 c=texture2D(tC,vU);float d=texture2D(tD,vU).r;
  if(d<1.){c.rgb*=mix(1.,texture2D(tA,vU).r,ao);
   vec4 w=iVP*vec4(vU*2.-1.,d*2.-1.,1.);w/=w.w;vec3 v=w.xyz-cp;float L=length(v);v/=L;float m=max(dot(v,sd),0.);
   float air=1.-exp(-L*.00022*hz),low=exp(-max(w.y-20.,0.)*.04)*(1.-exp(-L*.002))*.12*hz;
   vec3 sct=fc*(1.-night*.6)+sc*(pow(m,8.)*.9+pow(m,40.)*.8)*(1.-night*.8);
   c.rgb=mix(c.rgb,sct,clamp(air*.45+low,0.,.6));}
  gl_FragColor=c;}`,
 {tC:{value:null},tA:{value:null},tD:{value:null},iP:{value:new THREE.Matrix4()},iVP:{value:new THREE.Matrix4()},pVP:{value:new THREE.Matrix4()},ao:{value:0},hz:{value:1},night:{value:0},sd:{value:V(0,1,0)},sc:{value:new THREE.Color()},fc:{value:new THREE.Color()},cp:{value:V(0,0,0)}});

// temporal anti-aliasing
const taM=sh(`varying vec2 vU;uniform sampler2D tC,tH;uniform vec2 px;uniform float reset;${DEPTH}${REPRO}
 vec3 enc(vec3 c){c/=1.+max(c.r,max(c.g,c.b));return vec3(dot(c,vec3(.25,.5,.25)),dot(c,vec3(.5,0.,-.5)),dot(c,vec3(-.25,.5,-.25)));}
 vec3 dec(vec3 y){vec3 c=vec3(y.x+y.y-y.z,y.x+y.z,y.x-y.y-y.z);return c/max(1.-max(c.r,max(c.g,c.b)),1e-3);}
 void main(){vec4 c0=texture2D(tC,vU);vec3 c=enc(c0.rgb),lo=c,hi=c,m1=vec3(0.),m2=vec3(0.);
  for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){vec3 s=enc(texture2D(tC,vU+vec2(i,j)*px).rgb);lo=min(lo,s);hi=max(hi,s);m1+=s;m2+=s*s;}
  m1/=9.;vec3 sg=sqrt(max(m2/9.-m1*m1,0.));lo=max(lo,m1-sg*1.25);hi=min(hi,m1+sg*1.25);
  float d=texture2D(tD,vU).r;vec2 pu=prevUV(vU,d);
  vec3 h=enc(texture2D(tH,pu).rgb);h=clamp(h,lo,hi);
  float a=.1+clamp(length((vU-pu)/px)*.012,0.,.15);if(c0.a<.5)a=max(a,.4);
  if(reset>.5||pu.x<0.||pu.y<0.||pu.x>1.||pu.y>1.)a=1.;
  gl_FragColor=vec4(dec(mix(h,c,a)),c0.a);}`,
 {tC:{value:null},tH:{value:null},tD:{value:null},iP:{value:new THREE.Matrix4()},iVP:{value:new THREE.Matrix4()},pVP:{value:new THREE.Matrix4()},px:{value:new THREE.Vector2()},reset:{value:1}});

// motion blur from camera movement; masked pixels (skier, chairs, people) neither blur nor bleed into the background
const mbM=sh(`varying vec2 vU;uniform sampler2D tC;uniform float k,mx;${DEPTH}${REPRO}
 float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
 void main(){vec4 c=texture2D(tC,vU);float d=texture2D(tD,vU).r;vec2 v=(vU-prevUV(vU,d))*k;float l=length(v);if(l>mx)v*=mx/l;
  if(c.a<.5||l<.0006){gl_FragColor=c;return;}
  vec3 s=c.rgb;float w=1.,j=h(gl_FragCoord.xy)-.5;
  for(int i=1;i<=8;i++){float t=(float(i)+j)/8.-.5;vec4 q=texture2D(tC,vU+v*t);s+=q.rgb*q.a;w+=q.a;}
  gl_FragColor=vec4(s/w,c.a);}`,
 {tC:{value:null},tD:{value:null},iP:{value:new THREE.Matrix4()},iVP:{value:new THREE.Matrix4()},pVP:{value:new THREE.Matrix4()},k:{value:.5},mx:{value:.03}});

// bloom: soft threshold, then down and back up a chain of half-size buffers
const bpM=sh(`varying vec2 vU;uniform sampler2D tC;uniform vec2 px;uniform float th;
 void main(){vec3 c=(texture2D(tC,vU+px*vec2(-.5,-.5)).rgb+texture2D(tC,vU+px*vec2(.5,-.5)).rgb+texture2D(tC,vU+px*vec2(-.5,.5)).rgb+texture2D(tC,vU+px*vec2(.5,.5)).rgb)*.25;
  float b=max(c.r,max(c.g,c.b)),s=clamp(b-th+.5,0.,1.);s=s*s*.5;gl_FragColor=vec4(c*max(s,b-th)/max(b,1e-4),1.);}`,{tC:{value:null},px:{value:new THREE.Vector2()},th:{value:1}});
const bdM=sh(`varying vec2 vU;uniform sampler2D tC;uniform vec2 px;
 void main(){vec3 a=texture2D(tC,vU).rgb*4.;a+=texture2D(tC,vU+px*vec2(-1,-1)).rgb+texture2D(tC,vU+px*vec2(1,-1)).rgb+texture2D(tC,vU+px*vec2(-1,1)).rgb+texture2D(tC,vU+px*vec2(1,1)).rgb;gl_FragColor=vec4(a/8.,1.);}`,{tC:{value:null},px:{value:new THREE.Vector2()}});
const buM=sh(`varying vec2 vU;uniform sampler2D tC,tB;uniform vec2 px;
 void main(){vec3 a=texture2D(tC,vU+px*vec2(-1,0)).rgb+texture2D(tC,vU+px*vec2(1,0)).rgb+texture2D(tC,vU+px*vec2(0,-1)).rgb+texture2D(tC,vU+px*vec2(0,1)).rgb;
  a=a*2.+texture2D(tC,vU+px*vec2(-1,-1)).rgb+texture2D(tC,vU+px*vec2(1,-1)).rgb+texture2D(tC,vU+px*vec2(-1,1)).rgb+texture2D(tC,vU+px*vec2(1,1)).rgb;
  gl_FragColor=vec4(texture2D(tB,vU).rgb+a/12.,1.);}`,{tC:{value:null},tB:{value:null},px:{value:new THREE.Vector2()}});

// final: exposure, ACES filmic tone mapping, grading, vignette, sharpening, grain, dithering, sRGB
const fiM=sh(`varying vec2 vU;uniform sampler2D tC,tB;uniform vec2 px;uniform float ex,bl,sat,con,vig,gr,shp,t;uniform vec3 lift,gain;
 vec3 aces(vec3 v){const mat3 i=mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777),o=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602);
  v=i*v;vec3 a=v*(v+.0245786)-.000090537,b=v*(.983729*v+.4329510)+.238081;return clamp(o*(a/b),0.,1.);}
 float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
 vec3 srgb(vec3 c){return mix(c*12.92,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c));}
 void main(){vec3 c=texture2D(tC,vU).rgb;
  vec3 n=texture2D(tC,vU+vec2(px.x,0.)).rgb+texture2D(tC,vU-vec2(px.x,0.)).rgb+texture2D(tC,vU+vec2(0.,px.y)).rgb+texture2D(tC,vU-vec2(0.,px.y)).rgb;
  c=max(c+(c*4.-n)*shp*.25,0.);
  c+=texture2D(tB,vU).rgb*bl;c*=ex*gain;c=aces(c);
  float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,sat);c=clamp((c-.5)*con+.5,0.,1.);c=c+lift*(1.-c);
  vec2 q=vU-.5;c*=1.-vig*dot(q,q)*1.6;
  c=srgb(clamp(c,0.,1.));c+=(h(vU*1000.+t)-.5)*gr+(h(gl_FragCoord.xy+t*7.)-.5)/255.;
  gl_FragColor=vec4(c,1.);}`,
 {tC:{value:null},tB:{value:null},px:{value:new THREE.Vector2()},ex:{value:1},bl:{value:.05},sat:{value:1.05},con:{value:1.04},vig:{value:.22},gr:{value:.012},shp:{value:.3},t:{value:0},lift:{value:new THREE.Color(0,0,0)},gain:{value:new THREE.Color(1,1,1)}});

/* ---- the mask: things that move with the camera (the skier) or on their own (chairs, people, gates, spit) ----
   They are drawn a second time on layer 1 with a material that only zeroes the alpha channel where they are in front. */
const maskM=new THREE.MeshBasicMaterial({color:0,transparent:true,opacity:0,depthWrite:false,depthFunc:THREE.LessEqualDepth,blending:THREE.CustomBlending,
 blendEquation:THREE.AddEquation,blendSrc:THREE.ZeroFactor,blendDst:THREE.OneFactor,blendSrcAlpha:THREE.OneFactor,blendDstAlpha:THREE.ZeroFactor});
const dyn=()=>[root,ghost,npc,gateM,...LIFTS.flatMap(l=>[l.ch,l.rd]),...(window.SKI.spit?window.SKI.spit.GOB.map(g=>g.o):[])].filter(Boolean);
function markDyn(){for(const o of dyn())o.traverse(c=>c.layers.enable(1));for(const o of scene.children)if(o.isGroup&&!o.layers.isEnabled(1)&&o.children.some(c=>c.isSkinnedMesh))o.traverse(c=>c.layers.enable(1))}

/* ---- image-based lighting from the sky ---- */
const pm=new THREE.PMREMGenerator(gl);pm.compileCubemapShader();
const envS=new THREE.Scene(),envSky=new THREE.Mesh(new THREE.SphereGeometry(60,48,24),sky.material),envGnd=new THREE.Mesh(new THREE.CircleGeometry(400,48),new THREE.MeshBasicMaterial({color:0xffffff,toneMapped:false}));
envGnd.rotation.x=-PI/2;envGnd.position.y=-4;envS.add(envSky,envGnd);
let envRT=null,envKey='';const glowBase=glow.color.clone();
function updEnv(){const t=TOD[tod],k=tod+'|'+pow;if(k==envKey)return;envKey=k;
 skyU.hd.value=1;envGnd.material.color.set(t.hg).multiplyScalar((t.si*.55+t.hi*.5)*(t.night>.5?.6:.8));
 const old=envRT;envRT=pm.fromScene(envS,.02,.1,1000);scene.environment=envRT.texture;if(old)old.dispose();
 glow.color.copy(glowBase).multiplyScalar(1+5*t.night); // lamp heads glow past white at night, so they bloom
 envKey=k}

/* ---- state ---- */
let W=0,H=0,scale=1,maxScale=1,Q=GFX.high,mainRT=null,coRT=null,aoRT=null,ao2RT=null,hist=[null,null],hi=0,mbRT=null,bl=[],fr=0,lastT=0,reset=true,ft=16,ftN=0,dynT=0;
const pV=new THREE.Matrix4(),VP=new THREE.Matrix4(),iVP=new THREE.Matrix4(),iP=new THREE.Matrix4(),lastPos=V(0,0,0),lastDir=V(0,0,-1),tmpD=V(0,0,0);
const halton=(i,b)=>{let f=1,r=0;while(i>0){f/=b;r+=f*(i%b);i=Math.floor(i/b)}return r};
function free(){for(const t of[mainRT,coRT,aoRT,ao2RT,mbRT,...hist,...bl.flat()])t&&t.dispose();bl=[]}
function alloc(){const s=new THREE.Vector2();gl.getDrawingBufferSize(s);const w=max(64,round(s.x*scale)),h=max(64,round(s.y*scale));if(w==W&&h==H&&mainRT)return;W=w;H=h;free();
 mainRT=RT(w,h,{depthBuffer:true,depthTexture:new THREE.DepthTexture(w,h,THREE.UnsignedIntType),minFilter:THREE.NearestFilter,magFilter:THREE.NearestFilter});
 coRT=RT(w,h);hist=[RT(w,h),RT(w,h)];mbRT=RT(w,h);
 if(Q.ao){aoRT=RT(w>>1,h>>1,{type:THREE.UnsignedByteType});ao2RT=RT(w>>1,h>>1,{type:THREE.UnsignedByteType})}
 for(let i=1;i<=Q.bloom;i++)bl.push([RT(max(1,w>>i),max(1,h>>i)),RT(max(1,w>>i),max(1,h>>i))]);reset=true}
function setQ(k){gfxK=k;store.set('gfx',k);const q=pick(k);Q=GFX[q];PP.post=!!Q.post&&canPost;maxScale=Q.max;scale=PP.post?maxScale:1;ft=16;ftN=0;
 if(sun.shadow.mapSize.x!=Q.shadow&&!HEADSET){sun.shadow.mapSize.setScalar(Q.shadow);if(sun.shadow.map){sun.shadow.map.dispose();sun.shadow.map=null}}
 scene.traverse(o=>{const ms=o.material?(Array.isArray(o.material)?o.material:[o.material]):[];for(const m of ms)if(m.pbr&&m.defines){const want=q!='low';if(('PBR_DETAIL'in m.defines)!=want){if(want)m.defines.PBR_DETAIL='';else delete m.defines.PBR_DETAIL;m.needsUpdate=true}}});
 document.querySelectorAll('[data-gfx] button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v==k));
 document.querySelectorAll('.gfxn').forEach(n=>n.textContent=k=='auto'?'Auto picked '+q[0].toUpperCase()+q.slice(1)+' for this device':'');
 W=0;reset=true}

function grade(){const t=TOD[tod];if(PBR_ON)hemi.intensity=t.hi*.3;halo.material.opacity=(t.night>.5?.85:t.night?.35:0)*(PP.post?.4:.7);
 fiM.uniforms.ex.value=(t.night>.5?1.75:t.night>.1?1.12:1.24)*(pow?1.03:1);
 fiM.uniforms.lift.value.setRGB(t.night>.5?.003:.002,t.night>.5?.004:.003,t.night>.5?.01:.008); // slightly cool shadows
 fiM.uniforms.gain.value.setRGB(t.night>.1&&t.night<.5?1.05:t.night>.5?1.06:1,1,t.night>.1&&t.night<.5?.93:t.night>.5?.86:1);fiM.uniforms.sat.value=t.night>.5?.82:1.12;fiM.uniforms.con.value=1.07;
 fiM.uniforms.bl.value=t.night>.5?.09:.045;coM.uniforms.night.value=t.night;coM.uniforms.hz.value=pow?2.4:1;
 coM.uniforms.sc.value.set(t.sun);coM.uniforms.fc.value.set(t.fog);coM.uniforms.sd.value.copy(sunD);
 gl.toneMappingExposure=fiM.uniforms.ex.value*.95}

PP={post:false,
 plain(){updEnv();grade();sky.material.uniforms.hd.value=1},
 render(){const now=performance.now(),dt=now-lastT;lastT=now;
  if(dt>250)reset=true;
  updEnv();grade();alloc();
  if((dynT-=1)<=0){dynT=90;markDyn()}
  // camera cut? (teleport, respawn, lift unload, menus)
  cam.getWorldDirection(tmpD);if(cam.position.distanceTo(lastPos)>6||tmpD.dot(lastDir)<.85)reset=true;lastPos.copy(cam.position);lastDir.copy(tmpD);
  cam.updateMatrixWorld();VP.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);iVP.copy(VP).invert();iP.copy(cam.projectionMatrixInverse);
  if(reset)pV.copy(VP);
  // sub-pixel jitter for TAA (not on a fresh start, which is shown as is)
  const e=cam.projectionMatrix.elements,j8=e[8],j9=e[9];fr++;
  if(!reset){e[8]+=(halton(fr%8+1,2)-.5)*2/W;e[9]+=(halton(fr%8+1,3)-.5)*2/H}
  gl.setRenderTarget(mainRT);gl.clear();gl.render(scene,cam);
  // mask pass (no shadow re-render)
  const au=gl.autoClear,su=gl.shadowMap.autoUpdate;gl.autoClear=false;gl.shadowMap.autoUpdate=false;const bg=scene.background,fo=scene.fog;
  cam.layers.set(1);scene.overrideMaterial=maskM;gl.render(scene,cam);scene.overrideMaterial=null;cam.layers.set(0);gl.autoClear=au;gl.shadowMap.autoUpdate=su;
  e[8]=j8;e[9]=j9;
  const dT=mainRT.depthTexture,px=new THREE.Vector2(1/W,1/H);
  for(const m of[aoM,aoB,coM,taM,mbM]){if(m.uniforms.tD)m.uniforms.tD.value=dT;if(m.uniforms.iP)m.uniforms.iP.value.copy(iP);if(m.uniforms.iVP)m.uniforms.iVP.value.copy(iVP);if(m.uniforms.pVP)m.uniforms.pVP.value.copy(pV)}
  if(Q.ao){aoM.uniforms.px.value.set(1/W,1/H);aoM.uniforms.uP.value=cam.projectionMatrix.elements[5];aoM.uniforms.fr.value=fr%16;pass(aoM,aoRT);aoB.uniforms.tA.value=aoRT.texture;aoB.uniforms.px.value.set(2/W,2/H);pass(aoB,ao2RT)}
  coM.uniforms.tC.value=mainRT.texture;coM.uniforms.tA.value=Q.ao?ao2RT.texture:null;coM.uniforms.ao.value=Q.ao?.75:0;coM.uniforms.cp.value.copy(cam.position);pass(coM,coRT);
  const hw=hist[hi],hr=hist[1-hi];hi=1-hi;
  taM.uniforms.tC.value=coRT.texture;taM.uniforms.tH.value=hr.texture;taM.uniforms.px.value.copy(px);taM.uniforms.reset.value=reset?1:0;pass(taM,hw);
  let out=hw;
  if(Q.mb&&!reset){mbM.uniforms.tC.value=hw.texture;mbM.uniforms.k.value=.3;mbM.uniforms.mx.value=Q.ao?.018:.014;pass(mbM,mbRT);out=mbRT}
  // bloom
  let bt=null;if(Q.bloom){bpM.uniforms.tC.value=out.texture;bpM.uniforms.px.value.set(1/W,1/H);bpM.uniforms.th.value=1.;pass(bpM,bl[0][0]);
   for(let i=1;i<bl.length;i++){bdM.uniforms.tC.value=bl[i-1][0].texture;bdM.uniforms.px.value.set(1/bl[i-1][0].width,1/bl[i-1][0].height);pass(bdM,bl[i][0])}
   for(let i=bl.length-2;i>=0;i--){const src=i==bl.length-2?bl[i+1][0]:bl[i+1][1];buM.uniforms.tC.value=src.texture;buM.uniforms.tB.value=bl[i][0].texture;buM.uniforms.px.value.set(1/src.width,1/src.height);pass(buM,bl[i][1])}
   bt=bl.length>1?bl[0][1]:bl[0][0]}
  fiM.uniforms.tC.value=out.texture;fiM.uniforms.tB.value=bt?bt.texture:null;if(!bt)fiM.uniforms.bl.value=0;fiM.uniforms.px.value.copy(px);fiM.uniforms.t.value=fr%64;fiM.uniforms.shp.value=reset?0:.45;
  pass(fiM,null);
  pV.copy(VP);reset=false;
  // adapt render resolution to hold the frame rate (checked every ~2 s, small steps)
  if(dt<250){ft+=(dt-ft)*.05;if(++ftN>120){ftN=0;const ns=ft>20?scale-.08:ft<14.5?scale+.05:scale,c=clamp(ns,TOUCH?.55:.6,maxScale);if(abs(c-scale)>.01){scale=c;W=0}}}},
 setQ,get scale(){return scale},get q(){return pick(gfxK)},cut(){reset=true}};

// the Graphics setting, on the start screen and in the menu
document.querySelectorAll('[data-gfx]').forEach(s=>{s.innerHTML='<button data-v="auto">Auto</button><button data-v="low">Low</button><button data-v="medium">Medium</button><button data-v="high">High</button>';
 s.addEventListener('click',e=>{const v=e.target.dataset.v;if(v){setQ(v);if(paused||!playing){light();draw()}}})});
if(!canPost)document.querySelectorAll('[data-gfx] [data-v="medium"],[data-gfx] [data-v="high"]').forEach(b=>b.disabled=true);
setQ(gfxK);markDyn();
window.SKI.pp=PP;window.SKI.render=()=>{light();draw()};
}
