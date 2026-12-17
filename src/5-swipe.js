/* ---------- one-thumb controls for phones ----------
   On snow your thumb points the skis: slide 55 px and they turn about 37 degrees and stay there, push up to tuck, pull down to brake, tap to jump.
   In the air each swipe is a trick: sideways spins, down is a backflip, up is a front flip, press and hold grabs. */
const SW={on:false,id:null,ax:0,ay:0,x:0,y:0,t0:0,moved:0,steer:0,pulse:0,pdir:0,air:0,g:null,lock:null,q:null,hold:0,fresh:0,two:new Map(),seen:+store.get('swn','0'),tip:0,tt:0};
const ring=$('thumb'),dotEl=$('tdot'),now=()=>performance.now();
// how far the skis turn for a slide of d pixels, in radians: gentle near the middle, more as you go
const SENS={soft:.72,mid:1,quick:1.4};let sens=1;const turnA=d=>Math.sign(d)*max(0,abs(d)-4)*(.011+.00003*abs(d))*sens;
const angD=(a,b)=>((a-b+PI)%(2*PI)+2*PI)%(2*PI)-PI;
function trick(kind,dir,late){ // ask for one more spin or flip, if there is time for it
 const tl=airLeft();if(kind=='spin'){const cur=abs(P.spinA),same=P.gs&&Math.sign(P.gs)==dir,goal=(same?abs(P.gs):ceil((cur-.01)/(2*PI))*2*PI)+2*PI;if(goal>6*PI+.1)return false;if((goal-cur)/(goal>7?9.2:6.8)<tl-.05){P.gs=dir*goal}else if(!same&&cur<.6&&PI/6.8<tl-.12&&tl>.62){P.gs=dir*PI}else return false}
 else{const cur=abs(P.flip),goal=(P.gf&&Math.sign(P.gf)==dir?abs(P.gf):0)+2*PI;if(goal>6*PI+.1||(P.gf&&Math.sign(P.gf)!=dir))return false;if((goal-cur)/(goal>7?9.6:7.6)>tl-.02)return false;P.gf=dir*goal}
 nz2();SW.fresh=now();return true}
const nz2=()=>{if(ac&&snd)thump(260,.1)};
const fire=(dx,dy)=>abs(dx)>abs(dy)?['spin',dx>0?1:-1]:['flip',dy>0?-1:1];
// one stroke of the thumb is one trick, however long it is; change direction or lift to do another
function stroke(e,need,within){const t=now(),s=SW;if(!s.g)s.g={x:e.clientX,y:e.clientY,t};const g=s.g,dx=e.clientX-g.x,dy=e.clientY-g.y,d=hypot(dx,dy);
 if(s.lock){if(dx*s.lock.x+dy*s.lock.y<-10||(d>26&&abs(dx*s.lock.x+dy*s.lock.y)<d*.45)){s.lock=null;s.g={x:e.clientX,y:e.clientY,t};}else if(dx*s.lock.x+dy*s.lock.y>0||t-g.t>90)s.g={x:e.clientX,y:e.clientY,t};return null}
 if(d>=need){const k=fire(dx,dy),v=abs(dx)>abs(dy)?{x:Math.sign(dx),y:0}:{x:0,y:Math.sign(dy)};s.lock=v;s.g={x:e.clientX,y:e.clientY,t};return k}
 if(t-g.t>within)s.g={x:e.clientX,y:e.clientY,t};return null}
const anchor=(x,y)=>{SW.ax=x;SW.ay=y;SW.h0=P.h;SW.fx=0;SW.tail=0};
const down=e=>{if(!SW.on||e.pointerType=='mouse')return;e.preventDefault();SW.two.set(e.pointerId,[e.clientX,e.clientY]);if(SW.two.size>1){SW.id=null;release();ring.classList.remove('on');return}
 try{$('c').setPointerCapture(e.pointerId)}catch(x){}Object.assign(SW,{id:e.pointerId,x:e.clientX,y:e.clientY,t0:now(),moved:0,g:null,lock:null,hold:0,pulse:0,inAir:P.air});anchor(e.clientX,e.clientY);ring.classList.add('on');draw()};
