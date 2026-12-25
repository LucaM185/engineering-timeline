{
const $=i=>document.getElementById(i),track=$('track'),bar=$('bar'),N=SCENES.length;
let playing=!matchMedia('(prefers-reduced-motion:reduce)').matches,cur=-1,last=0,target=null,slow=0,quality=1;
SCENES.forEach((s,i)=>{const e=document.createElement('section');e.id='s-'+s.id;e.innerHTML='<div class="shade"></div><div class="cap"><b></b><h2></h2><p><strong></strong> <span></span></p></div>';
 e.querySelector('b').textContent=s.year;e.querySelector('h2').textContent=s.title;e.querySelector('strong').textContent=s.figure+'.';e.querySelector('p span').textContent=s.fact;
 track.append(e);s.el=e;s.t=0;const k=document.createElement('i');k.style.left=i/(N-1)*100+'%';bar.append(k);s.tick=k});
const tip=document.createElement('span');bar.append(tip);
const step=()=>SCENES[1].el.offsetLeft-SCENES[0].el.offsetLeft,W=()=>SCENES[0].el.offsetWidth;
const mid=()=>track.clientWidth<W()*.6?.57:.5; // narrow screens look slightly right, where the subjects are
const pos=i=>i*step()+W()*mid()-track.clientWidth/2,max=()=>track.scrollWidth-track.clientWidth;
const go=i=>{i=Math.max(0,Math.min(N-1,i));target=Math.max(0,Math.min(max(),pos(i)));if(!playing){track.scrollLeft=target;target=null}};
const jump=i=>{track.scrollLeft=pos(i);target=null};
const icon=()=>{$('play').querySelector('path').setAttribute('d',playing?'M8 5v14M16 5v14':'M8 5l11 7-11 7z');$('play').setAttribute('aria-label',playing?'Pause animation':'Play animation')};
icon();$('play').onclick=()=>{playing=!playing;icon()};$('prev').onclick=()=>go(cur-1);$('next').onclick=()=>go(cur+1);
addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowLeft:-1,PageDown:1,PageUp:-1}[e.key];if(d){e.preventDefault();go(cur+d)}else if(e.key==='Home')jump(0);else if(e.key==='End')jump(N-1);else if(e.key===' '&&e.target.tagName!=='BUTTON'){e.preventDefault();$('play').click()}});
// a vertical wheel scrolls sideways, with a little glide
track.addEventListener('wheel',e=>{if(Math.abs(e.deltaX)>Math.abs(e.deltaY)){target=null;return}e.preventDefault();const u=e.deltaMode?e.deltaY*32:e.deltaY;target=Math.max(0,Math.min(max(),(target??track.scrollLeft)+u*1.6))},{passive:false});
let drag=null;track.addEventListener('pointerdown',e=>{target=null;if(e.pointerType==='mouse'&&!e.button){drag={x:e.clientX,v:0,l:e.clientX};track.setPointerCapture(e.pointerId);track.classList.add('drag')}});
track.addEventListener('pointermove',e=>{if(drag){const d=e.clientX-drag.l;drag.l=e.clientX;drag.v=drag.v*.6+d*.4;track.scrollLeft-=d}});
const drop=()=>{if(drag){target=Math.max(0,Math.min(max(),track.scrollLeft-drag.v*14));drag=null;track.classList.remove('drag')}};track.addEventListener('pointerup',drop);track.addEventListener('pointercancel',drop);
const idx=e=>{const r=bar.getBoundingClientRect();return Math.round(Math.max(0,Math.min(1,(e.clientX-r.left)/r.width))*(N-1))};
const show=i=>{tip.textContent=SCENES[i].year+'  '+SCENES[i].title;tip.style.left=Math.max(12,Math.min(88,i/(N-1)*100))+'%';bar.classList.add('hot')};
let scrub=false;bar.addEventListener('pointerdown',e=>{scrub=true;bar.setPointerCapture(e.pointerId);jump(idx(e));show(idx(e))});bar.addEventListener('pointermove',e=>{show(idx(e));if(scrub)jump(idx(e))});
bar.addEventListener('pointerup',()=>scrub=false);bar.addEventListener('pointercancel',()=>scrub=false);bar.addEventListener('pointerleave',()=>bar.classList.remove('hot'));
const pool=[],scratch=document.createElement('canvas');scratch.width=scratch.height=8;let still=0,lastL=-1;
function frame(now){const dt=Math.min(.05,(now-last)/1000||0);last=now;
 if(target!=null){const d=target-track.scrollLeft;if(Math.abs(d)<1.5){track.scrollLeft=target;target=null}else track.scrollLeft+=Math.abs(d*.11)<1?Math.sign(d):d*(1-Math.pow(.88,dt*60))}
 // drop resolution if the machine cannot keep up
 if(playing&&dt>.03){if(++slow>50&&quality>.5){quality-=.2;slow=0}}else slow=Math.max(0,slow-1);
 const L=track.scrollLeft,V=track.clientWidth,w=W(),st=step(),h=track.clientHeight;
 const q=Math.max(.4,Math.round(Math.min(1.5,h/900*Math.min(devicePixelRatio||1,2))*quality*20)/20);K.q=q;
 const c=Math.max(0,Math.min(N-1,Math.round((L+V/2-w*mid())/st)));
 if(c!==cur){if(SCENES[cur]){SCENES[cur].el.classList.remove('on');SCENES[cur].tick.classList.remove('on')}cur=c;const s=SCENES[c];s.el.classList.add('on');s.tick.classList.add('on');bar.setAttribute('aria-valuenow',c+1);bar.setAttribute('aria-valuetext',s.year+', '+s.title)}
 SCENES.forEach((s,i)=>{const x=i*st-L,vis=x<V&&x+w>0;
  if(!vis){if(s.cv){s.cv.remove();pool.push(s.cv);s.cv=null;s.t=0}return}
  if(!s.cv){s.cv=pool.pop()||document.createElement('canvas');s.el.prepend(s.cv);s.t=playing?0:(K.reg[s.id]?.poster??5)}
  const cw=Math.round(1600*q),ch=Math.round(900*q);if(s.cv.width!==cw||s.cv.height!==ch){s.cv.width=cw;s.cv.height=ch}
  if(playing)s.t+=dt;const px=(x+w/2-V/2)/w;
  try{K.render(s.cv.getContext('2d'),s,s.t,px,q)}catch(err){if(!s.bad){s.bad=1;console.error(s.id,err)}}});
 // keep caches only near the viewer, and build the neighbours' while nothing is scrolling
 SCENES.forEach((s,i)=>{if(s.warm&&Math.abs(i-c)>3){K.free(s.id);s.warm=0}else if(s.cv)s.warm=q});
 still=L===lastL&&!drag?still+dt:0;lastL=L;
 if(still>.4){const s=[c+1,c-1,c+2].map(i=>SCENES[i]).find(s=>s&&s.warm!==q);if(s){still=.1;s.warm=q;try{K.render(scratch.getContext('2d'),s,0,0,q)}catch(e){}}}
 requestAnimationFrame(frame)}
const fromHash=()=>{const i=SCENES.findIndex(s=>s.id===location.hash.slice(1));if(i>=0)jump(i)};addEventListener('hashchange',fromHash);
let cp=0;addEventListener('resize',()=>jump(cp));setInterval(()=>cp=cur,400);
jump(0);fromHash();requestAnimationFrame(frame);
}
