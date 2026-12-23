/* ---------- the rider, in detail ----------
   The animation (pose / poseBoard in 3-game.js) is unchanged: it still places a capsule for each limb between two joints.
   This file swaps the simple shapes for detailed gear and adds the parts that follow those joints:
   shaped skis with sidecut, rocker and bindings; buckled ski boots; poles with grips, straps and baskets; a helmet with
   vents, ear pads and mirrored goggles; mittens that follow the forearm; shoulder, elbow and knee joints; a collar and hood;
   and a snowboard with a printed topsheet, baseplates, highbacks, straps and soft boots.
   Materials: jacket and pants are fabric (rough, with a fine weave), helmet and boots glossy plastic, poles and buckles metal,
   the goggle lens a mirror that reflects the sky. On a VR headset the same shapes use the cheaper materials automatically. */
var DRESS=null;
{
const M=(o)=>new THREE.MeshLambertMaterial(o); // a physically based material unless on a VR headset (see 0-pbr.js)
const tune=(m,r,met=0,ds=0,dk=0)=>{m.roughness=r;m.metalness=met;if(m.pbr&&ds){m.pbr.uDS.value=ds;m.pbr.uDK.value=dk}return m};
tune(jkM,.72,0,16,.16);tune(dk,.86,0,12,.2);tune(bk,.4);tune(pm,.3,.9);tune(sk,.3);
const helmM=tune(M({color:0xf2f3f5}),.24),lensM=tune(M({color:0xffa040,emissive:0x2a1200}),.06,1),frameM=tune(M({color:0x121418}),.5),
 bootM=tune(M({color:0x1d2533}),.32),buckM=tune(M({color:0xc8ced6}),.28,.95),gloveM=tune(M({color:0x16181c}),.78,0,20,.25),cuffM=tune(M({color:0x2a2f38}),.85),
 skiM=tune(M({color:0xf5f5f2}),.26),edgeM=tune(M({color:0x9aa3ad}),.25,.9),padM=tune(M({color:0x22262e}),.7),bindM=tune(M({color:0x2b3038}),.38);
const add=(g,m,p,x=0,y=0,z=0,rx=0,ry=0,rz=0)=>{const o=new THREE.Mesh(g,m);o.position.set(x,y,z);o.rotation.set(rx,ry,rz);o.castShadow=true;p.add(o);return o};
const clear=g=>{for(const c of[...g.children]){g.remove(c);if(c.geometry)c.geometry.dispose()}};
// a flat outline extruded upward and bent at the ends (rocker); outline is in x (width) and z (length)
function plank(L,wTip,wWaist,wTail,th,tipRise,tailRise,seg=28){const s=new THREE.Shape(),pts=[];
 for(let i=0;i<=seg;i++){const t=i/seg,z=lerp(-L/2,L/2,t),u=(t-.5)*2,w=wWaist+(t>.5?(wTip-wWaist):(wTail-wWaist))*u*u;pts.push([w/2,z])}
 s.moveTo(pts[0][0],pts[0][1]);for(const p of pts)s.lineTo(p[0],p[1]);s.quadraticCurveTo(0,L/2+.06,-pts[seg][0],pts[seg][1]);for(let i=seg;i>=0;i--)s.lineTo(-pts[i][0],pts[i][1]);s.quadraticCurveTo(0,-L/2-.04,pts[0][0],pts[0][1]);
 const g=new THREE.ExtrudeGeometry(s,{depth:th,bevelEnabled:true,bevelThickness:th*.25,bevelSize:.003,bevelSegments:1,curveSegments:8,steps:1});g.rotateX(-PI/2);
 const p=g.attributes.position;for(let i=0;i<p.count;i++){const z=-p.getZ(i);p.setZ(i,z);const a=L/2-.2,b=-L/2+.14;if(z>a)p.setY(i,p.getY(i)+(z-a)*(z-a)*tipRise);if(z<b)p.setY(i,p.getY(i)+(b-z)*(b-z)*tailRise)}
 g.computeVertexNormals();return g}

/* ---- skis, bindings, boots ---- */
const skiG=plank(1.62,.118,.082,.108,.016,2.6,1.4),stripeG=plank(1.2,.04,.03,.036,.002,2.6,1.4,16);
fig.ski.forEach(k=>{clear(k);
 add(skiG,skiM,k,0,.004,0);const st=add(stripeG,jkM,k,0,.022,.05);
 add(new THREE.BoxGeometry(.084,.035,.13),bindM,k,0,.036,.2);add(new THREE.BoxGeometry(.07,.03,.06),buckM,k,0,.06,.24); // toe piece
 add(new THREE.BoxGeometry(.084,.045,.12),bindM,k,0,.04,-.2);add(new THREE.BoxGeometry(.05,.03,.08),buckM,k,0,.072,-.24,-.4); // heel piece
 // boot: shell, toe, cuff tilted forward, power strap, three buckles
 add(new THREE.BoxGeometry(.118,.1,.27),bootM,k,0,.1,.01);add(new THREE.SphereGeometry(.06,12,8),bootM,k,0,.085,.13).scale.set(1,.75,1.1);
 add(new THREE.CylinderGeometry(.064,.07,.22,14),bootM,k,0,.24,-.03,.22);add(new THREE.CylinderGeometry(.067,.067,.035,14),padM,k,0,.34,-.05,.22);
 for(const[y,z]of[[.13,.1],[.2,.03],[.27,0]])add(new THREE.BoxGeometry(.03,.012,.035),buckM,k,.06,y,z,0,0,.25)});
/* ---- poles: shaft, grip, strap, basket, tip ---- */
fig.pole.forEach(p=>{clear(p);add(new THREE.CylinderGeometry(.009,.007,1.1,8),pm,p,0,-.52,0);add(new THREE.CylinderGeometry(.018,.015,.15,10),frameM,p,0,-.02,0);
 add(new THREE.TorusGeometry(.04,.006,5,12),padM,p,0,.05,0,0,PI/2);add(new THREE.CylinderGeometry(.045,.045,.01,12),frameM,p,0,-.97,0);
 add(new THREE.TorusGeometry(.045,.005,4,16),padM,p,0,-.97,0,PI/2);add(new THREE.ConeGeometry(.007,.05,6),buckM,p,0,-1.08,0,PI)});
/* ---- head: helmet with vents, ear pads, brim; mirrored goggles in a frame; strap; neck gaiter ---- */
clear(head);
add(new THREE.SphereGeometry(.148,24,16,0,PI*2,0,PI*.62),helmM,head,0,.004,-.004).scale.set(.98,1,1.08);
add(new THREE.SphereGeometry(.138,18,12),padM,head,0,-.01,0); // inside of the helmet / balaclava
for(const x of[-.05,0,.05])add(new THREE.BoxGeometry(.016,.012,.12),frameM,head,x,.145,-.01).rotation.x=-.12;
for(const s of[1,-1])add(new THREE.SphereGeometry(.05,10,8),padM,head,s*.13,-.045,-.005).scale.set(.5,1,1);
add(new THREE.CylinderGeometry(.162,.162,.078,24,1,true,-1.05,2.1),frameM,head,0,.005,.002).material.side=THREE.DoubleSide;
add(new THREE.CylinderGeometry(.168,.168,.06,24,1,true,-.98,1.96),lensM,head,0,.005,.002);
add(new THREE.TorusGeometry(.15,.013,6,28),frameM,head,0,.005,0,PI/2);
add(new THREE.SphereGeometry(.1,14,10),jkM,head,0,-.12,.035).scale.set(1,.8,1.05);
/* ---- extra parts the joints carry ---- */
const J={sho:[],elb:[],kne:[]},collar=limb(.08,.075,jkM),hood=add(new THREE.SphereGeometry(.11,14,10),jkM,body);hood.scale.set(1.3,.7,.8);
for(let i=0;i<2;i++){J.sho.push(add(new THREE.SphereGeometry(.07,14,10),jkM,body));J.elb.push(add(new THREE.SphereGeometry(.06,12,8),jkM,body));J.kne.push(add(new THREE.SphereGeometry(.098,12,8),dk,body))}
// mittens: palm, thumb, cuff, pointing along +y like the limbs
const mit=merge([[new THREE.CapsuleGeometry(.042,.06,4,10),0x16181c,T(0,.0,0,0,0,0)],[new THREE.CapsuleGeometry(.018,.035,3,8),0x16181c,T(.04,.01,.02,0,0,-.5)],[cyl(.05,.046,.06,12),0x2a2f38,T(0,-.07,0)]]);
const mitM=tune(M({vertexColors:true}),.8);fig.glove.forEach(g=>{g.geometry.dispose();g.geometry=mit;g.material=mitM});
/* ---- snowboard: printed topsheet, steel edge, baseplates, highbacks, two straps each, soft boots ---- */
const top=tex(cvs(128,512,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#1b2a4a');g.addColorStop(.5,'#2e4a7d');g.addColorStop(1,'#1b2a4a');c.fillStyle=g;c.fillRect(0,0,w,h);
 const peak=y=>{c.fillStyle='rgba(255,255,255,.92)';c.beginPath();c.moveTo(10,y+40);c.lineTo(46,y);c.lineTo(64,y+18);c.lineTo(82,y-8);c.lineTo(118,y+40);c.closePath();c.fill();c.fillStyle='#ff9a2e';c.fillRect(10,y+44,108,7)};
 peak(h*.08);c.save();c.translate(w,h);c.rotate(PI);peak(h*.08);c.restore(); // a mountain on the nose and the tail
 c.fillStyle='rgba(255,255,255,.28)';for(let i=0;i<14;i++)c.fillRect(0,h*(.36+i*.021),w,3)}));
