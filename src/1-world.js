'use strict';
const $=i=>document.getElementById(i), V=(x,y,z)=>new THREE.Vector3(x,y,z), {sin,cos,abs,min,max,PI,sqrt,hypot,atan2,exp,floor,round}=Math;
const clamp=(v,a,b)=>v<a?a:v>b?b:v, lerp=(a,b,t)=>a+(b-a)*t, sm=(a,b,v)=>{v=clamp((v-a)/(b-a),0,1);return v*v*(3-2*v)};
let seed=7; const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
const TOUCH=matchMedia('(pointer:coarse)').matches; if(TOUCH)document.body.classList.add('tc');
const HEADSET=/OculusBrowser|Quest|PicoBrowser|Wolvic/i.test(navigator.userAgent),VR={on:false}; // VR itself is in 8-vr.js

/* ---------- terrain: 3.52 m USGS grid, cubic-upsampled x2 ---------- */
const S=3.52,HALF=240*S/2,wx=p=>(p-390)*S,wz=p=>(p-180)*S;
const u16=s=>{const b=atob(s),a=new Uint8Array(b.length);for(let i=0;i<b.length;i++)a[i]=b.charCodeAt(i);return new Uint16Array(a.buffer)};
const raw=u16(D.h),N=241,M=481,CELL=S/2,Hf=new Float32Array(M*M);
{const g=(i,j)=>raw[clamp(j,0,N-1)*N+clamp(i,0,N-1)]/500-20, mid=(a,b,c,d)=>(9*(b+c)-a-d)/16;
 for(let j=0;j<N;j++)for(let i=0;i<N;i++){Hf[2*j*M+2*i]=g(i,j);if(i<N-1)Hf[2*j*M+2*i+1]=mid(g(i-1,j),g(i,j),g(i+1,j),g(i+2,j))}
 for(let j=0;j<N-1;j++)for(let i=0;i<M;i++){const r=k=>Hf[clamp(2*(j+k),0,M-1)*M+i];Hf[(2*j+1)*M+i]=mid(r(-1),r(0),r(1),r(2))}}
const baseH=(x,z)=>{const a=clamp((x+HALF)/CELL,0,M-1.001),b=clamp((z+HALF)/CELL,0,M-1.001),i=a|0,j=b|0,u=a-i,v=b-j,k=j*M+i;
 return (Hf[k]*(1-u)+Hf[k+1]*u)*(1-v)+(Hf[k+M]*(1-u)+Hf[k+M+1]*u)*v};

/* ---------- terrain park: a line of three jumps beside the Black chair, half pipe on the Intermediate side ----------
   s = metres downhill from the top of the Black chair, u = metres from its line towards Intermediate */
const PK=(()=>{const v=D.lifts.black,bx=wx(v[0]),bz=wz(v[1]),tx=wx(v[2]),tz=wz(v[3]),L=hypot(bx-tx,bz-tz),dx=(bx-tx)/L,dz=(bz-tz)/L;return{tx,tz,dx,dz,ux:-dz,uz:dx,s0:90,s1:288,u0:3,u1:66,yaw:atan2(dx,dz),
 at:(s,u)=>[tx+dx*s-dz*u,tz+dz*s+dx*u],S:(x,z)=>(x-tx)*dx+(z-tz)*dz,U:(x,z)=>-(x-tx)*dz+(z-tz)*dx}})();
const JUMPS=[{s:124,h:1.1,k:7,t:7,d:9},{s:172,h:1.6,k:9,t:10,d:11},{s:226,h:2.1,k:10,t:13,d:13}],JU=15; // lip, height, kicker, table and landing lengths
const PIPE={u:42,w:7.5,f:2.2,s0:112,s1:266,up:2.2,D:3.2}; // centre line, half width, half flat, ends, deck height, wall height
const grade=[0,1].map(k=>{const a=[],us=k?[34,38,42,46,50]:[9,12,15,18,21],m=s=>{let t=0;for(const u of us)t+=baseH(...PK.at(s,u));return t/us.length};for(let s=80;s<=300;s+=2){let t=0,w=0;for(let q=-26;q<=26;q+=2){const g=exp(-q*q/260);t+=m(s+q)*g;w+=g}a.push(t/w)}return s=>{const i=clamp((s-80)/2,0,a.length-1.001),j=i|0;return lerp(a[j],a[j+1],i-j)}});
/* ---------- Yellow moguls and the slalom hill: same idea, each with its own downhill frame ---------- */
const frame2=(ax,ay,bx,by,o)=>{const tx=wx(ax),tz=wz(ay),L=hypot(wx(bx)-tx,wz(by)-tz),dx=(wx(bx)-tx)/L,dz=(wz(by)-tz)/L;return Object.assign({tx,tz,dx,dz,ux:-dz,uz:dx,L,yaw:atan2(dx,dz),at:(s,u)=>[tx+dx*s-dz*u,tz+dz*s+dx*u],S:(x,z)=>(x-tx)*dx+(z-tz)*dz,U:(x,z)=>-(x-tx)*dz+(z-tz)*dx},o)};
// Across the hill from the Yellow chair, facing down: groomed Yellow run, lights, moguls, slalom, trees.
const yl=D.lifts.yellow,YF=frame2(yl[2],yl[3],yl[0],yl[1],{}); // measured from the Yellow chair; u is negative to the skier's left
const MG=frame2(419.5,146,429,108,{s0:18,s1:130,u0:-23,u1:30,H:.85});
const RC=frame2(416,147,417.5,108,{line:6,fin:124,gates:Array.from({length:11},(_,i)=>{const e=i%2?1:-1;return{s:17+i*10,e,a:e*1.75,b:e*6.1}})}); // a = turning pole, b = outside pole
// the mogul field fills the wedge between the Yellow lights and the race course
const mogMask=(x,z,s=MG.S(x,z),u=MG.U(x,z))=>s<22||s>126||u<-20||u>27?0:sm(22,30,s)*(1-sm(117,126,s))*sm(-20,-17,u)*(1-sm(24,27,u))*sm(33,36,-YF.U(x,z))*sm(13,16,RC.U(x,z));
const inMog=(x,z)=>{const s=MG.S(x,z);if(s<5||s>127)return false;const u=MG.U(x,z);return u>-20&&u<27&&YF.U(x,z)<(s<30?-26:-33)&&RC.U(x,z)>(s<30?9:13)};
const mogul=(x,z)=>{const s=MG.S(x,z),u=MG.U(x,z),m=mogMask(x,z,s,u);if(!m)return 0;
 const a=s+.55*sin(u*.43+s*.07),b=u+.5*sin(s*.31)+.35*sin(u*.9+2),p=(cos(a*PI/4)*cos(b*PI/3.1)+1)/2;
 return m*((1+.16*sin(s*.23+u*.6))*(.78*Math.pow(p,1.35)+.15*(cos(a*PI/2)+1))-.42)}; // a bump to one side or the other every 4 m, and a roll across each row
