/* ---------- signs ---------- */
const DI={ci:'<circle cx="10" cy="10" r="9"/>',sq:'<path d="M1.5 1.5h17v17h-17z"/>',di:'<path d="M10 0l9 10-9 10L1 10z"/>',dd:'<path d="M10 0l9 10-9 10L1 10zM30 0l9 10-9 10-9-10z"/>',sl:'<path d="M6 1h11l-3 4 3 4H8.500v10H6zM24 1h11l-3 4 3 4h-8.500v10H24z"/>',pk:'<path d="M9 3h22a7 7 0 0 1 0 14H9a7 7 0 0 1 0-14z"/>'},DC={ci:'#12a150',sq:'#1769d1',di:'#14161a',dd:'#14161a',pk:'#ff8a1f',sl:'#d9242b'};
const wideI=d=>d=='dd'||d=='pk'||d=='sl';
const icon=d=>`<svg viewBox="0 0 ${wideI(d)?40:20} 20" fill="${DC[d]}" stroke="#fff" stroke-width="1.6" aria-hidden="true">${DI[d]}</svg>`;
const signTex=(txt,c,t,d)=>tex(cvs(512,160,(g,w,h)=>{g.fillStyle='#fff';g.fillRect(0,0,w,h);g.fillStyle=c;g.fillRect(9,9,w-18,h-18);g.fillStyle=t;let f=92;g.font=`900 ${f}px Overpass,Arial`;const room=d?350:450;while(g.measureText(txt).width>room)g.font=`900 ${f-=4}px Overpass,Arial`;g.textAlign='center';g.textBaseline='middle';g.fillText(txt,d?300:256,h/2+7);
 if(d){g.save();g.translate(wideI(d)?22:38,h/2-34);g.scale(3.4,3.4);g.fillStyle=DC[d];g.strokeStyle='#fff';g.lineWidth=1.8;const p=new Path2D(d=='ci'?'M10 1a9 9 0 1 0 .01 0z':DI[d].match(/d="([^"]+)/)[1]);if(wideI(d))g.scale(.66,.66);g.fill(p);g.stroke(p);g.restore()}}));
const postG=cyl(.06,.06,2.6,6);
function sign(x,z,face,txt,c,t,d,w=2.6,y=1.9){const m=new THREE.MeshLambertMaterial({map:signTex(txt,c,t,d),emissive:0xffffff,emissiveIntensity:.12});m.emissiveMap=m.map;const b=new THREE.Mesh(new THREE.PlaneGeometry(w,w*160/512),m),g=gh(x,z);const back=new THREE.Mesh(b.geometry,m);
 const G=new THREE.Group();b.position.z=.07;b.userData.sg=()=>signTex(txt,c,t,d);back.rotation.y=PI;back.position.z=-.07;G.add(b,back);G.position.set(x,g+y+w*.16,z);G.rotation.y=face;b.castShadow=true;scene.add(G);for(const s of[-1,1]){const p=new THREE.Mesh(postG,VCwood);p.position.set(s*w*.36,-y*.5-w*.1,-.02);p.scale.y=(y+w*.2)/2.6*1.1;G.add(p)}return G}
const VCwood=new THREE.MeshLambertMaterial({color:0x6b4a30});

/* ---------- buildings ---------- */
const glow=new THREE.MeshBasicMaterial({color:0xffd58a}),glass=new THREE.MeshLambertMaterial({color:0x33445c,emissive:0xffc46b,emissiveIntensity:0});
function house(px,pz,ang,L,W,H,wall,o={}){const x=wx(px),z=wz(pz),g=gh(x,z),c=cos(ang),s=sin(ang),rh=o.rh||W*.28,m=T(x,g,z,-ang),P=[];
 P.push([box(L,H+4,W),wall,T(0,H/2-2,0)]);
 const pr=(l,w,h,y)=>{const a=w/2,b=l/2,v=[-b,0,-a,-b,0,a,-b,h,0,b,0,a,b,0,-a,b,h,0,-b,0,a,b,0,a,b,h,0,-b,0,a,b,h,0,-b,h,0,b,0,-a,-b,0,-a,-b,h,0,b,0,-a,-b,h,0,b,h,0,-b,0,-a,b,0,-a,b,0,a,-b,0,-a,b,0,a,-b,0,a],q=new THREE.BufferGeometry();q.setAttribute('position',new THREE.Float32BufferAttribute(v,3));q.computeVertexNormals();q.translate(0,y,0);return q};
 P.push([pr(L+.6,W+1.6,rh,H-.1),0x4b3a34],[pr(L+.5,W+1.3,rh,H+.28),0xf4f8fd]);
 for(const e of[-1,1])P.push([box(L+.2,.25,.15),0xeef3f8,T(0,H*.94,e*(W/2+.05))]);
 const geo=merge(P);geo.applyMatrix4(m);mesh(geo);const wg=[],n=floor(L/3.6);if(!o.nowin)for(let i=0;i<n;i++)for(const e of[-1,1])for(let f=0;f<(H>5?2:1);f++)wg.push([box(1.7,1.35,.1),0,T((i-(n-1)/2)*3.6,1.9+f*2.9,e*(W/2+.03))]);
 if(wg.length){const w=merge(wg);w.applyMatrix4(m);mesh(w,glass,false,false)}
 boxes.push({x,z,c,s,a:L/2+.5,b:W/2+.5});return{x,z,g,m}}
