/* ---------- the skier ---------- */
const store={get(k,d){try{return localStorage.getItem('mtb-'+k)??d}catch(e){return d}},set(k,v){try{localStorage.setItem('mtb-'+k,v)}catch(e){}}};
const root=new THREE.Group(),body=new THREE.Group();root.add(body);scene.add(root);
const jkM=new THREE.MeshLambertMaterial({color:0xd9242b}),dk=new THREE.MeshLambertMaterial({color:0x1f2736}),bk=new THREE.MeshLambertMaterial({color:0x15171b}),sk=new THREE.MeshLambertMaterial({color:0xf1efe9}),gg=new THREE.MeshLambertMaterial({color:0xff9a2e,emissive:0x552200}),pm=new THREE.MeshLambertMaterial({color:0xaab3bd});
const pt=(g,m,p=body)=>{const o=new THREE.Mesh(g,m);o.castShadow=true;p.add(o);return o};
const limb=(r1,r2,m)=>{const o=pt(new THREE.CapsuleGeometry(1,1,4,10),m);o.userData.r=[r1,r2];return o};
const va=V(0,0,0),vb=V(0,0,0),vc=V(0,0,0);
const setL=(o,a,b)=>{vc.copy(b).sub(a);const L=vc.length(),r=o.userData.r[0];o.position.copy(a).add(b).multiplyScalar(.5);o.quaternion.setFromUnitVectors(UP,vc.divideScalar(L||1));o.scale.set(r,(L+r*.6)/3,o.userData.r[1])};
const fig={ski:[],boot:[],thigh:[],shin:[],arm:[],fore:[],glove:[],pole:[]};
for(const s of[1,-1]){const k=new THREE.Group();body.add(k);const b=pt(box(.095,.025,1.5),sk,k);b.position.y=.015;const st=pt(box(.04,.028,1.45),jkM,k);st.position.y=.017;const tp=pt(box(.09,.022,.24),sk,k);tp.position.set(0,.055,.85);tp.rotation.x=-.38;const bt=pt(box(.13,.2,.3),bk,k);bt.position.set(0,.13,0);fig.ski.push(k);
 fig.thigh.push(limb(.1,.11,dk));fig.shin.push(limb(.08,.09,dk));fig.arm.push(limb(.065,.07,jkM));fig.fore.push(limb(.058,.06,jkM));fig.glove.push(pt(new THREE.SphereGeometry(.07,8,6),bk));
 const p=new THREE.Group();body.add(p);const sh=pt(cyl(.011,.009,1.12,5),pm,p);sh.position.y=-.5;const bs=pt(cyl(.05,.05,.015,10),bk,p);bs.position.y=-.97;fig.pole.push(p)}
const hipM=limb(.17,.14,dk),tor=limb(.2,.15,jkM),head=new THREE.Group();body.add(head);pt(new THREE.SphereGeometry(.145,16,12),sk,head);{const g=pt(box(.23,.09,.1),gg,head);g.position.set(0,.01,.1);const s=pt(new THREE.TorusGeometry(.142,.018,6,20),bk,head);s.rotation.x=PI/2;s.position.y=.01;const c=pt(new THREE.SphereGeometry(.09,8,6),jkM,head);c.position.set(0,-.11,.05)}
const ps={c:.35,w:0,lean:0,tuck:0,sit:0,tow:0,push:0,air:0},hip=V(0,0,0),che=V(0,0,0),kn=V(0,0,0),foot=V(0,0,0),sho=V(0,0,0),elb=V(0,0,0),han=V(0,0,0);
const ryq=new THREE.Quaternion(),ry=(v,a)=>{const x=v.x*cos(a)+v.z*sin(a);v.z=-v.x*sin(a)+v.z*cos(a);v.x=x;return v};
function pose(){const c=ps.c,sit=ps.sit,mq=(ps.mq||0)*(1-sit),ty=ps.ty||0,hy=lerp(lerp(.9,.56,c),.74,sit),hz=lerp(-.12*c-.02,-.1,sit),fw=lerp(.25+min(c,1.1)*lerp(.55,.42,mq)+ps.tuck*.35*(1-mq),.02,sit);
 hip.set(-ps.lean*.17*mq,hy,hz);che.set(0,.48*cos(fw),.48*sin(fw));ry(che,ty).add(hip);setL(tor,va.copy(hip).setY(hy+.04),che);tor.quaternion.multiply(ryq.setFromAxisAngle(UP,ty));setL(hipM,va.set(hip.x-.06,hy,hz),vb.set(hip.x+.06,hy,hz));head.position.set(0,.27*cos(fw*.6),.27*sin(fw*.6)+.02);ry(head.position,ty).add(che);head.rotation.y=ty;head.rotation.x=ps.tuck*-.1;
 [1,-1].forEach((s,i)=>{const sp=lerp(.14,.12,sit)+ps.w*.1,k=fig.ski[i],ed=clamp(ps.lean,-1,1);foot.set(s*sp,lerp(0,.2,sit),lerp(s*ed*-.1,.46,sit));k.position.copy(foot);k.rotation.set(lerp(ps.air*-.12,-.08,sit)+(ps.pt||0),ps.w*-.3*s,ed*-lerp(.35,-.42,mq),'YXZ');
  va.copy(foot);va.y+=.2;vb.set(hip.x+s*.1,hy-.02,hz);const L=va.distanceTo(vb),b=sqrt(max(.002,.43*.43-L*L/4));kn.copy(va).add(vb).multiplyScalar(.5);if(sit>.5)kn.set(s*.12,.72,.4);else{kn.z+=b*.95;kn.x+=-ps.lean*.05*mq;kn.y+=b*.2;kn.x-=ps.w*.06*s}setL(fig.shin[i],va,kn);setL(fig.thigh[i],kn,vb);
  const pl=rhy.pl[i]*mq,pr=sin(min(1,pl)*PI);const pu=ps.push;han.set(s*lerp(.36,.13,max(ps.tuck,sit*.4)),lerp(lerp(che.y-.2,che.y-.04,ps.tuck),.92,sit),lerp(che.z+.34+.1*ps.tuck,.28,sit));sho.set(s*.2,.02,0);ry(sho,ty).add(che);if(mq>.01){va.set(s*(.4-.04*pr),-.2-.1*pr,.36+.2*pr);ry(va,ty).add(che);han.lerp(va,mq)}han.y+=pu*.22*sin(ps.ph||0);han.z+=pu*.25*cos(ps.ph||0);if(ps.tow&&!sit){han.set(s*.06-.35*ps.tow,1.0,.32+s*.12)}han.y+=ps.air*.03;han.x+=ps.air*.16*s;if(ps.dig>.01){const q=sin(B.ph);han.lerp(vc.set(s*.1,.72+.2*q+s*.06,.5-s*.16).clone(),ps.dig);if(!i)shov.position.set(0,.74+.2*q,.62),shov.rotation.x=.45+.45*sin(B.ph+.8)}if(ps.grab>.02&&s>0)han.lerp(vc.set(.2,.14,.2).clone(),ps.grab);
  elb.copy(sho).add(han).multiplyScalar(.5);elb.y-=.1;elb.x+=s*.07;setL(fig.arm[i],sho,elb);setL(fig.fore[i],elb,han);fig.glove[i].position.copy(han);const p=fig.pole[i];p.position.copy(han);p.rotation.set(lerp(.75+ps.tuck*.65*(1-mq)-pu*.5*cos(ps.ph||0)+mq*(.25-1.25*pr),1.3,sit),ty,s*.1,'YXZ')})}

/* ---------- snowboard ---------- */
let rider='ski';const brd=new THREE.Group();body.add(brd);brd.visible=false;
{const sh=new THREE.Shape();const L=.77,w=.128;sh.moveTo(-w,-L+.13);sh.quadraticCurveTo(-w*.82,0,-w,L-.13);sh.bezierCurveTo(-w,L+.02,w,L+.02,w,L-.13);sh.quadraticCurveTo(w*.82,0,w,-L+.13);sh.bezierCurveTo(w,-L-.02,-w,-L-.02,-w,-L+.13);
 const g=new THREE.ExtrudeGeometry(sh,{depth:.022,bevelEnabled:false,curveSegments:10,steps:1});g.rotateX(PI/2);g.translate(0,.034,0);const p=g.attributes.position;for(let i=0;i<p.count;i++){const z=abs(p.getZ(i));if(z>.5)p.setY(i,p.getY(i)+(z-.5)*(z-.5)*1.5)}g.computeVertexNormals();pt(g,sk,brd);
 const a=pt(box(.13,.006,.5),jkM,brd);a.position.y=.037;for(const s of[1,-1]){const b=pt(box(.2,.02,.15),bk,brd);b.position.set(0,.05,s*.26);const t=pt(box(.29,.17,.125),bk,brd);t.position.set(-.02,.135,s*.26);t.rotation.y=s*.16;const h=pt(box(.05,.2,.13),jkM,brd);h.position.set(.13,.15,s*.26)}}
const setRider=(v,tell)=>{rider=v=='board'?'board':'ski';store.set('rd',rider);const b=rider=='board';brd.visible=b;fig.ski.forEach(o=>o.visible=!b);fig.pole.forEach(o=>o.visible=!b);P.sw=0;P.tw=0;tkl=null;endRace();if(P.st=='gate')P.st='ski';document.querySelectorAll('[data-rd] button').forEach(q=>q.setAttribute('aria-pressed',q.dataset.v==rider));if(tell)say(b?'Snowboard':'Skis',1.2)};
const flat=(o,a,b)=>{setL(o,a,b);const t=o.scale.x;o.scale.x=o.scale.z;o.scale.z=t};
function poseBoard(){ // sideways stance: chest faces q (the toe side), head looks down the hill; q and z flip when riding switch
 const c=ps.c,q=P.sw?1:-1,gr=ps.grab||0,toe=clamp(ps.lean*-q,-1,1),hy=lerp(.88,.52,c),hb=-q*(.05+.16*c-.1*max(0,toe)+.05*max(0,-toe)),fw=.12+min(c,1)*.5+gr*.35+max(0,-toe)*.2;
 hip.set(hb,hy,0);che.set(hb+q*.47*sin(fw),hy+.47*cos(fw),.05);flat(tor,va.copy(hip).setY(hy+.04),che);flat(hipM,va.set(hb,hy,-.06),vb.set(hb,hy,.06));head.position.set(che.x+q*.07,che.y+.26,che.z+.05);head.rotation.x=0;
 const pt_=ps.pt||0;brd.position.set(0,0,0);brd.rotation.set((P.sw?-1:1)*pt_+ps.air*-.06,P.sw?PI:0,0,'YXZ');
 [1,-1].forEach((s,i)=>{va.set(0,.2-s*.26*sin(pt_),s*.26);vb.set(hb,hy-.02,s*.1);const L=va.distanceTo(vb),b=sqrt(max(.002,.43*.43-L*L/4));kn.copy(va).add(vb).multiplyScalar(.5);kn.x+=q*b*.85;kn.z+=s*b*.45;kn.y+=b*.15;setL(fig.shin[i],va,kn);setL(fig.thigh[i],kn,vb);
  sho.set(che.x-q*.02,che.y+.02,che.z+s*.2);const sw=sin((ps.ph||0))*ps.push;han.set(che.x+q*.16,che.y-.22+ps.air*.16+sw*.1,che.z+s*(.5+ps.air*.08));
  if(gr>.02&&s<0)han.lerp(vc.set(q*.14,.06,-.02).clone(),gr);if(ps.tow>.02&&s>0)han.lerp(vc.set(-.35,1,.42).clone(),ps.tow);
  elb.copy(sho).add(han).multiplyScalar(.5);elb.y-=.07;elb.x-=q*.05;setL(fig.arm[i],sho,elb);setL(fig.fore[i],elb,han);fig.glove[i].position.copy(han)})}
