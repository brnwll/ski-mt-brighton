/* ==========================================================================
   Easter egg: ski in through the lodge doors to find "Black Diamond Brawl",
   an original one-on-one arcade fighter. Everything is drawn in code.
   ========================================================================== */
const arc=(()=>{
const W=384,H=224,FL=198,WW=560,$a=i=>document.getElementById(i);
const CH=[
 {id:'patch',n:'PATCH',sub:'Ski Patrol',c:'#d3262c',c2:'#f4c430',p:'#23283a',skin:'#e0a77c',hat:'helm',hc:'#f2f2f2',sp:'sled',spn:'Runaway Sled',k:1,v:1.0},
 {id:'lefty',n:'LEFTY',sub:'Lift Operator',c:'#e07b1c',c2:'#3a2a1c',p:'#4a5a3a',skin:'#c98d63',hat:'flap',hc:'#7a4a28',sp:'bar',spn:'Flying Safety Bar',k:1.07,v:.88},
 {id:'neon',n:'NEON',sub:'Hot-Dogger, 1989',c:'#ff3fa4',c2:'#28e0d0',p:'#5b2bd6',skin:'#8a5a3c',hat:'band',hc:'#f6ff4a',sp:'heli',spn:'Helicopter',k:.97,v:1.18},
 {id:'yeti',n:'YETI',sub:'Lives behind Silver',c:'#e6eef7',c2:'#b9cbe0',p:'#d5e1ef',skin:'#6f93c4',hat:'fur',hc:'#e6eef7',sp:'roll',spn:'Boulder Roll',k:1.14,v:.92},
 {id:'winter',n:'OLD MAN WINTER',sub:'The Boss',c:'#31508f',c2:'#a8d8ff',p:'#22386b',skin:'#c9dcec',hat:'ice',hc:'#bfe6ff',sp:'shard',spn:'Ice Storm',k:1.16,v:.95}];
const ATK={punch:{d:17,a:[4,8],dm:5,r:47,y:[44,62],kb:2.2,st:13},kick:{d:24,a:[8,13],dm:8,r:57,y:[36,64],kb:3.4,st:16},upper:{d:32,a:[6,13],dm:15,r:45,y:[30,92],kb:2.2,up:-7.4},sweep:{d:27,a:[8,13],dm:6,r:55,y:[0,16],kb:1.2,up:-3.2,low:1},jkick:{d:60,a:[3,60],dm:9,r:44,y:[10,48],kb:3,st:18,over:1},thrw:{d:30,a:[6,7],dm:11,r:46,y:[20,70],kb:-3.4,up:-5.6,grab:1}};
const P0={lean:6,u1:42,f1:112,u2:18,f2:96,t1:26,s1:-4,t2:-20,s2:-32,hd:0,rot:0};
const po=o=>Object.assign({},P0,o),PZ={idle:P0,crouch:po({lean:20,t1:88,s1:-14,t2:58,s2:-66,u1:50,f1:120}),block:po({lean:-2,u1:72,f1:166,u2:58,f2:158}),cblock:po({lean:14,t1:88,s1:-14,t2:58,s2:-66,u1:78,f1:168,u2:66,f2:160}),
 punch0:po({lean:-4,u1:-20,f1:80}),punch:po({lean:16,u1:90,f1:91,u2:-28,f2:60,t1:40,s1:4,t2:-32,s2:-40}),kick0:po({lean:-8,t1:80,s1:-30}),kick:po({lean:-24,t1:98,s1:101,t2:-4,s2:-10,u1:20,f1:80,u2:-30,f2:30}),
 upper0:po({lean:24,t1:70,s1:-10,t2:40,s2:-50,u1:-10,f1:40}),upper:po({lean:-8,u1:166,f1:174,u2:-20,f2:20,t1:14,s1:0,t2:-14,s2:-16,hd:-18}),sweep:po({lean:-16,t1:90,s1:92,t2:76,s2:-60,u2:-40,f2:-10}),
 jump:po({t1:72,s1:-26,t2:38,s2:-54,u1:66,f1:128,u2:40,f2:110}),jkick:po({lean:-6,t1:66,s1:72,t2:70,s2:-46,u1:20,f1:70,u2:-30,f2:20}),hit:po({lean:-22,hd:-24,u1:-6,f1:40,u2:-30,f2:10,t1:20,s1:-6}),low:po({lean:20,hd:16,u1:30,f1:60}),
 fall:po({lean:-10,hd:-20,u1:130,f1:150,u2:110,f2:140,t1:50,s1:20,t2:20,s2:0,rot:-70}),down:po({lean:0,u1:150,f1:170,u2:30,f2:20,t1:10,s1:4,t2:-6,s2:-12,rot:-89}),cast:po({lean:14,u1:92,f1:92,u2:78,f2:88,t1:38,s1:0,t2:-30,s2:-40}),
 ball:po({lean:80,t1:120,s1:-40,t2:110,s2:-50,u1:80,f1:20,u2:70,f2:10,hd:40}),heli:po({lean:0,u1:90,f1:90,u2:-90,f2:-90,t1:8,s1:4,t2:-8,s2:-4}),win:po({lean:0,u1:168,f1:176,u2:-168,f2:-176,t1:10,s1:2,t2:-10,s2:-4,hd:-8}),dizzy:po({lean:14,hd:22,u1:8,f1:14,u2:-6,f2:4,t1:16,s1:-10,t2:-12,s2:-26}),grab:po({lean:10,u1:96,f1:80,u2:88,f2:76})};

let cv,g,lo,c,raf=0,on=false,mode='attract',tm=0,sel=[0,2],two=false,lock=[0,0],F=[],pr=[],fx=[],rd=1,wins=[0,0],clk=60,ck=0,ph='',pt=0,stop=0,shake=0,lad=[],li=0,bg=null,bgk='',camx=0,txt='',txs='',onExit=null,perf=false,step_=0,champ=false,cpuLv=0,acc=0,lastT=0;
const inp=[0,1].map(()=>({l:0,r:0,u:0,d:0,P:0,K:0,B:0,S:0,b:{}})),R=Math.random;
const SET={KeyA:[0,'l'],KeyD:[0,'r'],KeyW:[0,'u'],KeyS:[0,'d'],KeyF:[0,'P'],KeyG:[0,'K'],KeyH:[0,'B'],KeyR:[0,'S'],ArrowLeft:[1,'l'],ArrowRight:[1,'r'],ArrowUp:[1,'u'],ArrowDown:[1,'d'],KeyJ:[1,'P'],KeyK:[1,'K'],KeyL:[1,'B'],KeyI:[1,'S'],KeyZ:[1,'P'],KeyX:[1,'K'],KeyC:[1,'B'],KeyV:[1,'S'],Space:[1,'S']};
const press=(p,k,v)=>{const i=inp[p];if(v&&!i[k])i.b[k]=9;i[k]=v};
const took=(p,k)=>{const b=inp[p].b;if(b[k]>0){b[k]=0;return true}return false};
const clr=()=>inp.forEach(i=>{for(const k of'lrudPKBS')i[k]=0;i.b={}});

/* sound: short synth hits and a small original riff */
const nz=(v,f,d)=>{if(!ac||!snd)return;const n=ac.createBuffer(1,ac.sampleRate*d|0,ac.sampleRate),a=n.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=(R()*2-1)*(1-i/a.length);const s=ac.createBufferSource(),q=ac.createBiquadFilter(),k=ac.createGain();s.buffer=n;q.type='lowpass';q.frequency.value=f;k.gain.value=v;s.connect(q).connect(k).connect(mg);s.start()};
const tone=(f,d,v,ty='square',to)=>{if(!ac||!snd)return;const o=ac.createOscillator(),k=ac.createGain(),t=ac.currentTime;o.type=ty;o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+d);k.gain.setValueAtTime(v,t);k.gain.exponentialRampToValueAtTime(.0008,t+d);o.connect(k).connect(mg);o.start(t);o.stop(t+d+.02)};
const sfx={hit:()=>{nz(.5,1500,.12);tone(160,.12,.25,'triangle',60)},big:()=>{nz(.7,900,.28);tone(120,.3,.35,'triangle',35)},block:()=>{tone(300,.05,.08);nz(.15,3000,.05)},whoosh:()=>nz(.12,2600,.1),sel:()=>tone(520,.06,.08),ok:()=>{tone(520,.08,.1);setTimeout(()=>tone(780,.16,.1),80)},gong:()=>{tone(98,1.1,.3,'triangle',92);tone(147,.9,.12,'sine')},proj:()=>tone(700,.25,.08,'sawtooth',180)};
const BASS=[40,0,40,52,0,40,43,0,38,0,38,50,0,45,43,41],LEAD=[0,64,0,0,67,0,71,0,0,69,0,66,0,0,62,0];
const mid=n=>440*Math.pow(2,(n-69)/12);
function music(){if(step_%8)return;const i=(step_/8|0)%16,b=(step_/128|0)%4,up=b==3?3:0;if(BASS[i])tone(mid(BASS[i]+up),.13,.07,'sawtooth');if(b&&LEAD[i])tone(mid(LEAD[i]+up),.16,.028);if(i%4==2)nz(.05,5000,.04);if(i%8==0)tone(80,.1,.16,'sine',40)}

/* ---------- drawing the fighters ---------- */
const rad=a=>a*Math.PI/180,OUT='#10131f';
function seg(q,x,y,a,l,w,col){const X=x+Math.sin(rad(a))*l,Y=y+Math.cos(rad(a))*l;q.push([x,y,X,Y,w,col]);return[X,Y]}
function drawF(f,x,y,o={}){const h=f.ch,k=h.k*(o.k||1),p=f.ps,B=[],q=[],fat=h.id=='yeti'||h.id=='winter'?1.35:1;
 c.save();c.translate(Math.round(x),Math.round(y));c.scale(f.face*k,k);
 // put the lowest foot on the floor
 const leg=(t,s)=>Math.cos(rad(t))*17+Math.cos(rad(s))*18,hy=-Math.max(leg(p.t1,p.s1),leg(p.t2,p.s2),10)-3;
 c.translate(0,p.rot?lerp(hy,-9,Math.min(1,Math.abs(p.rot)/85)):hy);if(p.rot)c.rotate(rad(p.rot));if(f.spin)c.rotate(f.spin);
 const shx=Math.sin(rad(p.lean))*25,shy=-Math.cos(rad(p.lean))*25,fur=h.hat=='fur';
 // back limbs, then body, then front limbs
 const arm=(L,sx,u,fo,dk)=>{const[ax,ay]=seg(L,shx+sx,shy+3,u,13,7*fat,dk?sh(h.c,.72):h.c),[bx,by]=seg(L,ax,ay,fo,12,6*fat,dk?sh(h.c,.72):h.c);L.push([bx,by,bx+Math.sin(rad(fo))*3,by+Math.cos(rad(fo))*3,7*fat,fur?h.skin:'#1b2030'])};
 const lg=(L,t,s,dk)=>{const[ax,ay]=seg(L,t===p.t1?2:-2,0,t,17,9*fat,dk?sh(h.p,.7):h.p),[bx,by]=seg(L,ax,ay,s,17,7.5*fat,dk?sh(h.p,.7):h.p);const a=s>60?s-8:s;L.push([bx,by,bx+Math.cos(rad(a))*6,by-Math.sin(rad(a))*6+1,6.5*fat,fur?h.skin:dk?'#0f1220':'#1b2030'])};
 arm(B,-2,p.u2,p.f2,1);lg(B,p.t2,p.s2,1);lg(q,p.t1,p.s1);const A=[];arm(A,2,p.u1,p.f1);
 const strokes=L=>{c.lineCap='round';for(const s of L){c.strokeStyle=OUT;c.lineWidth=s[4]+2.4;c.beginPath();c.moveTo(s[0],s[1]);c.lineTo(s[2],s[3]);c.stroke()}for(const s of L){c.strokeStyle=f.flash>0?'#fff':s[5];c.lineWidth=s[4];c.beginPath();c.moveTo(s[0],s[1]);c.lineTo(s[2],s[3]);c.stroke();if(fur){c.strokeStyle='#ffffff99';c.lineWidth=1.4;c.beginPath();c.moveTo(s[0]-1,s[1]);c.lineTo(s[2]-1,s[3]);c.stroke()}}};
 strokes(B);strokes(q);
 c.lineCap='round';for(const[w,col]of[[18*fat+2.4,OUT],[18*fat,f.flash>0?'#fff':h.c]]){c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(0,-5);c.lineTo(shx*.86,shy*.86);c.stroke()}
 if(!f.flash){c.save();c.lineWidth=3.4;c.strokeStyle=h.c2;c.lineCap='butt';const nx=Math.cos(rad(p.lean)),ny=Math.sin(rad(p.lean));const mx=shx*.5,my=shy*.5;
  if(h.id=='patch'){c.beginPath();c.moveTo(mx-nx*9,my-ny*9);c.lineTo(mx+nx*9,my+ny*9);c.stroke()}else if(h.id=='neon'){c.beginPath();c.moveTo(mx-nx*9,my-ny*9+4);c.lineTo(mx,my-4);c.lineTo(mx+nx*9,my+ny*9+4);c.stroke()}else if(h.id=='lefty'){c.lineWidth=2.4;for(const e of[-4,4]){c.beginPath();c.moveTo(e,-2);c.lineTo(shx+e,shy+2);c.stroke()}}else if(h.id=='winter'){c.lineWidth=2.5;c.beginPath();c.moveTo(0,0);c.lineTo(shx,shy);c.stroke()}
  c.fillStyle='#10131f';c.fillRect(-8*fat,-3,16*fat,3);c.restore()}
 // head
 const hx=shx+Math.sin(rad(p.lean+p.hd))*11*Math.sqrt(fat),hy2=shy-Math.cos(rad(p.lean+p.hd))*11*Math.sqrt(fat),hr=7.6*Math.sqrt(fat);c.save();c.translate(hx,hy2);c.rotate(rad((p.lean+p.hd)*.7));
 const ci=(r,col,X=0,Y=0)=>{c.fillStyle=col;c.beginPath();c.arc(X,Y,r,0,7);c.fill()};ci(hr+1.3,OUT);ci(hr,f.flash>0?'#fff':h.skin);
 if(h.hat=='helm'){c.fillStyle=h.hc;c.beginPath();c.arc(-.5,-1,hr+.6,Math.PI*.95,Math.PI*2.02);c.fill();c.fillStyle='#20242f';c.fillRect(-hr,-2,hr*2+1,1.4);c.fillStyle='#ffa62b';c.fillRect(0,-1.6,hr+1.4,4)}
 if(h.hat=='flap'){c.fillStyle=h.hc;c.beginPath();c.arc(0,-1.6,hr+.8,Math.PI,0);c.fill();c.fillRect(-hr-.6,-2,4.6,9);c.fillStyle='#d9bd92';c.fillRect(-hr-.8,-3.2,hr*2+2.4,3);c.fillStyle='#4a2d18';c.fillRect(1,3,hr-1,3)}
 if(h.hat=='band'){c.fillStyle='#2a160c';c.beginPath();c.arc(-1.4,-1.8,hr+1.4,Math.PI*.82,Math.PI*1.95);c.fill();c.fillStyle=h.hc;c.fillRect(-hr-.4,-4,hr*2+1.2,2.8);c.fillStyle='#19e3ff';c.fillRect(1,-.8,hr+.6,3.2)}
 if(fur){c.fillStyle=h.hc;c.beginPath();for(let i=0;i<=10;i++){const a=Math.PI*(.72+i*.128),r=hr+(i%2?4.4:1.6);c.lineTo(Math.cos(a)*r,Math.sin(a)*r)}c.closePath();c.fill();ci(hr-2.4,h.skin,1.8,1);c.fillStyle='#fff';c.fillRect(3,4.4,2,2.6);c.fillRect(6.6,4.4,1.8,2.2)}
 if(h.hat=='ice'){c.fillStyle=h.hc;for(const[X,L]of[[-6,7],[-2,11],[2.4,9],[6,6]]){c.beginPath();c.moveTo(X-2.4,-5);c.lineTo(X,-5-L);c.lineTo(X+2.4,-5);c.fill()}c.fillStyle='#f3f9ff';c.beginPath();c.moveTo(-4,2);c.lineTo(hr+1,1);c.lineTo(5,19);c.lineTo(0,14);c.closePath();c.fill()}
 if(h.hat!='helm'&&h.hat!='band'){c.fillStyle='#fff';c.fillRect(2.4,-1.6,3.4,2.4);c.fillStyle=h.id=='winter'?'#1aa0ff':'#111';c.fillRect(4.2,-1.6,1.6,2.2)}
 c.restore();strokes(A);c.restore()}
const sh=(hex,k)=>{const n=parseInt(hex.slice(1),16);return`rgb(${(n>>16)*k|0},${(n>>8&255)*k|0},${(n&255)*k|0})`};

/* ---------- stages ---------- */
const STG={summit:'Top of Red',lodge:'The Lodge',lot:'Parking Lot',storm:'Whiteout'};
function stage(k){if(bgk==k)return;bgk=k;bg=document.createElement('canvas');bg.width=WW;bg.height=H;const q=bg.getContext('2d');let s=11;const r=()=>(s=s*16807%2147483647)/2147483647,gr=(a,y0=0,y1=170)=>{const z=q.createLinearGradient(0,y0,0,y1);a.forEach((v,i)=>z.addColorStop(i/(a.length-1),v));q.fillStyle=z};
 if(k=='lodge'){gr(['#3a1f12','#6b3c20'],0,170);q.fillRect(0,0,WW,H);for(let y=0;y<170;y+=14){q.fillStyle='#00000044';q.fillRect(0,y,WW,2);q.fillStyle='#ffffff0c';q.fillRect(0,y+2,WW,1)}
  for(const x of[40,400]){q.fillStyle='#24140b';q.fillRect(x-4,26,100,74);gr(['#0c1740','#2a3f7d'],30,96);q.fillRect(x,30,92,66);q.fillStyle='#e9f1fa';q.beginPath();q.moveTo(x,96);q.lineTo(x+30,62);q.lineTo(x+52,78);q.lineTo(x+72,56);q.lineTo(x+92,80);q.lineTo(x+92,96);q.fill();q.fillStyle='#24140b';q.fillRect(x+44,30,4,66)}
  q.fillStyle='#6f6a6a';q.fillRect(226,50,108,130);for(let i=0;i<40;i++){q.fillStyle=['#5c5757','#827c7b','#6a6464'][i%3];q.fillRect(228+r()*92,52+r()*118,12,7)}q.fillStyle='#4a2a16';q.fillRect(216,66,128,9);q.fillStyle='#120a08';q.fillRect(248,104,64,72);
  for(const[x,y]of[[160,40],[176,40],[370,40]]){q.save();q.translate(x,y);q.fillStyle=x==160?'#d9242b':x==176?'#1f5fd0':'#f5c518';q.fillRect(0,0,5,104);q.beginPath();q.arc(2.5,0,2.5,Math.PI,0);q.fill();q.restore()}
  gr(['#7a4a26','#3c2010'],170,H);q.fillRect(0,170,WW,H-170);for(let i=-6;i<24;i++){q.strokeStyle='#00000040';q.beginPath();q.moveTo(WW/2+(i-9)*26,170);q.lineTo(WW/2+(i-9)*58,H);q.stroke()}}
 else{const N=k=='summit',Z=k=='storm';gr(N?['#070b24','#1b2456','#56407e']:Z?['#2b3d63','#6f88b3','#b4c6de']:['#4a3f86','#e0687a','#ffc47a']);q.fillRect(0,0,WW,H);
  if(N){for(let i=0;i<90;i++){q.fillStyle=`rgba(255,255,255,${.3+r()*.7})`;q.fillRect(r()*WW|0,r()*90|0,1,1)}q.fillStyle='#f4f0d8';q.beginPath();q.arc(440,38,15,0,7);q.fill();q.fillStyle='#141b45';q.beginPath();q.arc(447,34,13,0,7);q.fill()}
  // the two peaks, with the old lifts up them
  const hill=(a,col)=>{q.fillStyle=col;q.beginPath();q.moveTo(0,H);a.forEach(p=>q.lineTo(p[0],p[1]));q.lineTo(WW,H);q.fill()};hill([[0,140],[80,120],[170,74],[210,70],[290,116],[340,112],[430,52],[474,50],[560,104]],N?'#3b4a86':Z?'#9fb3d0':'#9a6f9e');hill([[0,150],[100,132],[190,96],[280,130],[350,126],[450,88],[560,134]],N?'#6f83bf':Z?'#c6d4e6':'#d7a3b4');
  if(!Z)for(const[a,b,C]of[[[60,150],[178,82],'#2bbf5c'],[[110,154],[200,80],'#3f86ff'],[[380,150],[440,64],'#111'],[[420,152],[462,62],'#ff3b3b'],[[520,150],[478,64],'#cfd6de']]){q.strokeStyle='#10131f88';q.beginPath();q.moveTo(...a);q.lineTo(...b);q.stroke();for(let i=0;i<=6;i++){const x=lerp(a[0],b[0],i/6),y=lerp(a[1],b[1],i/6);q.fillStyle=C;q.fillRect(x-1,y-4,2,7);q.fillRect(x-3,y-4,6,1.5);if(N){q.fillStyle='#ffe9b055';q.beginPath();q.arc(x+9,y+2,6,0,7);q.fill();q.fillStyle='#fff4d0';q.fillRect(x+8,y,2,2)}}}
  if(k=='lot'){q.fillStyle='#8e2f2a';q.fillRect(30,118,170,48);q.fillStyle='#eef3fa';q.beginPath();q.moveTo(22,120);q.lineTo(46,100);q.lineTo(186,100);q.lineTo(208,120);q.fill();for(let i=0;i<9;i++){q.fillStyle='#ffd98a';q.fillRect(40+i*18,132,10,9)}for(const x of[250,372]){q.fillStyle='#f2b21b';q.fillRect(x,122,106,44);q.fillStyle='#1b2030';q.fillRect(x+6,128,92,12);q.fillRect(x,148,106,2);q.beginPath();q.arc(x+22,167,8,0,7);q.arc(x+84,167,8,0,7);q.fill();q.fillStyle='#f6f9fc';q.fillRect(x,119,106,4)}}
  else{for(let i=0;i<26;i++){const x=r()*WW,y=140+r()*14,S=10+r()*12;q.fillStyle=N?'#1a2a4c':Z?'#5f7699':'#333';for(let j=0;j<3;j++){q.beginPath();q.moveTo(x-S*.5+j*2,y+14-j*S*.5);q.lineTo(x,y-S*.9-j*S*.45);q.lineTo(x+S*.5-j*2,y+14-j*S*.5);q.fill()}}}
  gr(N?['#aab9e6','#e8eefc']:Z?['#dbe6f3','#ffffff']:k=='lot'?['#c8b3bd','#efe3e6']:['#fff','#fff'],162,H);q.fillRect(0,164,WW,H-164);for(let i=0;i<60;i++){q.fillStyle='#5b6fa81c';q.fillRect(r()*WW,168+r()*54,20+r()*50,1.5)}
  if(N||Z)for(const[x,t]of[[70,'RED'],[470,'BLACK']]){q.fillStyle='#4a3020';q.fillRect(x+5,138,3,30);q.fillRect(x+46,138,3,30);q.fillStyle=t=='RED'?'#d9242b':'#1b1d22';q.fillRect(x,126,54,16);q.fillStyle='#fff';q.font='900 11px Overpass,Arial';q.textAlign='center';q.fillText(t,x+27,138)}}}
const crowd=()=>{if(bgk=='storm')return;for(let i=0;i<14;i++){const x=20+i*40+(i%3)*7-camx*.9,b=Math.abs(Math.sin(tm*.09+i*1.7))*(ph=='fight'?2.5:4.5);c.fillStyle=['#8e2740','#2b4c9b','#2f6b4f','#9b6a1c','#5a3b86'][i%5];c.fillRect(x-5,158-b,10,13);c.fillStyle='#e2b08c';c.fillRect(x-3,151-b,6,7);c.fillStyle=['#f5c518','#e8eef7','#d9242b'][i%3];c.fillRect(x-4,149-b,8,3)}};

/* ---------- fighting ---------- */
const newF=(i,x,face,cpu)=>({ch:CH[i],x,y:0,vx:0,vy:0,face,hp:100,s:'idle',t:0,a:null,at:0,ok:0,stun:0,cd:0,cpu,ps:{...P0},flash:0,ai:{n:0},spin:0,show:100,bl:0});
const puff=(x,y,n,col='#fff',sp=2.4)=>{for(let i=0;i<n;i++)fx.push({x,y,vx:(R()-.5)*sp*2,vy:-R()*sp*1.3-.4,l:18+R()*16,c:col,s:1+R()*2.4|0})};
const ground=f=>f.y>=0&&!['air','fall','down','ko','up'].includes(f.s);
const free=f=>ground(f)&&['idle','walk','crouch','block'].includes(f.s);
function start(f,a){f.s='atk';f.a=a;f.at=0;f.ok=0;f.vx=0;sfx.whoosh()}
function hit(a,d,m){if(['fall','down','up','ko'].includes(d.s)&&ph!='finish')return false;const low=d.bl==2,bk=(d.s=='block')&&d.face==-a.face&&!m.grab&&!(m.low&&!low)&&!(m.over&&low);
 const k=a.cpu?.58+.09*cpuLv:1,dir=a.face;if(bk){d.hp=Math.max(1,d.hp-m.dm*.12*k);d.vx=dir*m.kb*.9;a.vx=-dir*.8;d.stun=8;d.s='block';sfx.block();puff(d.x-dir*12,FL-48,3,'#ffe9a8',1.2);return true}
 if(m.grab&&d.s=='atk'&&d.at>3)return false;
 d.hp=Math.max(0,d.hp-m.dm*k);d.flash=4;a.ok=1;stop=m.dm>9?7:4;if(m.dm>9){shake=7;sfx.big()}else sfx.hit();puff(d.x-dir*6,FL+d.y-(m.low?10:50),m.dm>9?16:8);puff(d.x-dir*6,FL+d.y-(m.low?10:50),3,'#9fd4ff');
 d.a=null;d.spin=0;if(m.up||d.hp<=0||d.y<0){d.s='fall';d.vy=m.up||-4;d.vx=dir*(m.kb||2);d.y=Math.min(d.y,-1);d.t=0;d.bn=0}else{d.s='hit';d.stun=m.st||14;d.vx=dir*m.kb}return true}
function special(f){if(f.cd>0)return;const k=f.ch.sp;f.cd=k=='shard'?95:80;f.s='atk';f.at=0;f.ok=0;f.a=k;f.vx=0}
function spStep(f,o){const k=f.a,t=f.at;
 if(k=='sled'||k=='bar'||k=='shard'){if(t==14){sfx.proj();const n=k=='shard'?3:1;for(let i=0;i<n;i++)pr.push({k,x:f.x+f.face*24,y:k=='sled'?8:k=='bar'?46:30+i*18,vx:f.face*(k=='sled'?4.1:k=='bar'?4.6:3.6+i*.5),o:f,t:0})}if(t>34)f.s='idle'}
 else if(k=='roll'){if(t==10)sfx.proj();if(t>10&&t<44){f.vx=f.face*5.4;f.spin=(t-10)*.5;if(!f.ok&&Math.abs(o.x-f.x)<30&&o.y>-30){if(hit(f,o,{dm:11,kb:3.4,up:-4.6})){f.ok=1;f.at=44}}puff(f.x-f.face*10,FL-2,1)}if(t>=44){f.spin=0;f.vx*=.7}if(t>60)f.s='idle'}
 else if(k=='heli'){if(t==8){f.vy=-4.6;f.y=-1;sfx.proj()}if(t>8){f.vx=f.face*3.7;f.vy+=.25;f.y=Math.min(0,f.y+f.vy);f.hf=(t>>2)%2;if(!f.ok&&Math.abs(o.x-f.x)<36&&Math.abs(o.y-f.y)<62&&hit(f,o,{dm:10,kb:3.2,up:-4.4}))f.ok=1;if(f.y>=0&&t>14){f.y=0;f.hf=0;f.vx=0;if(t>50)f.s='idle'}}}}
function ctl(f,o,p){const i=inp[p],fw=f.face>0?i.r:i.l,bk=f.face>0?i.l:i.r;
 if(!free(f)){if(f.s=='air'&&!f.a&&(took(p,'K')||took(p,'P'))){f.a='jkick';f.at=0;f.ok=0;sfx.whoosh()}return}
 if(f.stun>0)return;f.face=o.x>=f.x?1:-1;
 if(i.B){f.s='block';f.bl=i.d?2:1;f.vx=0;return}
 if(took(p,'S')&&f.cd<=0&&ph!='finish'){special(f);return}
 if(took(p,'P')){if(i.d)start(f,'upper');else if(Math.abs(o.x-f.x)<43&&(o.s=='block'||fw)&&ground(o)&&ph!='finish')start(f,'thrw');else start(f,'punch');return}
 if(took(p,'K')){start(f,i.d?'sweep':'kick');return}
 if(i.u){f.s='air';f.a=null;f.vy=-7.6;f.y=-1;f.vx=(fw?2.5:bk?-2.3:0)*f.face*f.ch.v;tone(260,.1,.05,'square',420);return}
 if(i.d){f.s='crouch';f.vx=0;return}
 if(fw||bk){f.s='walk';f.vx=(fw?1.75:-1.4)*f.face*f.ch.v}else{f.s='idle';f.vx=0}}
function brain(f,o,p){const i=inp[p],A=f.ai,L=cpuLv,d=Math.abs(o.x-f.x),z=(a,n)=>{for(const k of'lrudPKBS')i[k]=0;i.b={};const fk=f.face>0?'r':'l',bk=f.face>0?'l':'r';for(const k of a)if(k=='f')i[fk]=1;else if(k=='b')i[bk]=1;else if('PKS'.includes(k))i.b[k]=9;else i[k]=1;A.n=n};
 if(A.n-->0)return;const r=R(),pj=pr.find(q=>q.o!==f&&Math.abs(q.x-f.x)<74&&(q.x-f.x)*q.vx<0);
 if(pj&&r<.25+.16*L)return pj.k=='sled'?z('u',8):z('B',20);
 if(o.s=='atk'&&d<74&&r<.14+.15*L)return z(o.a=='sweep'?'dB':'B',16);
 if(ph=='finish')return d>44?z('f',8):R()<.5?z('S',30):z('dP',30);
 const idle=.34-.07*L;if(r<idle)return z('',10+R()*22);const q=R();
 if(d>130)return q<.62?z('f',14+R()*18):q<.84?z('S',20):z('uf',6);
 if(d>62)return q<.5?z('f',8+R()*10):q<.68?(z('uf',17),A.j=1):q<.84?z('S',20):q<.93?z('b',10):z('B',14);
 if(o.s=='block'&&q<.2+.12*L)return z('fP',14);
 if(o.y<-20&&q<.2+.16*L)return z('dP',18);
 return q<.26?z('P',12):q<.5?z('K',16):q<.66?z('dK',18):q<.74+.03*L?z('dP',20):q<.86?z('b',14):z('B',14)}
function stepF(f,o,p){f.t++;if(f.cd>0)f.cd--;if(f.flash>0)f.flash--;f.show+=(f.hp-f.show)*.07;if(f.show<f.hp)f.show=f.hp;
 if((f.cpu||f.auto)&&(ph=='fight'||ph=='finish')&&f.s!='dizzy')brain(f,o,p);if(f.cpu&&f.s=='air'&&!f.a&&f.ai.j&&f.vy>0){inp[p].b.K=9;f.ai.j=0}
 if(f.s=='hit'||(f.s=='block'&&f.stun>0)){f.x+=f.vx;f.vx*=.84;if(--f.stun<=0)f.s='idle'}
 else if(f.s=='fall'){f.vy+=.42;f.y+=f.vy;f.x+=f.vx;if(f.y>=0){f.y=0;puff(f.x,FL,10);if(!f.bn&&Math.abs(f.vy)>4){f.bn=1;f.vy=-2.6;f.y=-1;nz(.3,500,.12)}else{f.s=f.hp<=0&&ph!='fight'||f.hp<=0?'ko':'down';f.t=0;f.vx=0}}}
 else if(f.s=='down'){if(f.t>24){f.s='up';f.t=0}}else if(f.s=='up'){if(f.t>15)f.s='idle'}
 if((ph=='fight'||(ph=='finish'&&f.s!='dizzy'))&&f.s!='ko')ctl(f,o,p);
 if(f.s=='walk')f.x+=f.vx;
 if(f.s=='air'){f.vy+=.42;f.y+=f.vy;f.x+=f.vx;if(f.y>=0){f.y=0;f.s='idle';f.a=null;puff(f.x,FL,4)}}
 if(f.s=='atk'||(f.s=='air'&&f.a)){f.at++;const m=ATK[f.a];if(!m)spStep(f,o);else{if(f.s=='atk'&&f.at<m.a[0]&&f.a!='sweep')f.x+=f.face*.7;if(!f.ok&&f.at>=m.a[0]&&f.at<=m.a[1]){const dx=(o.x-f.x)*f.face,hgt=(o.s=='crouch'||(o.s=='block'&&o.bl==2)||o.a=='sweep')?44:74,y0=m.y[0]-f.y,y1=m.y[1]-f.y,o0=-o.y;if(dx>-8&&dx<m.r*(.9+.1*f.ch.k)&&y1>o0&&y0<o0+hgt){if(hit(f,o,m)){f.ok=1;if(m.grab)o.x=f.x-f.face*18}}}if(f.s=='atk'&&f.at>=m.d)f.s=inp[p].d?'crouch':'idle'}if(f.s=='atk'&&!m)f.x+=f.vx}
 f.x=clamp(f.x,18,WW-18);
 // blend towards the pose for this state
 let z='idle',sp=.3;const a=f.a,t=f.at;if(f.s=='atk'||(f.s=='air'&&a)){sp=.55;if(a=='punch')z=t<3?'punch0':t<11?'punch':'idle';else if(a=='kick')z=t<6?'kick0':t<16?'kick':'idle';else if(a=='upper')z=t<5?'upper0':t<22?'upper':'idle';else if(a=='sweep')z=t<5?'crouch':t<18?'sweep':'crouch';else if(a=='jkick')z='jkick';else if(a=='thrw')z='grab';else if(a=='roll')z=t<46?'ball':'crouch';else if(a=='heli')z='heli';else z=t<30?'cast':'idle'}
 else z={crouch:'crouch',block:f.bl==2?'cblock':'block',air:'jump',hit:'hit',fall:'fall',down:'down',ko:'down',up:'crouch',win:'win',dizzy:'dizzy'}[f.s]||'idle';if(f.s=='fall'||f.s=='ko'||f.s=='down')sp=.28;
 const q=PZ[z],w=f.s=='walk'?Math.sin(f.t*.28)*24:0,b=f.s=='idle'?Math.sin(f.t*.11)*4:f.s=='dizzy'?Math.sin(f.t*.08)*12:0;for(const k in P0)f.ps[k]+=((q[k]+(k=='t1'?w+b*.5:k=='t2'?-w-b*.5:k=='s1'?w*.5:k=='s2'?-w*.5:k=='lean'?b*.6:k[0]=='u'?b:0))-f.ps[k])*sp}

function beginMatch(){F=[newF(sel[0],200,1,false),newF(two?sel[1]:lad[li],360,-1,!two)];cpuLv=two?0:li;wins=[0,0];rd=1;stage(two?['summit','lodge','lot'][R()*3|0]:['lot','summit','lodge','storm'][Math.min(li,3)]);mode='vs';tm=0;sfx.gong()}
function beginRound(){const keep=F.map(f=>f.ch);F=[newF(CH.indexOf(keep[0]),200,1,false),newF(CH.indexOf(keep[1]),360,-1,!two)];pr=[];clk=60;ck=0;ph='intro';pt=0;clr();camx=WW/2-W/2;perf=false;fx=[];if(arcAuto)F[0].auto=true}
function endMatch(w){mode=two?'over2':w==0?(li>=lad.length-1?'champ':'next'):'lose';tm=0;clr();if(mode=='champ'){store.set('champ','1');addGold();sfx.ok()}}
function phase(){pt++;const[a,b]=F,dead=F.findIndex(f=>f.hp<=0);
 if(ph=='intro'){txt=pt<70?(rd==3?'Final round':'Round '+rd):'Drop in!';if(pt==1||pt==70)sfx.gong();if(pt>105){ph='fight';txt='';clr()}}
 else if(ph=='fight'){if(++ck>=60){ck=0;clk--}if(dead>=0||clk<=0){const w=dead>=0?1-dead:a.hp===b.hp?-1:a.hp>b.hp?0:1;if(w>=0)wins[w]++;ph=w>=0&&wins[w]>=2&&dead>=0?'finish0':'end';F.w=w;pt=0;perf=w>=0&&F[w].hp>=100;pr=[];if(ph=='finish0')shake=10}}
 else if(ph=='finish0'){txt='';if(pt>64){const L=F[1-F.w];L.hp=1;L.s='dizzy';L.y=0;L.spin=0;L.vx=0;ph='finish';pt=0;clr();sfx.gong()}}
 else if(ph=='finish'){const w=F.w,L=F[1-w],V=F[w];txt="Wipe 'em out!";txs=V.cpu?'':(TOUCH?'Special: finishing move':'V or I: finishing move');if(L.s!='dizzy'&&L.s!='ko'&&L.s!='fall')L.s='dizzy';
  if(V.s!='atk'&&V.y>=0&&took(w,'S')){ph='bury';pt=0;V.s='win';L.s='dizzy';fin={x:camx+(V.x<L.x?-40:W+40),d:V.x<L.x?1:-1,r:12,c:0};tone(60,2.2,.3,'sawtooth',130);return}
  if(L.hp<=0||L.s=='ko'){ph='end';pt=0;txs=''}else if(pt>300){L.hp=0;L.s='fall';L.vy=-2;L.y=-1;ph='end';pt=0;txs=''}}
 else if(ph=='bury'){const L=F[1-F.w],s=fin;txs='';txt=fin.c?'Total wipeout!':'';s.r=Math.min(44,s.r+.5);s.x+=s.d*3.6;s.a=(s.a||0)+s.d*.11;shake=3;if(pt%3==0)puff(s.x,FL,3);if(pt%9==0)nz(.25,300,.2);if(!s.c&&Math.abs(s.x-L.x)<s.r*.8){s.c=1;sfx.big();puff(L.x,FL-30,26)}if(s.c){L.s='gone'}F[F.w].s='win';if(pt>165){ph='end';pt=60;L.hp=0}}
 else if(ph=='end'){const w=F.w;if(w>=0){if(F[w].y>=0&&pt>20)F[w].s='win';txt=pt<20?'':F[w].ch.n+' wins';txs=perf&&pt>50?'Clean run!':clk<=0?'Time':''}else{txt='Draw';txs='Time'}if(pt==22)sfx.ok();if(pt>150){txt=txs='';if(Math.max(...wins)>=2)endMatch(wins[0]>=2?0:1);else{if(w>=0||rd<3)rd=Math.min(3,rd+1);beginRound()}}}}
let fin=null,arcAuto=false;
function fight(){for(const p of fx){p.l--;p.x+=p.vx;p.y+=p.vy;p.vy+=.16}fx=fx.filter(p=>p.l>0&&p.y<FL+8).slice(-220);
 if(stop>0){stop--;return}phase();const[a,b]=F;stepF(a,b,0);stepF(b,a,1);
 if(ground(a)&&ground(b)&&a.s!='gone'&&b.s!='gone'){const d=b.x-a.x;if(Math.abs(d)<35){const m=(35-Math.abs(d))/2*(d<0?-1:1);a.x=clamp(a.x-m,18,WW-18);b.x=clamp(b.x+m,18,WW-18)}}
 const span=Math.abs(a.x-b.x);if(span>W-44){const m=(a.x+b.x)/2,e=(W-44)/2;a.x=clamp(a.x,m-e,m+e);b.x=clamp(b.x,m-e,m+e)}
 for(const p of pr){p.t++;p.x+=p.vx;const d=p.o===a?b:a;if(Math.abs(p.x-d.x)<17&&p.y<-d.y+(d.s=='crouch'||d.bl==2&&d.s=='block'?42:72)&&p.y>-d.y-4&&!['fall','down','up','ko','gone'].includes(d.s)){const f=p.o.face;p.o.face=Math.sign(p.vx);hit(p.o,d,p.k=='sled'?{dm:9,kb:2.4,up:-4.2}:p.k=='bar'?{dm:10,kb:3.6,st:18}:{dm:6,kb:2.6,st:14});p.o.face=f;p.x=-999;puff(d.x,FL-p.y,6)}}pr=pr.filter(p=>p.x>camx-40&&p.x<camx+W+40);
 camx+=(clamp((a.x+b.x)/2-W/2,0,WW-W)-camx)*.12}
function drawProj(p){const x=p.x-camx,y=FL-p.y;c.save();c.translate(x,y);c.scale(Math.sign(p.vx),1);if(p.k=='sled'){c.fillStyle=OUT;c.fillRect(-19,-6,36,11);c.fillStyle='#d3262c';c.fillRect(-18,-5,32,7);c.fillStyle='#f4c430';c.fillRect(-18,-2,32,2);c.strokeStyle='#d8dde3';c.lineWidth=2;c.beginPath();c.moveTo(-18,5);c.lineTo(13,5);c.quadraticCurveTo(20,4,19,-5);c.stroke();puff(p.x-Math.sign(p.vx)*18,FL,1,'#fff',1)}
 else if(p.k=='bar'){c.rotate(p.t*.5);c.strokeStyle=OUT;c.lineWidth=7;c.lineCap='round';c.beginPath();c.moveTo(-15,0);c.lineTo(15,0);c.stroke();c.strokeStyle='#e07b1c';c.lineWidth=4;c.stroke();c.fillStyle='#222';c.fillRect(-3,-4,6,8)}
 else{c.fillStyle='#e8f7ff';c.beginPath();c.moveTo(13,0);c.lineTo(-9,-5);c.lineTo(-13,0);c.lineTo(-9,5);c.fill();c.fillStyle='#7cc4ff';c.beginPath();c.moveTo(13,0);c.lineTo(-13,0);c.lineTo(-9,5);c.fill()}c.restore()}

/* ---------- screens ---------- */
const T2=(s,x,y,z=16,col='#fff',al='center',ol='#10131f')=>{g.font=`${z}px "Press Start 2P",ui-monospace,monospace`;g.textAlign=al;g.textBaseline='middle';if(ol){g.fillStyle=ol;for(const[a,b]of[[-2,0],[2,0],[0,-2],[0,2],[2,2],[3,3]])g.fillText(s,x+a,y+b)}g.fillStyle=col;g.fillText(s,x,y)};
const diamond=(x,y,r,col)=>{c.fillStyle=col;c.beginPath();c.moveTo(x,y-r);c.lineTo(x+r*.8,y);c.lineTo(x,y+r);c.lineTo(x-r*.8,y);c.fill()};
const doll=CH.map((_,i)=>newF(i,0,1,false));
function portrait(i,x,y,s,face=1,pz='idle'){const f=doll[i];f.face=face;f.t=tm+i*13;const b=Math.sin(f.t*.09)*4;for(const k in P0)f.ps[k]+=(PZ[pz][k]+(k[0]=='u'?b:k=='lean'?b*.4:0)-f.ps[k])*.2;drawF(f,x,y,{k:s})}
function draw(){c.imageSmoothingEnabled=false;c.setTransform(1,0,0,1,0,0);
 if(mode=='fight'){const sx=shake?(R()-.5)*shake|0:0,sy=shake?(R()-.5)*shake|0:0;if(shake)shake=Math.max(0,shake-.6);c.translate(sx,sy);c.drawImage(bg,-Math.round(camx),0);
  if(bgk=='lodge'){const x=248-camx;for(let i=0;i<9;i++){const h=20+Math.sin(tm*.21+i*2.1)*9+Math.sin(tm*.37+i)*6;c.fillStyle=['#ff6a1a','#ffb02e','#ffe07a'][i%3];c.beginPath();c.moveTo(x+6+i*6,176);c.quadraticCurveTo(x+4+i*6,176-h*.6,x+9+i*6,176-h);c.quadraticCurveTo(x+15+i*6,176-h*.5,x+13+i*6,176);c.fill()}}
  crowd();for(const f of F)if(f.s!='gone'){c.fillStyle='#1b254a55';c.beginPath();c.ellipse(f.x-camx,FL+1,Math.max(8,18+f.y*.08),4,0,0,7);c.fill()}
  const ord=F[1].s=='atk'?[0,1]:[1,0];for(const i of ord){const f=F[i];if(f.s=='gone')continue;const of=f.face;if(f.hf)f.face*=-1;drawF(f,f.x-camx,FL+f.y);f.face=of;if(f.s=='dizzy')for(let k=0;k<4;k++){const a=tm*.12+k*1.57;c.fillStyle='#ffe066';diamond(f.x-camx+Math.cos(a)*14+f.face*5,FL-84*f.ch.k+Math.sin(a)*4,3,'#ffe066')}}
  pr.forEach(drawProj);if(ph=='bury'&&fin){const s=fin,x=s.x-camx,y=FL-s.r*.92;c.save();c.translate(x,y);c.rotate(s.a||0);c.fillStyle='#a9bfdf';c.beginPath();c.arc(0,0,s.r+1.5,0,7);c.fill();c.fillStyle='#f6fbff';c.beginPath();c.arc(-2,-2,s.r-1,0,7);c.fill();c.fillStyle='#cfdef0';for(let i=0;i<7;i++){c.beginPath();c.arc(Math.cos(i*2.4)*s.r*.6,Math.sin(i*2.4)*s.r*.6,s.r*.13,0,7);c.fill()}if(s.c){const h=F[1-F.w].ch;c.lineCap='round';for(const[a,k]of[[.5,h.p],[.95,h.p],[2.9,h.c],[4.2,h.c]]){c.strokeStyle=OUT;c.lineWidth=9;c.beginPath();c.moveTo(Math.cos(a)*(s.r-4),Math.sin(a)*(s.r-4));c.lineTo(Math.cos(a)*(s.r+13),Math.sin(a)*(s.r+13));c.stroke();c.strokeStyle=k;c.lineWidth=6.5;c.stroke()}}c.restore();const V=F[F.w];drawF(V,V.x-camx,FL+V.y)}
  for(const p of fx){c.fillStyle=p.c;c.fillRect(p.x-camx|0,p.y|0,p.s,p.s)}  if(bgk!='lodge')for(let i=0;i<(bgk=='storm'?90:26);i++){const x=((i*71+tm*(bgk=='storm'?-4.4:-.5)*(1+i%3*.4))%(W+20)+W+20)%(W+20)-10,y=(i*53+tm*(1+i%4*.4))%H;c.fillStyle='#ffffffcc';c.fillRect(x|0,y|0,1+i%2,1+i%2)}
  c.setTransform(1,0,0,1,0,0);for(const[i,x]of[[0,12],[1,W-162]]){const f=F[i],w=150,h=f.hp/100*w,s=f.show/100*w;c.fillStyle='#f3f7ff';c.fillRect(x-1.5,13.5,w+3,13);c.fillStyle='#3a0f16';c.fillRect(x,15,w,10);c.fillStyle='#e4572e';c.fillRect(i?x:x+w-s,15,s,10);const G=c.createLinearGradient(0,15,0,25);G.addColorStop(0,f.hp<26?'#ff9a8a':'#b9f7a0');G.addColorStop(1,f.hp<26?'#d3262c':'#1f9e4a');c.fillStyle=G;c.fillRect(i?x:x+w-h,15,h,10);for(let k=0;k<2;k++)diamond(i?x+8+k*13:x+w-8-k*13,36,5,wins[i]>k?'#ffd84a':'#10131f88');
   c.fillStyle='#10131f99';c.fillRect(i?x+w-50:x,30,50,4);c.fillStyle=f.cd>0?'#7f8bab':'#19c8ff';c.fillRect(i?x+w-50:x,30,50*(1-Math.max(0,f.cd)/95),4)}}
 else{if(mode=='vs'||mode=='next'||mode=='lose'||mode=='over2'||mode=='champ')stage(mode=='champ'?'lodge':bgk||'summit');else stage('summit');c.drawImage(bg,-Math.round(88+Math.sin(tm*.006)*80),0);c.fillStyle=mode=='attract'?'#0a0f2a88':'#0a0f2acc';c.fillRect(0,0,W,H);
  if(mode=='attract'){diamond(192,74,62,'#10131f');diamond(192,74,56,'#f4f7fd');diamond(192,74,51,'#10131f');portrait(0,92,206,1.05,1);portrait(3,296,206,1.02,-1)}
  if(mode=='select'){for(let i=0;i<4;i++){const x=24+i*86;c.fillStyle='#1d2750';c.fillRect(x,52,78,108);c.fillStyle='#31407c';c.fillRect(x+3,55,72,102);portrait(i,x+36,152,.98,1,lock[0]&&sel[0]==i||two&&lock[1]&&sel[1]==i?'win':'idle');for(const p of two?[0,1]:[0])if(sel[p]==i&&(lock[p]||tm%24<16)){c.strokeStyle=p?'#19c8ff':'#ffd84a';c.lineWidth=3;c.strokeRect(x-1.5-p*3,50.5-p*3,81+p*6,111+p*6)}}}
  if(mode=='vs'){const s=Math.min(1,tm/18);portrait(CH.indexOf(F[0].ch),lerp(-60,100,s),176,1.55,1);portrait(CH.indexOf(F[1].ch),lerp(W+60,286,s),176,1.55,-1)}
  if(mode=='next'||mode=='over2')portrait(CH.indexOf(F[mode=='next'?0:wins[0]>=2?0:1].ch),192,190,1.5,1,'win');if(mode=='lose')portrait(sel[0],192,190,1.4,1,'dizzy');
  if(mode=='champ'){portrait(sel[0],192,202,1.25,1,'win');for(let i=0;i<30;i++){c.fillStyle=['#ffd84a','#ff3fa4','#19c8ff','#2bbf5c'][i%4];c.fillRect((i*97+Math.sin(tm*.03+i)*12)%W,(i*41+tm*1.2)%H,3,3)}}}
 g.imageSmoothingEnabled=false;g.drawImage(lo,0,0,W*2,H*2);words()}
function words(){const go=TOUCH?'Tap PUNCH':'Press Z or F',bl=tm%50<34;
 if(mode=='fight'){T2(String(Math.max(0,clk)).padStart(2,'0'),W,42,24,clk<11?'#ff8a6a':'#ffd84a');T2(F[0].ch.n,26,16,14,'#fff','left');T2(F[1].ch.n,W*2-26,16,14,'#fff','right');if(txt)T2(txt,W,150,txt.length>16?24:34,ph=='finish'?'#ff6a5a':'#ffd84a');if(txs)T2(txs,W,194,15);if(!two&&ph=='fight'&&li==0&&rd==1&&clk>52)T2(TOUCH?'Duck + Punch = uppercut':'Down + Z = uppercut    V = '+F[0].ch.spn,W,426,13,'#e6eeff')}
 else if(mode=='attract'){T2('BLACK DIAMOND',W,118,38,'#ff6a3a');T2('BRAWL',W,172,44,'#ffd84a');if(bl)T2(go+' to play',W,264,18);if(!TOUCH)T2('2 for two players',W,302,14,'#a9d8ff');T2('25¢  ·  Free tonight',W,426,12,'#c9d5f0')}
 else if(mode=='select'){T2('Choose your skier',W,46,24,'#ffd84a');for(let i=0;i<4;i++){const x=(24+i*86+39)*2;T2(CH[i].n,x,338,15)}const i=sel[0];T2(`${CH[i].sub}  ·  ${CH[i].spn}`,W,372,13,'#ffd84a');if(two)T2(`${CH[sel[1]].sub}  ·  ${CH[sel[1]].spn}`,W,396,13,'#7fdcff');else T2(TOUCH?'Arrows to choose, PUNCH to pick':'Arrows to choose, Z or F to pick',W,400,13);if(two)T2('P1: A D, F        P2: arrows, J',W,424,12)}
 else if(mode=='vs'){T2('VS',W,200,54,'#ff6a3a');T2(F[0].ch.n,200,392,18);T2(F[1].ch.n,572,392,F[1].ch.n.length>8?15:18);T2(STG[bgk],W,44,18,'#ffd84a');if(!two)T2(li==lad.length-1?'Final match':`Match ${li+1} of ${lad.length}`,W,74,13)}
 else if(mode=='next'){T2(F[0].ch.n+' moves on!',W,60,24,'#ffd84a');if(bl&&tm>30)T2(go+' for the next match',W,104,15)}
 else if(mode=='lose'){T2('Yard sale!',W,56,34,'#ff6a5a');T2('Try that again?  '+Math.max(0,9-(tm/60|0)),W,102,18);if(bl)T2(go,W,134,15)}
 else if(mode=='over2'){T2(F[wins[0]>=2?0:1].ch.n+' wins!',W,60,28,'#ffd84a');if(bl&&tm>30)T2(go+' for a rematch',W,104,15)}
 else if(mode=='champ'){T2('King of the Hill',W,50,32,'#ffd84a');T2('Free hot chocolate for life',W,94,16);T2('Gold jacket unlocked',W,120,16,'#ffd84a');if(bl&&tm>60)T2(go,W,424,14)}}

/* ---------- flow ---------- */
const anyOk=()=>{const a=took(0,'P'),b=took(1,'P'),s=took(1,'S');return a||b||s};
function tick(){tm++;step_++;for(const i of inp)for(const k in i.b)if(i.b[k]>0&&!stop)i.b[k]--;music();
 if(mode=='fight'){if(!two&&F[0]&&!F[0].cpu&&!F[0].auto)merge1();fight();return}
 if(mode=='attract'){if(anyOk()){mode='select';lock=[0,0];tm=0;clr();sfx.ok()}}
 else if(mode=='select'){const mv=(p,q)=>{const d=took(q,'r')?1:took(q,'l')?-1:0;if(d&&!lock[p]){sel[p]=(sel[p]+d+4)%4;sfx.sel()}if((took(q,'P')||took(q,'S'))&&!lock[p]){lock[p]=1;sfx.ok();tm=0}};if(two){mv(0,0);mv(1,1)}else{mv(0,0);mv(0,1)}if(lock[0]&&(!two||lock[1])&&tm>40){if(!two){lad=[0,1,2,3].filter(i=>i!=sel[0]).sort(()=>R()-.5).concat(4);li=0}beginMatch()}}
 else if(mode=='vs'){if(tm>130){mode='fight';beginRound()}}
 else if(mode=='next'){if(tm>30&&anyOk()){li++;beginMatch()}}
 else if(mode=='lose'){if(anyOk()&&tm>20)beginMatch();else if(tm>600){mode='attract';tm=0}}
 else if(mode=='over2'){if(tm>30&&anyOk())beginMatch()}
 else if(mode=='champ'){if(tm>60&&anyOk()){mode='attract';tm=0}}}
// with one player, either side of the keyboard drives player one
const hold=[{},{}];function merge1(){const a=inp[0];for(const k of'lrudPKBS'){a[k]=hold[0][k]||hold[1][k]?1:0}}
function feed(p,k,v){hold[p][k]=v;if(!two&&mode=='fight'){if(v)inp[0].b[k]=9;return}press(p,k,v)}
function loop(t){if(!on)return;raf=requestAnimationFrame(loop);acc=Math.min(acc+(t-lastT)/1000,.1);lastT=t;let n=0;while(acc>=1/60){acc-=1/60;tick();n=1}if(n)draw()}
function key(e,v){if(e.metaKey||e.ctrlKey||e.altKey)return;if(v&&e.code=='Escape'){e.preventDefault();close();return}if(v&&e.code=='Digit2'&&mode=='attract'){two=true;mode='select';lock=[0,0];tm=0;clr();sfx.ok();return}if(v&&e.code=='Digit1'&&mode=='attract'){two=false;press(0,'P',1);return}if(v&&e.code=='KeyN'){setS(!snd);return}let m=SET[e.code];if(e.code=='Enter')m=[1,'P'];if(!m)return;e.preventDefault();if(e.repeat)return;if(v&&mode=='attract')two=false;feed(m[0],m[1],v?1:0)}
function addGold(){if(store.get('champ','')!='1'||document.querySelector('[data-c="#e8b923"]'))return;$('jk').insertAdjacentHTML('beforeend','<button class="sw" data-c="#e8b923" style="background:linear-gradient(135deg,#fff0a0,#e8b923 45%,#b07d10)" aria-label="Gold jacket"></button>')}
function open(cb){onExit=cb;cv=$a('arcv');g=cv.getContext('2d');cv.width=W*2;cv.height=H*2;lo=lo||document.createElement('canvas');lo.width=W;lo.height=H;c=lo.getContext('2d');on=true;two=false;mode='attract';tm=0;clr();hold.forEach(h=>{for(const k in h)h[k]=0});$a('arcade').hidden=false;if(ac){for(const n of[wg,cg,hg])n.gain.setTargetAtTime(0,ac.currentTime,.1);ac.resume()}document.fonts?.load('16px "Press Start 2P"');lastT=performance.now();acc=0;raf=requestAnimationFrame(loop)}
function close(){if(!on)return;on=false;cancelAnimationFrame(raf);$a('arcade').hidden=true;clr();onExit&&onExit()}
document.querySelectorAll('#arcpad [data-a]').forEach(b=>{const ks=b.dataset.a.split(''),s=v=>e=>{e.preventDefault();b.classList.toggle('on',!!v);if(v)two=false;for(const k of ks)feed(0,k,v);if(v)try{b.setPointerCapture(e.pointerId)}catch(x){}};b.addEventListener('pointerdown',s(1));for(const n of['pointerup','pointercancel','lostpointercapture'])b.addEventListener(n,s(0));b.addEventListener('contextmenu',e=>e.preventDefault())});
$a('arcx').onclick=close;
return{open,close,key,addGold,get on(){return on},dbg:{get s(){return{mode,ph,pt,li,wins,rd,clk,F,pr,two,sel}},tick,draw,feed,stopLoop(){cancelAnimationFrame(raf);on=true},set(o){if('auto'in o)arcAuto=o.auto;if('mode'in o)mode=o.mode;if('li'in o)li=o.li;if('sel'in o)sel=o.sel;if('lad'in o)lad=o.lad;if('two'in o)two=o.two},beginMatch,beginRound}}})();

/* going in and out of the lodge */
function enterLodge(){if(arc.on||paused)return;paused=true;Object.keys(K).forEach(k=>K[k]=0);const v=$('fade');v.style.opacity=1;setTimeout(()=>{$('hud').hidden=true;v.style.opacity=0;arc.open(()=>{v.style.opacity=1;setTimeout(()=>{place(LODGE.x+LODGE.fx*13,LODGE.z+LODGE.fz*13,LODGE.a);$('hud').hidden=false;paused=false;v.style.opacity=0;say('Back to the snow',1.6)},260)})},420)}
arc.addGold();window.SKI.arc=arc;window.SKI.LODGE=LODGE;window.SKI.enterLodge=enterLodge;
}
