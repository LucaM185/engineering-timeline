// 1943: B-17G Flying Fortress leading a bomber box above the cloud deck.
(()=>{
// Tiny orthographic 3D for aircraft. Model axes: x forward, y up, z starboard (metres).
// Flat surfaces are painted as 2D vector art through an affine transform; hulls are lofted and lit per face.
const {TAU,clamp,lerp,rgba}=K;
const unit=v=>{const l=Math.hypot(...v)||1;return[v[0]/l,v[1]/l,v[2]/l]};
const LIGHT=unit([.35,.75,.55]), HALF=unit([LIGHT[0],LIGHT[1],LIGHT[2]+1]);
const rgb=h=>{const n=parseInt(h.slice(1),16);return[n>>16,n>>8&255,n&255]};
function matrix(o){const cr=Math.cos(o.roll||0),sr=Math.sin(o.roll||0),cp=Math.cos(o.pitch||0),sp=Math.sin(o.pitch||0),cy=Math.cos(o.yaw||0),sy=Math.sin(o.yaw||0),ce=Math.cos(o.elev||0),se=Math.sin(o.elev||0);
  return v=>{let[x,y,z]=v,a=y*cr-z*sr,b=y*sr+z*cr;y=a;z=b;a=x*cp-y*sp;b=x*sp+y*cp;x=a;y=b;a=x*cy-z*sy;b=x*sy+z*cy;x=a;z=b;a=y*ce-z*se;b=y*se+z*ce;return[x,a,b]}}
// screen position of a model point for a pose {x,y,s,yaw,pitch,roll,elev}
const project=(o,p)=>{const v=matrix(o)(p);return[o.x+v[0]*o.s,o.y-v[1]*o.s,v[2]]};
const SHADOW=[38,44,82], WARM=[255,238,205];
function lit(col,n){const d=n[0]*LIGHT[0]+n[1]*LIGHT[1]+n[2]*LIGHT[2],k=.52+.6*Math.max(d,0)+.1*d,
  sp=Math.pow(Math.max(n[0]*HALF[0]+n[1]*HALF[1]+n[2]*HALF[2],0),18)*.5,rim=Math.pow(1-clamp(n[2]),3)*(n[1]>0?.45:.08);
  const o=col.map((v,i)=>{let r=k<1?v*k+SHADOW[i]*(1-k)*.55:v+(WARM[i]-v)*(k-1)*.9;r+=(WARM[i]-r)*clamp(sp+rim);return r|0});
  return`rgb(${o[0]},${o[1]},${o[2]})`}
// smooth (catmull-rom) resample of station rows
function resample(st,sub){const out=[];for(let i=0;i<st.length-1;i++){const a=st[Math.max(i-1,0)],b=st[i],d=st[i+1],e=st[Math.min(i+2,st.length-1)];
  for(let j=0;j<sub;j++){const u=j/sub,u2=u*u,u3=u2*u;out.push(b.map((v,k)=>k===0?lerp(b[0],d[0],u):.5*(2*v+(d[k]-a[k])*u+(2*a[k]-5*v+4*d[k]-e[k])*u2+(3*v-a[k]-3*d[k]+e[k])*u3)))}}out.push(st[st.length-1]);return out}
// hull: stations [x, centreY, halfTop, halfBottom, halfWidth, centreZ]. colour(x, angle) -> '#rrggbb'
function body(stations,colour,{sub=4,seg=24,pow=2,bias=0,alpha=1,caps=true,capCol}={}){
  const st=resample(stations.map(r=>r.length>5?r:[...r,0]),sub),V=[],F=[],e=2/pow;
  for(const[x,cy,rt,rb,w,cz]of st){const ring=[];for(let j=0;j<seg;j++){const a=j/seg*TAU,ca=Math.cos(a),sa=Math.sin(a);ring.push([x,cy+Math.sign(sa)*Math.pow(Math.abs(sa),e)*(sa>0?rt:rb),cz+Math.sign(ca)*Math.pow(Math.abs(ca),e)*w])}V.push(ring)}
  const face=(pts,x,a,inside)=>{let n=[0,0,0];for(let i=0;i<pts.length;i++){const p=pts[i],q=pts[(i+1)%pts.length];n[0]+=(p[1]-q[1])*(p[2]+q[2]);n[1]+=(p[2]-q[2])*(p[0]+q[0]);n[2]+=(p[0]-q[0])*(p[1]+q[1])}
    const m=pts.reduce((s,p)=>[s[0]+p[0]/pts.length,s[1]+p[1]/pts.length,s[2]+p[2]/pts.length],[0,0,0]);
    if(Math.hypot(...n)<1e-7)return;n=unit(n);if(n[0]*(m[0]-inside[0])+n[1]*(m[1]-inside[1])+n[2]*(m[2]-inside[2])<0)n=n.map(v=>-v);F.push({pts,n,col:rgb(colour(x,a,m))})};
  for(let i=0;i<V.length-1;i++)for(let j=0;j<seg;j++){const k=(j+1)%seg,x=(st[i][0]+st[i+1][0])/2,a=(j+.5)/seg*TAU,inside=[x,(st[i][1]+st[i+1][1])/2,(st[i][5]+st[i+1][5])/2];
    face([V[i][j],V[i+1][j],V[i+1][k],V[i][k]],x,a,inside)}
  if(caps)for(const i of[0,V.length-1]){const d=i?st[i][0]-st[i-1][0]:st[0][0]-st[1][0];if(st[i][4]>.04)face(V[i].slice(),st[i][0]+Math.sign(d)*1e-3,-1,[st[i][0]-Math.sign(d),st[i][1],st[i][5]])}
  const mid=st.reduce((s,r)=>[s[0]+r[0]/st.length,s[1]+r[1]/st.length,s[2]+r[5]/st.length],[0,0,0]);
  return{mid,bias,draw(c,M,o){const L=[];for(const f of F){const n=M(f.n);if(n[2]<=-.02)continue;const p=f.pts.map(q=>M(q));L.push([p.reduce((s,q)=>s+q[2],0)/p.length,p,n,f.col])}
    L.sort((a,b)=>a[0]-b[0]);const ga=c.globalAlpha;c.globalAlpha=ga*alpha;c.lineWidth=alpha<1?0:.9;
    for(const[,p,n,col]of L){c.beginPath();p.forEach((q,i)=>i?c.lineTo(o.x+q[0]*o.s,o.y-q[1]*o.s):c.moveTo(o.x+q[0]*o.s,o.y-q[1]*o.s));c.closePath();const s=lit(col,n);c.fillStyle=s;c.fill();if(alpha===1){c.strokeStyle=s;c.stroke()}}c.globalAlpha=ga}}}
// flat painted surface. point = O + u*U + v*W. up = outward normal of the "top". outline: [[u,v]...]
function surf(O,U,W,up,outline,{top,bottom,paint,under,th=.1,bias=0,edge='#20222c'}={}){
  const mid=outline.reduce((s,[u,v])=>s.map((x,i)=>x+(O[i]+U[i]*u+W[i]*v)/outline.length),[0,0,0]);up=unit(up);
  return{mid,bias,draw(c,M,o){const n=M(up),side=n[2]>=0?1:-1,N=[n[0]*side,n[1]*side,n[2]*side];
    const O2=M(O),u=M(U),w=M(W),a=u[0]*o.s,b=-u[1]*o.s,cc=w[0]*o.s,d=-w[1]*o.s,e=o.x+O2[0]*o.s,f=o.y-O2[1]*o.s;
    const pts=outline.map(([p,q])=>[e+a*p+cc*q,f+b*p+d*q]),base=side>0?top:bottom;
    // thickness: the far skin, offset back along the normal
    const ox=-N[0]*th*o.s,oy=N[1]*th*o.s;c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0]+ox,p[1]+oy):c.moveTo(p[0]+ox,p[1]+oy));c.closePath();c.fillStyle=lit(rgb(base),[0,-.3,.2]);c.fill();c.strokeStyle=c.fillStyle;c.lineWidth=Math.max(1,th*o.s*.6);c.stroke();
    if(Math.abs(a*d-b*cc)<o.s*o.s*.004)return;
    c.save();c.transform(a,b,cc,d,e,f);c.beginPath();outline.forEach(([p,q],i)=>i?c.lineTo(p,q):c.moveTo(p,q));c.closePath();c.clip();
    c.fillStyle=base;c.fillRect(-60,-60,120,120);const fn=side>0?paint:under;if(fn)fn(c);
    const df=N[0]*LIGHT[0]+N[1]*LIGHT[1]+N[2]*LIGHT[2],k=.52+.6*Math.max(df,0)+.1*df;
    c.fillStyle=k<1?rgba('#1c2244',clamp((1-k)*.8)):rgba('#fff0d0',clamp((k-1)*.8));c.fillRect(-60,-60,120,120);
    // soft sheen across the span
    let lo=1e9,hi=-1e9;for(const[p]of outline){lo=Math.min(lo,p);hi=Math.max(hi,p)}const g=c.createLinearGradient(lo,0,hi,0);g.addColorStop(0,'rgba(20,20,50,.16)');g.addColorStop(.45,'rgba(255,240,215,.14)');g.addColorStop(1,'rgba(20,20,50,.05)');c.fillStyle=g;c.fillRect(-60,-60,120,120);
    c.restore();
    c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.strokeStyle=rgba('#fff2d8',.28);c.lineWidth=1;c.stroke()}}}