function poseAny(){if(rider=='board'&&ps.sit<.5&&!(ps.dig>.5))poseBoard();else{pose();for(const p of fig.pole)p.visible=rider!='board'&&!(ps.dig>.3);if(rider=='board'&&ps.dig>.5){brd.position.set(.5,0,0);brd.rotation.set(0,0,0)}else if(rider=='board'){brd.position.set(0,.19,.46);brd.rotation.set(0,1.15,0,'YXZ')}}}

/* ---------- tracks, spray, snowfall ---------- */
const TN=1000,tkG=new THREE.BufferGeometry(),tkP=new Float32Array(TN*8*3);tkG.setAttribute('position',new THREE.BufferAttribute(tkP,3));{const ix=[];for(let i=0;i<TN*2;i++){const q=i*4;ix.push(q,q+1,q+2,q+1,q+3,q+2)}tkG.setIndex(ix)}
const tk=new THREE.Mesh(tkG,new THREE.MeshBasicMaterial({color:0x6d84ad,transparent:true,opacity:.34,depthWrite:false,side:THREE.DoubleSide,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3}));tk.frustumCulled=false;scene.add(tk);let tki=0,tkl=null;
function track(x,z,h,skid){if(tkl&&hypot(tkl.x-x,tkl.z-z)<(P.mg?.18:.4))return;const px=cos(h),pz=-sin(h),E=[];const bo=rider=='board';for(const s of bo?[.055+skid*.2,-.055-skid*.2]:[.14,-.14]){const w=(bo?.055+skid*.2:.06+skid*.14)*(pow&&!race.run&&!P.pipe?1.45:1);for(const e of[-w,w]){const X=x+px*(s+e),Z=z+pz*(s+e);E.push(X,gh(X,Z)+.025,Z)}}
 if(tkl&&hypot(tkl.x-x,tkl.z-z)<3){const o=tki*24;for(let k=0;k<2;k++){for(let i=0;i<6;i++){tkP[o+k*12+i]=tkl.E[k*6+i];tkP[o+k*12+6+i]=E[k*6+i]}}tki=(tki+1)%TN;tkG.attributes.position.needsUpdate=true}tkl={x,z,E}}
const SN=1100,spP=new Float32Array(SN*3).fill(-999),spV=new Float32Array(SN*3),spL=new Float32Array(SN),spG=new THREE.BufferGeometry().setAttribute('position',new THREE.BufferAttribute(spP,3)),spM=new THREE.PointsMaterial({map:dot,size:.42,transparent:true,opacity:.75,depthWrite:false});const spr=new THREE.Points(spG,spM);spr.frustumCulled=false;scene.add(spr);let spi=0;
const spray=(x,y,z,vx,vy,vz,j=1)=>{const i=spi=(spi+1)%SN;spP[i*3]=x+(rnd()-.5)*.5;spP[i*3+1]=y+rnd()*.12;spP[i*3+2]=z+(rnd()-.5)*.5;spV[i*3]=vx+(rnd()-.5)*2*j;spV[i*3+1]=vy+rnd()*1.6*j;spV[i*3+2]=vz+(rnd()-.5)*2*j;spL[i]=.35+rnd()*.5};
function sprayT(dt){for(let i=0;i<SN;i++)if(spL[i]>0){spL[i]-=dt;spV[i*3+1]-=6*dt;for(let k=0;k<3;k++)spP[i*3+k]+=spV[i*3+k]*dt;if(spL[i]<=0)spP[i*3+1]=-999}spG.attributes.position.needsUpdate=true}
const flN=TOUCH||HEADSET?900:1800,flM=new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{t:{value:0},c:{value:V(0,0,0)},k:{value:new THREE.Color(0xffffff)},s:{value:1}},vertexShader:`uniform float t,s;uniform vec3 c;varying float a;void main(){vec3 p=position*44.;p.y-=t*1.5;p.x+=t*.7+sin(t*.6+position.z*40.)*.6;p=mod(p-c,44.)-22.+c;vec4 m=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*m;gl_PointSize=s*(1.+position.x)*.045/-m.z;a=smoothstep(22.,10.,-m.z)*smoothstep(.6,2.5,-m.z);}`,fragmentShader:`uniform vec3 k;varying float a;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(k,a*.85*smoothstep(.5,.2,d));
#include <colorspace_fragment>
}`});const flG=new THREE.BufferGeometry();{const p=new Float32Array(flN*9);for(let i=0;i<p.length;i++)p[i]=i<flN*3?rnd():Math.random();flG.setAttribute('position',new THREE.BufferAttribute(p,3));flG.setDrawRange(0,flN)}let pow=0;const flakes=new THREE.Points(flG,flM);flakes.frustumCulled=false;scene.add(flakes);

/* ---------- time of day ---------- */
let tod='gold';const sunD=V(0,1,0);
function setTod(k){tod=TOD[k]?k:'gold';const t=TOD[tod];store.set('tod',tod);skyU.top.value.set(t.top);skyU.hor.value.set(t.hor);skyU.sc.value.set(t.sun);sunD.set(...t.dir).normalize();skyU.sd.value.copy(sunD);skyU.gl.value=t.glow;skyU.ni.value=t.night;sun.color.set(t.sun);sun.intensity=t.si;hemi.color.set(t.hs);hemi.groundColor.set(t.hg);hemi.intensity=t.hi;scene.fog.color.set(t.fog);scene.fog.near=(t.night>.5?90:160)*(pow?.3:1);scene.fog.far=(t.night>.5?1500:2300)*(pow?.36:1);if(pow&&t.night<.5)scene.fog.color.lerp(new THREE.Color(0xeef2f8),.45);U.uNight.value=t.night;
 halo.material.opacity=t.night>.5?.85:t.night?.35:0;glass.emissiveIntensity=t.night>.5?1.1:t.night?.75:.04;glow.color.set(t.night?0xfff0cc:0x8d949c);tk.material.color.set(t.night>.5?0x0f1730:0x6d84ad);tk.material.opacity=pow?.44:.34;spM.color.set(t.night>.5?0xa9b6d6:0xffffff);flM.uniforms.k.value.set(t.night>.5?0xc9d4ef:0xffffff);
 document.querySelectorAll('[data-tod] button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v==tod))}

/* ---------- sound: all synthesised ---------- */
let ac=null,snd=store.get('snd','1')=='1',wg,wf,cg,hg,mg;
function audio(){if(ac){ac.resume();return}const A=window.AudioContext||window.webkitAudioContext;if(!A)return;try{ac=new A()}catch(e){return}
 const n=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate),d=n.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;const src=()=>{const s=ac.createBufferSource();s.buffer=n;s.loop=true;s.start();return s},f=(t,q,v)=>{const b=ac.createBiquadFilter();b.type=t;b.frequency.value=q;b.Q.value=v;return b},g=()=>{const k=ac.createGain();k.gain.value=0;return k};
 mg=g();mg.gain.value=snd?.8:0;mg.connect(ac.destination);wg=g();wf=f('bandpass',400,.6);src().connect(wf).connect(wg).connect(mg);cg=g();src().connect(f('highpass',2400,.4)).connect(cg).connect(mg);hg=g();const o=ac.createOscillator();o.type='sawtooth';o.frequency.value=58;o.connect(f('lowpass',190,1)).connect(hg).connect(mg);o.start()}
const thump=(fr,v)=>{if(!ac||!snd)return;const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime;o.frequency.setValueAtTime(fr,t);o.frequency.exponentialRampToValueAtTime(fr*.4,t+.16);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+.2);o.connect(g).connect(mg);o.start();o.stop(t+.22)};

/* ---------- player state ---------- */
const P={x:0,y:0,z:0,vx:0,vy:0,vz:0,h:0,st:'ski',air:false,sv:0,turn:0,skid:0,t:0,lift:null,ch:-1,tu:0,ghost:0,n:V(0,1,0),spin:0,pa:0,ph:0,spinA:0,gt:0,grab:0,sw:0,tw:0,pk:false,pipe:false,mg:false,flip:0,fv:0,gs:0,gf:0,ramp:false,tu:0,td:0,tj:0,bd:0,bu:0,kd:0,ku:0,cjp:false,hu:0,hd:0,hj:0,own:false,fy:0,ht:0,li:0},stat={top:0,vert:0,rides:0};
const K={left:0,right:0,up:0,down:0,jump:0,hop:0};let ts=1,playing=false,paused=false,start='red';
const msgEl=$('msg');let msgT=0;const say=(t,s=2.2)=>{if(msgEl.textContent!==t)msgEl.textContent=t;msgEl.style.opacity=1;msgT=s};
function place(x,z,h,sp=0){P.flip=P.fv=P.bd=P.bu=P.gs=P.gf=0;endRace();rhy.n=0;P.mg=false;P.li=P.ht=0;Object.assign(P,{x,z,y:gh(x,z),h,vx:sin(h)*sp,vz:cos(h)*sp,vy:0,st:'ski',air:false,sv:0,turn:0,ghost:2.5,pa:0,grab:0,tw:0,pipe:false,lift:null,ch:-1});for(const l of LIFTS)l.mine=-1;gn(x,z,P.n);tkl=null;camSnap=true;ts=1}
let camSnap=true;
// off the lift you keep gliding the way it was carrying you; turning around is up to you
function unload(l){place(l.up.x,l.up.z,l.yaw,2.6)}
function dropAt(l){const r=l.runs[0]||runs[0],p=runPt(r,r.L<90?0:7,{}),o=runPt(r,20,{});place(p.x,p.z,atan2(o.x-p.x,o.z-p.z),3.6)}
function dropPark(){const[x,z]=PK.at(74,18),[a,b]=PK.at(108,JU+1);place(x,z,atan2(a-x,b-z),4)}