const fallYaw=(x,z)=>atan2(baseH(x-5,z)-baseH(x+5,z),baseH(x,z-5)-baseH(x,z+5)); // straight down the hill, ignoring bumps
// jumps the player has built: x,z is the lip, dx,dz points downhill, h is height, k is ramp length
const jw=h=>Math.max(2.1,1.15+.3*h),CJ=[],cjY=(x,z)=>{let y=0;for(const j of CJ){const X=x-j.x,Z=z-j.z,s=X*j.dx+Z*j.dz;if(s<-j.k||s>.8)continue;const W=jw(j.h),u=abs(-X*j.dz+Z*j.dx);if(u>W)continue;y=max(y,j.h*(1-sm(W*.643,W,u))*(s<=0?(s/j.k+1)**2:1-s/.8))}return y},nearCJ=(x,z)=>CJ.some(j=>hypot(x-j.x,z-j.z)<j.k+jw(j.h)-.6);
const gh=(x,z)=>CJ.length?ghill(x,z)+cjY(x,z):ghill(x,z);
const inPark=(x,z)=>{const s=PK.S(x,z),u=PK.U(x,z);return s>PK.s0&&s<PK.s1&&u>PK.u0&&u<PK.u1};
const pipeIn=(s,u)=>s>114&&s<262&&abs(u-PIPE.u)<PIPE.w+.4;
const pipeY=a=>{const{w,f,D:H,up}=PIPE;if(a<f)return up-H;if(a<w){const x=(a-f)/(w-f)*.955;return up-H+H*(1-sqrt(1-x*x))/.7034}return up*(1-sm(w+2.5,w+8.5,a))};
function ghill(x,z){const b=baseH(x,z);{const m=mogul(x,z);if(m)return b+MG.H*m}
 const s=PK.S(x,z);if(s<PK.s0||s>PK.s1)return b;const u=PK.U(x,z);if(u<PK.u0||u>PK.u1)return b;
 const e=sm(92,112,s)*(1-sm(264,285,s)),a=sm(4,8,u)*(1-sm(58,65,u))*e,k=sm(24,30,u);let h=a?lerp(b,lerp(grade[0](s),grade[1](s),k),a):b;
 if(u<24){const c=1-sm(5,7.5,abs(u-JU));if(c>0)for(const j of JUMPS){const t=s-j.s;if(t>-j.k&&t<j.t+j.d)h+=c*j.h*(t<=0?(t/j.k+1)**2:t<j.t?1:1-sm(0,1,(t-j.t)/j.d))}}
 else if(s>PIPE.s0&&s<PIPE.s1)h+=pipeY(abs(u-PIPE.u))*sm(PIPE.s0,126,s)*(1-sm(250,PIPE.s1,s));
 return h}
const gn=(x,z,o,e=inPark(x,z)?.2:inMog(x,z)?.3:CJ.length&&nearCJ(x,z)?.2:1.6)=>o.set(gh(x-e,z)-gh(x+e,z),2*e,gh(x,z-e)-gh(x,z+e)).normalize();