top.wrapS=top.wrapT=THREE.ClampToEdgeWrapping;
clear(brd);
{const L=1.54,bodyG=plank(L,.29,.25,.29,.02,1.9,1.9,30);
 const uv=bodyG.attributes.uv,p=bodyG.attributes.position;for(let i=0;i<uv.count;i++)uv.setXY(i,p.getX(i)/.29+.5,p.getZ(i)/L+.5); // project the print straight down
 add(bodyG,tune(M({map:top,color:0xffffff}),.3),brd,0,.016,0);
 add(plank(L+.004,.296,.256,.296,.006,1.9,1.9,30),edgeM,brd,0,.012,0);
 for(const s of[1,-1]){const b=new THREE.Group();b.position.set(0,.04,s*.26);b.rotation.y=s*.16;brd.add(b);
  add(new THREE.BoxGeometry(.25,.015,.13),bindM,b,0,0,0);add(new THREE.CylinderGeometry(.11,.11,.2,16,1,true,PI*.12,PI*.76),bindM,b,-.02,.11,0).material.side=THREE.DoubleSide; // baseplate, highback
  add(new THREE.BoxGeometry(.2,.1,.12),bootM,b,-.02,.06,0);add(new THREE.SphereGeometry(.066,12,8),bootM,b,-.11,.05,0).scale.set(1,.7,.9);add(new THREE.CylinderGeometry(.068,.074,.2,14),bootM,b,.02,.17,0);
  add(new THREE.BoxGeometry(.035,.025,.15),jkM,b,-.08,.1,0,0,0,-.5);add(new THREE.BoxGeometry(.03,.035,.15),jkM,b,.0,.19,0); // toe and ankle straps
  for(const y of[.06,.13])add(new THREE.BoxGeometry(.014,.02,.02),buckM,b,y>.1?.0:-.08,y+.04,.075)}}
for(const o of brd.children)o.traverse(c=>{if(c.isMesh)c.castShadow=true});
/* ---- every frame after posing: put the joint parts where the limbs meet ---- */
const vA=V(0,0,0),vB=V(0,0,0),up=V(0,1,0);
const ends=(o,a,b)=>{const r=o.userData.r[0],L=o.scale.y*3-r*.6;vA.copy(up).applyQuaternion(o.quaternion).multiplyScalar(L/2);a.copy(o.position).sub(vA);b.copy(o.position).add(vA)};
const ta=V(0,0,0),tb=V(0,0,0);
DRESS=()=>{for(let i=0;i<2;i++){ends(fig.arm[i],ta,tb);J.sho[i].position.copy(ta);J.elb[i].position.copy(tb);ends(fig.shin[i],ta,tb);J.kne[i].position.copy(tb);fig.glove[i].quaternion.copy(fig.fore[i].quaternion)}
 ends(tor,ta,tb);vB.copy(head.position);vB.y-=.12;setL(collar,tb,vB);
 hood.position.copy(tb).lerp(head.position,.35);vA.set(0,0,-.09).applyQuaternion(head.quaternion);hood.position.add(vA);hood.quaternion.copy(head.quaternion)};
poseAny();
}