/* ---------- slalom race ---------- */
const race={on:0,run:0,t:0,k:0,pen:0,miss:0,ps:0,pc:0,rec:[],rt:0},PEN=2,ghostM=new THREE.MeshLambertMaterial({color:0x7fb2ff,emissive:0x2a5fc0,transparent:true,opacity:.42,depthWrite:false}),ghost=new THREE.Mesh(standing,ghostM);ghost.visible=false;scene.add(ghost);
const best=()=>{try{return JSON.parse(store.get('slalom-'+rider,'null'))}catch(e){return null}},fmt=t=>t.toFixed(2),beep=(f,d)=>{if(!ac||!snd)return;const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime;o.type='square';o.frequency.value=f;g.gain.setValueAtTime(.09,t);g.gain.setValueAtTime(.09,t+d);g.gain.linearRampToValueAtTime(0,t+d+.03);o.connect(g).connect(mg);o.start();o.stop(t+d+.05)};
const paintGates=()=>bands.forEach((b,i)=>{const r=race.res?.[i];b.material.opacity=!race.on?.25:i==race.k?.95:i==race.k+1?.45:r===0?.7:i<race.k?.05:.16;b.material.color.set(r===0?0xffffff:i%2?0x1f5fd0:0xd9242b)});
function endRace(){if(!race.on&&$('rslt').hidden)return;race.on=race.run=0;race.res=null;ghost.visible=mark3.visible=false;$('clock').hidden=true;$('rslt').hidden=true;paintGates()}
function startRace(){const[x,z]=RC.at(3,0);place(x,z,RC.yaw);P.st='gate';P.t=0;P.ghost=0;msgT=0;msgEl.style.opacity=0;$('rslt').hidden=true;Object.assign(race,{on:1,run:0,t:0,k:0,pen:0,miss:0,ps:3,pc:0,rec:[],rt:0,res:[],cd:4,b:best()});$('clock').hidden=false;$('clt').textContent='0.00';$('clg').textContent=race.b?`Best ${fmt(race.b.t)}`:`${RC.gates.length} gates`;ghost.geometry=rider=='board'?boarder:standing;paintGates()}
function raceT(dt){if(P.st=='gate'){P.t+=dt;const n=3-floor(P.t/.75);if(n!==race.cd){race.cd=n;if(n>0){$('clt').textContent=n;beep(620,.09)}else{say('Go!',.8);beep(1180,.32);P.st='ski';P.vx=RC.dx*1.5;P.vz=RC.dz*1.5}}}
 if(race.on&&race.run){const b=race.b;if(b){const i=race.t*10,j=i|0,g=b.g,A=g[j],B=g[j+1];ghost.visible=!!B;if(B){const f=i-j;ghost.position.set(lerp(A[0],B[0],f),lerp(A[1],B[1],f),lerp(A[2],B[2],f));let d=((B[3]-A[3]+PI)%(2*PI)+2*PI)%(2*PI)-PI;gn(ghost.position.x,ghost.position.z,nv);qa.setFromUnitVectors(UP,nv);qb.setFromAxisAngle(UP,A[3]+d*f);ghost.quaternion.copy(qa).multiply(qb)}ghostM.opacity=.42*sm(1.2,4,hypot(ghost.position.x-P.x,ghost.position.z-P.z))}}
 if(race.on&&P.st!='gate')$('clt').textContent=fmt(race.t+race.pen);{const g=race.on&&RC.gates[race.k];mark3.visible=!!g;if(g){const[x,z]=RC.at(g.s,(g.a+g.b)/2);mark3.position.set(x,gh(x,z)+2.7+.15*sin(performance.now()/160),z);mark3.rotation.y=performance.now()/500;mark3.material.color.set(race.k%2?0x1f5fd0:0xd9242b)}}movePoles(min(dt,.033))}
function raceStep(dt){const s=RC.S(P.x,P.z),c=RC.U(P.x,P.z);
 if(s>8&&s<124&&abs(c)<9&&P.y-gh(P.x,P.z)<1.2){const v=hypot(P.vx,P.vz);if(v>1.5)for(const p of gpoles){const d=hypot(P.x-p.x,P.z-p.z);if(d<.5&&abs(p.t)<.3){p.a=atan2(P.vx,P.vz);p.v=min(16,4+v*1.1);P.vx*=.985;P.vz*=.985;thump(420,.28);thump(900,.12)}}}
 if(!race.on||P.st=='gate')return;
 if(abs(c)>20||s<-8){endRace();say('Off the course',1.5);return}
 if(!race.run){if(s>=RC.line){race.run=1;race.t=0;race.rec=[];race.rt=0}}else{race.t+=dt;if(race.t>=race.rt){race.rt+=.1;race.rec.push([P.x,P.y,P.z,P.h].map(v=>round(v*100)/100))}}
 while(race.k<RC.gates.length&&s>=RC.gates[race.k].s){const g=RC.gates[race.k],f=clamp((g.s-race.ps)/((s-race.ps)||1),0,1),q=lerp(race.pc,c,f),ok=q>min(g.a,g.b)-.1&&q<max(g.a,g.b)+.1;race.res.push(ok?1:0);race.k++;if(ok)beep(880,.04);else{race.miss++;race.pen+=PEN;beep(190,.22);say(`Missed gate  +${PEN} s`,1.1)}paintGates()}
 race.ps=s;race.pc=c;if(s>=RC.fin)finish()}
function finish(){const t=race.t+race.pen,b=race.b,nb=!b||t<b.t;race.rec.push([P.x,P.y,P.z,P.h].map(v=>round(v*100)/100));if(nb)store.set('slalom-'+rider,JSON.stringify({t:round(t*100)/100,g:race.rec}));race.on=race.run=0;race.res=null;ghost.visible=false;paintGates();$('clock').hidden=true;msgEl.style.opacity=0;msgT=0;beep(1180,.12);setTimeout(()=>beep(1560,.25),150);
 $('rst').textContent=fmt(t)+' s';$('rsn').textContent=[nb?(b?`New best, by ${fmt(b.t-t)} s`:'Your first time posted'):`${fmt(t-b.t)} s off your best of ${fmt(b.t)}`,race.miss?`${race.miss} missed ${race.miss==1?'gate':'gates'}, +${race.pen} s`:'Clean run'].join('  ·  ');$('rslt').hidden=false;race.show=14}
const dropMog=()=>{const[x,z]=MG.at(6,2),[a,b]=MG.at(40,3);place(x,z,atan2(a-x,b-z),3.5);say(SW.on?'Quick swipes: left, right, left, right':TOUCH?'Tap left, right, left, right':'Tap ← → ← → with the bumps',4)};
const go2=id=>id=='moguls'?dropMog():id=='slalom'?startRace():id=='park'?dropPark():dropAt(byId[id]);
function toLodge(){const x=wx(333),z=wz(150);place(x,z,atan2(-1,.8));P.h=atan2(byId.black.lp.x-x,byId.black.lp.z-z)}

function crash(m='Wipeout!'){if(P.st!='ski'||P.ghost>0)return;P.st='crash';P.flip=P.fv=0;P.t=0;P.spin=rnd()<.5?1:-1;thump(120,.7);say(m,1.5);for(let i=0;i<60;i++)spray(P.x,P.y+.2,P.z,P.vx*.5,1.5,P.vz*.5,2)}
function collide(){const s=hypot(P.vx,P.vz),X=floor(P.x/8)+500,Z=floor(P.z/8)+500;if(P.ghost<=0&&P.y-gh(P.x,P.z)<3)for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){const L=grid.get((X+i)*1000+Z+j);if(L)for(const c of L){const dx=P.x-c.x,dz=P.z-c.z,d=hypot(dx,dz),r=c.r+.28;if(d<r){const nx=dx/(d||1),nz=dz/(d||1),vn=P.vx*nx+P.vz*nz;P.x=c.x+nx*r;P.z=c.z+nz*r;if(vn<0){P.vx-=vn*nx*1.2;P.vz-=vn*nz*1.2}if(-vn>4)crash()}}}
 for(const b of boxes){const dx=P.x-b.x,dz=P.z-b.z,u=dx*b.c+dz*b.s,w=-dx*b.s+dz*b.c;if(abs(u)<b.a+.3&&abs(w)<b.b+.3&&P.y<gh(b.x,b.z)+7){const pu=b.a+.3-abs(u),pw=b.b+.3-abs(w);let nx,nz,q;if(pu<pw){q=pu;nx=b.c*Math.sign(u);nz=b.s*Math.sign(u)}else{q=pw;nx=-b.s*Math.sign(w);nz=b.c*Math.sign(w)}P.x+=nx*q;P.z+=nz*q;const vn=P.vx*nx+P.vz*nz;if(vn<0){P.vx-=vn*nx;P.vz-=vn*nz}if(-vn>6)crash()}}
 if(!inPoly(P.x,P.z)){let m=1e9,bx=0,bz=0;for(let i=0,j=poly.length-1;i<poly.length;j=i++){const a=poly[j],b=poly[i],dx=b[0]-a[0],dz=b[1]-a[1],t=clamp(((P.x-a[0])*dx+(P.z-a[1])*dz)/(dx*dx+dz*dz),0,1),x=a[0]+dx*t,z=a[1]+dz*t,d=hypot(P.x-x,P.z-z);if(d<m){m=d;bx=x;bz=z}}const nx=(bx-P.x)/(m||1),nz=(bz-P.z)/(m||1);P.x=bx+nx*.35;P.z=bz+nz*.35;const vn=P.vx*nx+P.vz*nz;if(vn<0){P.vx-=vn*nx*1.1;P.vz-=vn*nz*1.1;P.vx*=.97;P.vz*=.97}say('Edge of the ski area',1.2)}}
