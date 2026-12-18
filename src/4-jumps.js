/* ---------- build your own jumps: shovel, friends, and the ski patrol ---------- */
const LIMIT=1.524,HMAX=9.144,ETA=9; // metres: five feet is the patrol's limit; seconds until the patrol arrives
const B={on:0,j:null,dig:0,fr:0,pack:0,packT:0,warn:0,last:null,ph:0},ft=h=>(h*3.281).toFixed(1);
const wGeo=merge([[box(.38,.52,.27),0xffffff,T(0,1.08,.1,0,.3)],[new THREE.SphereGeometry(.15,12,9),0x22262e,T(0,1.48,.22)],[box(.2,.08,.06),0xf0a030,T(0,1.47,.36)],[new THREE.SphereGeometry(.1,8,6),0xe0a77c,T(0,1.42,.29)],...[-1,1].flatMap(s=>[[box(.16,.46,.18),0x252b38,T(s*.13,.68,.04,0,-.15)],[box(.14,.42,.15),0x252b38,T(s*.13,.3,.03,0,.12)],[box(.14,.18,.3),0x15171b,T(s*.13,.1,.05)],[box(.1,.1,.5),0xffffff,T(s*.24,1.05,.34,s*-.35,.45)]])]);
const skiG=merge([-1,1].map(s=>[box(.09,.03,1.65),0xd8dde3,T(s*.13,.02,.05)])),shG=merge([[cyl(.02,.02,1.15,6),0xb98b52,T(0,0,0,0,PI/2)],[box(.3,.03,.36),0x2f7fd6,T(0,-.02,.74,0,-.12)],[box(.16,.035,.035),0x2b2f38,T(0,0,-.58)]]);
const worker=c=>{const G=new THREE.Group(),m=new THREE.MeshLambertMaterial({vertexColors:true,color:c}),b=new THREE.Mesh(wGeo,m),s=new THREE.Mesh(skiG,VC),sh=new THREE.Mesh(shG,VC);b.castShadow=sh.castShadow=true;G.add(b,s,sh);sh.position.set(0,.85,.6);G.visible=false;scene.add(G);return{G,b,s,sh,t:0,st:'',x:0,z:0,h:0,hop:0}};
const FR=[0x2f7fe8,0x23a05a,0xf08a24].map(worker),PT=worker(0xe02a2a);{const v=new THREE.Mesh(merge([[box(.4,.1,.3),0xf4c430,T(0,1.1,.1,0,.3)],[box(.4,.06,.3),0xf4c430,T(0,.94,.06,0,.3)]]),VC);PT.G.add(v);PT.G.scale.setScalar(1.12)}
const shov=new THREE.Mesh(shG,VC);shov.castShadow=true;shov.visible=false;body.add(shov);
const seat3=(w,x,z,h,up=0)=>{w.x=x;w.z=z;w.h=h;gn(x,z,nv);qa.setFromUnitVectors(UP,nv);qb.setFromAxisAngle(UP,h);w.G.position.set(x,gh(x,z)+up,z);w.G.quaternion.copy(qa).multiply(qb);w.G.visible=true};

/* speech bubbles */
const bubs=[];function bubble(w,t,d=2.2){bubs.forEach(b=>{if(b.w===w)b.t=0});const e=document.createElement('div');e.className='bub';e.textContent=t;$('hud').appendChild(e);bubs.push({w,e,t:d})}
function bubT(dt){for(const b of bubs){b.t-=dt;va.set(0,2.15,0).applyMatrix4(b.w.G.matrixWorld).project(cam);const on=b.t>0&&b.w.G.visible&&va.z<1&&abs(va.x)<1.15;b.e.style.opacity=on?1:0;if(on){b.e.style.left=clamp((va.x+1)/2*innerWidth,90,innerWidth-90)+'px';b.e.style.top=max(120,(1-va.y)/2*innerHeight)+'px'}if(b.t<=-.3)b.e.remove()}for(let i=bubs.length;i--;)if(bubs[i].t<=-.3)bubs.splice(i,1)}