const move=e=>{if(!SW.on||!SW.two.has(e.pointerId))return;const o=SW.two.get(e.pointerId);
 if(SW.two.size>1){oy-=(e.clientX-o[0])*.004;op=clamp(op+(e.clientY-o[1])*.003,-.3,1.1);SW.two.set(e.pointerId,[e.clientX,e.clientY]);return}
 SW.two.set(e.pointerId,[e.clientX,e.clientY]);if(e.pointerId!==SW.id)return;for(const q of e.getCoalescedEvents?.().length?e.getCoalescedEvents():[e])point(q)};
function point(e){const s=SW;s.x=e.clientX;s.y=e.clientY;s.moved=max(s.moved,hypot(s.x-s.ax,s.y-s.ay));
 if(P.air&&P.st=='ski'){const k=stroke(e,28,240);if(k){s.hold=0;if(!trick(...k))s.q=null}}
 else if(P.ramp){const k=stroke(e,40,170);if(k)s.q={k,t:now()}}
 else{s.g=null;const L=P.mg?32:1e9,dx=s.x-s.ax,dy=s.y-s.ay;if(abs(dx)>L)s.ax=s.x-Math.sign(dx)*L;if(abs(dy)>92)s.ay=s.y-Math.sign(dy)*92}
 draw()}
const release=()=>{K.left=K.right=K.up=K.down=K.hop=0;SW.steer=0};
const up=e=>{SW.two.delete(e.pointerId);if(!SW.on||e.pointerId!==SW.id)return;const s=SW,ms=now()-s.t0;s.id=null;ring.classList.remove('on');
 if(e.type!='pointercancel'){if(ms<230&&s.moved<13&&!P.air&&P.st=='ski'){K.jump=1}else if(!P.air&&P.mg&&ms<420&&abs(s.steer)>.2){s.pulse=max(.06,.27-ms/1000);s.pdir=Math.sign(s.steer)}
  else if(!P.air&&!P.mg&&ms<320&&abs(s.x-s.ax)>14){s.tail=.4;s.tgt=s.h0-turnA(s.x-s.ax)}} // a quick swipe finishes its turn after you lift
 release()};
$('c').addEventListener('pointerdown',down);$('c').addEventListener('pointermove',move);for(const n of['pointerup','pointercancel'])$('c').addEventListener(n,up);
function draw(){const dx=SW.x-SW.ax,dy=SW.y-SW.ay;ring.style.transform=`translate(${SW.ax-60}px,${SW.ay-60}px)`;dotEl.style.transform=`translate(${clamp(dx,-120,120)}px,${clamp(dy,-92,92)}px)`;ring.dataset.s=K.up?'up':K.down?'down':''}
/* every frame: turn the thumb's position into steering */
const aim=(tgt,k)=>{const r=lerp(2.5,1.45,sm(2,22,hypot(P.vx,P.vz)))*(P.pipe?1.2:1),v=clamp(-angD(tgt,P.h)*4.6/r,-1,1)*k;return abs(v)<.03?0:v};
function swipeT(dt){const s=SW;if(!s.on)return;
 // after a lift, a wipeout or a reset, start fresh from the way you now face
 if(s.id!==null&&(P.st!='ski'||abs(angD(P.h,s.lh??P.h))>.45))anchor(s.x,s.y);s.lh=P.h;if(P.mg||P.st!='ski')s.tail=0;
 if(P.air!==s.air){s.air=P.air;s.g=null;s.lock=null;if(P.air){s.at=now();release();if(s.q&&now()-s.q.t<650)trick(...s.q.k);s.q=null;s.hold=0;s.inAir=false}else{K.hop=0;if(s.id!==null&&now()-s.at>430)anchor(s.x,s.y)}}
 if(P.air){K.left=K.right=K.up=K.down=0;if(s.id!==null){s.hold=hypot(s.x-(s.hx??s.x),s.y-(s.hy??s.y))<9?s.hold+dt:0;s.hx=s.x;s.hy=s.y;K.hop=s.hold>.26&&(s.t0>s.at||now()-s.fresh<1400)?1:0}else K.hop=0;return}
 if(s.id!==null){const dx=s.x-s.ax,dy=s.y-s.ay;s.fx=(s.fx||0)+(dx-(s.fx||0))*(1-exp(-dt*22));if(P.mg)s.h0=P.h+turnA(dx);let v=P.mg?(abs(dx)>15?Math.sign(dx):0):aim(s.h0-turnA(s.fx),P.ramp?.35:1);s.steer=v;K.right=max(0,v);K.left=max(0,-v);
  const vert=abs(dy)>abs(dx)*.95;K.up=dy<(K.up?-18:-32)&&(vert||K.up)?1:0;K.down=dy>(K.down?20:36)&&(vert||K.down)&&!P.ramp?clamp((dy-16)/60,.3,1):0;draw()}
 else if(s.tail>0){s.tail-=dt;const v=aim(s.tgt,1);K.right=s.tail>0?max(0,v):0;K.left=s.tail>0?max(0,-v):0}
 else if(s.pulse>0){s.pulse-=dt;K.right=s.pdir>0?1:0;K.left=s.pdir<0?1:0;if(s.pulse<=0)K.left=K.right=0}
 if(s.tip>0&&msgT<=0&&P.st=='ski'){s.tt-=dt;if(s.tt<=0){const T_=['Push up to tuck, pull down to brake','Tap to jump. Swipe in the air for flips and spins'];say(T_[2-s.tip],3.4);s.tip--;s.tt=1.2}}}
