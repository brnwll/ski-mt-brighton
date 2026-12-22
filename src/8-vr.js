
/* ---------- VR ----------
   One game, one link. On a headset the usual start button drops you in wearing the goggles; on a computer with a headset
   plugged in, a second button appears. Everywhere else nothing changes. The hill, physics, lifts and race are all shared:
   this file only moves the view, reads the controllers, and shows messages where you can see them.

   Comfort rules: only your head tilts the view, turns are smoothed, the view never spins or flips, and the edges darken as you speed up. */
const rig=new THREE.Group(),front=new THREE.Group();rig.add(front); // rig = the play space, front = straight ahead of the skier
Object.assign(VR,{busy:false,set:false,y0:0,hx:0,hz:0,lift:0,yaw:0,y:0,dark:0,blink:0,ease:+store.get('vrc','1'),st:'',air:false,btn:{},slow:0,q:0,n:0,pads:0,shown:'',info:''});
const vA=V(0,0,0),vF=V(0,0,0),dA=(a,b)=>((a-b+PI)%(2*PI)+2*PI)%(2*PI)-PI;

// panels that float in front of you (the page's own text can't be seen in VR)
function panel(w,h,W,H){const c=document.createElement('canvas');c.width=w;c.height=h;const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;
 const m=new THREE.Mesh(new THREE.PlaneGeometry(W,H),new THREE.MeshBasicMaterial({map:t,transparent:true,depthTest:false,depthWrite:false,fog:false}));m.renderOrder=1000;m.visible=false;front.add(m);return{m,t,c,g:c.getContext('2d')}}
const pMsg=panel(1024,256,1.5,.375),pInfo=panel(640,128,.62,.124);
function plate(p,lines,size){const{g,c}=p,w=c.width,h=c.height;g.clearRect(0,0,w,h);g.fillStyle='rgba(20,33,61,.86)';g.beginPath();g.roundRect(4,4,w-8,h-8,26);g.fill();g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';
 lines.forEach((s,i)=>{let z=size;do g.font=`800 ${z}px Overpass,Arial`;while(g.measureText(s).width>w-60&&(z-=3)>18);g.fillText(s,w/2,h/2+(i-(lines.length-1)/2)*size*1.25+size*.06)});p.t.needsUpdate=true}
function wrap(s){if(s.length<30)return[s];const m=s.length/2;let b=-1;for(let i=0;i<s.length;i++)if(s[i]==' '&&(b<0||abs(i-m)<abs(b-m)))b=i;return b<0?[s]:[s.slice(0,b),s.slice(b+1)]}
function panels(){const up=!$('rslt').hidden,s=VR.pads?up?$('rst').textContent+'  '+$('rsn').textContent:msgEl.style.opacity=='1'?msgEl.textContent:'':'Pick up your controllers to ski';
 if(s!==VR.shown){VR.shown=s;if(s)plate(pMsg,wrap(s),62);pMsg.m.visible=!!s}
 const i=(race.on||P.st=='gate')?`${$('clt').textContent}   ${$('mph').textContent} mph`:P.st=='ride'?$('sgt').textContent:`${$('sgt').textContent}   ${$('mph').textContent} mph`;
 if(i!==VR.info){VR.info=i;plate(pInfo,[i],58)}pInfo.m.visible=true}

