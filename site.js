const STILL=document.documentElement.classList.contains('still')||matchMedia('(prefers-reduced-motion:reduce)').matches;
const T={chat:[300,1300,2300,3500,4700],room:[250,1750,4750],hint:[200,1300,2900,4700]},END={chat:4,room:2,hint:4};
const HIT=40,frames=[];
// 방 장면은 84장이라, 첫 장만 먼저 받고 나머지는 화면을 다 그린 뒤에 받는다
if(document.querySelector('canvas')){for(let k=0;k<84;k++)frames.push(new Image());const src=k=>`img/room/${String(k).padStart(2,'0')}.webp`;frames[STILL?HIT:0].src=src(STILL?HIT:0);const rest=()=>frames.forEach((m,k)=>{m.src||(m.src=src(k))});document.readyState==='complete'?rest():addEventListener('load',rest)}
function draw(sc,i){const c=sc.querySelector('canvas');if(!c)return;const g=c.getContext('2d'),m=frames[i];c._want=i;const go=()=>{if(c._want!==i)return;g.clearRect(0,0,c.width,c.height);g.drawImage(m,0,0,c.width,c.height)};m.complete&&m.naturalWidth?go():m.addEventListener('load',go,{once:true})}
function reset(sc){(sc._t||[]).forEach(clearTimeout);cancelAnimationFrame(sc._r);sc._t=[];sc.classList.remove('s1','s2','s3','s4','s5')}
function show(sc,n){reset(sc);for(let k=1;k<=n;k++)sc.classList.add('s'+k);if(sc.dataset.scene==='room')draw(sc,HIT)}
function play(sc){const k=sc.dataset.scene;if(STILL)return show(sc,END[k]);reset(sc);void sc.offsetWidth;
 sc._t=T[k].map((t,i)=>setTimeout(()=>sc.classList.add('s'+(i+1)),t));
 if(k==='room'){let a;draw(sc,0);const D=6200;const f=n=>{a??=n;const p=Math.min(1,(n-a)/D);draw(sc,Math.round(p*(frames.length-1)));if(p<1)sc._r=requestAnimationFrame(f)};sc._r=requestAnimationFrame(f)}}
if(document.querySelector('.ban')){
const ban=document.querySelector('.ban'),track=ban.querySelector('.track'),S=[...ban.querySelectorAll('.slide')],B=[...ban.querySelectorAll('[data-i]')],pp=ban.querySelector('.pp');
const DUR=[7200,6900,6300];let cur=-1,t0=0,used=0,hold=false,paused=STILL;
function go(i){i=(i+S.length)%S.length;if(i===cur)return;cur=i;track.style.transform=`translateX(${-100*i}%)`;ban.style.setProperty('--now',S[i].style.getPropertyValue('--c'));
 S.forEach((s,k)=>{s.classList.toggle('on',k===i);s.inert=k!==i;if(k!==i)setTimeout(()=>{if(cur!==k)reset(s.querySelector('.sc'))},350)});B.forEach((b,k)=>b.setAttribute('aria-current',k===i));used=0;t0=performance.now();play(S[i].querySelector('.sc'))}
B.forEach((b,i)=>b.onclick=()=>go(i));
const label=()=>{pp.setAttribute('aria-pressed',paused);pp.setAttribute('aria-label',paused?'자동 넘김 시작':'자동 넘김 멈추기')};pp.onclick=()=>{paused=!paused;label()};label();
ban.addEventListener('focusin',e=>{if(e.target.matches(':focus-visible'))hold=true});ban.addEventListener('focusout',()=>hold=false);
track.querySelectorAll('.tx a').forEach(a=>{a.addEventListener('mouseenter',()=>hold=true);a.addEventListener('mouseleave',()=>hold=false)});
let x0=null;track.addEventListener('pointerdown',e=>x0=e.clientX);addEventListener('pointerup',e=>{if(x0===null)return;const d=e.clientX-x0;x0=null;if(Math.abs(d)>50)go(cur+(d<0?1:-1))});
ban.addEventListener('keydown',e=>{if(e.key==='ArrowRight')go(cur+1);if(e.key==='ArrowLeft')go(cur-1)});
function tick(n){const d=n-t0;t0=n;if(!paused&&!hold&&!document.hidden&&d<500)used+=d;B[cur].style.setProperty('--p',(paused&&STILL?100:Math.min(100,used/DUR[cur]*100))+'%');if(used>=DUR[cur])go(cur+1);requestAnimationFrame(tick)}
go(+(new URLSearchParams(location.search).get('s')||document.documentElement.dataset.s||0));requestAnimationFrame(tick);
}
// 여행: 오늘과 내일
const days=document.getElementById('days');
if(days){const b=[...days.querySelectorAll('.seg button')];b.forEach((x,i)=>x.onclick=()=>{days.classList.toggle('s5',i===1);b.forEach((y,k)=>y.setAttribute('aria-pressed',k===i))})}
// RoomFit: 침대 옮기기. 19~55번 장면이 충돌 검사에서 겹친다고 나온 구간
const drag=document.getElementById('drag');
if(drag){const r=drag.querySelector('input'),o=drag.querySelector('output');const set=v=>{r.value=v;draw(drag,v);const bad=v>=19&&v<=55;o.className=bad?'bad':'';const t=bad?'가구가 서로 겹칩니다':'겹치는 가구 없음';if(o.textContent!==t)o.textContent=t};
 let auto=!STILL;const stop=()=>auto=false;r.addEventListener('pointerdown',stop);r.addEventListener('keydown',stop);r.addEventListener('input',()=>{stop();set(+r.value)});
 if(STILL)set(HIT);else{set(0);const run=()=>{let a;const f=n=>{if(!auto)return;a??=n;const p=Math.min(1,(n-a)/2600);set(Math.round(HIT*(1-(1-p)**2)));if(p<1)requestAnimationFrame(f)};requestAnimationFrame(f)};addEventListener('load',()=>setTimeout(run,900))}}
// FORMULAB: 힌트를 하나씩
const tutor=document.getElementById('tutor');
if(tutor){let n=1;const nx=document.getElementById('nx'),an=document.getElementById('an');const up=k=>{n=k;tutor.querySelectorAll('.h').forEach((h,i)=>h.hidden=i>=n);tutor.classList.toggle('s2',n>=2);tutor.classList.toggle('s3',n>=2);nx.disabled=n>=3;an.textContent=n>=4?'처음부터':'풀이 보기'};nx.onclick=()=>up(n+1);an.onclick=()=>up(n>=4?1:4);if(STILL&&document.documentElement.dataset.s)up(2)}