const RED=0x8e2f2a;
const ang=atan2(-22,15); // lodge runs along the bottom of the hill
house(321.5,147,-.5,22,13,4.4,RED);house(328,139.5,ang,40,15,6.4,RED);house(336,127.8,ang,42,14,4.8,0x9a3a30);house(348,116.6,atan2(-9,14),44,11,4.2,RED);house(358,107.8,.3,9,8,3,0x7b5a3c);house(384,96.6,.16,54,26,6.5,0x9a8a74,{nowin:1,rh:4.5});
const LODGE={x:wx(335.4),z:wz(136.4),a:-ang,fx:sin(-ang),fz:cos(-ang)};
{ // glass-fronted A-frame on the hill side of the lodge
 const{x,z,a}=LODGE,g=gh(x,z),P=[],v=(p)=>V(...p);const tri=(p,c)=>{const q=new THREE.BufferGeometry();q.setAttribute('position',new THREE.Float32BufferAttribute(p.flat(),3));q.computeVertexNormals();P.push([q,c])};
 const W=7,H=11,Q=6;tri([[-W,-1,-Q],[-W,-1,Q],[0,H,Q],[-W,-1,-Q],[0,H,Q],[0,H,-Q]],0xf4f8fd);tri([[W,-1,Q],[W,-1,-Q],[0,H,-Q],[W,-1,Q],[0,H,-Q],[0,H,Q]],0xf4f8fd);
 P.push(bar(v([-W,-1,Q]),v([0,H+.2,Q]),.28,0x5a3b28),bar(v([W,-1,Q]),v([0,H+.2,Q]),.28,0x5a3b28));for(const k of[-3,0,3])P.push(bar(v([k,0,Q-.2]),v([k,H*(1-abs(k)/W),Q-.2]),.12,0x5a3b28));P.push(bar(v([-4.4,3.4,Q-.2]),v([4.4,3.4,Q-.2]),.12,0x5a3b28));
 const dy=gh(x+LODGE.fx*6.6,z+LODGE.fz*6.6)-g;for(const e of[-1,1])P.push([box(1.25,2.5,.16),0x7a3b22,T(e*.66,1.2+dy,Q+.05)],[box(.7,.9,.2),0xffcf7a,T(e*.66,1.7+dy,Q+.05)],[box(.08,.34,.28),0xd8dde3,T(e*.16,1.1+dy,Q+.08)]);P.push([box(3.1,.22,.5),0x5a3b28,T(0,2.6+dy,Q+.1)]);
 const m=T(x,g,z,a),me=merge(P);me.applyMatrix4(m);mesh(me);const w=new THREE.BufferGeometry();w.setAttribute('position',new THREE.Float32BufferAttribute([-W+.5,-.6,Q-.4,W-.5,-.6,Q-.4,0,H-.7,Q-.4],3));w.computeVertexNormals();w.applyMatrix4(m);mesh(w,glass,false,false);boxes.push({x,z,c:cos(ang),s:sin(ang),a:W,b:Q+.5});
 {const t=tex(cvs(256,72,q=>{q.fillStyle='#1a0b2a';q.fillRect(0,0,256,72);q.font='900 44px Overpass,Arial';q.textAlign='center';q.textBaseline='middle';q.shadowColor='#ff2f9a';q.shadowBlur=14;q.fillStyle='#ff8ac6';for(let i=0;i<3;i++)q.fillText('ARCADE',128,40)})),n=new THREE.Mesh(new THREE.PlaneGeometry(1.9,.53),new THREE.MeshBasicMaterial({map:t}));n.position.copy(V(0,3.25+dy,Q+.12).applyMatrix4(m));n.rotation.y=a;scene.add(n)}
 const f=V(sin(a),0,cos(a));sign(x+f.x*9+cos(a)*7.5,z+f.z*9-sin(a)*7.5,a,'Ski Lodge','#14213d','#fff',null,3.4,2.1);}
sign(wx(361.5),wz(106),1.2,'Ski Patrol','#d9242b','#fff',null,2.8,2);sign(wx(327),wz(152),.6,'Bunny Hill',byId.bunny.c,byId.bunny.t,'ci',2.6,1.6);