/* ---------- lifts and runs ---------- */
const LIFTS=[
 {id:'red',name:'Red',c:'#d9242b',t:'#fff',kind:3,d:'sq'},
 {id:'black',name:'Black',c:'#1b1d22',t:'#fff',kind:3,d:'sq'},
 {id:'blue',name:'Blue',c:'#1f5fd0',t:'#fff',kind:2,pole:1,d:'di'},
 {id:'green',name:'Green',c:'#15803d',t:'#fff',kind:2,d:'di'},
 {id:'yellow',name:'Yellow',c:'#f5c518',t:'#14213d',kind:3,d:'di'},
 {id:'orange',name:'Orange',c:'#f07f1a',t:'#14213d',kind:2,pole:1,dome:1,d:'ci'},
 {id:'silver',name:'Silver',c:'#b4bec9',t:'#14213d',kind:3,d:'sq'},
 {id:'int1',name:'Intermediate',c:'#7b4bb5',t:'#fff',kind:0,d:'sq'},
 {id:'bunny',name:'Bunny Hill',c:'#f28ab8',t:'#14213d',kind:0,d:'ci'},
 {id:'int2',name:'Intermediate',c:'#7b4bb5',t:'#fff',kind:0,d:'sq',extra:1},
 {id:'rapid',name:'Rapid Tow',c:'#8a5a33',t:'#fff',kind:0,d:'ci',extra:1}];
const RUNS=[
 ['red','Red',34,[373,243,345,218,328,203,313,188]],
 ['black','Black',24,[378.3,237.5,363,219.3,345.7,199,322.8,172.2]],
 ['black','Terrain Park',56,[[95,30],[180,34],[275,34]].flatMap(p=>{const q=PK.at(...p);return[q[0]/S+390,q[1]/S+180]}),'pk'],
 ['int1','Intermediate',44,[374.5,190.5,358,176.5,337,152]],
 ['int2','Intermediate',36,[382.5,174.5,364,159,343,142]],
 ['blue','Blue',36,[402,163,376,150,352,134]],
 ['green','Green',40,[411,146,390,130,366,110]],
 ['yellow','Yellow',26,[[5,-16],[110,-16],[203,-17]].flatMap(p=>{const q=YF.at(...p);return[q[0]/S+390,q[1]/S+180]})],
 ['yellow','Slalom',20,[[0,0],[70,0],[139,0]].flatMap(p=>{const q=RC.at(...p);return[q[0]/S+390,q[1]/S+180]}),'sl'],
 ['yellow','Expert Area',34,[430,157,445,147,457,124],'dd'],
 ['orange','Orange',40,[390,195,405,187,425,179,453,168]],
 ['silver','Silver',42,[388,240,412,219,440,197,464,177]],
 ['silver','Silver Bowl',36,[386,234,396,214,418,196,448,181],'sq'],
 ['bunny','Bunny Hill',42,[306,160,322,154]],
 ['rapid','Rapid Tow',26,[457,130,465,156]]];
const byId={};LIFTS.forEach(l=>byId[l.id]=l);
const runs=RUNS.map(([id,name,w,p,d])=>{const pts=[];for(let i=0;i<p.length;i+=2)pts.push([wx(p[i]),wz(p[i+1])]);let L=0;const seg=[0];for(let i=1;i<pts.length;i++)seg.push(L+=hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]));return{lift:byId[id],name,w,pts,seg,L,d:d||byId[id].d}});
const segD=(x,z,a,b)=>{const dx=b[0]-a[0],dz=b[1]-a[1],t=clamp(((x-a[0])*dx+(z-a[1])*dz)/(dx*dx+dz*dz),0,1);return hypot(x-a[0]-dx*t,z-a[1]-dz*t)};
const runD=(r,x,z)=>{let m=1e9;for(let i=1;i<r.pts.length;i++)m=min(m,segD(x,z,r.pts[i-1],r.pts[i]));return m};
const runPt=(r,s,o)=>{let i=1;while(i<r.seg.length-1&&s>r.seg[i])i++;const a=r.pts[i-1],b=r.pts[i],f=(s-r.seg[i-1])/(r.seg[i]-r.seg[i-1]),L=r.seg[i]-r.seg[i-1];o.x=lerp(a[0],b[0],f);o.z=lerp(a[1],b[1],f);o.dx=(b[0]-a[0])/L;o.dz=(b[1]-a[1])/L;return o};
const poly=D.poly.map(p=>[wx(p[0]),wz(p[1])]);
const inPoly=(x,z,P=poly)=>{let c=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const a=P[i],b=P[j];if((a[1]>z)!==(b[1]>z)&&x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0])c=!c}return c};