function setCtl(v){SW.on=TOUCH&&v!='btn';store.set('ctl',v);document.body.classList.toggle('sw',SW.on);document.querySelector('[data-se]').parentElement.hidden=!SW.on;release();SW.id=null;ring.classList.remove('on');document.querySelectorAll('[data-ct] button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v==v));
 if(TOUCH)$('kb2').innerHTML=(SW.on?[['Slide','Thumb anywhere. The farther you slide, the more you turn'],['Push up','Push off, then tuck for speed'],['Pull down','Brake; hold to stop'],['Tap','Jump, or pop off a lip'],['Swipe in the air','Sideways: helicopter. Down: backflip. Up: front flip. Again for a double'],['Hold in the air','Grab'],['Moguls','Quick swipes, left, right, left, right'],['Two fingers','Look around'],['Build a jump','Stop on open snow and the button appears']]:[['Arrows','Turn. In the air: helicopter'],['Go','Push off and tuck. In the air: front flip'],['Slow','Brake. In the air: backflip'],['Hop','Jump or pop off a lip. In the air: grab'],['Build a jump','Stop on open snow and the button appears'],['Drag','Look around']]).map(k=>`<b>${k[0]}</b><span>${k[1]}</span>`).join('')}
{const s=document.querySelector('[data-ct]');s.innerHTML='<button data-v="sw">Swipe</button><button data-v="btn">Buttons</button>';s.addEventListener('click',e=>e.target.dataset.v&&setCtl(e.target.dataset.v));s.parentElement.hidden=!TOUCH;setCtl(store.get('ctl','sw'));
 const q=document.querySelector('[data-se]'),set=v=>{sens=SENS[v]||1;store.set('sens',v);q.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v==v))};q.innerHTML='<button data-v="soft">Gentle</button><button data-v="mid">Medium</button><button data-v="quick">Quick</button>';q.addEventListener('click',e=>e.target.dataset.v&&set(e.target.dataset.v));q.parentElement.hidden=!SW.on;set(store.get('sens','mid'))}
function swipeStart(){if(!SW.on)return;SW.seen++;store.set('swn',SW.seen);ring.style.setProperty('--o',SW.seen>6?.32:.7);if(SW.seen<=4){SW.tip=2;SW.tt=.6}}
Object.assign(window.SKI,{SW,trick,airLeft,setCtl});