/* cars and school buses */
{const cars=[],C=[0xb3202a,0x27519b,0xe8e9eb,0x33373d,0x8d949c,0x2d6a4a,0xc9a227,0x6e1f2c,0xf2f2f2,0x1c2f4a];seed=77;
 for(let r=0;r<11;r++)for(let i=0;i<56;i++){const px=304+i*.86,py=92+r*4.6;const x=wx(px),z=wz(py);if(!inPoly(x,z,LOT)||!inPoly(x+8,z+4,LOT)||!inPoly(x-5,z-4,LOT)||rnd()<.36||(i%19>16))continue;if(px>340&&py<97)continue;cars.push([x,z,(r%2?0:PI)+(rnd()-.5)*.08,C[(rnd()*C.length)|0]])}
 const g=merge([[box(1.8,.62,4.3),0xffffff,T(0,.62,0)],[box(1.6,.55,2.2),0x2a3442,T(0,1.18,-.2)],[box(1.62,.14,2.1),0xf6f9fc,T(0,1.5,-.2)],[box(1.84,.08,1),0xf6f9fc,T(0,.97,1.6)],...[-1,1].flatMap(a=>[-1,1].map(b=>[cyl(.33,.33,.24,10),0x15171a,T(a*.82,.33,b*1.35,0,0,PI/2)]))]);
 const I=new THREE.InstancedMesh(g,VC,cars.length);cars.forEach((c,i)=>{I.setMatrixAt(i,T(c[0],gh(c[0],c[1])+.02,c[1],c[2]));I.setColorAt(i,col.set(c[3]))});I.castShadow=I.receiveShadow=true;scene.add(I);for(const c of cars)addC(c[0],c[1],1.5);
 const b=[];for(let i=0;i<6;i++){const x=wx(343+i*1.35),z=wz(91.5-i*.35),m=T(x,gh(x,z),z,.1);for(const p of[[box(2.4,2.1,9.5),0xf2b21b,T(0,1.75,0)],[box(2.3,1.1,1.6),0xf2b21b,T(0,1.2,5.4)],[box(2.46,.6,8.4),0x27303b,T(0,2.2,-.2)],[box(2.46,.1,9.4),0x1b1d22,T(0,1.35,0)],[box(2.3,.2,9.4),0xf6f9fc,T(0,2.88,0)]])b.push([p[0],p[1],m.clone().multiply(p[2])]);boxes.push({x,z,c:cos(-.1),s:sin(-.1),a:1.4,b:6})}mesh(merge(b))}

/* orange snow fence round the boundary */
{const P=[],L=poly.length;for(let i=0;i<L;i++){const a=poly[i],b=poly[(i+1)%L],d=hypot(b[0]-a[0],b[1]-a[1]),n=max(1,round(d/3));if(i>=L-2)continue;for(let k=0;k<n;k++){const p=q=>{const x=lerp(a[0],b[0],q/n),z=lerp(a[1],b[1],q/n);return V(x,gh(x,z),z)},A=p(k),B=p(k+1);P.push([cyl(.035,.035,1.3,4),0x3c4148,T(A.x,A.y+.6,A.z)]);for(const h of[.3,.62,.94])P.push(bar(A.clone().setY(A.y+h),B.clone().setY(B.y+h),.035,0xf2711c,4))}}const m=mesh(merge(P),VC,false,false)}

/* park dressing: blue-dyed lips, orange side flags, entrance banner */
{const P=[],mk=(a,w,c,dy=.04)=>{for(let i=1;i<a.length;i++){const[A,B]=[a[i-1],a[i]],ds=B[0]-A[0],du=B[1]-A[1],l=hypot(ds,du),os=-du/l*w,ou=ds/l*w,v=[[A[0]-os,A[1]-ou],[A[0]+os,A[1]+ou],[B[0]-os,B[1]-ou],[B[0]+os,B[1]+ou]].map(q=>{const[x,z]=PK.at(...q);return[x,gh(x,z)+dy,z]}),g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute([...v[0],...v[1],...v[2],...v[1],...v[3],...v[2]],3));g.setAttribute('normal',new THREE.Float32BufferAttribute([0,1,0,0,1,0,0,1,0,0,1,0,0,1,0,0,1,0],3));P.push([g,c])}};
 const ln=(a,b,n)=>Array.from({length:n+1},(_,i)=>[lerp(a[0],b[0],i/n),lerp(a[1],b[1],i/n)]),BL=0x2a7fe0;
 for(const j of JUMPS){mk(ln([j.s-.2,JU-5],[j.s-.2,JU+5],16),.16,BL);mk(ln([j.s-1.1,JU-5],[j.s-1.1,JU+5],16),.06,BL);mk(ln([j.s+j.t,JU-5],[j.s+j.t,JU+5],16),.1,BL);
  for(const e of[-1,1])for(const t of[-j.k,0,j.t]){const[x,z]=PK.at(j.s+t,JU+e*6.9),y=gh(x,z);P.push([cyl(.025,.03,1.9,5),0xc9a25a,T(x,y+.9,z)],[box(.04,.36,.55),0xf2611c,T(x+PK.dx*.28,y+1.62,z+PK.dz*.28,PK.yaw)])}}
 for(const e of[-1,1])mk(ln([124,PIPE.u+e*(PIPE.w+.14)],[252,PIPE.u+e*(PIPE.w+.14)],160),.09,BL);
 const m=mesh(merge(P),new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),false,true);
 for(const[u,t]of[[JU,'Jump Line'],[PIPE.u,'Half Pipe']]){const[x,z]=PK.at(u==JU?99:108,u),a=atan2(-PK.dx,-PK.dz);sign(x,z,a,t,'#14213d','#fff','pk',6.4,4);for(const e of[-1,1])addC(x+cos(a)*e*2.3,z-sin(a)*e*2.3,.15)}}