// seconds until touchdown, following the flight path down the real slope
function airLeft(){for(let t=.06;t<4;t+=.06)if(P.y+P.vy*t-4.905*t*t<=gh(P.x+P.vx*t,P.z+P.vz*t))return t-.03;return 4}
// swipe controls use the exact path; keyboard and buttons keep the simpler estimate they were tuned with
const timeUp=h=>SW.on?airLeft():(P.vy+sqrt(P.vy*P.vy+19.62*max(0,h)))/9.81;
function land(g){const n=P.n;P.y=g;gn(P.x,P.z,n);const vn=P.vx*n.x+P.vy*n.y+P.vz*n.z;P.vx-=vn*n.x;P.vy-=vn*n.y;P.vz-=vn*n.z;P.air=false;P.sv=P.vy;P.grab=0;
 const sp=sqrt(P.vx*P.vx+P.vy*P.vy+P.vz*P.vz),hx=sin(P.h),hz=cos(P.h),hn=hx*n.x+hz*n.z,al=sp>1?(P.vx*hx+P.vy*0+P.vz*hz-hn*(P.vx*n.x+P.vy*n.y+P.vz*n.z))/sqrt(max(.02,1-hn*hn))/sp:1;
 ps.land=clamp(-vn/6,0,1);thump(80,clamp(-vn*.06,.05,.5));for(let i=0;i<min(30,-vn*6);i++)spray(P.x,P.y,P.z,P.vx*.6,.6,P.vz*.6);
 const pa=P.pa,fr_=abs(P.flip-round(P.flip/(2*PI))*2*PI),nf=round(abs(P.flip)/(2*PI)),bk_=P.flip<0;P.pa=0;P.flip=P.fv=P.gs=P.gf=0;if(fr_>1.05){crash(fr_>2.2?'Landed on your head!':'Came up short on the flip!');return}
 if(-vn>(P.mg?8.5:P.own?18+2*max(0,P.own-3.2):12.5)+(pow&&!P.pipe&&!race.run?4.5:0)||(abs(al)<.3&&sp>9&&!(pa&&abs(P.spinA)<.5))){crash();return}
 if(al<-.3){P.h+=PI;if(rider=='board')P.sw^=1;else P.tw=PI} // landed backwards: ride out switch, or whip the skis round
 const deg=round(abs(P.spinA)/PI)*180,trick=trickName(nf,bk_,deg,P.gt>.25);if(P.t>.62||nf){stat.air=max(stat.air||0,P.t);say([trick||(pa?'Out of the pipe':P.t>1.1?'Big air':'Clean landing'),P.t.toFixed(1)+' s of air'].join('  ·  '),1.9);if(P.own)landedTrick(trick,P.t)}}
function trickName(nf,back,deg,grab){const m=['','','Double ','Triple ','Quad '],f=nf?(m[min(nf,4)]||'')+(back?'backflip':'front flip'):'';let s=deg<180?'':deg%360?String(deg):f?String(deg):(m[min(deg/360,4)]||'')+'helicopter'+(deg>360?' '+deg:' 360');const t=[f,s].filter(Boolean).join(' ');return t?t[0].toUpperCase()+t.slice(1)+(grab?' with a grab':''):grab?'Nice grab':''}
const mogLine=(x,z)=>{const d=((fallYaw(x,z)-MG.yaw+PI)%(2*PI)+2*PI)%(2*PI)-PI;return MG.yaw+clamp(d,-.6,.6)*.3+clamp((MG.U(x,z)-1)*.022,-.2,.2)}; // mostly down the field, easing back to its middle
const rhy={n:0,t:9,best:0,pl:[0,0]};
function shortTurn(d){ // one quick turn: pole plant, a puff of snow, and the rhythm count
 rhy.n=rhy.t<1.15&&rhy.t>.12&&d!==rhy.d?rhy.n+1:1;rhy.t=0;rhy.d=d;rhy.pl[d>0?1:0]=1;thump(170,.2);
 const sp=hypot(P.vx,P.vz),px=cos(P.h)*d,pz=-sin(P.h)*d;if(sp>2.5)for(let i=0;i<12;i++)spray(P.x-sin(P.h)*.4,P.y+.05,P.z-cos(P.h)*.4,P.vx*.5+px*2.2,1,P.vz*.5+pz*2.2,.8);
 if(rhy.n>=4)say(`Rhythm ${rhy.n}`,1)}
function step(dt){if((rhy.t+=dt)>1.3&&rhy.n){if(rhy.n>=6)say(`${rhy.n} quick turns in a row`,1.8);stat.rhy=max(stat.rhy||0,rhy.n);rhy.n=0}if(!P.mg){P.li=0;P.ht=0} // one physics tick
 const G=9.81,n=gn(P.x,P.z,P.n);P.ghost=max(0,P.ghost-dt);const inp=K.right-K.left;P.turn+=(inp-P.turn)*(1-exp(-dt*(P.mg?20:SW.on?15:inp?7:10)));
 const sp=sqrt(P.vx*P.vx+P.vy*P.vy+P.vz*P.vz);
 if(P.st=='crash'){P.t+=dt;const k=exp(-dt*2.2);P.vx*=k;P.vz*=k;P.x+=P.vx*dt;P.z+=P.vz*dt;collide();P.y=gh(P.x,P.z);if(P.t>1.7){P.st='ski';P.air=false;P.pa=0;P.vx=P.vz=P.vy=0;P.ghost=.6;const g=hypot(n.x,n.z);if(g>.05)P.h=atan2(n.x,n.z)}return}
 const pk=inPark(P.x,P.z),ps_=pk?PK.S(P.x,P.z):0,pu_=pk?PK.U(P.x,P.z):0,pipe=pk&&pipeIn(ps_,pu_);const mg=!pk&&inMog(P.x,P.z);P.mg=mg;const cj=!pk&&CJ.length>0&&nearCJ(P.x,P.z);if(mg)P.fy=mogLine(P.x,P.z);P.pk=pk;P.pipe=pipe||(P.air&&P.pa!==0);
 const adiff=(a,b)=>((a-b+PI)%(2*PI)+2*PI)%(2*PI)-PI;
 // a button first pressed on the ramp is the start of a trick, not a tuck or a brake
 const ramp=!P.air&&(cj||(pk&&abs(pu_-JU)<7&&JUMPS.some(j=>ps_>j.s-j.k-1&&ps_<=j.s+.5))),hold=ramp?0:dt;P.tu=K.up?P.tu+hold:0;P.td=K.down?P.td+hold:0;P.tj=K.hop?P.tj+hold:0;const brake=K.down&&!(ramp&&P.td<.05),cj0=P.cjp;P.cjp=cj;
 // even a quick tap on the ramp or in the air is enough to start a flip
 P.ramp=ramp;if(SW.on)P.bd=P.bu=0;else{if(K.down&&!P.kd)P.bd=P.air||ramp?.3:0;if(K.up&&!P.ku)P.bu=P.air||ramp?.3:0;}P.kd=K.down;P.ku=K.up;if(P.air){P.bd=max(0,P.bd-dt);P.bu=max(0,P.bu-dt)}else if(!ramp)P.bd=P.bu=0;
 if(P.air){ // in the air: spin, grab, and ease back in line with the landing when the steering is let go
  const clear=P.y-gh(P.x,P.z),r=SW.on?0:P.turn*lerp(1.5,6.9,sm(.2,.9,clear))*dt;
  if(P.gs){const left=abs(P.gs)-abs(P.spinA),st=min(left,(abs(P.gs)>7?9.6:7.1)*sm(-.12,.25,P.t)*dt);P.h-=Math.sign(P.gs)*st;P.spinA-=Math.sign(P.gs)*st;if(left-st<.003)P.gs=0}
  if(P.gf&&abs(P.flip)>=abs(P.gf)-.9)P.gf=0;
  // flips need a fresh press after take-off, so tucking into a jump doesn't throw one by accident
  if(!K.up)P.hu=0;if(!K.down)P.hd=0;if(!K.hop)P.hj=0;const fl=P.gf?Math.sign(P.gf):((K.up&&!P.hu)||P.bu>0?1:0)-((K.down&&!P.hd)||P.bd>0?1:0);P.fv+=((fl?fl*(abs(P.gf)>7?10:7.6)*sm(.1,.6,clear):0)-P.fv)*(1-exp(-dt*(fl?9:14)));P.flip+=P.fv*dt;if(!fl&&P.flip){ // let go: finish the flip if there's time, otherwise straighten out
   const fp=abs(P.flip)%(2*PI),left=2*PI-fp,tl=timeUp(clear),on=fp>.3&&left/7.4<tl-.08,e=on?Math.sign(P.flip)*left:round(P.flip/(2*PI))*2*PI-P.flip;P.flip=abs(e)<.004?P.flip+e:P.flip+clamp(e,-7.4*dt,7.4*dt)}P.h-=r;P.spinA-=r;
  if(!inp&&P.t>.12&&!P.gs){if(P.pa&&abs(P.spinA)<.5){P.h+=clamp(adiff(P.ph,P.h),-1,1)*min(1,dt*3.4)}else if(!P.pa&&sp>3&&abs(P.spinA)%(2*PI)>3.3&&(()=>{ // past halfway: carry it round to a full 360 if there's time
   const left=2*PI-abs(P.spinA)%(2*PI),tl=timeUp(clear);if(left/6.6>tl-.12&&left>.35)return false;const d=Math.sign(P.spinA)*min(left,6.6*dt);P.h+=d;P.spinA+=d*(left>6.6*dt?1:.98);return true})()){}
  else if(!P.pa&&P.vy<0&&sp>3){const va=atan2(P.vx,P.vz);let e=adiff(va,P.h);if(abs(e)>PI/2)e-=Math.sign(e)*PI;P.h+=clamp(e,-5*dt,5*dt)}}
  P.grab=K.hop&&!P.hj&&clear>.35?1:0;if(P.grab)P.gt+=dt;
  P.vy-=G*dt;P.x+=P.vx*dt;P.z+=P.vz*dt;P.y+=P.vy*dt;P.t+=dt;collide();const g=gh(P.x,P.z);if(P.y<=g)land(g);return}
 const foff=mg?adiff(P.h,P.fy):9;if(mg&&!brake&&abs(foff)<2){ // moguls: tap for a quick short turn, let go and the skis come back to the fall line; hold to turn right across the hill
  const ms=abs(inp)>.3?Math.sign(inp):0;if(ms!==P.li){if(ms)shortTurn(ms);P.ht=0;P.li=ms}P.ht+=dt;const q=adiff(P.fy-inp*(.74+.85*(SW.on?sm(.9,1.9,P.ht):sm(.5,1.2,P.ht))),P.h);P.h+=clamp(q*(inp?12:6),-7.5,7.5)*dt}
 else P.h-=P.turn*(pipe?2.3:lerp(2.5,1.45,sm(2,22,sp)))*(brake?1.15:1)*(rider=='board'?.94:1)*(race.run?1.25:1)*dt;
 // 3D motion in the plane of the snow, so steep pipe walls behave
 const hx=sin(P.h),hz=cos(P.h),hn=hx*n.x+hz*n.z,hl=sqrt(max(.02,1-hn*hn)),fx=(hx-n.x*hn)/hl,fy=-n.y*hn/hl,fz=(hz-n.z*hn)/hl;
 let vx=P.vx,vy=-(n.x*P.vx+n.z*P.vz)/n.y,vz=P.vz;const G1=G*n.y*dt;vx+=G1*n.x;vy+=G1*n.y-G*dt;vz+=G1*n.z;
 let f=vx*fx+vy*fy+vz*fz,sx=vx-f*fx,sy=vy-f*fy,sz=vz-f*fz,s=sqrt(sx*sx+sy*sy+sz*sz);
 const dst=min(s,min(s*(1-exp(-dt*(race.run?7.5:mg?10:5.2))),(race.run?22:mg?34:16)*dt)+2.6*dt),s2=s-dst,keep=(s*s-s2*s2)*.86;f=(f<0?-1:1)*sqrt(f*f+(f>=0?keep:0));if(s>1e-4){const q=s2/s;sx*=q;sy*=q;sz*=q}
 const pw=pow&&!pipe&&!race.run,slow=sp<4.2,tuck=K.up&&!slow&&!K.down?1:0,mu=curRun?.034:.052;let dec=mu*G*n.y+(tuck?.0021:.0043)*sp*sp*(pipe?.6:1)+abs(P.turn)*(.25+sp*.035)*(pipe?.4:1);
 if(brake)dec+=(f>0?5.8:3)*min(1,K.down);if(f<0&&!pipe)dec+=5;if(pipe)dec+=max(0,sp-10)*1.3;if(mg)dec+=(.044-.013*min(1,rhy.n/8))*sp*sp*(pw?.55:1);if(pw)dec+=.75*(1-sm(2,11,sp))+.0022*sp*sp; // deep snow bogs you down until you get up on top of it; the bumps are buried // bumps bite, less so once you find the rhythm
 if(mg)dec-=abs(P.turn)*(.25+sp*.035)*.6;if(race.run)dec+=.019*sp*sp; // firm, rutted race snow keeps slalom speeds honest
  // every bump takes a bite out of your speed
 if(K.up&&!brake){if(slow&&!(pipe&&n.y<.9))f+=(pw?3.3:3.9)*dt;else if(pipe&&f>0&&sp<12)f+=2.4*dt} // push off, or pump the pipe walls
 f=abs(f)<=dec*dt&&!(K.up&&slow)?0:f-Math.sign(f)*dec*dt;
 vx=f*fx+sx;vy=f*fy+sy;vz=f*fz+sz;P.skid=s2+(brake&&sp>1?min(3,sp*.4):0);
 // running out of speed on a pipe wall: let the tips fall back down it
 if(pipe&&!inp&&n.y<.94&&sp<4&&fy>-.2){const q=adiff(atan2(n.x*.6+PK.dx*.5,n.z*.6+PK.dz*.5),P.h);P.h+=clamp(q,-3.4*dt,3.4*dt)}
 const ox=n.x,oy=n.y,oz=n.z;P.vx=vx;P.vy=vy;P.vz=vz;P.x+=vx*dt;P.z+=vz*dt;collide();
 const g=gh(P.x,P.z);gn(P.x,P.z,n);const gv=-(n.x*P.vx+n.z*P.vz)/n.y,kink=(pk||cj&&cj0)&&sp>3&&vy-gv>.4;
 if(K.jump||kink||(!pk&&!cj&&P.sv-gv>(mg?4.6:1.35)&&sp>(mg?9.6:7))){const up=pk||cj?vy:max(gv,P.sv);P.air=true;P.t=0;P.y=g+.02;P.vy=K.jump?max(up,gv)+(rider=='board'?3.9:3.6):up;if(K.jump)thump(150,.18);K.jump=0;P.spinA=0;P.gt=0;P.pa=0;P.y0=P.y;P.flip=P.fv=P.gs=P.gf=0;P.hu=P.tu>.35?1:0;P.hd=P.td>.35?1:0;P.hj=P.tj>.35||K.jump?1:0; // a press just before the lip counts; a long tuck or brake doesn't
  P.own=cj?CJ.reduce((m,j)=>hypot(P.x-j.x,P.z-j.z)<j.k+jw(j.h)?max(m,j.h):m,.01):0; // height of the jump you left, for how hard a landing it can take
  if(pipe&&abs(pu_-PIPE.u)>PIPE.w-1.5&&P.vy>1.2){ // off the lip: carry down the pipe and drop back onto the same wall
   const sd=Math.sign(pu_-PIPE.u),al=clamp(P.vx*PK.dx+P.vz*PK.dz,1.5,7.5);P.vy=min(P.vy,K.up?7.8:6.8);const tt=2*P.vy/G+.12,want=PIPE.u+sd*(PIPE.w-.85),cu=(want-PK.U(P.x,P.z))/tt;P.pa=sd;P.vx=PK.dx*al+PK.ux*cu;P.vz=PK.dz*al+PK.uz*cu;P.ph=atan2(PK.dx*.75-PK.ux*sd*.8,PK.dz*.75-PK.uz*sd*.8)}}
 else{P.y=g;P.sv+=(gv-P.sv)*(1-exp(-dt*9));
  // follow the surface; smooth curves keep their speed
  const d=P.vx*n.x+P.vy*n.y+P.vz*n.z,a0=sqrt(P.vx*P.vx+P.vy*P.vy+P.vz*P.vz);P.vx-=d*n.x;P.vy-=d*n.y;P.vz-=d*n.z;const a1=sqrt(P.vx*P.vx+P.vy*P.vy+P.vz*P.vz);if(a1>.01&&ox*n.x+oy*n.y+oz*n.z>.9){const q=min(a0/a1,1.05);P.vx*=q;P.vy*=q;P.vz*=q}}
 stat.top=max(stat.top,sp);if(P.vy<0)stat.vert-=P.vy*dt;
 if(!VR.on&&P.ghost<=0&&hypot(P.x-LODGE.x-LODGE.fx*7.6,P.z-LODGE.z-LODGE.fz*7.6)<1.9){enterLodge();return}
 if(P.ghost<=0&&!race.on){const s=RC.S(P.x,P.z),c=RC.U(P.x,P.z);if(abs(c)<2.4&&s>.2&&s<4.6&&sp<9){startRace();return}}
 if(P.ghost<=0||P.ghost<1.2)for(const l of LIFTS){const d=hypot(P.x-l.lp.x,P.z-l.lp.z);if(d<(l.kind?3.2:2.8)&&sp<13){endRace();P.st='queue';P.lift=l;P.t=0;P.q=[P.x,P.z,P.h];l.mine=-1;thump(300,.12)}}}

