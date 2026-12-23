/* ---------- Physically based materials ----------
   Runs before anything else is built. Every MeshLambertMaterial the game asks for is made as a MeshStandardMaterial
   instead (same colours, maps and emissive settings, so code that recolours a jacket or lights a window keeps working),
   lit by the sky through image-based lighting, with roughness, metalness and tiling detail normal + roughness maps.
   The models have no texture coordinates, so the detail maps are projected from three sides (triplanar) in world space.
   Vertex-coloured models (lifts, buildings, trees) get roughness and metalness from their colour: dull greys read as
   painted steel, whites as snow, everything else as painted wood and plastic.
   On a VR headset the old, cheaper materials stay, so the headset keeps its frame rate. */
const PBR_ON=!/OculusBrowser|Quest|PicoBrowser|Wolvic/i.test(navigator.userAgent);
const PBRD=(()=>{ // the detail maps: RG = normal, B = roughness variation; one fine and one coarse, both tileable
 const N=256,mk=(cells,oct,str,sd)=>{let s=sd;const r=()=>(s=(s*16807)%2147483647)/2147483647,lat=[];
  const L=cells<<oct;for(let i=0;i<L*L;i++)lat.push(r());
  const val=(x,y,c)=>{const k=L/c,X=Math.floor(x),Y=Math.floor(y),fx=x-X,fy=y-Y,ux=fx*fx*(3-2*fx),uy=fy*fy*(3-2*fy),g=(a,b)=>lat[(((b%c)+c)%c)*k*L+(((a%c)+c)%c)*k];
   return(g(X,Y)*(1-ux)+g(X+1,Y)*ux)*(1-uy)+(g(X,Y+1)*(1-ux)+g(X+1,Y+1)*ux)*uy};
  const h=new Float32Array(N*N),h2=new Float32Array(N*N);
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){let a=0,b=0,amp=.5,c=cells;for(let o=0;o<oct;o++){a+=val(x/N*c,y/N*c,c)*amp;b+=val(x/N*c+17,y/N*c+9,c)*amp;amp*=.5;c*=2}h[y*N+x]=a;h2[y*N+x]=b}
  const d=new Uint8Array(N*N*4),H=(x,y)=>h[((y+N)%N)*N+(x+N)%N];
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){const nx=(H(x-1,y)-H(x+1,y))*str,ny=(H(x,y-1)-H(x,y+1))*str,l=Math.hypot(nx,ny,1),i=(y*N+x)*4;
   d[i]=(nx/l*.5+.5)*255;d[i+1]=(ny/l*.5+.5)*255;d[i+2]=Math.min(255,Math.max(0,(h2[y*N+x]-.25)*2*255));d[i+3]=255}
  const t=new THREE.DataTexture(d,N,N);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.generateMipmaps=true;t.minFilter=THREE.LinearMipmapLinearFilter;t.magFilter=THREE.LinearFilter;t.anisotropy=4;t.needsUpdate=true;return t};
 return{fine:mk(8,5,9,11),coarse:mk(4,5,5,29)}})();
if(PBR_ON){
 const VS_COMMON='#include <common>\nvarying vec3 vDP,vDN;';
 const VS_POS=`#include <worldpos_vertex>
 {vec4 p_=vec4(transformed,1.);
 #ifdef USE_INSTANCING
 p_=instanceMatrix*p_;
 #endif
 p_=modelMatrix*p_;vDP=p_.xyz;vDN=normalize(transformedNormal*mat3(viewMatrix));}`;
 const FS_COMMON='#include <common>\nvarying vec3 vDP,vDN;uniform sampler2D uDT;uniform float uDS,uDK,uDR;';
 // triplanar detail: sampled once, used for roughness then normal
 const FS_ROUGH=`#include <roughnessmap_fragment>
 #ifdef PBR_DETAIL
 vec3 d_w=pow(abs(vDN),vec3(4.));d_w/=d_w.x+d_w.y+d_w.z+1e-4;
 vec4 d_x=texture2D(uDT,vDP.zy*uDS),d_y=texture2D(uDT,vDP.xz*uDS),d_z=texture2D(uDT,vDP.xy*uDS);
 float d_f=smoothstep(70.,6.,distance(vDP,cameraPosition));
 roughnessFactor=clamp(roughnessFactor*mix(1.,mix(1.-uDR,1.+uDR,d_x.b*d_w.x+d_y.b*d_w.y+d_z.b*d_w.z),d_f),.03,1.);
 #endif`;
 const FS_METAL=`#include <metalnessmap_fragment>
 #ifdef USE_COLOR
 {float l_=dot(vColor.rgb,vec3(.2126,.7152,.0722)),mx_=max(vColor.r,max(vColor.g,vColor.b)),st_=(mx_-min(vColor.r,min(vColor.g,vColor.b)))/(mx_+1e-3);
 float mt_=(1.-smoothstep(.12,.24,st_))*smoothstep(.018,.04,l_)*(1.-smoothstep(.28,.42,l_)); // dull greys: painted steel
 metalnessFactor=max(metalnessFactor,mt_*.75);roughnessFactor=mix(roughnessFactor,.42,mt_);roughnessFactor=mix(roughnessFactor,.7,smoothstep(.55,.8,l_));}
 #endif`;
 const FS_NORMAL=`#include <normal_fragment_maps>
 #ifdef PBR_DETAIL
 {vec2 a_=d_x.xy*2.-1.,b_=d_y.xy*2.-1.,c_=d_z.xy*2.-1.;
 vec3 dW=vec3(0.,a_.y,a_.x)*d_w.x+vec3(b_.x,0.,b_.y)*d_w.y+vec3(c_.x,c_.y,0.)*d_w.z;
 normal=normalize(normal+(viewMatrix*vec4(dW,0.)).xyz*uDK*d_f);}
 #endif`;
 class PBRMaterial extends THREE.MeshStandardMaterial{
  constructor(p={}){const{combine,reflectivity,refractionRatio,envMap,specularMap,...q}=p;super(q);
   this.roughness=p.roughness??.78;this.metalness=p.metalness??0;this.defines={PBR_DETAIL:''};
   const u={uDT:{value:PBRD.fine},uDS:{value:2.2},uDK:{value:.32},uDR:{value:.35}};this.pbr=u;let user=null;
   const base=(s,r)=>{Object.assign(s.uniforms,u);
    s.vertexShader=s.vertexShader.replace('#include <common>',VS_COMMON).replace('#include <worldpos_vertex>',VS_POS);
    s.fragmentShader=s.fragmentShader.replace('#include <common>',FS_COMMON).replace('#include <roughnessmap_fragment>',FS_ROUGH).replace('#include <metalnessmap_fragment>',FS_METAL).replace('#include <normal_fragment_maps>',FS_NORMAL);
    if(user)user(s,r)};
   Object.defineProperty(this,'onBeforeCompile',{get:()=>base,set:v=>{user=v;this.needsUpdate=true},configurable:true});
   this.customProgramCacheKey=()=>'pbr'+(user?user.toString():'')}}
 THREE.MeshLambertMaterial=PBRMaterial;
}