/* the snow itself */
function shape(j){j.k=3+1.9*j.h;const n=15,m=34,p=[],no=[],ix=[];for(let i=0;i<=m;i++)for(let q=0;q<=n;q++){const f=i/m,s=f<.86?lerp(-j.k-.5,-.001,f/.86):lerp(.001,1.15,(f-.86)/.14),u=lerp(-jw(j.h)-.2,jw(j.h)+.2,q/n),x=j.x+j.dx*s-j.dz*u,z=j.z+j.dz*s+j.dx*u;p.push(x,gh(x,z)+.03,z);gn(x,z,nv);no.push(nv.x,nv.y,nv.z);if(i&&q){const w=n+1,k=i*w+q;ix.push(k-w-1,k-w,k-1,k-w,k,k-1)}}
 if(!j.m){j.m=new THREE.Mesh(new THREE.BufferGeometry(),snowMat);j.m.castShadow=j.m.receiveShadow=true;j.m.frustumCulled=false;scene.add(j.m)}const g=j.m.geometry;g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(no,3));g.setIndex(ix);
 if(j.done&&!j.lip){const v=[];for(let i=0;i<8;i++){const c=(o,q)=>{const u=lerp(-1.35,1.35,q/8)*jw(j.h)/2.1,x=j.x+j.dx*o-j.dz*u,z=j.z+j.dz*o+j.dx*u;return[x,gh(x,z)+.06,z]},a=c(-.32,i),b=c(-.32,i+1),d=c(-.06,i),e=c(-.06,i+1);v.push(...a,...b,...d,...b,...e,...d)}const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.Float32BufferAttribute(v,3));j.lip=new THREE.Mesh(G,new THREE.MeshBasicMaterial({color:0x2a7fe0,side:THREE.DoubleSide}));scene.add(j.lip)}}
function melt(j){for(const m of[j.m,j.lip])if(m){scene.remove(m);m.geometry.dispose()}const i=CJ.indexOf(j);if(i>=0)CJ.splice(i,1);if(B.last===j)B.last=null;saveJ()}
const saveJ=()=>store.set('jumps',JSON.stringify(CJ.filter(j=>j.done).map(j=>[j.x,j.z,j.dx,j.dz,j.h].map(v=>round(v*1000)/1000))));
function loadJ(){try{for(const a of JSON.parse(store.get('jumps','[]')).slice(-6)){if(!a.every(Number.isFinite)||a[4]>HMAX+.1)continue;const j={x:a[0],z:a[1],dx:a[2],dz:a[3],h:a[4],k:3+1.9*a[4],done:1};CJ.push(j);shape(j)}}catch(e){}}

/* where a jump can go */
function badSpot(x,z,dx,dz){const at=(s,u=0)=>[x+dx*s-dz*u,z+dz*s+dx*u];
 for(const s of[-10,-4,0,8,16])if(!inPoly(...at(s)))return'Too close to the edge';
 for(const s of[-9,-4,0,6,14]){const p=at(s);if(liftD(...p)<6)return'Too close to the lift';if(inPark(...p))return'The park has its own jumps';if(inMog(...p))return'Not in the moguls';const rs=RC.S(...p),ru=RC.U(...p);if(rs>-6&&rs<134&&abs(ru)<15)return'Not on the race course';
  for(const b of boxes)if(hypot(p[0]-b.x,p[1]-b.z)<max(b.a,b.b)+5)return'Too close to a building';for(const[k,L]of grid)for(const c of L)if(abs(c.x-p[0])<4&&abs(c.z-p[1])<4&&hypot(c.x-p[0],c.z-p[1])<3.2)return'Something is in the way'}
 for(const l of LIFTS)if(hypot(x-l.lp.x,z-l.lp.z)<16)return'Too close to the lift line';
 for(const j of CJ)if(hypot(x-j.x,z-j.z)<12)return'There is already a jump here';
 const a=at(2),b=at(20);if(gh(...a)-gh(...b)<1.5)return'Point downhill on a steeper spot';return''}
function startBuild(){if(P.st!='ski'||P.air||B.on)return;if(hypot(P.vx,P.vz)>9){say('Slow down first, then build',1.4);return}
 const dx=sin(P.h),dz=cos(P.h),x=P.x+dx*6,z=P.z+dz*6,bad=badSpot(x,z,dx,dz);if(bad){say(bad,1.8);return}
 const done=CJ.filter(j=>j.done);if(done.length>=6)melt(done[0]);endRace();
 const j={x,z,dx,dz,h:.12,k:3.2,done:0};CJ.push(j);Object.assign(B,{on:1,j,dig:0,fr:0,pack:0,warn:0,ph:0,hold:0});P.st='build';P.vx=P.vy=P.vz=0;tkl=null;stand();shape(j);say(TOUCH?'Hold Shovel to build':'Hold Space to shovel',2.6);B.side=1;thump(200,.2)}