/* lamp posts */
const lampPts=[];{const g=merge([[cyl(.1,.16,10,6),0x59616b,T(0,5,0)],[box(.12,.12,1.7),0x59616b,T(0,9.9,.6)],[box(.85,.22,.6),0x3a4049,T(0,9.85,1.4,0,.35)]]),I=new THREE.InstancedMesh(g,VC,poles.length),b=new THREE.InstancedMesh(box(.7,.06,.46),glow,poles.length);
 poles.forEach((p,i)=>{const a=atan2(p[2]-p[0],p[3]-p[1]),m=T(p[0],gh(p[0],p[1])-.2,p[1],a);I.setMatrixAt(i,m);b.setMatrixAt(i,m.clone().multiply(T(0,9.7,1.36,0,.35)));const v=V(0,9.6,1.4).applyMatrix4(m);lampPts.push(v.x,v.y,v.z)});I.castShadow=true;scene.add(I,b)}
const dot=tex(cvs(64,64,c=>{const g=c.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'#fff');g.addColorStop(.25,'rgba(255,255,255,.55)');g.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=g;c.fillRect(0,0,64,64)}));
const halo=new THREE.Points(new THREE.BufferGeometry().setAttribute('position',new THREE.Float32BufferAttribute(lampPts,3)),new THREE.PointsMaterial({map:dot,size:8,color:0xffd9a0,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,opacity:0,fog:false}));halo.frustumCulled=false;scene.add(halo);

/* ---------- people ---------- */
const seated=merge([[box(.36,.5,.26),0xffffff,T(0,.95,-.02)],[new THREE.SphereGeometry(.15,10,8),0x22262e,T(0,1.36,0)],[box(.2,.08,.06),0xf0a030,T(0,1.35,.13)],...[-1,1].flatMap(s=>[[box(.15,.16,.46),0x252b38,T(s*.11,.72,.2)],[box(.13,.46,.14),0x252b38,T(s*.11,.48,.42)],[box(.14,.16,.28),0x15171b,T(s*.11,.2,.46)],[box(.09,.03,1.6),0xd8dde3,T(s*.11,.1,.52)],[box(.1,.1,.42),0xffffff,T(s*.23,.95,.16,0,.2)]])]);
const standing=merge([[box(.38,.52,.27),0xffffff,T(0,1.08,.12,0,.35)],[new THREE.SphereGeometry(.15,10,8),0x22262e,T(0,1.48,.26)],[box(.2,.08,.06),0xf0a030,T(0,1.47,.4)],...[-1,1].flatMap(s=>[[box(.16,.44,.18),0x252b38,T(s*.13,.7,.1,0,-.5)],[box(.14,.42,.15),0x252b38,T(s*.13,.34,.08,0,.35)],[box(.14,.18,.3),0x15171b,T(s*.13,.12,.03)],[box(.09,.03,1.65),0xd8dde3,T(s*.13,.02,.05)],[box(.1,.1,.46),0xffffff,T(s*.28,1.06,.36,s*-.2,.35)],[cyl(.012,.012,1.15,4),0x9aa3ad,T(s*.34,.66,.35,0,-.6)]])]);
const JK=[0xd9242b,0x1f5fd0,0xf5c518,0x15803d,0xf07f1a,0x7b4bb5,0xeeeeee,0x16a3a3,0xe0559a];