/* ---------- renderer ---------- */
let gl;try{gl=new THREE.WebGLRenderer({canvas:$('c'),antialias:true,powerPreference:'high-performance'})}catch(e){$('load').textContent='This game needs WebGL, which this browser has turned off.';throw e}
let PR=min(devicePixelRatio||1,TOUCH?1.75:2);gl.setPixelRatio(PR);gl.shadowMap.enabled=true;gl.shadowMap.type=HEADSET?THREE.PCFShadowMap:THREE.PCFSoftShadowMap;
const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(62,1,.15,5200);scene.fog=new THREE.Fog(0xffffff,200,1900);
const sun=new THREE.DirectionalLight(0xffffff,2.5),hemi=new THREE.HemisphereLight(0xffffff,0xffffff,1.5);scene.add(sun,sun.target,hemi);
sun.castShadow=true;sun.shadow.mapSize.setScalar(TOUCH||HEADSET?1024:2048);{const s=sun.shadow.camera;s.left=s.bottom=-46;s.right=s.top=46;s.near=1;s.far=320;sun.shadow.bias=-.0006;sun.shadow.normalBias=.05}
const lampNear=new THREE.PointLight(0xffe6bd,0,60,1.2);scene.add(lampNear);
const U={uNight:{value:0},uPow:{value:0},uShade:{value:new THREE.Color()},uT:{value:0}};
const TOD={
 day:{n:'Day',top:0x2a6fc4,hor:0xd5e7f5,sun:0xfff2dc,si:2.35,dir:[-.62,.62,.3],hs:0xc4dbff,hg:0xdfe9fb,hi:1.75,fog:0xd5e7f5,night:0,glow:.35},
 gold:{n:'Golden hour',top:0x41619f,hor:0xffc995,sun:0xffcf98,si:3.3,dir:[-.84,.34,.2],hs:0xc3d2f6,hg:0xf7ebe4,hi:2.15,fog:0xf3cdb0,night:.25,glow:.8},
 night:{n:'Night',top:0x050a1c,hor:0x22345c,sun:0x9db6ff,si:.38,dir:[-.5,.7,.3],hs:0x3c56a0,hg:0x35456f,hi:.75,fog:0x1a294b,night:1,glow:.12}};

/* geometry helpers: merge coloured parts into one mesh */
const col=new THREE.Color();
function merge(parts){let n=0;const gs=parts.map(([g,c,m])=>{g=g.index?g.toNonIndexed():g.clone();if(m)g.applyMatrix4(m);n+=g.attributes.position.count;return[g,c]});
 const p=new Float32Array(n*3),no=new Float32Array(n*3),co=new Float32Array(n*3);let o=0;
 for(const[g,c]of gs){const k=g.attributes.position.count;p.set(g.attributes.position.array,o*3);no.set(g.attributes.normal.array,o*3);
  const own=g.attributes.color;if(own)co.set(own.array,o*3);else{col.set(c);for(let i=0;i<k;i++)col.toArray(co,(o+i)*3)}o+=k}
 const r=new THREE.BufferGeometry();r.setAttribute('position',new THREE.BufferAttribute(p,3));r.setAttribute('normal',new THREE.BufferAttribute(no,3));r.setAttribute('color',new THREE.BufferAttribute(co,3));return r}
const T=(x,y,z,ry=0,rx=0,rz=0,s=1)=>new THREE.Matrix4().compose(V(x,y,z),new THREE.Quaternion().setFromEuler(new THREE.Euler(rx,ry,rz,'YXZ')),V(s,s,s));
const box=(a,b,c)=>new THREE.BoxGeometry(a,b,c),cyl=(a,b,h,n=8)=>new THREE.CylinderGeometry(a,b,h,n);
const VC=new THREE.MeshLambertMaterial({vertexColors:true});
const mesh=(g,m=VC,cs=true,rs=true)=>{const o=new THREE.Mesh(g,m);o.castShadow=cs;o.receiveShadow=rs;scene.add(o);return o};
const bar=(a,b,r,c,n=6)=>{const d=b.clone().sub(a),L=d.length();return[cyl(r,r,L,n),c,new THREE.Matrix4().compose(a.clone().add(b).multiplyScalar(.5),new THREE.Quaternion().setFromUnitVectors(V(0,1,0),d.normalize()),V(1,1,1))]};
const cvs=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);return c};
const tex=(c,srgb=true)=>{const t=new THREE.CanvasTexture(c);if(srgb)t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t};
const solids=[],boxes=[]; // circles {x,z,r}, oriented boxes
const grid=new Map(),gk=(x,z)=>(floor(x/8)+500)*1000+floor(z/8)+500;
const addC=(x,z,r,y=99)=>{const k=gk(x,z);(grid.get(k)||grid.set(k,[]).get(k)).push({x,z,r})};

/* ---------- light poles ---------- */
const liftD=(x,z)=>{let m=1e9;for(const l of LIFTS){const v=D.lifts[l.id];m=min(m,segD(x,z,[wx(v[0]),wz(v[1])],[wx(v[2]),wz(v[3])]))}return m};
const poles=[];for(const r of runs)for(const sd of[-1,1])for(let s=14;s<r.L;s+=46){const o=runPt(r,s,{}),x=o.x-o.dz*sd*(r.w/2+2),z=o.z+o.dx*sd*(r.w/2+2);
 if(!inPoly(x,z)||liftD(x,z)<6||poles.some(p=>hypot(p[0]-x,p[1]-z)<34)||runs.some(q=>runD(q,x,z)<q.w/2-1))continue;poles.push([x,z,o.x,o.z]);addC(x,z,.45)}
for(const p of[[322,146],[334,131],[345,120],[357,107],[316,158]])poles.push([wx(p[0]),wz(p[1]),wx(p[0])+9,wz(p[1])+9]);
for(const s of[37,83,129]){const a=YF.at(s,-31),b=YF.at(s,-24);poles.push([...a,...b]);addC(...a,.45)} // the row of lights between Yellow and the moguls
for(const s of[104,152,202,256]){const a=PK.at(s,25),b=PK.at(s,32);poles.push([...a,...b]);addC(...a,.4)}