const stand=()=>{const j=B.j,W=jw(j.h)+.8,x=j.x-j.dx*1.6+j.dz*W,z=j.z-j.dz*1.6-j.dx*W;P.x=x;P.z=z;P.y=gh(x,z);P.h=atan2(j.x-j.dx*1.6-x,j.z-j.dz*1.6-z);gn(x,z,P.n)};
function callFriends(){if(!B.on||B.fr)return;B.fr=.01;tone2(880,.12);setTimeout(()=>tone2(1320,.25),140);say('Friends are on the way!',1.6);FR.forEach((w,i)=>{w.st='in';w.t=-i*.25;w.b.material.color.set([0x2f7fe8,0x23a05a,0xf08a24][i])})}
const tone2=(f,d)=>{if(!ac||!snd)return;const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime;o.type='sine';o.frequency.setValueAtTime(f,t);o.frequency.linearRampToValueAtTime(f*1.12,t+d);g.gain.setValueAtTime(.12,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(mg);o.start();o.stop(t+d+.02)};
const whistle=()=>{for(let i=0;i<3;i++)setTimeout(()=>tone2(2300+i*60,.16),i*190)};
function packIt(){if(!B.on||B.pack||B.smash)return;if(B.j.h<.45){say('Shovel some more snow first',1.4);return}B.pack=.001;B.packT=B.fr>=1?1.1:B.j.h>LIMIT?30:1.4;say(B.j.h>LIMIT&&B.fr<1?'Too much snow to pack alone!':'Packing it down…',1.6)}
function cancelB(){if(!B.on||B.smash)return;const j=B.j;puffJ(j,30);leaveB();melt(j);if(PT.st=='in'){PT.st='out';PT.t=0}say('Knocked it down',1.3)}
function leaveB(){B.on=0;P.st='ski';P.ghost=1;P.vx=P.vz=P.vy=0;P.h=atan2(B.j.dx,B.j.dz);B.hold=0;shov.visible=false}
const puffJ=(j,n)=>{for(let i=0;i<n;i++)spray(j.x-j.dx*rnd()*j.k+(rnd()-.5)*2,gh(j.x,j.z)*.5+gh(j.x-j.dx*j.k*.6,j.z-j.dz*j.k*.6)*.5+rnd(),j.z-j.dz*rnd()*j.k+(rnd()-.5)*2,(rnd()-.5)*4,1.5+rnd()*2,(rnd()-.5)*4,1.4)};
function finishJ(){const j=B.j,big=j.h>LIMIT;j.done=1;shape(j);saveJ();B.last=j;leaveB();B.cheer=1;tone2(660,.12);setTimeout(()=>tone2(990,.3),120);if(B.fr)bubble(FR[0],big?'That thing is HUGE!':'Nice one! You first!',3);
 say(`${ft(j.h)} ft jump  ·  ${big?'the patrol was too late':'ready to ride'}`,2.6);hike()}
// back up the hill for a run at your jump
function runIn(j){let best=null;const far=64+16*max(0,j.h-LIMIT*2.1);for(let s=14;s<=far;s+=2){const x=j.x-j.dx*s,z=j.z-j.dz*s;if(!inPoly(x,z)||gh(x,z)<gh(x+j.dx*2,z+j.dz*2)+.05&&s>24)break;if(![...(grid.get(gk(x,z))||[])].some(c=>hypot(c.x-x,c.z-z)<1.6))best=[x,z]}return best}
function hike(){const j=B.last;if(!j||(P.st!='ski'&&P.st!='crash'))return;const p=runIn(j);if(!p)return;const f=$('fade');f.style.opacity=.9;setTimeout(()=>f.style.opacity=0,240);place(p[0],p[1],atan2(j.x-p[0],j.z-p[1]),3+2.2*max(0,j.h-LIMIT*2.1))}

function buildT(dt){if(P.st!='build'&&B.on){B.on=0;shov.visible=false;if(!B.j.done)melt(B.j)}
 const j=B.j;B.tm=(B.tm||0)+dt;
 if(B.on){const dig=!B.pack&&!B.smash&&(K.hop||B.hold)&&j.h<HMAX,crew=B.fr>=1;
  B.dig+=((dig||B.pack?1:0)-B.dig)*min(1,dt*9);if(dig||B.pack)B.ph+=dt*(B.pack?14:8.5);
  if(dig){const was=j.h;j.h=min(HMAX,j.h+dt*(crew?.62+.1*j.h:.2));B.re=(B.re||0)+dt;if(B.re>.07){B.re=0;shape(j)}if(rnd()<dt*(crew?40:15))spray(j.x-j.dx*rnd()*2,gh(j.x-j.dx*.6,j.z-j.dz*.6)+.2,j.z-j.dz*rnd()*2,(rnd()-.5)*1.6,1.4,(rnd()-.5)*1.6,.8);if(sin(B.ph)<0&&B.s1>=0)thump(130+rnd()*50,.13);B.s1=sin(B.ph);
   if(was<=LIMIT&&j.h>LIMIT&&!B.warn){B.warn=1;whistle();Object.assign(PT,{st:'in',t:0,eta:ETA,j});say(crew?'Over 5 ft! Patrol is coming. Finish it fast!':'Over 5 ft! Patrol is coming. Call your friends!',3)}}
  if(B.pack){B.pack+=dt;if(B.pack>=B.packT||(crew&&B.packT>2&&(B.packT=B.pack+1.1,0)))finishJ()}
  if(B.on)stand();
 }
 // friends
 FR.forEach((w,i)=>{if(!w.st)return;w.t+=dt;const q=w.j=B.on?B.j:w.j||B.last;if(!q){w.st='';w.G.visible=false;return}const a=[[-1.2,2.7],[-3.6,-2.7],[-.4,-2.9]][i],gw=jw(q.h)-2.1,tx=q.x+q.dx*a[0]-q.dz*(a[1]+Math.sign(a[1])*gw),tz=q.z+q.dz*a[0]+q.dx*a[1],hd=atan2(q.x-q.dx*1.6-tx,q.z-q.dz*1.6-tz);
  if(w.st=='in'){const f=clamp(w.t/2,0,1),e=f*f*(3-2*f),s=34*(1-e),sw=sin(w.t*5+i)*2*(1-e),ux=-q.dz,uz=q.dx,x=tx-q.dx*s+ux*(sw+(i-1)*3*(1-e)),z=tz-q.dz*s+uz*(sw+(i-1)*3*(1-e));seat3(w,x,z,f<.93?atan2(q.dx,q.dz)+cos(w.t*5+i)*.4:hd);w.sh.visible=false;w.s.visible=true;if(f<1&&rnd()<.5)spray(x,gh(x,z)+.05,z,0,.6,0,.5);if(f>=1){w.st='dig';if(i==0){B.fr=1;bubble(w,'Let\'s do this!',1.6)}}}
  else if(w.st=='dig'){const go=B.on&&(B.pack||((K.hop||B.hold)&&B.j.h<HMAX));w.ph=(w.ph||i)+dt*(go?10:2);seat3(w,tx,tz,hd);w.sh.visible=true;w.sh.position.set(0,.8+(go?.22*sin(w.ph):0),.55);w.sh.rotation.x=go?.35+.5*sin(w.ph+.8):.9;w.b.rotation.x=go?.18+.14*sin(w.ph):0;if(!B.on){w.st='watch';w.t=0;w.j=q}}
  else if(w.st=='watch'){const a2=[[4,5.2],[7,-5.2],[8,5.4]][i],x=q.x+q.dx*a2[0]-q.dz*(a2[1]+Math.sign(a2[1])*gw),z=q.z+q.dz*a2[0]+q.dx*a2[1],f=sm(0,1.4,w.t);w.sh.visible=false;w.b.rotation.x=0;w.hop=max(0,w.hop-dt);const look=atan2(P.x-x,P.z-z);seat3(w,lerp(tx,x,f),lerp(tz,z,f),f<1?atan2(q.dx,q.dz):look,w.hop>0?abs(sin(w.hop*9))*.35:0);if(CJ.indexOf(q)<0||hypot(P.x-x,P.z-z)>220){w.st='';w.G.visible=false}}});
 // ski patrol
 if(PT.st){PT.t+=dt;const q=PT.j,ux=-q.dz,uz=q.dx,tx=q.x-q.dx*(q.k*.5)+ux*(jw(q.h)+1.1),tz=q.z-q.dz*(q.k*.5)+uz*(jw(q.h)+1.1),hd=atan2(q.x-q.dx*1.5-tx,q.z-q.dz*1.5-tz);PT.sh.visible=PT.st=='smash';PT.b.rotation.x=0;
  if(PT.st=='in'){const f=clamp(PT.t/PT.eta,0,1),s=75*(1-f),w=sin(PT.t*2.6)*4*(1-f);let x=tx-q.dx*s+ux*w,z=tz-q.dz*s+uz*w;if(!inPoly(x,z)){x=tx-q.dx*min(s,14);z=tz-q.dz*min(s,14)}seat3(PT,x,z,f<.97?atan2(q.dx,q.dz)+cos(PT.t*2.6)*.5:hd);if(f<1&&rnd()<.6)spray(x,gh(x,z)+.05,z,0,.7,0,.6);if(PT.t>2&&!PT.y1){PT.y1=1;bubble(PT,'HEY! You kids!',2.2);whistle()}
   if(f>=1){PT.y1=0;PT.t=0;if(q.done){PT.st='nod';bubble(PT,'…How did you build that so fast?',3);tone2(300,.4)}else{PT.st='yell';B.smash=1;B.pack=0;bubble(PT,`${ft(q.h)} FEET?! Are you NUTS?!`,2.4);shake=1;whistle();thump(70,.5)}}}
  else if(PT.st=='yell'){seat3(PT,tx,tz,hd,abs(sin(PT.t*11))*.08);PT.b.rotation.x=.18+.1*sin(PT.t*16);if(PT.t>2){PT.st='smash';PT.t=0;PT.n=0}}
  else if(PT.st=='smash'){seat3(PT,tx,tz,hd);const c=(PT.t*2.1)%1,a=c<.6?-1.5*sm(0,.6,c):lerp(-1.5,.9,(c-.6)/.4);PT.sh.position.set(0,1.1-a*.2,.6);PT.sh.rotation.x=a;PT.b.rotation.x=a*.16;const n=floor(PT.t*2.1+.02);if(n>PT.n){PT.n=n;q.h=max(.05,q.h*.45);shape(q);puffJ(q,34);thump(90,.7)}if(PT.t>2){bubble(PT,'Five feet, MAX. Got it?',3);PT.st='nod';PT.t=0;melt(q);if(B.on){B.smash=0;leaveB()}B.smash=0;if(B.fr)bubble(FR[1],'Aw, man!',2);FR.forEach(w=>{if(w.st)w.st='bye';w.t=0});say('Smashed by the ski patrol',2.4)}}
  else if(PT.st=='nod'){seat3(PT,tx,tz,atan2(P.x-tx,P.z-tz));PT.b.rotation.x=.08*sin(PT.t*5);if(PT.t>3){PT.st='out';PT.t=0}}
  else if(PT.st=='out'){const s=PT.t*PT.t*2.4,w=sin(PT.t*2.2)*2.5;const x=(PT.ox??PT.x)+q.dx*s+ux*w*min(1,PT.t),z=(PT.oz??PT.z)+q.dz*s+uz*w*min(1,PT.t);if(PT.ox===undefined){PT.ox=PT.x;PT.oz=PT.z}seat3(PT,x,z,atan2(q.dx,q.dz)+cos(PT.t*2.2)*.4);if(PT.t>6||!inPoly(x,z)){PT.st='';PT.G.visible=false;PT.ox=PT.oz=undefined}}}
 FR.forEach(w=>{if(w.st=='bye'){const q=w.j,s=w.t*w.t*2.2;seat3(w,w.x+q.dx*dt*w.t*4,w.z+q.dz*dt*w.t*4,atan2(q.dx,q.dz));if(w.t>5||!inPoly(w.x,w.z)){w.st='';w.G.visible=false}}});
 ps.dig=(ps.dig||0)+((B.on?1:0)-(ps.dig||0))*min(1,dt*8);shov.visible=B.on===1;bubT(dt);acts()}
// friends go wild when you land something off a jump you built
function landedTrick(name,t){if(!FR.some(w=>w.st=='watch'))return;FR.forEach(w=>w.hop=1.6);if(name||t>1)bubble(FR[(rnd()*3)|0],['YEAH!!','That was sick!','Do it again!','No way!!'][(rnd()*4)|0],2)}

/* context buttons: what you can do right now */
// on a phone the buttons say what they do in the air
let padK=-1;const padT=()=>{const a=P.air&&P.st=='ski'&&P.t>.04?1:0;if(a===padK)return;padK=a;for(const[k,g,s]of[['down','Slow','Back flip'],['up','Go','Front flip'],['jump','Hop','Grab']]){const b=document.querySelector(`#touch [data-k=${k}]`);b.textContent=a?s:g;b.classList.toggle('air',!!a)}};
let actK='',stopd=false,slowd=false;function acts(){if(TOUCH)padT();let L=[];const sp=hypot(P.vx,P.vz);
 // stay out of the way while skiing: show up near a standstill, and don't flicker if you creep a little
 stopd=sp<(stopd?2.2:.9);slowd=sp<(slowd?4.5:2.5);if(B.on){if(!B.smash&&!B.pack)L=[['dig','Shovel','Space'],...(B.fr?[]:[['friends','Call friends','F']]),['done','Done','Enter'],['cancel','Knock it down','Esc']]}
 else if((P.st=='ski'||P.st=='crash')&&!P.air&&!race.on&&P.ghost<2&&$('rslt').hidden){if(stopd&&P.st=='ski'&&!LIFTS.some(l=>hypot(P.x-l.lp.x,P.z-l.lp.z)<14))L.push(['build','Build a jump','J']);if(B.last&&(slowd||P.st=='crash')&&hypot(P.x-B.last.x,P.z-B.last.z)<190&&((P.x-B.last.x)*B.last.dx+(P.z-B.last.z)*B.last.dz)>4)L.push(['hike','Hike back up','H'])}
 const k=L.map(a=>a[0]).join();if(k!==actK){actK=k;$('act').innerHTML=L.map(a=>`<button data-b="${a[0]}"${a[0]=='dig'?' class="pri"':''}>${a[1]}${TOUCH?'':` <kbd>${a[2]}</kbd>`}</button>`).join('')}
 const m=$('siz');m.hidden=!B.on;if(B.on){const h=B.j.h,c=h>LIMIT?'#ff5a3c':h>1.1?'#ffd84a':'#7be08a';$('szt').textContent=B.pack?'Packing…':`${ft(h)} ft${h>LIMIT?'  ·  too big!':''}`;$('szb').style.width=h/HMAX*100+'%';$('szb').style.background=c;$('szp').textContent=PT.st=='in'&&!B.smash?`Patrol in ${max(0,ceil(PT.eta-PT.t))} s`:'Patrol limit: 5 ft'}}
const ceil=Math.ceil;
$('act').addEventListener('pointerdown',e=>{const b=e.target.closest('[data-b]');if(b&&b.dataset.b=='dig'){e.preventDefault();B.hold=1;try{$('act').setPointerCapture(e.pointerId)}catch(x){}}});for(const n of['pointerup','pointercancel','lostpointercapture'])$('act').addEventListener(n,()=>B.hold=0);
const ACT={build:startBuild,friends:callFriends,done:packIt,cancel:cancelB,hike};$('act').addEventListener('click',e=>{const b=e.target.closest('[data-b]');if(b&&ACT[b.dataset.b]){ACT[b.dataset.b]();b.blur()}});$('act').addEventListener('contextmenu',e=>e.preventDefault());
function buildKey(e){const c=e.code;if(B.on){const f={KeyF:callFriends,Enter:packIt,Escape:cancelB,Backspace:cancelB}[c];if(f){e.preventDefault();if(!e.repeat)f();return true}return false}if(e.repeat)return false;if(c=='KeyJ'){startBuild();return true}if(c=='KeyH'){hike();return true}return false}
function buildCam(dt){const j=B.j,k=1-exp(-dt*3.2),a=B.tm*.06,s=7.6+sin(a)*1.2;cv.set(j.x-j.dx*(6.5+j.h)+j.dz*s,0,j.z-j.dz*(6.5+j.h)-j.dx*s);cv.y=max(gh(cv.x,cv.z)+1.4,gh(j.x,j.z)+2.1);tv.set(j.x-j.dx*1.5,gh(j.x-j.dx*3,j.z-j.dz*3)+.6+j.h*.3,j.z-j.dz*1.5);cp.lerp(cv,k);ct.lerp(tv,k);const g=gh(cp.x,cp.z)+.8;if(cp.y<g)cp.y=g;body.visible=true;cam.position.copy(cp);cam.lookAt(ct);fov+=((cam.aspect<1?72:56)-fov)*k;cam.fov=fov;cam.updateProjectionMatrix();cyaw=P.h}
$('melt').onclick=()=>{[...CJ].forEach(j=>j.done&&melt(j));big();say('All your jumps are cleared',1.5)};
Object.assign(window.SKI,{B,CJ,FR,PT,startBuild,callFriends,packIt,cancelB,hike,badSpot,loadJ});