/* ---------- slalom course ---------- */
const boarder=merge([[box(.26,.03,1.52),0xd8dde3,T(0,.03,0)],[box(.27,.5,.38),0xffffff,T(.06,1.0,0,0,0,.35)],[new THREE.SphereGeometry(.15,10,8),0x22262e,T(-.06,1.4,.04)],[box(.2,.08,.06),0xf0a030,T(-.06,1.4,.18)],...[-1,1].flatMap(s=>[[box(.17,.42,.16),0x252b38,T(.06,.66,s*.17,0,s*-.35,-.4)],[box(.15,.4,.15),0x252b38,T(.03,.33,s*.26,0,0,.3)],[box(.28,.17,.13),0x15171b,T(0,.12,s*.27)],[box(.1,.1,.46),0xffffff,T(0,1.05,s*.42,0,s*.5)]])]);
const gateM=new THREE.InstancedMesh(merge([[cyl(.034,.034,1.85,7),0xffffff,T(0,.92,0)],[cyl(.045,.045,.12,7),0xffffff,T(0,1.8,0)]]),VC,RC.gates.length*2),gpoles=[],bands=[];
{RC.gates.forEach((g,k)=>{const C=k%2?0x1f5fd0:0xd9242b;for(const u of[g.a,g.b]){const[x,z]=RC.at(g.s,u),i=gpoles.length;gpoles.push({x,z,y:gh(x,z),t:0,v:0,a:0});gateM.setColorAt(i,col.set(C))}
  const p=[],[lo,hi]=[min(g.a,g.b),max(g.a,g.b)];for(let i=0;i<8;i++){const q=(i_,w)=>{const[x,z]=RC.at(g.s+w,lerp(lo,hi,i_/8));return[x,gh(x,z)+.05,z]},A=q(i,-.3),B=q(i+1,-.3),c=q(i,.3),d=q(i+1,.3);p.push(...A,...B,...c,...B,...d,...c)}
  const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.Float32BufferAttribute(p,3));const m=new THREE.Mesh(G,new THREE.MeshBasicMaterial({color:C,transparent:true,opacity:.25,depthWrite:false,side:THREE.DoubleSide,polygonOffset:true,polygonOffsetFactor:-4}));scene.add(m);bands.push(m)});
 gateM.castShadow=true;gateM.frustumCulled=false;scene.add(gateM);
 // start and finish banners, dyed lines, timing hut, team and coaches
 const P=[],ban=(s,txt,c,w)=>{const[x,z]=RC.at(s,0),a=atan2(-RC.dx,-RC.dz),g=gh(x,z),t=tex(cvs(1024,96,q=>{q.fillStyle=c;q.fillRect(0,0,1024,96);q.fillStyle='#fff';q.font='900 66px Overpass,Arial';q.textBaseline='middle';q.textAlign='center';for(const e of[.2,.5,.8])q.fillText(txt,1024*e,53)})),m=new THREE.Mesh(new THREE.PlaneGeometry(w,w*96/1024),new THREE.MeshLambertMaterial({map:t,emissiveMap:t,emissive:0xffffff,emissiveIntensity:.15}));m.position.set(x,g+3.9,z);m.rotation.y=a;const b=new THREE.Mesh(m.geometry,m.material);b.position.copy(m.position);b.rotation.y=a+PI;m.position.x-=RC.dx*.05;m.position.z-=RC.dz*.05;b.position.x+=RC.dx*.05;b.position.z+=RC.dz*.05;scene.add(m,b);
  for(const e of[-1,1]){const[X,Z]=RC.at(s,e*w/2);const y=gh(X,Z);P.push([cyl(.09,.11,g+4.6-y+.5,7),0x3a4049,T(X,(g+4.6+y-.5)/2,Z)]);addC(X,Z,.2)}};
 ban(RC.line-1,'Start','#d9242b',6);ban(RC.fin,'Finish','#14213d',13);
 const line=(s,w,c)=>{for(let i=0;i<12;i++){const v=[[-.12,i],[.12,i],[-.12,i+1],[.12,i+1]].map(([o,k])=>{const[x,z]=RC.at(s+o,lerp(-w,w,k/12));return[x,gh(x,z)+.04,z]}),g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute([...v[0],...v[2],...v[1],...v[1],...v[2],...v[3]],3));g.computeVertexNormals();P.push([g,c])}};line(RC.fin,6.5,0xd9242b);line(RC.line,3,0xd9242b);
 {const[x,z]=RC.at(RC.fin+2,-10),y=gh(x,z),m=T(x,y,z,RC.yaw);for(const q of[[box(2.6,3,2.4),0x7a5638,T(0,1.1,0)],[box(3.1,.2,3),0xf4f8fd,T(0,2.7,0)],[box(.1,.9,1.6),0x2c3a50,T(1.31,1.7,0)]])P.push([q[0],q[1],m.clone().multiply(q[2])]);addC(x,z,1.6)}
 const me=mesh(merge(P));me.material=new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2});
 const who=[[2,-5.5,1.5],[.4,-6.8,1.2],[-1,-5.6,1.6],[-2.2,-7.2,1.4],[46,-11,1.5],[88,10.5,-1.5],[127,9,-1.9],[128.5,10.6,-2.1],[126.6,12,-1.8],[130,-8.6,1.9]],I=new THREE.InstancedMesh(standing,VC,who.length);
 who.forEach((w,i)=>{const[x,z]=RC.at(w[0],w[1]);I.setMatrixAt(i,T(x,gh(x,z),z,RC.yaw+w[2]));I.setColorAt(i,col.set(i<4||(i>5&&i<9)?0xf07f1a:0x1f2736));addC(x,z,.3)});I.castShadow=true;I.frustumCulled=false;scene.add(I);
 {const[x,z]=MG.at(17,12);sign(x,z,atan2(-MG.dx,-MG.dz),'Moguls',byId.yellow.c,byId.yellow.t,'di',3,1.7);addC(x,z,.6)}}