/* ---------- ground paint: R groomed, G corduroy angle, B lamp light / second map: plowed lot + roads ---------- */
const GT=1024,g2=v=>(v+HALF)/(2*HALF)*GT;
const path=(c,p,close)=>{c.beginPath();p.forEach((q,i)=>c[i?'lineTo':'moveTo'](g2(q[0]),g2(q[1])));close&&c.closePath()};
const gmap=tex(cvs(GT,GT,c=>{c.fillStyle='#000';c.fillRect(0,0,GT,GT);path(c,poly,1);c.fillStyle='rgb(70,0,0)';c.fill();c.lineCap='round';c.lineJoin='round';
 for(const r of runs){const a=r.pts[0],b=r.pts[r.pts.length-1];let an=atan2(b[1]-a[1],b[0]-a[0])+PI/2;an=((an%PI)+PI)%PI;path(c,r.pts);c.lineWidth=r.w/(2*HALF)*GT;c.strokeStyle=`rgb(255,${round(an/PI*255)},0)`;c.stroke()}
 c.fillStyle='rgb(150,0,0)';for(let s=22;s<126;s++)for(let u=-20;u<27;u++){const[x,z]=MG.at(s,u);if(mogMask(x,z)>.4)c.fillRect(g2(x)-1,g2(z)-1,2,2)}
 c.globalCompositeOperation='lighter';for(const p of poles){const x=g2(lerp(p[0],p[2],.35)),y=g2(lerp(p[1],p[3],.35)),R=33/(2*HALF)*GT,g=c.createRadialGradient(x,y,0,x,y,R);g.addColorStop(0,'rgb(0,0,190)');g.addColorStop(.35,'rgb(0,0,105)');g.addColorStop(1,'rgb(0,0,0)');c.fillStyle=g;c.fillRect(x-R,y-R,2*R,2*R)}}),false);gmap.flipY=false;
const LOT=[[302,99],[354,84],[352,106],[339,114],[326,130],[318,142],[303,142]].map(p=>[wx(p[0]),wz(p[1])]);
const ROADS=[[[297,60],[294.5,95],[295.5,150],[297.5,200],[299,250],[300,300]],[[355,60],[354,84]],[[295,99],[310,88],[330,70],[345,61],[356,60]],[[354,84],[376,92]],[[303,140],[296,141]]].map(r=>r.map(p=>[wx(p[0]),wz(p[1])]));
const rail=[[418,60],[470,90],[510,114]].map(p=>[wx(p[0]),wz(p[1])]);
const PONDS=[[[368,73],[385,71],[398,73],[398,88],[393,93],[378,92],[367,86]],[[401,90],[418,90],[420,98],[412,104],[402,101]],[[476,128],[483,130],[483,143],[478,146],[474,138]],[[478,208],[488,200],[510,200],[510,232],[490,232],[479,222]]].map(r=>r.map(p=>[wx(p[0]),wz(p[1])]));
const dmap=tex(cvs(GT,GT,c=>{c.fillStyle='#000';c.fillRect(0,0,GT,GT);c.lineJoin=c.lineCap='round';c.fillStyle=c.strokeStyle='rgb(190,0,0)';path(c,LOT,1);c.fill();ROADS.forEach((r,i)=>{path(c,r);c.lineWidth=(i==0?9:8)/(2*HALF)*GT;c.stroke()});
 path(c,rail);c.lineWidth=6;c.strokeStyle='rgb(150,0,0)';c.stroke();c.fillStyle='rgb(0,255,0)';for(const p of PONDS){path(c,p,1);c.fill()}}),false);dmap.flipY=false;