/* riding: the whole mountain's clock speeds up, not just the skier */
const lo={};let rideMax=1;
function lifts(dt){let want=1;const l=P.lift;
 if(P.st=='queue'){P.t+=dt;const k=sm(0,.6,P.t);P.x=lerp(P.q[0],l.lp.x,k);P.z=lerp(P.q[1],l.lp.z,k);P.y=gh(P.x,P.z);let d=((l.yaw-P.q[2]+PI)%(2*PI)+2*PI)%(2*PI)-PI;P.h=P.q[2]+d*k;P.vx=P.vz=P.vy=0;gn(P.x,P.z,P.n);
  if(P.t>.6){if(!l.kind){P.st='ride';P.u=3;rideMax=(l.end-3)/l.speed/3.4}else{want=5;let b=-1,m=1e9;for(let i=0;i<l.n;i++){const u=(l.off+i*l.gap)%l.P,e=(u-1.5+l.P)%l.P;if(e<m){m=e;b=i}}if(m<1.6){P.st='ride';l.mine=b;P.ch=b;rideMax=(l.end-2)/l.speed/5.2;thump(70,.4)}}if(P.st=='ride'){P.r0=1;stat.rides++}}}
 else if(P.st=='ride'){const u=l.kind?(l.off+P.ch*l.gap)%l.P:(P.u+=l.speed*dt*ts),f=u/l.end;want=max(1.2,rideMax*1.25*sm(0,.1,f+.012)*sm(1.005,.9,f)+1);
  l.pos(min(u,l.end),lo);const s=l.kind?lerp(0,3.58,1):0;P.px=P.x;P.x=lo.x;P.z=lo.z;P.h=l.yaw;if(l.kind){P.y=max(lo.y-3.58,gh(P.x,P.z)-.12)}else{P.x-=l.rx*.45;P.z-=l.rz*.45;P.y=gh(P.x,P.z)}gn(P.x,P.z,P.n);
  if(u>=l.end-.2){const keepT=ts;unload(l);camSnap=false;ts=min(keepT,2);P.ghost=3;say('Turn around for '+[...new Set(l.runs.map(r=>r.name))].join('  ·  '),3)}}
 if(VR.on)want=min(want,3); // a gentler fast-forward when you're really sitting in the chair
 ts+=(want-ts)*(1-exp(-dt*(want>ts?3:9)));if(P.st=='ski'&&ts<1.02)ts=1}

/* ---------- camera ---------- */
const cp=V(0,0,0),ct=V(0,0,0),cv=V(0,0,0),tv=V(0,0,0);let pc=0,cmode=0,cyaw=0,oy=0,op=0,drag=null,fov=62,shake=0;
function camera(dt){if(P.st=='build'){buildCam(dt);return}const sp=hypot(P.vx,P.vz),ride=P.st=='ride'||P.st=='queue';let a=P.h;if(!ride&&sp>2.5&&P.st=='ski'){let d=((atan2(P.vx,P.vz)-P.h+PI)%(2*PI)+2*PI)%(2*PI)-PI;a=P.air?atan2(P.vx,P.vz):P.h+clamp(d,-1.2,1.2)*.55}
 if(P.mg&&!ride&&P.st=='ski'){const q=((P.fy-a+PI)%(2*PI)+2*PI)%(2*PI)-PI;if(abs(q)<1.2)a+=q*.9}if(pc>.02){const q=((PK.yaw-a+PI)%(2*PI)+2*PI)%(2*PI)-PI;a+=q*.82*pc}if(camSnap)cyaw=a;let d=((a-cyaw+PI)%(2*PI)+2*PI)%(2*PI)-PI;cyaw+=d*(1-exp(-dt*(ride?2:4.2)));if(!drag){const k=exp(-dt*(sp>1||ride?1.2:.0));oy*=k;op*=k}
 pc+=((P.pipe&&!ride?1:0)-pc)*(1-exp(-dt*3));const pyy=P.mg&&!P.air&&!ride?baseH(P.x,P.z)+.2:P.y,y=cyaw+oy,dist=(ride?7.5:P.mg?5.1:lerp(5.6,7.6,sm(0,24,sp)))+pc*1.6,hi=ride?(P.lift.kind?1.2:2.6):2.35,sl=ride?0:P.mg?clamp((baseH(P.x+sin(y)*5,P.z+cos(y)*5)-baseH(P.x-sin(y)*5,P.z-cos(y)*5))/10,-.6,.6):P.pk?-.24*cos(y-PK.yaw):clamp(-(P.n.x*sin(y)+P.n.z*cos(y))/P.n.y,-.6,.6);
 if(cmode==1&&P.st!='crash'){body.visible=false;cv.set(P.x+sin(P.h)*.15,P.y+(ride?1.3:1.6-ps.c*.3),P.z+cos(P.h)*.15);cp.copy(cv);const yy=P.h+oy+(ride?.0:0);tv.set(cv.x+sin(yy)*10,cv.y+sl*7-1.1+op*8,cv.z+cos(yy)*10);ct.copy(tv)}
 else{body.visible=true;const el=.0+op;cv.set(P.x-sin(y)*dist*cos(el)+(ride?l3(P.lift.rx):0),pyy+hi-sl*dist*.75+sin(el)*dist,P.z-cos(y)*dist*cos(el)+(ride?l3(P.lift.rz):0));tv.set(P.x+sin(y)*3.2,pyy+1.25+sl*3.2*.8,P.z+cos(y)*3.2);if(pc>.02){const du=(PK.U(P.x,P.z)-PIPE.u)*pc,s=PK.S(P.x,P.z),fl=grade[1](s)-1;cv.x-=PK.ux*du*.55;cv.z-=PK.uz*du*.55;cv.y=lerp(cv.y,max(fl,lerp(fl,P.y,.55))+3.4-sl*dist*.75,pc);tv.x-=PK.ux*du*.25;tv.z-=PK.uz*du*.25;tv.y=lerp(tv.y,lerp(fl,P.y,.72)+1-.6,pc)}const g=gh(cv.x,cv.z)+1.1;if(cv.y<g)cv.y=g;
  if(camSnap){cp.copy(cv);ct.copy(tv)}else{cp.x+=(cv.x-cp.x)*(1-exp(-dt*16));cp.z+=(cv.z-cp.z)*(1-exp(-dt*16));cp.y+=(cv.y-cp.y)*(1-exp(-dt*9));ct.x+=(tv.x-ct.x)*(1-exp(-dt*20));ct.z+=(tv.z-ct.z)*(1-exp(-dt*20));ct.y+=(tv.y-ct.y)*(1-exp(-dt*12))}const g2=gh(cp.x,cp.z)+.7;if(cp.y<g2)cp.y=g2}
 camSnap=false;cam.position.copy(cp);cam.lookAt(ct);if(cmode==1)cam.rotateZ(-P.turn*.06*sm(2,15,sp));const ff=(cam.aspect<1?74:60)+sm(6,28,sp)*16+sm(2,20,ts)*8;fov+=(ff-fov)*(1-exp(-dt*3));cam.fov=fov;cam.updateProjectionMatrix()}