const mark3=new THREE.Mesh(new THREE.ConeGeometry(.42,.8,4).rotateX(PI),new THREE.MeshBasicMaterial({color:0xd9242b}));mark3.visible=false;scene.add(mark3); // floats over the next gate
const gO=new THREE.Object3D();
function movePoles(dt,all){let ch=all;gpoles.forEach((p,i)=>{if(!all&&!p.t&&!p.v)return;p.v+=(-p.t*70-p.v*5.5)*dt;p.t=clamp(p.t+p.v*dt,-1.45,1.45);if(abs(p.t)<.004&&abs(p.v)<.05)p.t=p.v=0;gO.position.set(p.x,p.y-.02,p.z);gO.rotation.set(p.t,p.a,0,'YXZ');gO.updateMatrix();gateM.setMatrixAt(i,gO.matrix);ch=true});if(ch)gateM.instanceMatrix.needsUpdate=true}
movePoles(0,true);

/* ---------- lifts ---------- */
const O_=new THREE.Object3D();
for(const l of LIFTS){const v=D.lifts[l.id];l.b=[wx(v[0]),wz(v[1])];l.t2=[wx(v[2]),wz(v[3])];const dx=l.t2[0]-l.b[0],dz=l.t2[1]-l.b[1];l.L=hypot(dx,dz);l.dx=dx/l.L;l.dz=dz/l.L;l.rx=-l.dz;l.rz=l.dx;l.yaw=atan2(l.dx,l.dz);l.off=0;
 const C=+('0x'+l.c.slice(1)),at=(s,o)=>V(l.b[0]+l.dx*s+l.rx*o,0,l.b[1]+l.dz*s+l.rz*o),P=[];l.at=at;const st=(s,o,h=0)=>{const p=at(s,o);p.y=gh(p.x,p.z)+h;return p};
 const hut=(s,o,side)=>{const p=st(s,o),m=T(p.x,p.y,p.z,l.yaw);for(const q of[[box(2.4,3,2.4),0x7a5638,T(0,1.2,0)],[box(3,.22,3.1),0x46382f,T(0,2.75,0,0,.16)],[box(2.9,.2,3),0xf4f8fd,T(0,2.93,0,0,.16)],[box(1.5,.8,2.46),0x2c3a50,T(0,1.75,0)],[box(2.5,.28,2.5),C,T(0,.95,0)]])P.push([q[0],q[1],m.clone().multiply(q[2])]);boxes.push({x:p.x,z:p.z,c:cos(-l.yaw),s:sin(-l.yaw),a:1.5,b:1.5})};
 if(l.kind){const hw=l.hw=2.5;l.speed=2.4;l.P=2*l.L+2*PI*hw;
  const sup=[[0,st(0,0).y+3.55]],n=max(2,round((l.L-28)/44));for(let i=0;i<=n;i++){const s=lerp(15,l.L-13,i/n),h=i==0?7.2:i==n?6:9.4;sup.push([s,st(s,0).y+h,h])}sup.push([l.L,st(l.L,0).y+3.55]);
  l.cy=s=>{s=clamp(s,0,l.L);let i=1;while(i<sup.length-1&&s>sup[i][0])i++;const a=sup[i-1],b=sup[i],w=b[0]-a[0],f=(s-a[0])/w;return lerp(a[1],b[1],f)-w*.016*4*f*(1-f)};
  l.pos=(u,o)=>{u=((u%l.P)+l.P)%l.P;let s,f,ya;const A=PI*hw;if(u<l.L){s=u;f=hw;ya=l.yaw}else if(u<l.L+A){const a=(u-l.L)/hw;s=l.L+hw*sin(a);f=hw*cos(a);ya=l.yaw+a}else if(u<2*l.L+A){s=2*l.L+A-u;f=-hw;ya=l.yaw+PI}else{const a=(u-2*l.L-A)/hw;s=-hw*sin(a);f=-hw*cos(a);ya=l.yaw+PI+a}o.x=l.b[0]+l.dx*s+l.rx*f;o.z=l.b[1]+l.dz*s+l.rz*f;o.y=l.cy(s);o.ya=ya;return o};
  // towers in the lift's own colour
  for(let i=1;i<sup.length-1;i++){const s=sup[i][0],p=st(s,0),h=sup[i][2],m=T(p.x,p.y,p.z,l.yaw);for(const q of[[cyl(.2,.3,h+1,8),C,T(0,h/2-.3,0)],[box(2*hw+.8,.28,.3),C,T(0,h+.25,0)],...[-1,1].flatMap(e=>[[box(.14,.22,1.5),0x3b424c,T(e*hw,h+.02,0)],[cyl(.17,.17,.1,10),0x1b1d22,T(e*hw,h-.02,.5,0,0,PI/2)],[cyl(.17,.17,.1,10),0x1b1d22,T(e*hw,h-.02,-.5,0,0,PI/2)]])])P.push([q[0],q[1],m.clone().multiply(q[2])]);addC(p.x,p.z,.55)}
  // terminals
  for(const[s,e]of[[0,-1],[l.L,1]]){const p=st(s,0),m=T(p.x,p.y,p.z,l.yaw);const Q=[[cyl(hw,hw,.16,28),C,T(0,3.55,0)],[cyl(hw-.28,hw-.28,.18,28),0x2f353e,T(0,3.55,0)],[cyl(.28,.4,4.2,10),0x59616b,T(0,1.8,0)],[box(1.1,.7,2.6),C,T(0,4.1,e*.5)],[box(1.14,.16,2.7),0xf4f8fd,T(0,4.5,e*.5)]];
   if(l.dome&&e==1)Q.push([new THREE.SphereGeometry(3.3,20,8,0,2*PI,0,PI/2),C,T(0,3.9,0)],[new THREE.SphereGeometry(3.34,20,5,0,2*PI,0,PI/4.5),0xf4f8fd,T(0,3.95,0)]);
   for(const q of Q)P.push([q[0],q[1],m.clone().multiply(q[2])]);addC(p.x,p.z,.7);hut(s+(e<0?-1:2),-7.2)}
  // ropes
  for(const o of[-hw,hw]){const pt=[];for(let s=0;s<=l.L;s+=l.L/90){const p=at(s,o);p.y=l.cy(s);pt.push(p)}for(let i=1;i<pt.length;i++)P.push(bar(pt[i-1],pt[i],.032,0x2a2f36,4))}
  // chairs
  const w=l.kind==3?1.75:1.2,hx=l.pole?0:w/2+.08,fr=0x3b424c,seat=[[box(w,.09,.5),C,T(0,-2.9,.05)],[box(w,.55,.08),C,T(0,-2.55,-.24,0,-.12)],[box(w+.2,.06,.06),fr,T(0,-2.2,-.28)]];
  if(l.pole)seat.push(bar(V(0,0,0),V(0,-.5,-.32),.04,fr,5),bar(V(0,-.5,-.32),V(0,-2.9,-.3),.04,fr,5),bar(V(0,-2.9,-.2),V(0,-2.35,.25),.03,fr,5));
  else{seat.push(bar(V(0,0,0),V(0,-1.15,-.32),.045,fr,5),bar(V(-hx,-1.15,-.32),V(hx,-1.15,-.32),.04,fr,5));for(const s of[-hx,hx])seat.push(bar(V(s,-1.15,-.32),V(s,-2.9,-.3),.035,fr,5),bar(V(s,-2.9,-.3),V(s,-2.9,.3),.035,fr,5),bar(V(s,-2.62,-.3),V(s,-2.62,.2),.03,fr,5))}
  l.n=floor(l.P/15);l.gap=l.P/l.n;l.ch=new THREE.InstancedMesh(merge(seat),VC,l.n);l.ch.castShadow=true;l.ch.frustumCulled=false;scene.add(l.ch);
  l.rd=new THREE.InstancedMesh(seated,VC,l.n);l.rd.castShadow=true;l.rd.frustumCulled=false;l.who=[];seed=l.L*97|0;for(let i=0;i<l.n;i++){l.who.push(rnd()<.45?(rnd()-.5)*(w-.5):null);l.rd.setColorAt(i,col.set(JK[(rnd()*9)|0]))}scene.add(l.rd);
  l.lp=at(1.5,hw);l.up=at(l.L-1,hw);l.end=l.L-1}
 else{l.speed=4;l.hw=0;l.P=2*l.L;l.pos=(u,o)=>{const p=at(clamp(u,0,l.L),0);o.x=p.x;o.z=p.z;o.y=gh(p.x,p.z);o.ya=l.yaw;return o};
  let a=null,b=null;const k=round(l.L/5);for(let i=0;i<=k;i++){const s=i/k*l.L,p=st(s,0,.95),q=st(s,1.1,2.9);if(a){P.push(bar(a,p,.035,0x8a6a3c,4),bar(b,q,.03,0x8a6a3c,4))}a=p;b=q}
  for(const s of[0,l.L/3,l.L*2/3,l.L]){const p=st(s,1.1,0);P.push([cyl(.1,.13,3.5,6),C,T(p.x,p.y+1.5,p.z)],[cyl(.3,.3,.1,12),0x2a2f36,T(p.x,p.y+2.95,p.z,l.yaw,0,PI/2)]);addC(p.x,p.z,.25)}
  for(const s of[-2,l.L+2]){const p=st(s,.2);P.push([cyl(.16,.2,2.2,6),C,T(p.x,p.y+.9,p.z)],[cyl(.5,.5,.14,16),C,T(p.x,p.y+1,p.z,l.yaw,0,PI/2)],[box(.5,.3,.5),0xf4f8fd,T(p.x,p.y+2.05,p.z)]);addC(p.x,p.z,.3)}
  hut(l.L+1,3.6);l.lp=at(3,-.45);l.up=at(l.L-3,-.45);l.end=l.L-3}
 l.mesh=mesh(merge(P));
 // boards: one at the base beside the line-up, one at the top pointing at the run
 const p=at(-1,l.hw+3.4);sign(p.x,p.z,l.yaw+PI,l.name+(l.kind?' Chair':''),l.c,l.t,null,l.kind?3.2:2.4,2);
 l.lp.y=gh(l.lp.x,l.lp.z);const ring=new THREE.Mesh(new THREE.RingGeometry(2.3,2.8,48).rotateX(-PI/2),new THREE.MeshBasicMaterial({color:C==0x1b1d22?0x444c5c:C,transparent:true,opacity:.9,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-4,side:THREE.DoubleSide}));const nn=gn(l.lp.x,l.lp.z,V(0,0,0));ring.position.copy(l.lp).addScaledVector(nn,.1);ring.quaternion.setFromUnitVectors(V(0,1,0),nn);scene.add(ring);l.ring=ring;
 l.runs=runs.filter(r=>r.lift===l)}