const snowMat=new THREE.MeshLambertMaterial({color:0xffffff});
snowMat.onBeforeCompile=s=>{Object.assign(s.uniforms,U,{uG:{value:gmap},uD:{value:dmap}});
 s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vW;').replace('#include <begin_vertex>','#include <begin_vertex>\nvW=position;');
 s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
 varying vec3 vW;uniform sampler2D uG,uD;uniform float uNight,uPow;
 float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
 float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+1.),f.x),f.y);}
 vec4 gm_;`).replace('#include <color_fragment>',`#include <color_fragment>
 vec2 uv_=(vW.xz+${HALF.toFixed(2)})/${(2*HALF).toFixed(2)};float in_=step(0.,uv_.x)*step(uv_.x,1.)*step(0.,uv_.y)*step(uv_.y,1.);
 gm_=texture2D(uG,uv_)*in_;float ga_=texture2D(uG,(floor(uv_*1024.)+.5)/1024.).g;vec4 dm_=texture2D(uD,uv_)*in_;float ds_=distance(vW,cameraPosition);
 float big=ns(vW.xz*.035)*.6+ns(vW.xz*.11)*.4,fine=ns(vW.xz*1.7)*.5+ns(vW.xz*5.3)*.5;
 float run_=smoothstep(.88,1.,gm_.r);
 vec3 sn=mix(vec3(.90,.925,.965),vec3(.985,.99,1.),big);
 sn*=1.-(1.-run_)*.10*(1.-fine)*smoothstep(140.,20.,ds_);
 float an_=ga_*3.14159;float rp_=run_;run_*=1.-uPow;float co_=sin(dot(vW.xz,vec2(cos(an_),sin(an_)))*13.);
 sn*=1.-run_*(.055+.055*co_)*smoothstep(38.,4.,ds_);
 sn*=1.-run_*.035*sin(dot(vW.xz,vec2(cos(an_),sin(an_)))*1.15)*smoothstep(500.,60.,ds_);
 sn*=mix(1.,.955,run_);
 sn*=1.-uPow*(.035*ns(vW.xz*vec2(.35,.9))+.03*ns(vW.xz*2.4))*smoothstep(90.,6.,ds_);sn=mix(sn,vec3(.97,.98,1.),uPow*.35*big);
 float pl=smoothstep(.2,.6,dm_.r)*(1.-uPow*.55);sn=mix(sn,mix(vec3(.50,.52,.56),vec3(.80,.82,.86),ns(vW.xz*vec2(.22,.5))),pl*.8);
 sn=mix(sn,mix(vec3(.66,.78,.88),vec3(.86,.92,.97),ns(vW.xz*.06)),dm_.g);
 float out_=1.-in_;if(out_>0.){float wd=smoothstep(.50,.62,ns(vW.xz*.006)*.65+ns(vW.xz*.021)*.35)*smoothstep(430.,620.,max(abs(vW.x),abs(vW.z)));sn=mix(sn,mix(vec3(.30,.31,.33),vec3(.50,.49,.50),ns(vW.xz*vec2(.09,.16))),wd*.8);}
 diffuseColor.rgb=sn;`).replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
 totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.9,.74)*gm_.b*uNight*.56;`)
 // physically based snow: groomed is smoother than fresh snow, powder softer still, frozen ponds glassy, the lot rough
 .replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
 roughnessFactor=mix(mix(.78,.6,rp_*(1.-uPow)),.84,uPow);roughnessFactor=mix(roughnessFactor,.16,dm_.g);roughnessFactor=mix(roughnessFactor,.88,pl);`)
 .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
 #if NUM_DIR_LIGHTS>0
 {vec2 c_=floor(vW.xz*34.);float g_=h2(c_+floor(vW.y*3.));float k_=step(.9965,g_)*smoothstep(14.,2.,ds_)*(1.-dm_.g)*(1.-pl);
 if(k_>0.){normal=normalize(mix(normal,normalize(directionalLights[0].direction+normalize(vViewPosition)),.85));roughnessFactor=.05;}}
 #endif`)};
if(snowMat.pbr){snowMat.pbr.uDS.value=.9;snowMat.pbr.uDK.value=.5;snowMat.pbr.uDR.value=.2;snowMat.pbr.uDT.value=PBRD.coarse}
{const K=60;for(let cj=0;cj<8;cj++)for(let ci=0;ci<8;ci++){const n=K+1,p=new Float32Array(n*n*3),no=new Float32Array(n*n*3),ix=new Uint16Array(K*K*6);let o=0;
 for(let j=0;j<n;j++)for(let i=0;i<n;i++){const a=ci*K+i,b=cj*K+j,k=(j*n+i)*3,h=(q,r)=>Hf[clamp(r,0,M-1)*M+clamp(q,0,M-1)];p[k]=a*CELL-HALF;p[k+1]=h(a,b);p[k+2]=b*CELL-HALF;
  const ps=PK.S(p[k],p[k+2]),pu=PK.U(p[k],p[k+2]);if(ps>PK.s0&&ps<PK.s1&&pu>PK.u0&&pu<PK.u1)p[k+1]=gh(p[k],p[k+2])-(ps>PK.s0+3&&ps<PK.s1-3&&pu>PK.u0+3&&pu<PK.u1-3?7:0); // the fine park mesh covers this
  const ms=MG.S(p[k],p[k+2]),mu=MG.U(p[k],p[k+2]);if(ms>MG.s0+3&&ms<MG.s1-3&&mu>MG.u0+3&&mu<MG.u1-3)p[k+1]-=4;
  const nx=h(a-1,b)-h(a+1,b),nz=h(a,b-1)-h(a,b+1),l=hypot(nx,2*CELL,nz);no[k]=nx/l;no[k+1]=2*CELL/l;no[k+2]=nz/l;
  if(i<K&&j<K){const q=j*n+i;ix[o++]=q;ix[o++]=q+n;ix[o++]=q+1;ix[o++]=q+1;ix[o++]=q+n;ix[o++]=q+n+1}}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(p,3));g.setAttribute('normal',new THREE.BufferAttribute(no,3));g.setIndex(new THREE.BufferAttribute(ix,1));g.computeBoundingSphere();mesh(g,snowMat,false,true)}}