const strut=(p,q,col,w,bias=0)=>({mid:[(p[0]+q[0])/2,(p[1]+q[1])/2,(p[2]+q[2])/2],bias,draw(c,M,o){const a=M(p),b=M(q);c.beginPath();c.moveTo(o.x+a[0]*o.s,o.y-a[1]*o.s);c.lineTo(o.x+b[0]*o.s,o.y-b[1]*o.s);c.strokeStyle=col;c.lineWidth=w*o.s;c.stroke()}});
// disc in the plane across the nose: fn(c) paints in metres (u = starboard, v = up)
const disc=(mid,fn,bias=0,U=[0,0,1],W=[0,1,0])=>({mid,bias,draw(c,M,o){const O=M(mid),u=M(U),w=M(W);c.save();c.transform(u[0]*o.s,-u[1]*o.s,w[0]*o.s,-w[1]*o.s,o.x+O[0]*o.s,o.y-O[1]*o.s);fn(c,o,M(unit([U[1]*W[2]-U[2]*W[1],U[2]*W[0]-U[0]*W[2],U[0]*W[1]-U[1]*W[0]])));c.restore()}});
const propDisc=(mid,r,blades,ang,col,bias=0)=>disc(mid,c=>{const g=c.createRadialGradient(0,0,0,0,0,r);g.addColorStop(0,rgba(col,.03));g.addColorStop(.75,rgba(col,.1));g.addColorStop(.96,rgba(col,.2));g.addColorStop(1,rgba(col,0));c.fillStyle=g;c.beginPath();c.arc(0,0,r,0,TAU);c.fill();
  const ga=c.globalAlpha;for(let i=0;i<blades;i++)for(let k=0;k<4;k++){c.save();c.rotate(ang+i*TAU/blades-k*.16);c.globalAlpha=ga*(.5-k*.12);c.fillStyle=col;c.beginPath();c.ellipse(r*.52,0,r*.5,r*.07,0,0,TAU);c.fill();if(!k){c.fillStyle='#e8c14a';c.beginPath();c.ellipse(r*.95,0,r*.07,r*.045,0,0,TAU);c.fill()}c.restore()}c.globalAlpha=ga;
  c.strokeStyle=rgba('#fff4d8',.14);c.lineWidth=r*.02;c.beginPath();c.arc(0,0,r*.97,-2.3,-1);c.stroke()},bias);
