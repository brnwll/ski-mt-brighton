
// ---------- Riders on the chairs spit at you as you pass underneath ----------
// Every so often a rider within range lobs one down at where you're going to be. It falls in an arc,
// so a quick turn or a burst of speed can dodge it. A hit leaves a yellow-green splat dripping down your helmet.
// Uses Math.random so the seeded world and everything else in the game stay exactly the same.
const GOB=[],GOB_G=9.8;
{ // a lumpy glob with a stringy tail: lit (not flat) so it reads as wet and round, tail trailing along its flight
 const sg=new THREE.SphereGeometry(1,12,9),m=new THREE.MeshLambertMaterial({color:0xc4d83c,emissive:0x3a4808}),hm=new THREE.MeshBasicMaterial({color:0xf4fbd8});
 for(let i=0;i<4;i++){const o=new THREE.Group(),parts=[];
  const add=(r,z,sx=1,sy=1,sz=1,mat=m)=>{const p=new THREE.Mesh(sg,mat);p.position.set(0,0,z);p.scale.set(r*sx,r*sy,r*sz);o.add(p);parts.push(p);return p};
  add(.075,0,1,.9,1.1);add(.045,.04,1,1,1).position.x=.035;add(.04,-.02,1,1,1).position.y=.04; // main blob, with lumps
  add(.03,-.1,1,1,1.6);add(.02,-.18,1,1,2);add(.012,-.26,1,1,2.4);add(.009,-.33,1,1,2); // tail strand and droplets behind it
  add(.022,.035,1,1,1,hm).position.set(-.03,.045,.035); // shine
  o.visible=false;scene.add(o);GOB.push({o,parts,on:false,x:0,y:0,z:0,vx:0,vy:0,vz:0,who:'',close:9,t:0})}}
const gobLook=new THREE.Vector3();
const flash=document.createElement('div');flash.setAttribute('aria-hidden','true'); // see-through green wash over the screen on a direct hit
flash.style.cssText='position:absolute;inset:0;pointer-events:none;background:radial-gradient(ellipse at center,rgba(170,210,40,.28),rgba(140,190,20,.5));opacity:0;z-index:4';
document.body.appendChild(flash);
function greenFlash(){flash.style.transition='none';flash.style.opacity=1;void flash.offsetWidth;flash.style.transition='opacity .7s ease-out .08s';flash.style.opacity=0}
// the splat that sticks to the helmet: a few flattened blobs plus drips, placed somewhere new on each hit
const gloopM=new THREE.MeshLambertMaterial({color:0xb4cc34,emissive:0x2c3605}),gloopG=new THREE.SphereGeometry(1,10,8),gloop=new THREE.Group(),gloopB=[];
for(let i=0;i<10;i++){const o=new THREE.Mesh(gloopG,gloopM);gloop.add(o);gloopB.push(o)}gloop.visible=false;head.add(gloop);
let spitCd=4,spitChk=0,splatT=0;
const spitO={},gUp=V(0,1,0),gD=V(0,0,0),gT=V(0,0,0),gB=V(0,0,0),gQ=new THREE.Quaternion();
function splat(){ // on the top or upper side of the helmet (radius .145), never over the face
 const R=Math.random,th=R()*6.28,ph=.1+R()*.6;gD.set(Math.sin(ph)*Math.sin(th),Math.cos(ph),Math.sin(ph)*Math.cos(th));gD.z=-Math.abs(gD.z); // top and back, where the camera behind you can see it
 gT.crossVectors(gD,Math.abs(gD.y)>.9?V(1,0,0):gUp).normalize();gB.crossVectors(gD,gT);
 gloopB.forEach((o,i)=>{let n,sc;
  if(i<7){const a=R()*6.28,d=i?.04+R()*.06:0;n=gD.clone().addScaledVector(gT,Math.cos(a)*d/.15).addScaledVector(gB,Math.sin(a)*d/.15).normalize();const r=i?.03+R()*.026:.07;sc=[r,r*.4,r]}
  else{const k=i-6;n=gD.clone().addScaledVector(gT,(R()-.5)*.5).add(V(0,-(.35+k*.28+R()*.2),0)).normalize();if(n.y<-.2)n.y=-.2;n.normalize();const r=.016+R()*.008;sc=[r,r*.6,r*(3+R()*1.8)]}
  o.position.copy(n).multiplyScalar(i<7?.15:.148);gQ.setFromUnitVectors(gUp,n);o.quaternion.copy(gQ);
  if(i>=7){o.rotateY(Math.atan2(-n.x,-n.z));} // drips run down the helmet
  o.scale.set(...sc);o.userData.s=sc});
 gloop.scale.setScalar(1);gloop.visible=true;splatT=4.5}