// the park gets its own finer mesh so lips and pipe walls are crisp
{const us=[],ss=[];for(let u=PK.u0;u<PK.u1;u+=(u>33.2&&u<50.8)?.32:.75)us.push(u);us.push(PK.u1);const cut=JUMPS.flatMap(j=>[j.s-.01,j.s+.05]);for(let s=PK.s0;s<PK.s1;s+=.6)if(!cut.some(c=>abs(c-s)<.25))ss.push(s);ss.push(PK.s1,...cut);ss.sort((a,b)=>a-b);
 const n=us.length,Q=90,nv=V(0,0,0);for(let q=0;q<ss.length-1;q+=Q){const r=ss.slice(q,q+Q+1),p=[],no=[],ix=[];r.forEach((s,j)=>us.forEach((u,i)=>{const[x,z]=PK.at(s,u);p.push(x,gh(x,z)+.015,z);gn(x,z,nv);no.push(nv.x,nv.y,nv.z);if(j&&i){const k=j*n+i;ix.push(k-n-1,k-n,k-1,k-n,k,k-1)}}));
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(no,3));g.setIndex(ix);mesh(g,snowMat,true,true)}}
{const n=Math.ceil((MG.u1-MG.u0)/.45),nv=V(0,0,0);for(let q=MG.s0;q<MG.s1-1;q+=64){const r=142,p=[],no=[],ix=[];for(let j=0;j<=r;j++)for(let i=0;i<=n;i++){const[x,z]=MG.at(q+64*j/r,lerp(MG.u0,MG.u1,i/n));p.push(x,gh(x,z)+.015,z);gn(x,z,nv);no.push(nv.x,nv.y,nv.z);if(j&&i){const w=n+1,k=j*w+i;ix.push(k-w-1,k-w,k-1,k-w,k,k-1)}}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(no,3));g.setIndex(ix);mesh(g,snowMat,true,true)}}
// countryside beyond the surveyed square
const hills=(x,z)=>4+9*sin(x*.0031+1.3)*cos(z*.0027)+5*sin(x*.0071-z*.0052);
const farH=(x,z)=>{const m=max(abs(x),abs(z));if(m<=HALF)return gh(x,z);const s=m/HALF;return lerp(gh(x/s,z/s),hills(x,z),sm(1,1.5,s))};
{const b=[],st=240;for(const[e,f]of[[0,-1],[1,0],[0,1],[-1,0]])for(let i=0;i<st;i++){const t=(i/st*2-1)*HALF;b.push(f==-1?[t,-HALF]:e==1?[HALF,t]:f==1?[-t,HALF]:[-HALF,-t])}
 const sc=[1,1.04,1.1,1.18,1.3,1.5,1.8,2.3,3,4,6,9],n=b.length,p=[],ix=[];sc.forEach((s,k)=>{b.forEach(q=>{const x=q[0]*s,z=q[1]*s;p.push(x,farH(x,z),z)});if(k)for(let i=0;i<n;i++){const a=(k-1)*n+i,c=(k-1)*n+(i+1)%n,d=k*n+i,e=k*n+(i+1)%n;ix.push(a,c,d,c,e,d)}});
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setIndex(ix);g.computeVertexNormals();mesh(g,snowMat,false,false)}