function render(c,parts,o){const M=matrix(o);parts.map(p=>[M(p.mid)[2]+(p.bias||0),p]).sort((a,b)=>a[0]-b[0]).forEach(([,p])=>p.draw(c,M,o))}
// 2D decal helpers, in surface units
const dot=(c,x,y,r,col)=>{c.beginPath();c.arc(x,y,r,0,TAU);c.fillStyle=col;c.fill()};
const roundel=(c,x,y,r,cols)=>cols.forEach(([k,col])=>dot(c,x,y,r*k,col));
const blob=(c,x,y,rx,ry,col,seed)=>{c.beginPath();for(let i=0;i<=20;i++){const a=i/20*TAU,k=1+.35*K.noise(seed+(i%20)*.9);const px=x+Math.cos(a)*rx*k,py=y+Math.sin(a)*ry*k;i?c.lineTo(px,py):c.moveTo(px,py)}c.fillStyle=col;c.fill()};
const seg2=(c,x0,y0,x1,y1,col,w)=>{c.beginPath();c.moveTo(x0,y0);c.lineTo(x1,y1);c.strokeStyle=col;c.lineWidth=w;c.stroke()};
// tracer rounds streaming from screen point p along direction d
function tracers(c,p,d,t,on,col='#ffc25a',reach=620){if(on<=0)return;for(let i=0;i<7;i++){const u=(t*2.6+i/7+K.hash(i)*.05)%1,l=u*reach,j=(K.hash(i*9)-.5)*14*u;
  const x=p[0]+d[0]*l-d[1]*j,y=p[1]+d[1]*l+d[0]*j,a=on*(1-u*u);c.save();c.globalCompositeOperation='lighter';
  seg2(c,x,y,x+d[0]*48,y+d[1]*48,rgba(col,.35*a),7);seg2(c,x+d[0]*14,y+d[1]*14,x+d[0]*48,y+d[1]*48,rgba('#fff6d0',.95*a),2.4);c.restore()}
  K.glow(c,p[0],p[1],26+10*K.noise(t*40),col,.8*on*(.6+.4*Math.sin(t*90)))}