const l3=v=>v*3.2;
let tour=0;function tourCam(dt){tour+=dt*.05;const a=-2.36+.75*sin(tour),r=390-50*cos(tour*.8),x=20+sin(a)*r,z=0+cos(a)*r;cam.position.set(x,78+14*sin(tour*1.3),z);const w=innerWidth,h=innerHeight,wide=w>600;cam.fov=wide?52:88;cam.setViewOffset(w,h,wide?-min(440,w)/2:0,wide?0:h*.37,w,h);cam.lookAt(10,wide?26:30,5)}

/* ---------- frame ---------- */
let curRun=null,acc=0,clock=0,hudT=0;const Y=new THREE.Quaternion(),Q1=new THREE.Quaternion(),sn=V(0,1,0);
function findRun(){let b=null,m=1;for(const r of runs){const d=runD(r,P.x,P.z)/(r.w*.6);if(d<m){m=d;b=r}}return b}
// safety net: if a number ever goes bad, put the rider back where things last made sense instead of freezing
const good={x:0,z:0,h:0};
function checkState(){if(Number.isFinite(P.x+P.y+P.z+P.vx+P.vy+P.vz+P.h+P.turn)){good.x=P.x;good.z=P.z;good.h=P.h}else{console.warn('Ski Mt. Brighton: recovered from a bad position');place(good.x,good.z,good.h,2)}
 for(const k in ps)if(typeof ps[k]=='number'&&!Number.isFinite(ps[k]))ps[k]=0;if(!Number.isFinite(P.turn))P.turn=0;if(!Number.isFinite(cyaw+cp.x+cp.y+cp.z+ct.x+ct.y+ct.z+pc)){cyaw=P.h;pc=0;camSnap=true}if(!Number.isFinite(sn.x+sn.y+sn.z))sn.set(0,1,0)}
function update(dt){checkState();swipeT(dt);const w=dt*ts;clock+=w;moveLifts(w);lifts(dt);raceT(dt);buildT(dt);spitT(dt);
 if(P.st=='ski'||P.st=='crash'){acc=min(acc+dt,.1);while(acc>=1/120){step(1/120);raceStep(1/120);acc-=1/120;if(P.st!='ski'&&P.st!='crash')break}}
 moveNpc(w);flM.uniforms.t.value=clock%6000;sprayT(dt);
 const sp=hypot(P.vx,P.vz),ride=P.st=='ride',sk_=P.st=='ski';
 // pose
 const bd0=rider=='board',e=k=>1-exp(-dt*k);ps.grab=(ps.grab||0)+((P.air&&P.grab?1:0)-(ps.grab||0))*e(9);const lean=clamp(P.turn*sm(1,14,sp),-1,1);ps.land=max(0,(ps.land||0)-dt*2.4);ps.sit+=((ride&&P.lift.kind?1:0)-ps.sit)*e(8);ps.tow+=((ride&&!P.lift.kind?1:0)-ps.tow)*e(8);const pu=sk_&&K.up&&sp<4.6&&!P.air?1:0;ps.push+=(pu-ps.push)*e(8);ps.ph=(ps.ph||0)+dt*7;ps.tuck+=((sk_&&K.up&&sp>=4.6&&!K.down?1:0)-ps.tuck)*e(6);
 const tc=P.air?.15+.7*ps.grab+.2*sm(.5,1.4,P.y-gh(P.x,P.z))+min(.6,abs(P.fv)*.1):.28+ps.tuck*.55+abs(lean)*.25+(K.down?.2:0)+ps.land*.5+ps.push*.12+0;const mq=P.mg&&!P.air&&sk_;ps.mq=(ps.mq||0)+((mq?1:0)-(ps.mq||0))*e(7);ps.c+=((mq?clamp(.5+mogul(P.x,P.z)*2.1,.02,1.4):clamp(tc,0,1))-ps.c)*e(mq?32:9);
 {let w=0;if(mq){const sx=sin(P.h),sz=cos(P.h),k=.72,r=(gh(P.x+sx*k,P.z+sz*k)-gh(P.x-sx*k,P.z-sz*k))/(2*k),r0=(baseH(P.x+sx*4,P.z+sz*4)-baseH(P.x-sx*4,P.z-sz*4))/8;w=Math.atan(r0)-Math.atan(r)}ps.pt=(ps.pt||0)+(w-(ps.pt||0))*e(30);let a=0;if(P.mg){a=((P.fy-P.h+PI)%(2*PI)+2*PI)%(2*PI)-PI;a=clamp(a,-1,1)}ps.ty=(ps.ty||0)+(a*ps.mq*.88-(ps.ty||0))*e(26);for(const i of[0,1])rhy.pl[i]=max(0,rhy.pl[i]-dt*2.9)}ps.w+=((sk_&&K.down&&!P.air&&sp<9&&!bd0?1:0)-ps.w)*e(8);ps.air+=((P.air?1:0)-ps.air)*e(8);ps.lean+=((mq?clamp(P.turn,-1,1):lean)-ps.lean)*e(mq?18:8);poseAny();
 root.position.set(P.x,P.y,P.z);if(ride&&P.lift.kind)sn.lerp(UP,e(8));else if(P.air)sn.lerp(UP,e(2));else if(P.mg){nv.set(baseH(P.x-4,P.z)-baseH(P.x+4,P.z),8,baseH(P.x,P.z-4)-baseH(P.x,P.z+4)).normalize();sn.lerp(nv,e(12))}else sn.lerp(P.n,e(14));sn.normalize();Q1.setFromUnitVectors(UP,sn);const bd=rider=='board',hs=sk_&&!P.air&&K.down&&(bd?sp>1.2:sp>=9)?(bd?1.3:.9)*(P.turn<0?-1:1):0;P.tw=max(0,P.tw-dt*9);ps.hs=(ps.hs||0)+(hs-(ps.hs||0))*e(7);Y.setFromAxisAngle(UP,P.h-ps.hs-P.tw);root.quaternion.copy(Q1).multiply(Y);if(P.air&&P.flip){Q1.setFromAxisAngle(va.set(1,0,0),P.flip);root.quaternion.multiply(Q1);va.set(0,.85,0);root.position.y+=.85;root.position.sub(va.applyQuaternion(root.quaternion))}
 body.rotation.set(0,0,ps.lean*lerp(.62*sm(2,16,sp),.1,ps.mq));ps.dp=(ps.dp||0)+((pow&&!P.air&&(sk_||P.st=='build'||P.st=='crash')&&!P.pipe&&!race.run?.3-.15*sm(4,16,sp):0)-(ps.dp||0))*e(5);body.position.set(0,-ps.dp,0);if(P.st=='crash'){const t=P.t,q=sm(0,.5,t)*(1-sm(1.2,1.7,t));body.rotation.set(-q*1.2-sin(min(t,.9)*7)*q*.25,q*P.spin*2.4*min(t,1),q*P.spin*.35);body.position.y=q*.22}
 // effects
 if((sk_||ride&&!P.lift.kind)&&!P.air&&(sp>.4||ride))track(P.x,P.z,P.h,clamp(P.skid*.25,0,1));else if(P.air)tkl=null;
 if(sk_&&!P.air&&P.skid>1.2&&sp>3){const n=min(7,P.skid*.9*dt*60)|0||(rnd()<.5?1:0),q=Math.sign(P.turn)||1;for(let i=0;i<n;i++)spray(P.x-sin(P.h)*.5,P.y+.03,P.z-cos(P.h)*.5,P.vx*.45+cos(P.h)*q*1.8,.7+P.skid*.16,P.vz*.45-sin(P.h)*q*1.8)}
 if(pow&&sk_&&!P.air&&sp>3&&!P.pipe&&!race.run){let n=(sp*.07+abs(P.turn)*sp*.16)*dt*60;while(n>0){if(n>=1||rnd()<n){const q=Math.sign(P.turn)||1,b=rnd();spray(P.x-sin(P.h)*(.4+b),P.y+.05,P.z-cos(P.h)*(.4+b),P.vx*.3+cos(P.h)*q*abs(P.turn)*2.2,1.1+sp*.07+abs(P.turn)*1.8,P.vz*.3-sin(P.h)*q*abs(P.turn)*2.2,1.2)}n--}} // face shots
 lampNear.position.set(P.x-2,P.y+6,P.z-2);lampNear.intensity=TOD[tod].night>.5?15:0;
 if(ac){const t=ac.currentTime;wg.gain.setTargetAtTime(min(.5,sp*sp*.0009+(ride?.03+ts*.004:.012)),t,.15);wf.frequency.setTargetAtTime(260+sp*42+(ride?ts*18:0),t,.15);cg.gain.setTargetAtTime(sk_&&!P.air?min(.22,sp*.002+P.skid*.035):0,t,.05);hg.gain.setTargetAtTime(ride&&P.lift.kind?.07:0,t,.2)}
 // HUD
 if((hudT-=dt)<0){hudT=.1;curRun=sk_||P.st=='crash'||P.st=='gate'?findRun():curRun;const s3=sqrt(P.vx*P.vx+P.vz*P.vz+(P.air||1?P.vy*P.vy:0));$('mph').textContent=ride?0:round(s3*2.237);const sg=$('sign');const L=P.lift&&!sk_?P.lift:null,key=L?'l'+L.id:P.mg?'mog':curRun?curRun.name:'-';if(sg.dataset.k!==key){sg.dataset.k=key;const l=L||(P.mg?byId.yellow:curRun?.lift);$('sgt').textContent=L?L.name+(L.kind?' Chair':L.name=='Rapid Tow'?'':' tow'):P.mg?'Moguls':curRun?curRun.name:'Open slope';sg.style.setProperty('--c',l?l.c:'#f7fafd');sg.style.setProperty('--t',l?l.t:'#14213d');$('sgi').innerHTML=!L&&curRun?icon(P.mg?'di':curRun.d):P.mg&&!L?icon('di'):''}
  $('ride').hidden=!ride;if(ride){const l=P.lift,u=l.kind?(l.off+P.ch*l.gap)%l.P:P.u;$('rt').textContent=`Time ×${max(1,round(ts))}`;$('rb').style.width=clamp(u/l.end*100,0,100)+'%';$('rb').style.background=l.id=='black'?'#fff':l.c}
  if(sk_&&msgT<=0&&sp<9&&P.ghost<=0&&!race.on&&$('rslt').hidden&&hypot(P.x-RC.at(3,0)[0],P.z-RC.at(3,0)[1])<16&&RC.S(P.x,P.z)<5)say('Ski under the Start banner to race',.5);
  if(sk_&&msgT<=0&&sp<9&&P.ghost<=0)for(const l of LIFTS){const d=hypot(P.x-l.lp.x,P.z-l.lp.z);if(d<24)say(`Ski into the ring to ride ${l.name}`,.5)}if(!VR.on)mini()}
 if(race.show>0&&(race.show-=dt)<=0)$('rslt').hidden=true;
 if(msgT>0&&(msgT-=dt)<=0)msgEl.style.opacity=0}
