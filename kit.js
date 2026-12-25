// Shared drawing kit. Scenes are plain Canvas 2D in a 1600x900 logical space.
(()=>{
const TAU=Math.PI*2, reg={}, sprites={}, owned={}; let owner='';
const clamp=(x,a=0,b=1)=>x<a?a:x>b?b:x, lerp=(a,b,t)=>a+(b-a)*t;
const prog=(t,a,b)=>clamp((t-a)/(b-a));                       // linear 0..1 between times a and b
const io=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2, out=x=>1-Math.pow(1-x,3), inn=x=>x*x*x;
const step=(t,a,b)=>io(prog(t,a,b));                          // eased 0..1 between times a and b
const pulse=(t,a,b,f=.5)=>Math.min(prog(t,a,a+f),1-prog(t,b-f,b)); // fades in at a, out by b
const hash=n=>{const s=Math.sin(n*127.1+311.7)*43758.5453;return s-Math.floor(s)};  // stable random 0..1 from a number
const noise=x=>{const i=Math.floor(x),f=x-i,u=f*f*(3-2*f);return lerp(hash(i),hash(i+1),u)*2-1}; // smooth -1..1
const hex=h=>{h=h.replace('#','');if(h.length===3)h=[...h].map(c=>c+c).join('');const n=parseInt(h,16);return[n>>16,n>>8&255,n&255]};
const rgba=(h,a=1)=>{const[r,g,b]=hex(h);return`rgba(${r},${g},${b},${a})`};
const mix=(a,b,t)=>{a=hex(a);b=hex(b);return'#'+a.map((v,i)=>Math.round(lerp(v,b[i],clamp(t))).toString(16).padStart(2,'0')).join('')};
// linear gradient. stops: ['#a','#b'] evenly spaced, or [[0,'#a'],[.3,'#b']]
const grad=(c,x0,y0,x1,y1,stops)=>{const g=c.createLinearGradient(x0,y0,x1,y1);stops.forEach((s,i)=>Array.isArray(s)?g.addColorStop(s[0],s[1]):g.addColorStop(stops.length<2?0:i/(stops.length-1),s));return g};
const rgrad=(c,x,y,r,stops,fx=x,fy=y)=>{const g=c.createRadialGradient(fx,fy,0,x,y,Math.max(r,.01));stops.forEach((s,i)=>Array.isArray(s)?g.addColorStop(s[0],s[1]):g.addColorStop(i/(stops.length-1),s));return g};
// run fn in a saved transform
const at=(c,x,y,rot,scale,fn)=>{c.save();c.translate(x,y);if(rot)c.rotate(rot);if(scale!==1&&scale!=null)Array.isArray(scale)?c.scale(...scale):c.scale(scale,scale);fn(c);c.restore()};
const poly=(c,pts,fill,stroke,lw=2)=>{c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=lw;c.stroke()}};
const P={};const path=(c,d,fill,stroke,lw=2)=>{const p=P[d]||(P[d]=new Path2D(d));if(fill){c.fillStyle=fill;c.fill(p)}if(stroke){c.strokeStyle=stroke;c.lineWidth=lw;c.stroke(p)}return p};
const line=(c,x0,y0,x1,y1,col,lw=2)=>{c.beginPath();c.moveTo(x0,y0);c.lineTo(x1,y1);c.strokeStyle=col;c.lineWidth=lw;c.stroke()};
const circle=(c,x,y,r,fill)=>{c.beginPath();c.arc(x,y,Math.max(r,0),0,TAU);c.fillStyle=fill;c.fill()};
const ellipse=(c,x,y,rx,ry,fill,rot=0)=>{c.beginPath();c.ellipse(x,y,Math.max(rx,0),Math.max(ry,0),rot,0,TAU);c.fillStyle=fill;c.fill()};
const rrect=(c,x,y,w,h,r,fill)=>{c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=fill;c.fill()};
// additive soft light. Use instead of shadowBlur.
const glow=(c,x,y,r,col,a=1)=>{if(a<=0||r<=0)return;c.save();c.globalCompositeOperation='lighter';c.fillStyle=rgrad(c,x,y,r,[[0,rgba(col,a)],[.25,rgba(col,a*.45)],[.6,rgba(col,a*.1)],[1,rgba(col,0)]]);c.fillRect(x-r,y-r,r*2,r*2);c.restore()};
const sprite=(key,w,h,fn)=>{if(!sprites[key]){const v=document.createElement('canvas');v.width=w;v.height=h;fn(v.getContext('2d'),w,h);sprites[key]=v;if(w*h>250000)(owned[owner]??=[]).push(key)}return sprites[key]};
// soft round puff, tinted; cheap to draw by the hundred
const puff=(c,x,y,r,col='#ffffff',a=1)=>{if(a<=.004||r<=0)return;const s=sprite('puff'+col,128,128,g=>{g.fillStyle=rgrad(g,64,64,64,[[0,rgba(col,.9)],[.35,rgba(col,.6)],[.7,rgba(col,.17)],[1,rgba(col,0)]]);g.fillRect(0,0,128,128)});const o=c.globalAlpha;c.globalAlpha=o*clamp(a);c.drawImage(s,x-r,y-r,r*2,r*2);c.globalAlpha=o};
// Emitter that is a pure function of t. fn(k, age 0..1, seed) for each live particle. rate per second, life in seconds.
const emit=(t,rate,life,fn,t0=-1e9,t1=1e9)=>{const a=Math.ceil(Math.max(t-life,t0)*rate),b=Math.floor(Math.min(t,t1)*rate);for(let i=a;i<=b;i++){const age=(t-i/rate)/life;if(age>=0&&age<1)fn(i,age,((i%997)+997)%997)}};
// cached static layer covering x -100..1700, y -60..960 so it can be shifted for parallax
const layer=(c,key,fn,dx=0,dy=0)=>{const q=api.q,k='L'+key+'@'+q;if(!sprites[k])sprite(k,Math.ceil(1800*q),Math.ceil(1020*q),g=>{g.scale(q,q);g.translate(100,60);fn(g)});c.drawImage(sprites[k],dx-100,dy-60,1800,1020)};
const sky=(c,s,stops)=>{c.fillStyle=grad(c,0,0,0,900,stops||[[0,s.sky[0]],[.5,s.sky[1]],[.82,s.sky[2]]]);c.fillRect(-100,-60,1800,1020)};
const sun=(c,x,y,r,col='#fff3d6',a=1)=>{glow(c,x,y,r*9,col,.35*a);glow(c,x,y,r*3.2,col,.6*a);circle(c,x,y,r,rgba(col,a))};
const stars=(c,t,n=220,yMax=900,a=1,seed=1)=>{const o=c.globalAlpha;for(let i=0;i<n;i++){const x=hash(i*3.1+seed)*1800-100,y=hash(i*7.7+seed)*yMax,m=hash(i*1.7+seed),tw=.65+.35*Math.sin(t*(1+m*2)+i);c.globalAlpha=o*a*tw*(.25+.75*m*m);c.fillStyle=m>.9?'#ffe2bd':m<.12?'#bcd4ff':'#fff';const z=m>.96?2.2:.7+m;c.fillRect(x,y,z,z)}c.globalAlpha=o};
// one lit cumulus cloud, about w wide. light/shade colours
const cloud=(c,x,y,w,seed=1,light='#ffffff',shade='#b9c3d6',a=1)=>{const key='cl'+[seed,light,shade];const s=sprite(key,640,320,g=>{const b=[];for(let i=0;i<26;i++){const u=hash(seed*9+i)*2-1,e=1-u*u;b.push([320+u*225,215-e*hash(seed*5+i*2.3)*110,34+e*50*(.5+.5*hash(seed+i*4.1))])}
 for(const[bx,by,r]of b){g.fillStyle=rgrad(g,bx,by+14,r*1.15,[[0,rgba(shade,.95)],[.6,rgba(shade,.6)],[1,rgba(shade,0)]]);g.fillRect(bx-r*1.3,by-r*1.3,r*2.6,r*2.8)}
 for(const[bx,by,r]of b){g.fillStyle=rgrad(g,bx-r*.2,by-r*.25,r*.9,[[0,rgba(light,.85)],[.5,rgba(light,.5)],[1,rgba(light,0)]]);g.fillRect(bx-r*1.2,by-r*1.2,r*2.4,r*2.4)}
 g.globalCompositeOperation='destination-in';g.fillStyle=grad(g,0,0,0,320,[[0,'#000'],[.68,'#000'],[.9,'rgba(0,0,0,0)']]);g.fillRect(0,0,640,320)});
 const o=c.globalAlpha;c.globalAlpha=o*a;c.drawImage(s,x-w/2,y-w/4,w,w/2);c.globalAlpha=o};
// rolling ridge silhouette filled to the bottom
const ridge=(c,y,amp,freq,seed,fill,rough=.35)=>{c.beginPath();c.moveTo(-100,960);for(let x=-100;x<=1700;x+=8)c.lineTo(x,y+amp*noise(x*freq+seed)+amp*rough*noise(x*freq*3.7+seed*2)+amp*rough*.3*noise(x*freq*13+seed));c.lineTo(1700,960);c.closePath();c.fillStyle=fill;c.fill()};
// animated water from y0 down, with a sun glitter column at gx
const sea=(c,t,y0,y1,top,bot,glint='#ffffff',gx=800,speed=1)=>{c.fillStyle=grad(c,0,y0,0,y1,[top,bot]);c.fillRect(-100,y0,1800,y1-y0);for(let i=0;i<150;i++){const d=hash(i*2.3),y=y0+3+(y1-y0)*d*d,k=.2+d,drift=((hash(i*5.1)*1900+t*speed*26*k)%1900)-150,near=Math.exp(-Math.pow((drift-gx)/(120+260*d),2)),w=(16+70*hash(i*3.3))*k;c.globalAlpha=(.07+.6*near)*(.5+.5*Math.sin(t*1.7*(1+hash(i))+i*2));c.fillStyle=glint;c.fillRect(drift-w/2,y,w,1+2.4*k)}c.globalAlpha=1};
// spinning propeller seen edge-on (rx small) or face-on
const prop=(c,x,y,r,t,squash=.18,blades=2,col='#2a2320')=>at(c,x,y,0,[squash,1],()=>{const o=c.globalAlpha;c.fillStyle=rgrad(c,0,0,r,[[0,rgba(col,.1)],[.8,rgba(col,.16)],[.97,rgba(col,.3)],[1,rgba(col,0)]]);c.beginPath();c.arc(0,0,r,0,TAU);c.fill();for(let i=0;i<blades;i++)for(let g=0;g<4;g++){c.save();c.rotate(t*23+i*TAU/blades-g*.13);c.globalAlpha=o*(.42-g*.1);c.fillStyle=col;c.beginPath();c.ellipse(r*.5,0,r*.5,r*.06,0,0,TAU);c.fill();c.restore()}});
// jet or rocket flame from (x,y) pointing along rot (0 = to the right), with shock diamonds
const flame=(c,x,y,len,w,t,rot=0,core='#fff6dc',edge='#ff8a3c',diamonds=0)=>at(c,x,y,rot,1,()=>{const L=len*(1+.07*noise(t*21)+.04*noise(t*47));glow(c,L*.25,0,Math.max(w*3.5,len*.4),edge,.45);c.save();c.globalCompositeOperation='lighter';for(const[k,wk,col,a]of[[1,1,edge,.55],[.72,.68,edge,.7],[.5,.42,core,.95]]){c.fillStyle=grad(c,0,0,L*k,0,[[0,rgba(col,a)],[.5,rgba(col,a*.6)],[1,rgba(col,0)]]);c.beginPath();c.moveTo(0,-w*wk/2);c.bezierCurveTo(L*k*.3,-w*wk*.75,L*k*.7,-w*wk*.3,L*k,0);c.bezierCurveTo(L*k*.7,w*wk*.3,L*k*.3,w*wk*.75,0,w*wk/2);c.fill()}for(let i=0;i<diamonds;i++){const dx=L*(.1+i*.62/diamonds),f=1-i/(diamonds+1);c.fillStyle=rgba(core,.85*f);c.beginPath();c.moveTo(dx-w*.55*f,0);c.lineTo(dx,-w*.2*f);c.lineTo(dx+w*.55*f,0);c.lineTo(dx,w*.2*f);c.fill()}c.restore()});
// planet with lit limb and atmosphere; light from upper left. paint(c) draws surface detail, clipped to the disc
const planet=(c,x,y,r,base,atmo,paint)=>{glow(c,x,y,r*1.16,atmo,.55);c.save();c.beginPath();c.arc(x,y,r,0,TAU);c.clip();c.fillStyle=base;c.fillRect(x-r,y-r,r*2,r*2);if(paint)paint(c);c.fillStyle=rgrad(c,x,y,r*1.02,[[0,rgba(atmo,0)],[.86,rgba(atmo,.04)],[1,rgba(atmo,.75)]]);c.fillRect(x-r,y-r,r*2,r*2);c.fillStyle=grad(c,x-r*.7,y-r*.7,x+r*.7,y+r*.7,[[0,'rgba(0,0,10,0)'],[.42,'rgba(0,0,10,.05)'],[.72,'rgba(0,0,12,.72)'],[1,'rgba(0,0,12,.94)']]);c.fillRect(x-r,y-r,r*2,r*2);c.restore()};
const api={TAU,clamp,lerp,prog,io,out,inn,step,pulse,hash,noise,rgba,mix,grad,rgrad,at,poly,path,line,circle,ellipse,rrect,glow,sprite,puff,emit,layer,sky,sun,stars,cloud,ridge,sea,prop,flame,planet,q:1,reg,
 scene(id,def){reg[id]=def},
 // drop a scene's big cached layers; they are rebuilt on demand
 free(id){for(const k of owned[id]||[]){if(sprites[k])sprites[k].width=0;delete sprites[k]}delete owned[id]},
 // draw one frame. q is device pixels per logical unit
 render(ctx,meta,t,px,q){owner=meta.id;const d=reg[meta.id];ctx.setTransform(q,0,0,q,0,0);ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';ctx.lineCap='round';ctx.lineJoin='round';const s={sky:meta.sky,px,loop:d?d.loop:10};if(!d){sky(ctx,s);return}ctx.save();try{d.draw(ctx,((t%d.loop)+d.loop)%d.loop,s)}finally{ctx.restore()}}};
window.K=api;
})();