const smooth=(p,n=5)=>{const o=[];for(let i=0;i<p.length;i++){const a=p[(i-1+p.length)%p.length],b=p[i],d=p[(i+1)%p.length],e=p[(i+2)%p.length];for(let j=0;j<n;j++){const u=j/n;o.push([0,1].map(k=>.5*(2*b[k]+(d[k]-a[k])*u+(2*a[k]-5*b[k]+4*d[k]-e[k])*u*u+(3*b[k]-a[k]-3*d[k]+e[k])*u*u*u)))}}return o};
const ALU='#b9bfc4', ALU2='#a7afb7', OLIVE='#4b5136', RED='#b8342a', DK='#2a3038';
function starBar(c,x,y,r){c.fillStyle='#1c2d5c';c.fillRect(x-r*2.05,y-r*.6,r*4.1,r*1.2);c.fillStyle='#ece9de';c.fillRect(x-r*1.9,y-r*.45,r*3.8,r*.9);dot(c,x,y,r*1.08,'#1c2d5c');c.fillStyle='#f4f1e6';c.beginPath();for(let i=0;i<10;i++){const a=i*TAU/10+TAU/4,q=r*(i%2?.4:1.02);c.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q)}c.fill()}
const panels=(u0,u1,du,v0,v1)=>c=>{for(let u=u0;u<u1;u+=du){seg2(c,u,v0,u,v1,'rgba(40,50,70,.2)',.05);seg2(c,u+.07,v0,u+.07,v1,'rgba(255,255,255,.16)',.035)}};
// engine nacelle, cowling ring and prop. z = span position
function engine(P,sd,z,y,x,spin){const zz=sd*z;
  P.push(body([[x+1.35,y,.64,.64,.64,zz],[x+1.05,y,.78,.78,.78,zz],[x+.35,y,.8,.8,.8,zz],[x+.3,y,.73,.73,.73,zz],[x-.9,y,.66,.7,.66,zz],[x-2.2,y+.05,.42,.5,.45,zz],[x-3.3,y+.12,.1,.12,.12,zz]],(q)=>q>x+1.05?'#d8dcdd':q>x+.33?'#aab0b4':q>x+.2?'#4a4e52':ALU2,{sub:2,seg:16,bias:.6,caps:false}));
  P.push(disc([x+1.34,y,zz],(c,o,n)=>{if(n[2]<=0)return;dot(c,0,0,.64,'#23262b');for(let i=0;i<9;i++){c.save();c.rotate(i*TAU/9);c.fillStyle='#6b7076';c.fillRect(-.09,.2,.18,.38);c.restore()}dot(c,0,0,.24,'#8d9298');c.strokeStyle=RED;c.lineWidth=.1;c.beginPath();c.arc(0,0,.66,0,TAU);c.stroke()},.7));
  P.push(body([[x+1.95,y,.02,.02,.02,zz],[x+1.7,y,.14,.14,.14,zz],[x+1.3,y,.19,.19,.19,zz]],()=>'#c9cdd0',{sub:2,seg:10,bias:.85}));
  P.push(propDisc([x+1.72,y,zz],1.75,3,spin+z+sd,'#23211f',.95))}