function light(){const f=playing?P:{x:20,y:20,z:10};sun.target.position.set(f.x,f.y,f.z);sun.position.set(f.x,f.y,f.z).addScaledVector(sunD,150);sky.position.copy(cam.position);flM.uniforms.c.value.copy(cam.position)}
function resize(){if(VR.on)return;const w=innerWidth,h=innerHeight;gl.setPixelRatio(PR);gl.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();flM.uniforms.s.value=gl.domElement.height*(pow?1.5:1);halo.material.size=9;if(paused){light();gl.render(scene,cam)}}
addEventListener('resize',resize);
let last=0,slowN=0,frames=0;
function frame(t){const dt=clamp((t-last)/1000,0,.05);const rawD=t-last;last=t;if(VR.on){VR.frame(dt,rawD);return}if(paused||document.hidden)return;
 if(playing){update(dt);camera(dt)}else{clock+=dt;moveLifts(dt);moveNpc(dt);flM.uniforms.t.value=clock;tourCam(dt)}
 light();gl.render(scene,cam);for(const l of LIFTS)l.ring.material.opacity=.55+.4*sin(clock*3/max(1,ts*.4));
 // step quality down on slow devices
 if(++frames>60&&rawD<400){slowN=rawD>27?slowN+1:max(0,slowN-.5);if(slowN>50){slowN=0;if(PR>1){PR=max(1,PR-.35);resize()}else if(sun.castShadow){sun.castShadow=false}}}}

/* ---------- trail map, drawn looking up the hill from the lodge ---------- */
const R2=Math.SQRT1_2,EX=(()=>{let a=1e9,b=-1e9,c=1e9,d=-1e9;for(const p of poly){const u=(-p[0]+p[1])*R2,v=(p[0]+p[1])*R2;a=min(a,u);b=max(b,u);c=min(c,v);d=max(d,v)}return[(a+b)/2,(c+d)/2,max(b-a,d-c)/2+14]})(),MS=EX[2],MC=[(EX[1]-EX[0])*R2,(EX[1]+EX[0])*R2],m2=(x,z,w)=>{x-=MC[0];z-=MC[1];return[w/2+(-x+z)*R2/MS*w/2,w/2-(x+z)*R2/MS*w/2]};
function drawMap(w,full){return cvs(w,w,c=>{const im=c.createImageData(w,w),q=full?2:2,n=V(0,0,0);const L=V(-.55,.62,.1).normalize();for(let j=0;j<w;j+=q)for(let i=0;i<w;i+=q){const a=(i-w/2)/(w/2)*MS*R2,b=(w/2-j)/(w/2)*MS*R2,x=MC[0]-a+b,z=MC[1]+a+b,ins=inPoly(x,z);abs(x)<HALF-8&&abs(z)<HALF-8?gn(x,z,n,3):n.set(0,1,0);let s=clamp(.5+(n.dot(L)-.62)*1.15,0,1);const lo=LOT&&inPoly(x,z,LOT);const R=ins?(lo?175:lerp(120,252,s)):lerp(70,150,s),G=ins?(lo?180:lerp(150,254,s)):lerp(98,172,s),B=ins?(lo?190:lerp(205,255,s)):lerp(105,178,s);for(let f=0;f<q;f++)for(let e=0;e<q;e++){const k=((j+f)*w+i+e)*4;im.data[k]=R;im.data[k+1]=G;im.data[k+2]=B;im.data[k+3]=255}}c.putImageData(im,0,0);
 const k=w/1100,ln=(p,s,lw)=>{c.beginPath();p.forEach((v,i)=>{const o=m2(v[0],v[1],w);c[i?'lineTo':'moveTo'](o[0],o[1])});c.strokeStyle=s;c.lineWidth=lw;c.stroke()};c.lineCap=c.lineJoin='round';
 c.fillStyle='#7fa6c4';for(const p of PONDS){c.beginPath();p.forEach((v,i)=>{const o=m2(v[0],v[1],w);c[i?'lineTo':'moveTo'](o[0],o[1])});c.fill()}
 {for(const j of JUMPS)ln([PK.at(j.s,JU-6),PK.at(j.s,JU+6)],'#2a7fe0',5*k*(full?1:1.6));ln([PK.at(122,PIPE.u),PK.at(256,PIPE.u)],'#8fb4dc',15*k*(full?1:1.4))}
 for(const t of trees){const o=m2(t[0],t[1],w);if(o[0]<-9||o[1]<-9||o[0]>w+9||o[1]>w+9)continue;c.fillStyle=t[2]?'#2f5b41':'#7b7368';c.beginPath();c.arc(o[0],o[1],(t[2]?4.6:3.4)*k*(full?1:1.4),0,7);c.fill()}
 for(const b of boxes.slice(0,7)){const p=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([u,v])=>m2(b.x+b.c*b.a*u-b.s*b.b*v,b.z+b.s*b.a*u+b.c*b.b*v,w));c.fillStyle='#8e2f2a';c.beginPath();p.forEach((o,i)=>c[i?'lineTo':'moveTo'](o[0],o[1]));c.fill()}
 for(const l of LIFTS){ln([l.b,l.t2],'#fff',(l.kind?13:10)*k*(full?1:1.9));ln([l.b,l.t2],l.c,(l.kind?8:5)*k*(full?1:1.9));const o=m2(l.t2[0],l.t2[1],w);c.fillStyle=l.c;c.strokeStyle='#fff';c.lineWidth=3*k;c.beginPath();c.arc(o[0],o[1],10*k*(full?1:1.3),0,7);c.fill();c.stroke()}
 if(full){const lab=(t,x,y,bg,fg,f=27)=>{c.font=`900 ${f*k}px Overpass,Arial`;const tw=c.measureText(t).width+18*k;x=clamp(x,tw/2+6,w-tw/2-6);c.fillStyle='#fff';c.fillRect(x-tw/2-2*k,y-f*.72*k-2*k,tw+4*k,f*1.44*k+4*k);c.fillStyle=bg;c.fillRect(x-tw/2,y-f*.72*k,tw,f*1.44*k);c.fillStyle=fg;c.textAlign='center';c.textBaseline='middle';c.fillText(t,x,y+2*k)};
  const pos={red:[.42,40],black:[.16,0],blue:[.72,0],green:[.4,0],yellow:[.16,0],orange:[.45,0],silver:[.52,0],int1:[.4,0],bunny:[.1,0],rapid:[.5,0]};for(const l of LIFTS){const q=pos[l.id];if(!q)continue;const o=m2(lerp(l.b[0],l.t2[0],q[0]),lerp(l.b[1],l.t2[1],q[0]),w);lab(l.name,o[0]+q[1]*k,o[1],l.c,l.t)}
  {const q=m2(...RC.at(112,-6),w);lab('Slalom',q[0],q[1],'#14213d','#fff',22);const r=m2(...MG.at(74,4),w);lab('Moguls',r[0],r[1],byId.yellow.c,byId.yellow.t,22)}const pq=m2(...PK.at(172,36),w);lab('Terrain Park',pq[0]+6*k,pq[1],'#14213d','#fff',22);const o=m2(wx(330),wz(134),w);lab('Ski Lodge',o[0]-10*k,o[1]+34*k,'#14213d','#fff',22);const r=m2(wx(300),wz(176),w);c.save();c.translate(r[0]+24*k,r[1]);c.rotate(-PI/4);c.fillStyle='#fff';c.font=`700 ${20*k}px Overpass,Arial`;c.fillText('Bauer Rd',0,0);c.restore()}})}
let mapS,mapB;const arrow=(c,w,s)=>{const o=m2(P.x,P.z,w),a=atan2(-sin(P.h)+cos(P.h),sin(P.h)+cos(P.h));c.save();c.translate(o[0],o[1]);c.rotate(a);c.beginPath();c.moveTo(0,-s);c.lineTo(s*.72,s*.8);c.lineTo(0,s*.4);c.lineTo(-s*.72,s*.8);c.closePath();c.fillStyle='#e4572e';c.strokeStyle='#fff';c.lineWidth=s*.22;c.stroke();c.fill();c.restore()};
const marks=(c,w,r)=>{for(const j of CJ){const o=m2(j.x,j.z,w);c.fillStyle='#2a7fe0';c.strokeStyle='#fff';c.lineWidth=r*.25;c.beginPath();c.moveTo(o[0],o[1]-r);c.lineTo(o[0]+r,o[1]+r*.7);c.lineTo(o[0]-r,o[1]+r*.7);c.closePath();c.fill();c.stroke()}};
function mini(){const c=$('mini').getContext('2d');c.drawImage(mapS,0,0);c.fillStyle='#14213d';for(const n of NP){const o=m2(n.x,n.z,336);c.fillRect(o[0]-2,o[1]-2,4,4)}marks(c,336,9);arrow(c,336,17)}
function big(){const c=$('big').getContext('2d');c.drawImage(mapB,0,0);marks(c,1100,17);$('melt').hidden=!CJ.some(j=>j.done);arrow(c,1100,26);$('st').innerHTML=[[round(stat.top*2.237)+' mph','top speed'],[best()?fmt(best().t)+' s':'None yet','best slalom'],[(stat.air||0).toFixed(1)+' s','biggest air']].map(a=>`<div><b>${a[0]}</b><span class="small">${a[1]}</span></div>`).join('')}