runs.forEach(r=>{const o=runPt(r,r.L<90?3:12,{}),q=r.w/2-3,e=liftD(o.x-o.dz*q,o.z+o.dx*q)>liftD(o.x+o.dz*q,o.z-o.dx*q)?1:-1,sx=o.x-o.dz*q*e,sz=o.z+o.dx*q*e;sign(sx,sz,atan2(-o.dx,-o.dz),r.name,r.lift.c,r.lift.t,r.d,2.7,1.5);addC(sx,sz,.5)});
const tmpO={};
function moveLifts(wdt){for(const l of LIFTS){l.off+=l.speed*wdt;if(!l.kind)continue;const A=l.L;for(let i=0;i<l.n;i++){const u=(l.off+i*l.gap)%l.P;l.pos(u,tmpO);O_.position.set(tmpO.x,tmpO.y,tmpO.z);O_.rotation.set(0,tmpO.ya,0);O_.scale.setScalar(1);O_.updateMatrix();l.ch.setMatrixAt(i,O_.matrix);
   const w=l.who[i];if(w===null||u>A-1||u<2||i===l.mine)O_.scale.setScalar(0);else{O_.position.y-=3.58;O_.position.x+=cos(tmpO.ya)*w;O_.position.z-=sin(tmpO.ya)*w}O_.updateMatrix();l.rd.setMatrixAt(i,O_.matrix)}
  l.ch.instanceMatrix.needsUpdate=l.rd.instanceMatrix.needsUpdate=true}}