const gun=(P,at,dir,len,bias)=>P.push(strut(at,[at[0]+dir[0]*len,at[1]+dir[1]*len,at[2]+dir[2]*len],'#1d2026',.09,bias));
function b17(spin,aim,ball){const P=[];
  const paint=(x,a)=>{const s=Math.sin(a);if(x>10.35)return'#8fc0d8';if(x>5.6&&x<8.4&&s>.8)return OLIVE;if(x>-10.6&&s<-.8)return ALU2;return ALU};
  P.push(body([[11.55,-.3,.05,.05,.05],[11.25,-.3,.48,.48,.48],[10.35,-.22,.82,.82,.78],[8.6,-.1,1.08,1.05,.98],[7.2,.05,1.32,1.15,1.06],[5.6,.16,1.46,1.2,1.1],[3.5,.05,1.3,1.22,1.12],[0,0,1.22,1.2,1.1],[-4,.06,1.12,1.05,.95],[-8,.2,.82,.72,.62],[-10.2,.3,.66,.55,.46],[-11.3,.34,.5,.42,.32]],paint,{sub:3,seg:24,pow:2.1}));
  for(const sd of[1,-1]){const d=.075;
    P.push(surf([1.2,-.75,0],[0,Math.sin(d),sd*Math.cos(d)],[1,0,0],[0,Math.cos(d),-sd*Math.sin(d)],smooth([[0,2.9],[.6,2.9],[5,2.2],[10,1.2],[14.2,.3],[15.7,-.3],[15.6,-1.25],[14.2,-1.65],[9,-2.2],[3,-2.85],[.6,-2.9],[0,-2.9]],4),{top:ALU,bottom:'#9ea8b3',th:.3,
      paint:c=>{panels(1,15.5,1.35,-3,3)(c);c.fillStyle=OLIVE;for(const z of[3.6,7.2])c.fillRect(z-.7,-.9,1.4,3.4);seg2(c,1,-1.5,14.8,-1.05,'rgba(30,40,60,.45)',.09);seg2(c,0,1.6,15,-.1,'rgba(30,40,60,.18)',.06);if(sd<0)starBar(c,11.6,-.35,.9);c.fillStyle='#2b2f33';c.fillRect(0,1.4,.01,.01);c.fillStyle=RED;c.fillRect(14.5,-2,3,4)},
      under:c=>{panels(1,15.5,1.35,-3,3)(c);if(sd>0)starBar(c,11.6,-.35,.9);c.fillStyle=RED;c.fillRect(14.5,-2,3,4)}}));
    engine(P,sd,3.6,-.52,2.9,spin);engine(P,sd,7.3,-.24,2.2,spin);
    // tailplane
    P.push(surf([-9.3,.55,0],[0,0,sd],[1,0,0],[0,1,0],smooth([[0,1.7],[.6,1.65],[3.5,.75],[6,-.1],[6.6,-.8],[6.1,-1.45],[4,-1.7],[.6,-1.75],[0,-1.75]],4),{top:ALU,bottom:'#9ea8b3',th:.18,paint:c=>{panels(.8,6.5,.9,-2,2)(c);seg2(c,.4,-.8,6.2,-.95,'rgba(30,40,60,.4)',.07);seg2(c,.2,1.3,4,.4,'#30343a',.14)},under:panels(.8,6.5,.9,-2,2)}));
    // windows along the side, in the side plane
    const side=(x,y,z,fn)=>{const d=disc([x,y,sd*z],(c,o,n)=>{if(n[2]*sd>.06)fn(c)},sd*1.25,[1,0,0],[0,1,0]);d.mid=[0,0,sd*.3];P.push(d)};
    const win=(c,w,h)=>{c.fillStyle='#202c3c';c.beginPath();c.roundRect(-w/2,-h/2,w,h,h*.35);c.fill();seg2(c,-w*.3,h*.2,w*.1,h*.2,'rgba(220,240,255,.7)',.07)};
    side(-4.5,.25,.96,c=>win(c,1.0,.62));side(8.6,.05,.99,c=>win(c,.6,.42));side(7.4,.2,1.07,c=>win(c,.55,.4));side(1.8,.5,1.1,c=>win(c,.45,.35));side(-10.1,.5,.47,c=>win(c,.7,.4));
    side(-6.2,.12,.93,c=>starBar(c,0,0,.62));
    gun(P,[-4.5,.2,sd*.95],[-.35,-.12,sd*.93],1.3,sd*1.4);gun(P,[9.4,-.15,sd*.82],[.75,-.1,sd*.65],1.2,sd*1.3);
  }
  // great dorsal fin and rounded rudder
  const fin=c=>{for(const x of[-2,-1,0,1])seg2(c,x,0,x,5,'rgba(40,50,70,.16)',.05);seg2(c,-1.15,.2,-.75,4.3,'rgba(30,40,60,.5)',.08);c.fillStyle=RED;c.fillRect(-4,3.35,8,3);c.fillStyle='#ece9de';c.fillRect(-4,3.2,8,.15);seg2(c,5.6,.05,.9,1.05,'#30343a',.13)
    ;dot(c,.15,2.1,.62,'#1c2d5c');c.fillStyle='#ece9de';c.beginPath();c.moveTo(.15,2.62);c.lineTo(.6,1.82);c.lineTo(-.3,1.82);c.fill()};
  P.push(surf([-8.9,.75,0],[1,0,0],[0,1,0],[0,0,1],smooth([[7.4,0],[6.6,.22],[4.4,.55],[2.6,1.05],[1.4,2.1],[.6,3.6],[-.2,4.55],[-1.1,4.8],[-1.9,4.3],[-2.45,3],[-2.65,1.4],[-2.45,.3],[-1.6,-.25],[2,-.2],[5,-.1]],4),{top:ALU,bottom:ALU,th:.16,paint:fin,under:fin,bias:.3}));
  // cockpit glazing
  for(const sd of[1,-1])for(const[x0,x1]of[[6.55,7.15],[5.85,6.45],[5.25,5.75]])P.push(surf([0,0,0],[1,0,0],[0,1,0],[0,.5,sd],[[0,0]],{top:'#000',bottom:'#000'}));
  P.splice(-6,6);
  P.push(body([[7.75,.98,.04,.05,.34],[7.0,1.2,.34,.2,.66],[5.9,1.34,.34,.2,.7],[5.0,1.36,.18,.1,.5]],x=>'#34516c',{sub:2,seg:12,pow:2.6,bias:.3}));
  P.push({mid:[6,2,0],bias:1.2,draw(c,M,o){const p=v=>{const q=M(v);return[o.x+q[0]*o.s,o.y-q[1]*o.s]},line=(a,b,col,w)=>{c.beginPath();c.moveTo(...p(a));c.lineTo(...p(b));c.strokeStyle=col;c.lineWidth=w*o.s;c.stroke()};
    for(const[x,t,w]of[[7.0,1.54,.66],[6.3,1.66,.69],[5.6,1.66,.66]]){line([x,1.22,w],[x,t,w*.3],'#c4cace',.08);line([x,t,w*.3],[x,t,-w*.3],'#c4cace',.08)}line([7.55,1.2,.4],[6.5,1.62,.34],'rgba(235,248,255,.85)',.08);
    // nose framing
    for(const x of[10.35,11.05]){const r=x>11?.56:.8,cy=x>11?-.29:-.22;c.beginPath();for(let i=0;i<=16;i++){const a=-TAU*.25+i/16*TAU*.5,q=p([x,cy+Math.sin(a)*r,Math.cos(a)*r*.96]);i?c.lineTo(...q):c.moveTo(...q)}c.strokeStyle='#d6dbdd';c.lineWidth=.09*o.s;c.stroke()}
    line([10.35,.6,0],[11.25,.18,0],'#d6dbdd',.07);line([10.4,-.2,.78],[11.3,-.3,.48],'#d6dbdd',.07)}});
  // turrets: dorsal, chin, ball, tail
  const turret=(at,r,yaw,pitch,dome,bias,twin=.22,len=1.5)=>{const d=[Math.cos(yaw)*Math.cos(pitch),Math.sin(pitch),Math.sin(yaw)*Math.cos(pitch)],r2=[-Math.sin(yaw)*twin,0,Math.cos(yaw)*twin];
    for(const k of[1,-1])gun(P,[at[0]+r2[0]*k,at[1]+r2[1]*k,at[2]+r2[2]*k],d,len+r,bias+.1);
    P.push({mid:at,bias,draw(c,M,o){const q=M(at),x=o.x+q[0]*o.s,y=o.y-q[1]*o.s,R=r*o.s;c.beginPath();if(dome>0)c.ellipse(x,y,R,R,0,Math.PI,TAU);else if(dome<0)c.ellipse(x,y,R,R,0,0,Math.PI);else c.arc(x,y,R,0,TAU);
      c.fillStyle=K.rgrad(c,x,y,R*1.2,['#e6f4fa','#6f93ab','#26384c'],x-R*.4,y-R*.45);c.fill();c.strokeStyle='#c9ced1';c.lineWidth=R*.13;c.stroke();const f=M(d);seg2(c,x,y,x+f[0]*R*.9,y-f[1]*R*.9,'#27303a',R*.2);dot(c,x,y,R*.16,'#c9ced1')}})};
  turret([4.1,1.52,0],.62,aim[0],aim[1],1,1.1);
  turret([9.7,-1.05,0],.48,.15+.25*Math.sin(aim[0]),-.12,0,1.0,.17,1.0);
  turret([-2.9,-1.45,0],.68,ball[0],ball[1],0,1.0,.28,.8);
  gun(P,[-11.2,.3,.14],[-1,.02,0],1.5,0);gun(P,[-11.2,.3,-.14],[-1,.02,0],1.5,0);
  P.push(strut([-.7,-1.2,0],[-.7,-1.75,0],'#8d959c',.3,.2));P.push(disc([-7.6,-.55,0],c=>{dot(c,0,0,.3,'#1c1c20');dot(c,0,0,.13,'#8a9098')},.05,[1,0,0],[0,1,0]));
  return P}