/* ---------- interface ---------- */
const picks=[...LIFTS.filter(l=>!l.extra),{id:'park',name:'Terrain Park',c:'#14213d',t:'#fff',d:'pk'},{id:'moguls',name:'Moguls',c:'#14213d',t:'#fff',d:'di'},{id:'slalom',name:'Slalom',c:'#14213d',t:'#fff',d:'sl'}],btns=(id,on)=>{$(id).innerHTML=picks.map(l=>`<button class="run" data-l="${l.id}" style="--c:${l.c};--t:${l.t}">${icon(l.d)}<span>${l.name}</span></button>`).join('');$(id).addEventListener('click',e=>{const b=e.target.closest('[data-l]');if(b)on(b.dataset.l)})};
const mark=()=>document.querySelectorAll('#runs .run').forEach(b=>b.setAttribute('aria-pressed',b.dataset.l==start));
btns('runs',l=>{start=l;mark()});mark();btns('runs2',l=>{go2(l);resume()});
$('stripe').innerHTML=picks.slice(0,9).map(l=>`<i style="background:${l.c}"></i>`).join('');
document.querySelectorAll('[data-tod]').forEach(s=>{s.innerHTML=Object.keys(TOD).map(k=>`<button data-v="${k}">${TOD[k].n}</button>`).join('');s.addEventListener('click',e=>{const v=e.target.dataset.v;if(v){setTod(v);if(paused){light();gl.render(scene,cam)}}})});
document.querySelectorAll('[data-rd]').forEach(s=>{s.innerHTML='<button data-v="ski">Skis</button><button data-v="board">Snowboard</button>';s.addEventListener('click',e=>{const v=e.target.dataset.v;if(v){setRider(v);if(paused){poseAny();light();gl.render(scene,cam)}}})});
const JC=['#d9242b','#1f5fd0','#f5c518','#15803d','#f07f1a','#14213d','#e0559a'],setJ=c=>{jkM.color.set(c);store.set('jk',c);document.querySelectorAll('.sw').forEach(b=>b.setAttribute('aria-pressed',b.dataset.c==c))};
$('jk').innerHTML=JC.map((c,i)=>`<button class="sw" data-c="${c}" style="background:${c}" aria-label="${['Red','Blue','Yellow','Green','Orange','Navy','Pink'][i]} jacket"></button>`).join('');$('jk').addEventListener('click',e=>e.target.dataset.c&&setJ(e.target.dataset.c));
const keys=[['← →','Turn'],['↑','Push off, then tuck for speed'],['↓','Slow down and stop'],['Space','Hop, or pop off a jump'],['In the air','← → helicopter, ↓ backflip, ↑ front flip, Space grab'],['J','Build a jump'],['H','Hike back up to your jump'],['R','Start the slalom race'],['B','Skis or snowboard'],['C','First-person view'],['M','Trail map and menu']].map(k=>`<b>${k[0]}</b><span>${k[1]}</span>`).join('');$('kb').innerHTML=$('kb2').innerHTML=keys;if(TOUCH){$('kb').hidden=true;$('kb2').classList.remove('kb')}
const setF=v=>{v=[0,1,2].includes(v)?v:1;flakes.visible=v>0;pow=v==2?1:0;U.uPow.value=pow;store.set('fl',v);flG.setDrawRange(0,pow?flN*3:flN);flM.uniforms.s.value=gl.domElement.height*(pow?1.5:1);setTod(tod);document.querySelectorAll('[data-fl] button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.v==v))}; // powder day: heavy snow, deep untracked snow everywhere but the pipe and the race course
document.querySelectorAll('[data-fl]').forEach(s=>{s.innerHTML='<button data-v="0">Clear</button><button data-v="1">Snowing</button><button data-v="2">Powder day</button>';s.addEventListener('click',e=>{const v=e.target.dataset.v;if(v){setF(+v);if(paused||!playing){light();gl.render(scene,cam)}}})});
const setS=v=>{snd=v;store.set('snd',v?1:0);$('snd').textContent=v?'Sound on':'Sound off';$('snd').setAttribute('aria-pressed',v);if(mg)mg.gain.value=v?.8:0};
function begin(){if(pow)setTimeout(()=>{if(playing&&!paused)say('Powder day: 14 inches of fresh overnight',3)},3700);audio();playing=true;paused=false;cam.clearViewOffset();$('title').hidden=true;$('hud').hidden=false;go2(start);swipeStart();if(SW.on&&start!='slalom'&&start!='moguls')say('Thumb down anywhere, then slide to turn',3.4);else if(start!='slalom'&&start!='moguls')say(start=='park'?(TOUCH?'In the air, hold a button to flip or spin':'In the air: ← → helicopter, ↓ backflip, ↑ front flip'):TOUCH?'Arrows turn. Stop to build a jump':'Carve with ← →, tuck with ↑',3.4)}
function openMap(){if(!playing||paused)return;paused=true;Object.keys(K).forEach(k=>K[k]=0);big();$('map').hidden=false;$('hud').hidden=true;if(ac)ac.suspend();$('res').focus({preventScroll:true})}
function resume(){$('map').hidden=true;$('hud').hidden=false;paused=false;if(ac)ac.resume();document.activeElement?.blur?.()}
$('go').onclick=begin;$('again').onclick=()=>startRace();$('rsx').onclick=()=>{$('rslt').hidden=true};$('menu').onclick=$('mapb').onclick=openMap;$('res').onclick=resume;$('lodge').onclick=()=>{toLodge();resume()};$('snd').onclick=e=>{setS(!snd);e.currentTarget.blur()};
$('big').addEventListener('click',e=>{const r=$('big').getBoundingClientRect(),x=(e.clientX-r.left)/r.width*1100,y=(e.clientY-r.top)/r.height*1100;let b=null,m=70;for(const l of LIFTS){const A=m2(l.b[0],l.b[1],1100),B=m2(l.t2[0],l.t2[1],1100),d=segD(x,y,A,B);if(d<m){m=d;b=l}}if(b){dropAt(b);resume()}});
const KM={ArrowLeft:'left',KeyA:'left',ArrowRight:'right',KeyD:'right',ArrowUp:'up',KeyW:'up',ArrowDown:'down',KeyS:'down',Space:'jump'};
addEventListener('keydown',e=>{if(arc.on){arc.key(e,1);return}if(e.metaKey||e.ctrlKey||e.altKey)return;if(!playing){if(e.code=='Enter'&&document.activeElement===document.body)begin();return}if(B.on&&buildKey(e))return;if(e.code=='KeyM'||e.code=='Escape'){paused?resume():openMap();e.preventDefault();return}if(paused)return;const k=KM[e.code];if(buildKey(e))return;if(k){e.preventDefault();if(k=='jump'){K.hop=1;if(!e.repeat&&!P.air&&P.st=='ski')K.jump=1}else K[k]=1}if(e.repeat)return;if(e.code=='KeyC'){cmode^=1;camSnap=true}if(e.code=='KeyB')setRider(rider=='ski'?'board':'ski',1);if(e.code=='KeyR')startRace();if(e.code=='KeyN')setS(!snd)});
addEventListener('keyup',e=>{if(arc.on){arc.key(e,0);return}const k=KM[e.code];if(k=='jump')K.hop=0;else if(k)K[k]=0});addEventListener('blur',()=>Object.keys(K).forEach(k=>K[k]=0));
document.querySelectorAll('#touch button').forEach(b=>{const k=b.dataset.k,s=v=>e=>{e.preventDefault();b.classList.toggle('on',!!v);if(k=='jump'){K.hop=v;if(v&&!P.air&&P.st=='ski')K.jump=1}else K[k]=v;if(v)try{b.setPointerCapture(e.pointerId)}catch(x){}};b.addEventListener('pointerdown',s(1));for(const n of['pointerup','pointercancel','lostpointercapture'])b.addEventListener(n,s(0));b.addEventListener('contextmenu',e=>e.preventDefault())});
$('c').addEventListener('pointerdown',e=>{if(SW.on&&e.pointerType!='mouse')return;drag=[e.clientX,e.clientY];try{$('c').setPointerCapture(e.pointerId)}catch(x){}});$('c').addEventListener('pointermove',e=>{if(!drag||!playing)return;oy-=(e.clientX-drag[0])*.006;op=clamp(op+(e.clientY-drag[1])*.004,-.3,1.1);drag=[e.clientX,e.clientY]});for(const n of['pointerup','pointercancel'])$('c').addEventListener(n,()=>drag=null);
document.addEventListener('gesturestart',e=>e.preventDefault());document.addEventListener('visibilitychange',()=>{if(ac&&!paused&&!VR.on)document.hidden?ac.suspend():ac.resume()});

/* ---------- boot ---------- */
function boot(sv){sv=sv||{};resize();setTod(sv.tod||store.get('tod','gold'));setJ(store.get('jk',JC[0]));setRider(store.get('rd','ski'));setF(+store.get('fl','1'));setS(snd);mapS=drawMap(336,false);mapB=drawMap(1100,true);moveLifts(0);moveNpc(0);loadJ();$('load').remove();
 if(sv.on){playing=true;$('hud').hidden=false;place(sv.x,sv.z,sv.h);Object.assign(stat,sv.stat);openMap()}else $('title').hidden=false;light();last=performance.now();gl.setAnimationLoop(frame)} // three.js runs the loop, so it can switch to the headset's clock
const hot=window.claude?.hot;try{hot?.snapshot?.(()=>({on:playing,x:P.x,z:P.z,h:P.h,tod,stat}))}catch(e){}
window.SKI={mogul,rhy,YF,dropMog,RC,MG,race,startRace,raceStep,P,PK,dropPark,setRider,pose:poseAny,ps,K,LIFTS,runs,byId,update,camera,light,gl,scene,cam,dropAt,toLodge,setTod,begin,stat,gh,place,tourCam,resize,get ts(){return ts},stop(){paused=true},snap(){camSnap=true},render(){light();gl.render(scene,cam)}};
const fontsReady=Promise.race([Promise.all([document.fonts?.load('900 40px Overpass'),document.fonts?.load('700 20px Overpass')]).catch(()=>0),new Promise(r=>setTimeout(r,1500))]);
fontsReady.then(()=>{for(const o of scene.children)if(o.isGroup)o.traverse(q=>{if(q.userData.sg){const m=q.material;m.map=m.emissiveMap=q.userData.sg()}});hot?.ready?hot.ready(boot):boot(hot?.data)});