function spitAt(l,u,w){ // aim at where you'll be when it lands, then miss by a bit (they're not that good)
 l.pos(u,spitO);const ca=cos(spitO.ya),sa=sin(spitO.ya),x=spitO.x+ca*w,z=spitO.z-sa*w,y=spitO.y-3.58+1.38;
 const H=y-(P.y+1.1);if(H<2.5)return false;
 const vy=.8+Math.random(),T=(vy+sqrt(vy*vy+2*GOB_G*H))/GOB_G,e=Math.random()<.35?Math.random()*.45:.8+Math.random()*1.6,ea=Math.random()*6.28;
 const tx=P.x+P.vx*T+Math.cos(ea)*e,tz=P.z+P.vz*T+Math.sin(ea)*e,vx=(tx-x)/T,vz=(tz-z)/T;
 if(hypot(vx,vz)>8.5)return false; // too far to reach
 const g=GOB.find(q=>!q.on);if(!g)return false;
 Object.assign(g,{on:true,x,y,z,vx,vy,vz,who:l.name,close:9,t:0});g.o.visible=true;g.o.position.set(x,y,z);g.o.scale.setScalar(.4);g.o.rotation.z=Math.random()*6.28;return true}
function spitT(dt){
 if(splatT>0){splatT-=dt;if(splatT<.6)gloop.scale.setScalar(max(.01,splatT/.6));if(splatT<=0)gloop.visible=false}
 for(const g of GOB){if(!g.on)continue; // gobs in flight
  g.vy-=GOB_G*dt;g.x+=g.vx*dt;g.y+=g.vy*dt;g.z+=g.vz*dt;g.t+=dt;g.o.position.set(g.x,g.y,g.z);
  g.o.lookAt(gobLook.set(g.x+g.vx,g.y+g.vy,g.z+g.vz));g.o.rotateZ(g.t*3); // head first, tail behind, slowly tumbling
  {const k=min(1,g.t*4),w=sin(g.t*22)*.12;g.o.scale.set(k*(1+w),k*(1-w),k*(1+min(.5,hypot(g.vx,g.vy,g.vz)*.03)))} // stretches as it speeds up, wobbles
  const d=hypot(g.x-P.x,(g.y-(P.y+1.15))*.8,g.z-P.z);g.close=min(g.close,d);
  if(d<.62&&(P.st=='ski'||P.st=='crash')){g.on=g.o.visible=false;splat();greenFlash();thump(240,.3);stat.spit=(stat.spit||0)+1;
   say(['Gross! Someone on the '+g.who+' Chair spit on you','Spit on, right on the helmet','Direct hit from the '+g.who+' Chair'][Math.floor(Math.random()*3)],2.4);continue}
  if(g.y<gh(g.x,g.z)){g.on=g.o.visible=false; // (no puff: spray() draws on the seeded random numbers and would change the rest of the run)
  }}
 if(P.st!='ski'||!playing)return;
 if((spitCd-=dt)>0||(spitChk-=dt)>0)return;spitChk=.3;
 for(const l of LIFTS){if(!l.kind)continue;const A=l.L;
  for(let i=0;i<l.n;i++){const w=l.who[i];if(w===null||i===l.mine)continue;const u=(l.off+i*l.gap)%l.P;if(u>A-1||u<2)continue;
   l.pos(u,spitO);if(hypot(spitO.x-P.x,spitO.z-P.z)>16)continue;
   if(Math.random()<.22&&spitAt(l,u,w)){spitCd=3+Math.random()*5;return}}}}
window.SKI.spit={greenFlash,head,gloop,GOB,splat,LIFTS,stat,O:spitO,ready(){spitCd=spitChk=0}};