// P-51 style escort
function fighter(spin){const P=[];
  P.push(body([[5,0,.02,.02,.02],[4.5,0,.3,.3,.3],[3.5,0,.55,.6,.42],[1,.05,.65,.8,.48],[-1,.1,.7,.65,.45],[-4.6,.2,.2,.18,.06]],(x)=>x>4.3?RED:x>3.6?'#d8b23c':ALU,{sub:3,seg:14}));
  for(const sd of[1,-1]){P.push(surf([.6,-.4,0],[0,.09,sd],[1,0,0],[0,1,0],[[0,1.3],[5.5,.3],[5.7,-.4],[0,-1.4]],{top:ALU,bottom:ALU2,th:.15,paint:c=>{starBar(c,3.6,-.2,.55);c.fillStyle=RED;c.fillRect(5,-2,2,4)}}));
    P.push(surf([-3.8,.25,0],[0,0,sd],[1,0,0],[0,1,0],[[0,.6],[2.1,0],[2.1,-.5],[0,-.7]],{top:ALU,bottom:ALU2,th:.08}))}
  P.push(surf([-3.8,.3,0],[1,0,0],[0,1,0],[0,0,1],[[1,0],[-.2,1.7],[-.8,1.7],[-.9,0]],{top:RED,bottom:RED,th:.08,bias:.05}));
  P.push(body([[1.2,.6,.02,.02,.2],[.3,.75,.45,.1,.32],[-1.2,.65,.05,.05,.15]],()=>'#6f9ab5',{sub:3,seg:10,bias:.3}));
  P.push(propDisc([4.7,0,0],1.7,4,spin,'#222',.3));return P}