/* other skiers */
const npcN=22,npc=new THREE.InstancedMesh(standing,VC,npcN),NP=[];npc.castShadow=true;npc.frustumCulled=false;scene.add(npc);seed=5;
{const main=runs.filter(r=>r.name!='Rapid Tow'&&r.name!='Terrain Park'&&r.name!='Slalom');for(let i=0;i<npcN;i++){const r=main[i%main.length];NP.push({r,s:rnd()*r.L,v:r.name=='Bunny Hill'?2.2:5+rnd()*5,w:.5+rnd()*.35,f:9+rnd()*7,o:(rnd()-.5)*.3});npc.setColorAt(i,col.set(JK[(rnd()*9)|0]))}}
const qa=new THREE.Quaternion(),qb=new THREE.Quaternion(),UP=V(0,1,0),nv=V(0,0,0);
function moveNpc(wdt){NP.forEach((n,i)=>{n.s+=n.v*wdt;if(n.s>n.r.L)n.s%=n.r.L;const o=runPt(n.r,n.s,tmpO),a=n.s/n.f,l=(sin(a)*n.w*.5+n.o)*(n.r.w-8)*.8,sl=cos(a)*n.w*.4*(n.r.w-8)/n.f;const x=o.x-o.dz*l,z=o.z+o.dx*l;gn(x,z,nv);O_.position.set(x,gh(x,z),z);qa.setFromUnitVectors(UP,nv);qb.setFromAxisAngle(UP,atan2(o.dx-o.dz*sl,o.dz+o.dx*sl));O_.quaternion.copy(qa).multiply(qb);qb.setFromAxisAngle(V(0,0,1),sin(a)*.35);O_.quaternion.multiply(qb);O_.scale.setScalar(sm(0,6,n.s)*sm(0,6,n.r.L-n.s));n.x=x;n.z=z;O_.updateMatrix();npc.setMatrixAt(i,O_.matrix)});npc.instanceMatrix.needsUpdate=true}