/* ---------- sky ---------- */
const skyU={top:{value:new THREE.Color()},hor:{value:new THREE.Color()},sc:{value:new THREE.Color()},sd:{value:V(0,1,0)},gl:{value:0},ni:{value:0}};
const sky=new THREE.Mesh(new THREE.SphereGeometry(4600,32,20),new THREE.ShaderMaterial({uniforms:skyU,side:THREE.BackSide,depthWrite:false,fog:false,vertexShader:'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`varying vec3 d;uniform vec3 top,hor,sc,sd;uniform float gl,ni;
 float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
 void main(){vec3 v=normalize(d);float y=max(v.y,0.);vec3 c=mix(hor,top,pow(smoothstep(0.,.62,y),.62));float m=max(dot(v,sd),0.);
 c+=sc*gl*(pow(m,6.)*.28+pow(m,60.)*.35);c+=sc*smoothstep(.99955,.9998,m)*(ni>.5?.8:1.5);
 vec2 p=v.xz/(y+.16);float cl=n(p*1.1)*.5+n(p*2.6+3.)*.3+n(p*6.)*.2;cl=smoothstep(.5,.82,cl)*smoothstep(.03,.22,y);c=mix(c,mix(hor,sc,.35)*(ni>.5?.55:1.06),cl*(ni>.5?.35:.6));
 vec2 q=v.xz/(y+.4)*150.;float st=step(.99,h(floor(q)))*smoothstep(.45,.1,length(fract(q)-.5));c+=st*(step(.5,ni))*(1.-cl)*smoothstep(.05,.3,y);
 gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
 }`}));sky.frustumCulled=false;sky.renderOrder=-1;scene.add(sky);

/* ---------- trees ---------- */
const cone=(r,h,y,seg=7,tip=.72)=>{const g=new THREE.ConeGeometry(r,h,seg,1,true).toNonIndexed(),p=g.attributes.position,c=new Float32Array(p.count*3),a=new THREE.Color(0x24452f),b=new THREE.Color(0xe9f1f7);for(let i=0;i<p.count;i++){col.copy(a).lerp(b,p.getY(i)>0?tip:.06+.16*((i*7)%3)/2);col.toArray(c,i*3)}g.setAttribute('color',new THREE.BufferAttribute(c,3));g.translate(0,y,0);return g};
const pineG=merge([[cyl(.12,.17,1.3,5),0x4a3626,T(0,.6,0)],[cone(1.75,2.6,2.1)],[cone(1.4,2.4,3.5)],[cone(1.02,2.1,4.9)],[cone(.6,1.9,6.2,6)]]);
const pineFar=merge([[cone(1.6,4,2.6,5,.5)],[cone(1,3.2,5.4,5,.6)]]);
const bare=k=>tex(cvs(512,512,c=>{c.scale(2,2);seed=90+k*31;c.lineCap='round';const br=(x,y,a,l,w)=>{if(w<.34||l<3)return;const X=x+cos(a)*l,Y=y+sin(a)*l;c.strokeStyle=w>3?'#85756a':'#a59589';c.lineWidth=w;c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.stroke();if(w>1.6){c.strokeStyle='rgba(240,246,252,.7)';c.lineWidth=w*.3;c.beginPath();c.moveTo(x-w*.25,y);c.lineTo(X-w*.25,Y);c.stroke()}
 const n=w>5?3:2;for(let i=0;i<n;i++)br(X,Y,a+(rnd()-.5)*1.25+(i-(n-1)/2)*.55,l*(.68+rnd()*.2),w*.64);if(w>.8&&rnd()<.8)br(lerp(x,X,.6),lerp(y,Y,.6),a+(rnd()<.5?-1:1)*(.6+rnd()*.5),l*.62,w*.5)};br(128,256,-PI/2,54,8)}));
const cross=(()=>{const a=new THREE.PlaneGeometry(7.4,8.6),b=a.clone().rotateY(PI/2);a.translate(0,4.25,0);b.translate(0,4.25,0);const g=new THREE.BufferGeometry(),A=a.toNonIndexed(),B=b.toNonIndexed();for(const[k,n]of[['position',3],['uv',2]]){const r=new Float32Array(12*n);r.set(A.attributes[k].array);r.set(B.attributes[k].array,6*n);g.setAttribute(k,new THREE.BufferAttribute(r,n))}const no=new Float32Array(36);for(let i=0;i<12;i++)no[i*3+1]=1;g.setAttribute('normal',new THREE.BufferAttribute(no,3));return g})();
const bareM=[0,1,2].map(k=>new THREE.MeshLambertMaterial({map:bare(k),alphaTest:.22,alphaToCoverage:true,side:THREE.DoubleSide}));
const tq=u16(D.t),trees=[];seed=21;
for(let i=0;i<tq.length;i+=2){const x=wx(270+tq[i]/200),z=wz(60+tq[i+1]/200),hand=i/2<D.nh;
 if(!hand&&(ROADS.some((r,k)=>{for(let q=1;q<r.length;q++)if(segD(x,z,r[q-1],r[q])<7)return 1})||segD(x,z,rail[0],rail[1])<5||segD(x,z,rail[1],rail[2])<5||PONDS.some(p=>inPoly(x,z,p))))continue;
 const pz=sin(x*.02+z*.013)+sin(z*.031-x*.011)+rnd()*1.6-.8;trees.push([x,z,hand?(i%5==0):pz>.55,.75+rnd()*.65,rnd()*6.3,(rnd()*3)|0]);if(inPoly(x,z)||hand)addC(x,z,.5)}
// the tree line along the left side of the race hill
for(let i=0;i<15;i++){const[x,z]=RC.at(38+i*5.2+rnd()*3,-17.5-rnd()*8-(i%3)*2);trees.push([x,z,i%4==1,.85+rnd()*.45,rnd()*6,i%3]);addC(x,z,.5)}
// pines by the bottom of Yellow, as on the old map
for(let i=0;i<26;i++){const t=i/25,x=wx(lerp(404,466,t)),z=wz(lerp(106.5,94.5,t)+rnd()*2);trees.push([x,z,1,.8+rnd()*.5,rnd()*6,0])}
function plant(list,geo,mat,cast,size=170){const m=new Map();for(const t of list){const k=floor(t[0]/size)+','+floor(t[1]/size);(m.get(k)||m.set(k,[]).get(k)).push(t)}
 const q=new THREE.Quaternion(),up=V(0,1,0);for(const l of m.values()){const I=new THREE.InstancedMesh(geo,mat,l.length);l.forEach((t,i)=>{q.setFromAxisAngle(up,t[4]);I.setMatrixAt(i,new THREE.Matrix4().compose(V(t[0],farH(t[0],t[1])-.15,t[1]),q,V(t[3],t[3]*(1+.2*sin(t[4])),t[3])));col.setHSL(.6,.1,.86+.14*sin(t[4]*3));I.setColorAt(i,col)});I.castShadow=cast;I.computeBoundingSphere();scene.add(I)}}
plant(trees.filter(t=>t[2]),pineG,VC,true);for(let k=0;k<3;k++)plant(trees.filter(t=>!t[2]&&t[5]==k),cross,bareM[k],true);
{const far=[[],[],[]];const nF=TOUCH||HEADSET?1500:2800;for(let i=0;i<nF;i++){const a=rnd()*2*PI,r=440+rnd()*rnd()*1500,x=cos(a)*r*1.1,z=sin(a)*r*1.1;if(max(abs(x),abs(z))<HALF+3||sin(x*.008)*cos(z*.009+1)>.45)continue;far[rnd()<.35?0:rnd()<.5?1:2].push([x,z,0,1+rnd()*.7,rnd()*6,0])}
 plant(far[0],pineFar,VC,false,700);plant(far[1],cross,bareM[0],false,700);plant(far[2],cross,bareM[1],false,700)}