const LOOP=16, W=TAU/LOOP;
const VIEW={yaw:-.0+.46,elev:.13};
K.scene('b17',{loop:LOOP,poster:6,draw(c,t,s){
  const {noise,hash,grad,glow,puff,pulse,sprite}=K;
  K.sky(c,s); K.sun(c,1330+s.px*-4,150,30,'#fff3da');
  K.layer(c,'b17-far',g=>{for(let i=0;i<60;i++){const x=hash(i*4.3)*1800-100,y=40+hash(i)*230;g.fillStyle=K.rgba('#ffffff',.05+.1*hash(i*2));g.beginPath();g.ellipse(x,y,40+hash(i*3)*120,1.5+hash(i*5)*3,-.03,0,TAU);g.fill()}
    g.fillStyle=grad(g,0,590,0,700,[K.rgba('#f7dcc4',0),K.rgba('#f7dcc4',.9)]);g.fillRect(-100,590,1800,110);
    for(let i=0;i<36;i++)K.cloud(g,-90+i*50+hash(i)*30,648+hash(i*3)*14,150+hash(i*7)*120,i%9+1,'#fdebd8','#a9a8c4',.95)},s.px*-6);
  // flak bursting far off
  for(let i=0;i<11;i++){const age=((t-i*LOOP/11*1.0+LOOP)%LOOP)/4.5;if(age>=1)continue;const x=140+hash(i*5.7)*1350-age*70+s.px*-10,y=130+hash(i*2.9)*430,r=13+hash(i)*9,e=K.out(Math.min(1,age*6));
    for(let k=0;k<7;k++)puff(c,x+(hash(i*9+k)-.5)*r*2.6*(e+age),y+(hash(i*4+k*3)-.5)*r*1.8*(e+age)+age*8,r*(.7+age*1.4)*e,'#38333f',.6*Math.pow(1-age,1.2));if(age<.07)glow(c,x,y,28,'#ff9a3a',.8*(1-age/.07))}
  // contrails: a soft broadening plume built once, with billows sliding aft along it
  const vapour=sprite('b17-plume'+K.q,Math.ceil(1500*K.q),Math.ceil(100*K.q),g=>{g.scale(K.q,K.q);for(let d=0;d<1470;d+=5){const u=d/1470,i=d/5;
    puff(g,1494-d,50+K.noise(i*.11)*(2+u*11),(6+Math.pow(u,.6)*28)*(1+.3*K.noise(i*.23+9)),'#ffffff',.3*Math.min(1,d/60)*(1-u*.85))}});
  const trail=(x,y,slope,k,seed,a,billows)=>{const L=1500*Math.max(k,.6),ga=c.globalAlpha;c.save();c.translate(x,y);c.rotate(-Math.atan(slope));c.globalAlpha=ga*a;c.drawImage(vapour,-L,-50*k,L,100*k);c.restore();
    for(let i=0;i<billows;i++){const u=(i/billows+t/LOOP*6+hash(seed))%1,d=u*L*.8;puff(c,x-d,y+d*slope+Math.sin(i*2.7+seed)*(2+u*10)*k,(8+u*24)*k,'#ffffff',a*.45*Math.min(1,u*6)*(1-u))}};
  const bob=(i,a)=>a*Math.sin(t*W*(2+i%2)+i*2.1);
  // the rest of the box, stacked behind and below
  const q=K.q,far=sprite('b17-far-bomber'+q,Math.ceil(420*q),Math.ceil(200*q),g=>{g.scale(q,q);g.lineCap=g.lineJoin='round';render(g,b17(1,[.5,.3],[.3,-.5]),{x:215,y:112,s:10.5,yaw:VIEW.yaw,elev:VIEW.elev,pitch:.02,roll:.04})});
  const mates=[[150,120,.44],[520,215,.55],[330,330,.38],[1180,105,.5],[760,75,.34],[1390,330,.66],[90,440,.6]];
  mates.forEach(([x,y,k],i)=>{const X=x+14*Math.sin(t*W+i)+s.px*-18*k,Y=y+bob(i,5);for(const dz of[-52,-22,24,56])trail(X+(dz*.5-12)*k,Y+(Math.abs(dz)>30?-1:9)*k+dz*.12*k,.045,k*.55,i*7+dz,.75,3);
    c.globalAlpha=.55+.4*k;c.drawImage(far,X-215*k,Y-112*k,420*k,200*k);c.globalAlpha=1;});
  // escorts weaving: the far one crosses behind the lead ship
  const escort=(t0,dur,y0,y1,amp,sc,bank)=>{const u=((t-t0+LOOP)%LOOP)/dur;if(u>1)return null;const x=-220+u*2040,y=K.lerp(y0,y1,u)+amp*Math.sin(u*TAU*1.2);
    const pose={x,y,s:sc,yaw:.3,elev:.14,pitch:-Math.atan((y1-y0+amp*TAU*1.2*Math.cos(u*TAU*1.2))/2040)*.9,roll:bank*Math.sin(u*TAU*1.2+1)};
    for(let i=1;i<20;i++)puff(c,x-i*13-20,y+i*(y0-y1)*.002*13+2,3+i*.8,'#ffffff',.3*(1-i/20));render(c,fighter(t*TAU*61/LOOP),pose);return pose};
  const e1=escort(1,8,420,110,60,15,.9);
  // lead ship
  const H={x:920+22*Math.sin(t*W)+s.px*-34,y:370+9*Math.sin(t*W*2)+3*Math.sin(t*W*5),s:39.5,yaw:.5,elev:.16,pitch:.025+.012*Math.sin(t*W*2+1.4),roll:.19+.05*Math.sin(t*W*3)};
  for(const[z,x,y]of[[-7.3,-.6,-.24],[-3.6,0,-.52],[3.6,0,-.52],[7.3,-.6,-.24]]){const p=project(H,[x,y,z]);trail(p[0]-20,p[1],.055,1.15,z*3,.95,16)}
  // gunners track whichever escort is near
  const e2u=((t-9+LOOP)%LOOP)/7, tu=Math.sin(t*W), aim=[1.6-1.1*Math.cos(t*W*2),.35+.2*Math.sin(t*W*3)], ball=[1.2*Math.sin(t*W*2+1),-.35-.25*Math.sin(t*W)];
  render(c,b17(t*TAU*67/LOOP,aim,ball),H);
  // sun glints running along the bare metal
  for(const[k,p]of[[2.5,[11,.2,.5]],[5.6,[6.4,1.7,.3]],[8.3,[-9.6,5.4,0]],[11.8,[2,-.4,9]]]){const f=pulse(t,k,k+.8,.35);if(f){const g=project(H,p);glow(c,g[0],g[1],60*f,'#fff6da',f*.9);c.save();c.globalCompositeOperation='lighter';K.line(c,g[0]-60*f,g[1],g[0]+60*f,g[1],K.rgba('#fff6da',.7*f),1.5);K.line(c,g[0],g[1]-30*f,g[0],g[1]+30*f,K.rgba('#fff6da',.6*f),1.5);c.restore()}}
  escort(9,7,200,520,-40,20,-.8);
  // cloud deck sliding past below, two depths, wrapping a whole number of times
  for(const[n,count,y,w,a,dx,sh]of[[1,11,745,420,.95,-18,'#9c9fbe'],[2,8,850,620,1,-38,'#8d90b4']])for(let i=0;i<count;i++){const span=2500,x=span-((i*span/count+hash(i+n*9)*90+t/LOOP*span*1)%span)-450;K.cloud(c,x+s.px*dx,y+hash(i*3+n)*44,w*(.75+.5*hash(i*5+n)),(i%5)+n*20,n>1?'#f6e0d2':'#fff0dc',sh,a)}
}});
})();