// darkens the edges of the view; also does the quick blink when you are moved somewhere new
const shade=new THREE.Mesh(new THREE.SphereGeometry(1,40,28),new THREE.ShaderMaterial({side:THREE.BackSide,transparent:true,depthTest:false,depthWrite:false,uniforms:{a:{value:0},b:{value:0}},
 vertexShader:'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:'varying vec3 d;uniform float a,b;void main(){float t=degrees(acos(clamp(-normalize(d).z,-1.,1.))),i=mix(62.,27.,a);gl_FragColor=vec4(.02,.04,.09,max(b,smoothstep(i,i+15.,t)*min(1.,a*4.)));}'}));
shade.renderOrder=999;shade.frustumCulled=false;shade.visible=false;

// a glove and a ski pole in each hand
const hands=[0,1].map(i=>{const g=gl.xr.getControllerGrip(i);g.add(new THREE.Mesh(merge([[new THREE.SphereGeometry(.05,10,8),0x15171b],[cyl(.011,.008,1.05,6),0xb8c0cc,T(0,0,.42,0,PI/2)],[cyl(.045,.045,.012,12),0x15171b,T(0,0,.86,0,PI/2)]]),VC));rig.add(g);return g});

// first person: keep the skis or board and hide the rest of you
const legsOnly=on=>{const keep=new Set();for(const k of[...fig.ski,brd])k.traverse(o=>keep.add(o));body.traverse(o=>{if(o!==body&&!keep.has(o))o.layers.set(on?3:0)})};

// ----- controllers -----
function pads(){let x=0,y=0,go=0,stop=0,n=0;const b={hop:0,top:0,ease:0,mid:0},src=gl.xr.getSession()?.inputSources||[];
 for(const s of src){const p=s.gamepad;if(!p||s.hand)continue;n++;const B=i=>p.buttons[i]?.pressed?1:0,L=s.handedness=='left',ax=p.axes[2]??p.axes[0]??0,ay=p.axes[3]??p.axes[1]??0;
  if(abs(ax)>abs(x))x=ax;if(abs(ay)>abs(y))y=ay;const t=p.buttons[0]?.value||0;if(L)stop=max(stop,t);else go=max(go,t);
  b.hop|=B(4);if(L)b.ease|=B(5);else b.top|=B(5);b.mid|=B(3)}
 VR.pads=n;const hit=k=>{const v=b[k]&&!VR.btn[k];VR.btn[k]=b[k];return v};
 const dead=v=>{const a=max(0,abs(v)-.14)/.86;return Math.sign(v)*a**1.4},st=P.air?0:dead(x),free=!P.air&&!P.ramp; // in the air you just fly straight, so tricks can't throw your view around
 K.right=max(0,st);K.left=max(0,-st);K.up=free&&(go>.3||y<-.65)?1:0;K.down=free?max(stop>.15?stop:0,y>.65?1:0):0;K.hop=0;
 if(hit('hop')&&!P.air&&P.st=='ski'){K.jump=1}
 if(hit('top')&&P.st!='ride'&&P.st!='queue'){go2(start);say('Back to the top',1.5)}
 if(hit('ease')){VR.ease=(VR.ease+1)%3;store.set('vrc',VR.ease);say('Edge darkening: '+['off','medium','strong'][VR.ease],1.8)}
 if(hit('mid'))VR.set=false}
function buzz(v,ms){for(const s of gl.xr.getSession()?.inputSources||[])try{s.gamepad?.hapticActuators?.[0]?.pulse?.(v,ms)}catch(e){}}

// ----- the view -----
function centre(){ // wherever you are standing or sitting, and whichever way you face, becomes the middle of the skis
 vF.set(0,0,-1).applyQuaternion(cam.quaternion);VR.y0=atan2(-vF.x,-vF.z);VR.hx=cam.position.x;VR.hz=cam.position.z;VR.lift=clamp(1.5-cam.position.y,0,1.5);VR.set=true;
 front.position.set(VR.hx,cam.position.y,VR.hz);front.rotation.y=VR.y0;pMsg.m.position.set(0,.1,-2.4);pInfo.m.position.set(0,-.62,-1.5);pInfo.m.rotation.x=-.4}
function view(dt){const sp=hypot(P.vx,P.vz),ride=P.st=='ride'||P.st=='queue',ski=P.st=='ski'||P.st=='crash',ex=ski?acc:0; // the physics ticks 120 times a second: carry the leftover sliver so motion is even
 const x=P.x+P.vx*ex,z=P.z+P.vz*ex;root.position.x+=P.vx*ex;root.position.y+=P.vy*ex;root.position.z+=P.vz*ex;body.visible=P.st!='crash';
 const y=(P.mg&&!P.air&&!ride?baseH(x,z)+.2:P.y+P.vy*ex)-(ride&&P.lift.kind?.35:0);
 let snap=camSnap||(VR.st=='crash'&&P.st=='ski');camSnap=false;
 const want=P.pipe?PK.yaw+(cos(P.h-PK.yaw)<0?PI:0):P.mg?P.fy:P.h,y1=VR.yaw;
 if(snap){VR.yaw=want;VR.y=y;VR.blink=1}
 else{if(!P.air&&P.st!='crash'){const d=dA(want,VR.yaw);VR.yaw+=clamp(d*(1-exp(-dt*4.5)),-1.7*dt,1.7*dt)}VR.y+=(y-VR.y)*(1-exp(-dt*20));VR.y=clamp(VR.y,y-.2,y+.2)}
 const a=VR.yaw+PI-VR.y0,c=cos(a),s=sin(a);rig.rotation.y=a;rig.position.set(x-(VR.hx*c+VR.hz*s),VR.y+VR.lift,z-(-VR.hx*s+VR.hz*c));
 const turn=snap?0:abs(dA(VR.yaw,y1))/max(dt,.004),k=VR.ease?clamp(sm(5,20,sp)*.6+sm(.25,1.5,turn)*.5+(P.st=='crash'?.6:0)+(P.air?.15:0),0,1)*[0,.65,1][VR.ease]:0;
 VR.dark+=(k-VR.dark)*(1-exp(-dt*(k>VR.dark?7:2.5)));VR.blink=max(0,VR.blink-dt*3.2);
 const u=shade.material.uniforms;u.a.value=VR.dark;u.b.value=min(1,VR.blink*1.4);shade.visible=VR.dark>.01||VR.blink>0;
 if(P.st=='crash'&&VR.st!='crash')buzz(.8,220);else if(VR.air&&!P.air)buzz(.45,70);VR.st=P.st;VR.air=P.air}
VR.frame=(dt,raw)=>{const vis=gl.xr.getSession()?.visibilityState!='hidden',live=gl.xr.getSession()?.visibilityState=='visible'; // headset menu open: hold everything still
 if(!vis)return;if(!VR.set&&cam.position.lengthSq()>0)centre();
 if(live&&!paused&&VR.set){pads();update(dt);view(dt);if((VR.n=(VR.n+1)%6)==0)panels()}
 light();cam.getWorldPosition(vA);sky.position.copy(vA);flM.uniforms.c.value.copy(vA);gl.render(scene,cam);
 // if the headset can't keep up, drop the shadows, then the falling snow
 if(live&&raw<200){VR.slow=raw>17?VR.slow+1:max(0,VR.slow-.34);if(VR.slow>90&&VR.q<2){VR.slow=0;VR.q++;if(VR.q==1)sun.castShadow=false;else flakes.visible=false}}};

// ----- going in and out -----
let wasSwipe=false,wasSnow=true,wasShade=true;
function vrOn(){wasSwipe=SW.on;SW.on=false;release();if(B.on)cancelB();wasSnow=flakes.visible;wasShade=sun.castShadow;VR.on=true;VR.set=false;VR.q=VR.slow=0;VR.shown=VR.info='';VR.st='';VR.btn={};
 cam.clearViewOffset();cam.position.set(0,0,0);cam.quaternion.identity();scene.add(rig);rig.add(cam);cam.add(shade);legsOnly(true);camSnap=true;
 const st=gl.xr.getSession().renderState,h=st.baseLayer?.framebufferHeight||st.layers?.[0]?.textureHeight||1800;flM.uniforms.s.value=h*.6*(pow?1.5:1)}
function vrOff(){VR.on=false;SW.on=wasSwipe;Object.keys(K).forEach(k=>K[k]=0);cam.remove(shade);rig.remove(cam);scene.remove(rig);cam.position.set(0,0,0);cam.quaternion.identity();cam.zoom=1;legsOnly(false);flakes.visible=wasSnow;sun.castShadow=wasShade;camSnap=true;paused=false;openMap();setTimeout(resize)}
async function enterVR(top){ // called from a button press, which browsers insist on; if anything goes wrong you just get the normal game
 if(VR.busy||VR.on)return false;VR.busy=true;paused=true;let s;
 try{s=await navigator.xr.requestSession('immersive-vr',{optionalFeatures:['local-floor','layers']});s.addEventListener('end',()=>{if(VR.on)vrOff()},{once:true});await gl.xr.setSession(s);
  vrOn();try{s.updateTargetFrameRate&&await s.updateTargetFrameRate(72)}catch(e){}
  gl.xr.getReferenceSpace()?.addEventListener('reset',()=>{VR.set=false});if(top)go2(start);
  if(P.st=='ski')say('Right trigger to go, left trigger to stop. Turn with the thumbstick',6);return true}
 catch(e){console.warn('Ski Mt. Brighton: VR did not start',e);try{await s?.end()}catch(x){}return false}
 finally{VR.busy=false;paused=false;if(ac)ac.resume()}}
gl.xr.enabled=true;gl.xr.setReferenceSpaceType('local-floor');gl.xr.setFoveation(1);
VR.ready=(async()=>{if(!navigator.xr||(TOUCH&&!HEADSET))return false; // some Android phones claim VR for cardboard viewers: they keep the phone game
 try{if(!await navigator.xr.isSessionSupported('immersive-vr'))return false}catch(e){return false}
 const keys=[['Thumbstick','Turn, either hand'],['Right trigger','Push off, then tuck for speed'],['Left trigger','Slow down and stop'],['A or X','Hop, or pop off a jump'],['B','Back to the top of the run'],['Y','Edge darkening: off, medium or strong'],['Click the stick','Re-centre the view']].map(k=>`<b>${k[0]}</b><span>${k[1]}</span>`).join('');
 if(HEADSET){$('go').onclick=()=>{begin();enterVR(true)};$('kb').hidden=false;for(const k of['kb','kb2']){$(k).innerHTML=keys;$(k).classList.remove('kb')}
  $('map').addEventListener('click',e=>{if(!paused&&e.target.closest('#res,#lodge,#runs2 [data-l],#big'))enterVR()})}
 else{const b=$('govr');b.hidden=false;b.onclick=()=>{begin();enterVR(true)}}
 return true})();
Object.assign(window.SKI,{VR,rig,enterVR,front,hands,shade});
