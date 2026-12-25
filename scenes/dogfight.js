// 1917: Sopwith Camel against a Fokker Dr.I above the Western Front.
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
const CAMEL_TOP='#66622f', LINEN='#d8c49a';
const RAF=[[1,'#1f3f7a'],[.66,'#efe8d6'],[.34,'#b0322c']];
const arc=(cx,cy,rx,ry,a0,a1,n=8)=>Array.from({length:n+1},(_,i)=>{const a=lerp(a0,a1,i/n);return[cx+Math.cos(a)*rx,cy+Math.sin(a)*ry]});
// wing half outline: u span from 0, v chordwise (+ forward), rounded tip
const wingPts=(span,chord,r=.5)=>[[0,chord/2],...arc(span-r,chord/2-r,r,r,TAU/4,0),...arc(span-r,-chord/2+r,r,r,0,-TAU/4),[0,-chord/2]];
const ribs=(span,chord)=>c=>{for(let u=.3;u<span;u+=.34){seg2(c,u,-chord/2,u,chord/2,'rgba(30,20,10,.22)',.035);seg2(c,u+.04,-chord/2,u+.04,chord/2,'rgba(255,240,200,.14)',.025)}seg2(c,0,chord*.2,span,chord*.2,'rgba(30,20,10,.18)',.04)};
function camel(spin){const P=[];
  const hull=[[2.05,0,.56,.56,.56],[1.6,0,.6,.58,.58],[1.25,0,.57,.56,.55],[.6,.02,.6,.55,.47],[-.4,.02,.52,.5,.43],[-1.6,.04,.4,.38,.3],[-2.8,.08,.28,.24,.16],[-3.55,.1,.18,.14,.04]];
  P.push(body(hull,(x,a)=>{if(x>1.22)return a<0?'#2a2624':(x>1.9||Math.abs(x-1.3)<.07?'#8d9092':'#b4b5b0');const s=Math.sin(a);if(s<-.45)return LINEN;if(x>.65)return'#9a9c98';return s>.75?'#6d6933':CAMEL_TOP},{sub:4,seg:24,pow:2.2}));
  // rotary engine seen through the cowl mouth
  P.push(disc([2.06,0,0],(c,o,n)=>{if(n[2]*-1<0&&n[2]<0)return;dot(c,0,0,.5,'#1a1614');c.save();c.rotate(spin);for(let i=0;i<9;i++){c.rotate(TAU/9);c.fillStyle='#77726c';c.fillRect(-.07,.13,.14,.33);for(let k=0;k<5;k++)seg2(c,-.09,.18+k*.055,.09,.18+k*.055,'#3a3430',.018)}c.restore();dot(c,0,0,.16,'#a8a29a');c.lineWidth=.08;c.strokeStyle='#c9cbc6';c.beginPath();c.arc(0,0,.52,0,TAU);c.stroke()},.05));
  P.push(propDisc([2.22,0,0],1.32,2,spin,'#5a3820',.3));
  // the hump and twin Vickers
  P.push(body([[1.3,.55,.04,.04,.16],[.8,.58,.2,.1,.3],[.35,.6,.16,.1,.3],[.15,.57,.02,.06,.2]],()=>CAMEL_TOP,{sub:3,seg:14}));
  for(const z of[-.13,.13]){P.push(strut([.25,.78,z],[1.55,.74,z],'#1d1c1e',.1,.02));P.push(strut([1.5,.74,z],[1.75,.73,z],'#4a4a4e',.05,.03))}
  // pilot
  P.push({mid:[-.15,.7,0],bias:.05,draw(c,M,o){const p=M([-.2,.72,0]),x=o.x+p[0]*o.s,y=o.y-p[1]*o.s,r=o.s*.19;dot(c,x,y,r,'#4a2f1e');dot(c,x+r*.45,y+r*.15,r*.52,'#c9936c');dot(c,x+r*.55,y-r*.05,r*.27,'#9fc3c8');dot(c,x-r*.3,y-r*.35,r*.28,'rgba(255,225,180,.55)');seg2(c,x-r*.5,y+r*.8,x-r*3.2,y+r*(1.1+.35*Math.sin(spin*.31)),'#e9e2cf',r*.45)}});
  const wing=(x,y,dih,span,chord,z0,top)=>{for(const sd of[1,-1]){const U=[0,Math.sin(dih),sd*Math.cos(dih)],out=wingPts(span,chord,.55);
      P.push(surf([x,y,sd*z0],U,[1,0,0],[0,Math.cos(dih),-sd*Math.sin(dih)],out,{top:CAMEL_TOP,bottom:LINEN,th:.09,bias:top?.25:0,
        paint:c=>{ribs(span,chord)(c);roundel(c,span-.82,-.02,.6,RAF);seg2(c,span*.5,-chord*.24,span,-chord*.24,'#2b2812',.05);if(top){dot(c,0,-chord/2,.36,'#2b2812')}},
        under:c=>{ribs(span,chord)(c);roundel(c,span-.82,-.02,.6,RAF)}}))}};
  wing(.55,-.52,.087,3.9,1.37,.35,false);wing(1.0,1.12,0,4.3,1.37,0,true);
  for(const sd of[1,-1]){for(const[xl,xu]of[[1.0,1.45],[.15,.6]]){P.push(strut([xl,-.25,sd*3.05],[xu,1.1,sd*3.05],'#9a6c3c',.09));P.push(strut([xl+.05,.35,sd*.4],[xu-.05,1.1,sd*.6],'#7d5830',.08,.05))}
    P.push(strut([1.0,-.45,sd*.6],[.7,1.1,sd*3.0],'rgba(40,30,25,.6)',.022));P.push(strut([.5,1.1,sd*.6],[.3,-.25,sd*3.0],'rgba(40,30,25,.6)',.022));
    // tailplane
    P.push(surf([-2.95,.14,0],[0,0,sd],[1,0,0],[0,1,0],[[0,.45],[.9,.3],...arc(1.05,-.12,.35,.42,TAU/4,-TAU/4),[.5,-.62],[0,-.45]],{top:CAMEL_TOP,bottom:LINEN,th:.05,paint:ribs(1.4,1),under:ribs(1.4,1)}));
    // undercarriage
    P.push(strut([1.55,-.45,sd*.35],[1.15,-1.38,sd*.72],'#5f4a2c',.11,.06));P.push(strut([.55,-.45,sd*.35],[1.1,-1.38,sd*.72],'#5f4a2c',.1,.06));
    P.push(disc([1.13,-1.4,sd*.82],c=>{dot(c,0,0,.4,'#201c1a');dot(c,0,0,.3,CAMEL_TOP);dot(c,-.05,.05,.2,'#807a44');dot(c,0,0,.07,'#2a241c')},sd*.1,[1,0,0],[0,1,0]));}
  P.push(strut([1.13,-1.38,-.8],[1.13,-1.38,.8],'#2a241c',.08,-.05));
  // fin and rudder with tricolour
  P.push(surf([-3.1,.2,0],[1,0,0],[0,1,0],[0,0,1],[[.45,0],[-.1,.55],...arc(-.55,.55,.45,.5,TAU/4,TAU*.62),[-.75,-.25],[-.35,-.1]],{top:CAMEL_TOP,bottom:CAMEL_TOP,th:.05,
    paint:flash,under:flash,bias:.05}));
  function flash(c){c.fillStyle='#1f3f7a';c.fillRect(-.5,-1,.24,3);c.fillStyle='#efe8d6';c.fillRect(-.75,-1,.25,3);c.fillStyle='#b0322c';c.fillRect(-1.5,-1,.75,3);seg2(c,-.5,-.4,-.5,1.2,'#222',.03)}
  // fuselage roundels
  for(const sd of[1,-1])P.push(disc([-1.35,.04,sd*.37],(c,o,n)=>{if(n[2]*sd>.05)roundel(c,0,0,.34,[[1.14,'#efe8d6'],[1,'#1f3f7a'],[.66,'#efe8d6'],[.34,'#b0322c']])},sd*.55,[1,0,0],[0,1,0]));
  return P}
const RED='#b5271f';
function ironCross(c,x,y,r){c.fillStyle='#f1ead8';c.fillRect(x-r,y-r,r*2,r*2);c.fillStyle='#16141a';c.beginPath();const a=r*.2,b=r*.52,e=r*.92;
  c.moveTo(x-a,y-a);c.quadraticCurveTo(x-a*1.1,y-e*.7,x-b,y-e);c.lineTo(x+b,y-e);c.quadraticCurveTo(x+a*1.1,y-e*.7,x+a,y-a);c.quadraticCurveTo(x+e*.7,y-a*1.1,x+e,y-b);c.lineTo(x+e,y+b);c.quadraticCurveTo(x+e*.7,y+a*1.1,x+a,y+a);c.quadraticCurveTo(x+a*1.1,y+e*.7,x+b,y+e);c.lineTo(x-b,y+e);c.quadraticCurveTo(x-a*1.1,y+e*.7,x-a,y+a);c.quadraticCurveTo(x-e*.7,y+a*1.1,x-e,y+b);c.lineTo(x-e,y-b);c.quadraticCurveTo(x-e*.7,y-a*1.1,x-a,y-a);c.fill()}
function fokker(spin){const P=[];
  P.push(body([[1.95,0,.55,.55,.55],[1.55,0,.6,.6,.6],[1.2,0,.56,.55,.52],[.4,.02,.55,.55,.48],[-1,.05,.45,.5,.36],[-2.4,.1,.3,.34,.18],[-3.4,.12,.15,.16,.03]],(x,a)=>x>1.18?(a<0?'#2a2222':x>1.82?'#d8d2c6':'#8e1c18'):Math.sin(a)<-.7?'#9fb6c0':RED,{seg:22,pow:2.5}));
  P.push(disc([1.97,0,0],(c,o,n)=>{dot(c,0,0,.47,'#1a1414');c.save();c.rotate(-spin);for(let i=0;i<9;i++){c.rotate(TAU/9);c.fillStyle='#6f6862';c.fillRect(-.065,.12,.13,.32)}c.restore();dot(c,0,0,.15,'#b0a89e')},.05));
  P.push(propDisc([2.14,0,0],1.31,2,spin+1,'#4a2c1c',.3));
  for(const z of[-.14,.14])P.push(strut([.3,.68,z],[1.45,.66,z],'#1d1a1e',.11,.04));
  P.push({mid:[-.3,.66,0],bias:.06,draw(c,M,o){const p=M([-.35,.68,0]),x=o.x+p[0]*o.s,y=o.y-p[1]*o.s,r=o.s*.18;dot(c,x,y,r,'#3a2a22');dot(c,x+r*.45,y+r*.1,r*.5,'#c9936c')}});
  const wing=(x,y,half,chord,bias,ail)=>{for(const sd of[1,-1]){const out=ail?[[0,chord/2],...arc(half-.45,.1,.45,chord/2-.1,TAU/4,0),[half+.14,-chord/2+.05],[half-.15,-chord/2-.02],[0,-chord/2]]:wingPts(half,chord,.42);
    const paint=cross=>c=>{ribs(half,chord)(c);if(cross)ironCross(c,half-.72,0,.42);if(ail)seg2(c,half*.62,-chord*.2,half+.2,-chord*.2,'#4a0e0a',.05)};
    P.push(surf([x,y,0],[0,0,sd],[1,0,0],[0,1,0],out,{top:RED,bottom:ail?'#c8564a':'#b84a40',th:.13,bias,paint:paint(ail),under:paint(y<0)}))}};
  wing(.45,-.55,2.86,1.0,0,false);wing(.8,.5,3.1,1.0,.02,false);wing(1.1,1.38,3.6,1.05,.25,true);
  for(const sd of[1,-1]){P.push(strut([.45,-.55,sd*2.35],[1.1,1.36,sd*2.35],'#6d130f',.16,.1));P.push(strut([.75,.45,sd*.45],[1.1,1.36,sd*.65],'#5a3a30',.09,.08));
    P.push(surf([-2.7,.14,0],[0,0,sd],[1,0,0],[0,1,0],[[0,.75],[.75,.05],...arc(.95,-.2,.4,.34,TAU*.2,-TAU/4),[.25,-.5],[0,-.35]],{top:RED,bottom:'#b84a40',th:.05,paint:ribs(1.3,1.2),under:ribs(1.3,1.2)}));
    P.push(strut([1.4,-.45,sd*.35],[1.15,-1.35,sd*.7],'#5a1712',.11,.06));P.push(strut([.5,-.45,sd*.35],[1.1,-1.35,sd*.7],'#5a1712',.1,.06));
    P.push(disc([1.13,-1.37,sd*.84],c=>{dot(c,0,0,.37,'#1e1a1a');dot(c,0,0,.28,RED);dot(c,-.04,.05,.18,'#d04a3c');dot(c,0,0,.06,'#2a1a18')},sd*.1,[1,0,0],[0,1,0]));
    P.push(disc([-1.15,.05,sd*.37],(c,o,n)=>{if(n[2]*sd>.05)ironCross(c,0,0,.34)},sd*.55,[1,0,0],[0,1,0]));}
  P.push(surf([1.13,-1.36,0],[0,0,1],[1,0,0],[0,1,0],[[-.85,.18],[.85,.18],[.85,-.18],[-.85,-.18]],{top:RED,bottom:'#b84a40',th:.07,bias:.02}));
  // comma shaped white rudder
  const rud=c=>{ironCross(c,-.62,.45,.34)};
  P.push(surf([-3.2,.15,0],[1,0,0],[0,1,0],[0,0,1],[[.1,.05],[-.02,.55],...arc(-.45,.55,.45,.5,TAU*.1,TAU*.55),[-1,.05],...arc(-.6,-.02,.4,.3,TAU/2,TAU*.78),[-.2,-.1]],{top:'#eee6d2',bottom:'#eee6d2',th:.05,paint:rud,under:rud,bias:.05}));
  return P}

const LOOP=14, W=TAU/LOOP;
K.scene('dogfight',{loop:LOOP,poster:3.2,draw(c,t,s){
  const {noise,hash,grad,at,glow,puff,step,pulse}=K;
  K.sky(c,s); K.sun(c,330+s.px*-4,210,30,'#fff0c8');
  // the war far below
  K.layer(c,'df-land',g=>land(g),s.px*-8);
  K.layer(c,'df-towers',g=>{
  // light shafts from the sun
  g.save();g.globalCompositeOperation='lighter';for(let i=0;i<7;i++){const a=.12+i*.21;g.fillStyle=K.rgrad(g,330,210,1100,[[0,'rgba(255,225,170,.11)'],[1,'rgba(255,225,170,0)']]);g.beginPath();g.moveTo(330,210);g.arc(330,210,1100,a,a+.06);g.fill()}g.restore();

    const tower=(cx,base,w,h,seed)=>{for(let i=0;i<22;i++){const u=i/21,y=base-h*u+hash(seed+i)*34,x=cx+(hash(seed*3+i*1.7)-.5)*w*(1-u*.62);
        K.cloud(g,x,y,w*(.9-.5*u)*(.7+hash(seed+i*5)*.55),seed+i,'#fff0da','#a98d9e',.94)}};
    tower(1520,650,500,440,11);tower(90,640,400,250,41);tower(900,665,300,90,71);
  },s.px*-18);
  // smoke columns on the front
  for(const[sx,sy,k]of[[1010,790,1],[1330,735,.6],[640,715,.4]])K.emit(t,3.5,4,(i,u,q)=>{puff(c,sx+u*90*k+noise(i%49)*8+s.px*-8,sy-u*75*k,(6+u*30)*k,'#4a3c42',.42*(1-u)*Math.min(1,u*5))});
  // passing wisps, sense of speed. Positions wrap a whole number of times per loop.
  for(let i=0;i<7;i++){const n=1+(i%2),x=1900-((hash(i*3)*2200+t/LOOP*2200*n)%2200)-200,y=90+hash(i*7)*470;K.cloud(c,x+s.px*-26,y,150+hash(i)*180,90+i,'#fff4e2','#c7a7a6',.38)}

  // flight paths
  const lp=K.io(K.prog(t,5,10.6)), th=lp*TAU; // the triplane's loop
  const fk={s:60, x:1165+40*Math.sin(t*W)+125*Math.sin(th)+s.px*-24, y:322+22*Math.sin(t*W*2+1)-78*(1-Math.cos(th)),
    pitch:.08+th+.08*Math.sin(t*W*3), roll:.3+.34*Math.sin(t*W*2+2)-.2*Math.sin(th/2), yaw:.2+.18*Math.sin(t*W+1), elev:.13};
  const cp=a=>({s:76, x:690+75*Math.sin(a*W-1)+25*Math.sin(a*W*3)+s.px*-34, y:390+42*Math.sin(a*W*2)-14*Math.sin(a*W*3+1),
    pitch:.13-.16*Math.cos(a*W*2)+.34*pulse(a,5.6,9.4,1.6), roll:.3+.3*Math.sin(a*W*2+.6)+.45*pulse(a,9,13,1.6), yaw:.36+.16*Math.sin(a*W+2), elev:.1});
  const cm=cp(t), spin=t*TAU*Math.round(LOOP*4.3)/LOOP;

  // vapour and smoke behind each machine
  const trail=(pose,tip,col,a)=>{for(let i=1;i<46;i++){const u=i/46,q=project(pose,tip);puff(c,q[0]-u*330*Math.cos(pose.pitch*.3),q[1]+u*330*Math.sin(clamp(pose.pitch,-.4,.4))*.5+Math.sin(i*.5-t*W*17)*4*u,4+u*14,col,a*.6*(1-u))}};
  render(c,fokker(-spin*.93),fk);
  for(const z of[-3.6,3.6])trail(cm,[.7,1.12,z],'#ffffff',.34);
  render(c,camel(spin),cm);

  // bursts from the Camel
  const burst=Math.max(pulse(t,1,2.3,.08),pulse(t,2.7,4.1,.08),pulse(t,11.2,12.6,.08));
  const m=project(cm,[1.8,.76,0]),ahead=project(cm,[6,.76,0]);const dx=ahead[0]-m[0],dy=ahead[1]-m[1],dl=Math.hypot(dx,dy);
  const aim=[fk.x-m[0],fk.y-m[1]+40],al=Math.hypot(...aim),dir=[lerp(dx/dl,aim[0]/al,.6),lerp(dy/dl,aim[1]/al,.6)],n=Math.hypot(...dir);
  tracers(c,m,[dir[0]/n,dir[1]/n],t,burst,'#ffb04a',560);
  // the triplane's rear: a few rounds find it, grey smoke
  for(let i=1;i<18;i++){const u=i/18,q=project(fk,[-1,-.2,0]),a=pulse(t,2.2,6,.6);puff(c,q[0]-Math.cos(fk.pitch)*u*260,q[1]+Math.sin(fk.pitch)*u*90+Math.sin(i*.7-t*W*13)*7*u,6+u*24,'#5b4a50',.45*a*(1-u))}
  // distant scrappers
  for(let i=0;i<3;i++){const a=t*W*(i%2?1:2)+i*2.1,x=[470,1010,1270][i]+Math.cos(a)*80,y=[150,110,520][i]+Math.sin(a)*42,d=Math.cos(a)>0?1:-1;
    at(c,x+s.px*-12,y,Math.sin(a)*.4*d,[d*(.7+.1*i),.8],()=>{c.fillStyle='rgba(62,48,66,.62)';c.fillRect(-13,-6,13,2.4);c.fillRect(-13,3,13,2.4);c.beginPath();c.ellipse(-4,0,13,2.4,0,0,TAU);c.fill();c.fillRect(-18,-6,3,7)})}
}});

// ground plane in perspective: horizon at y=630
function land(g){const H=632;
  const P=(x,z)=>[800+x/z*520,H+300/z];
  g.fillStyle=K.grad(g,0,H,0,960,[[0,'#b79a92'],[.2,'#8d8268'],[1,'#4d4a36']]);g.fillRect(-100,H,1800,400);
  const cols=['#8f8a55','#a68f5c','#6f7048','#b9a06a','#7d6a49','#9a8a62','#5f6340'];
  const rows=[14,11,9,7.4,6,5,4.2,3.5,2.9,2.4,2,1.65,1.35,1.1,.9];
  rows.slice(1).forEach((z1,r)=>{const z0=rows[r];for(let i=-26;i<26;i++){const h=K.hash(r*31+i*7.3),w=.55,x=i*w+K.hash(r*5+i)*.25,x2=(i+1)*w+K.hash(r*5+i+1)*.25,a=P(x,z0),b=P(x2,z0),cc=P(x2+.18,z1),d=P(x+.18,z1);
    if(Math.min(a[0],d[0])>1750||Math.max(b[0],cc[0])<-150)continue;K.poly(g,[a,b,cc,d],cols[(h*cols.length)|0],'rgba(60,48,30,.35)',1);
    if(h>.6)for(let k=1;k<5;k++)K.line(g,lerp(a[0],b[0],k/5),a[1],lerp(d[0],cc[0],k/5),d[1],'rgba(240,215,160,.13)',1)}});
  // shelled no man's land with zigzag trenches
  const band=(z)=>z;
  const strip=[];for(let i=0;i<=30;i++){const u=i/30;strip.push([lerp(1750,520,u)+K.noise(i*.7)*40,lerp(H+8,960,u*u)])}
  const off=(k)=>strip.map(([x,y],i)=>[x+k*(10+(y-H)*.9),y]);
  K.poly(g,[...off(-.8),...off(.8).reverse()],'rgba(112,86,68,.85)');
  for(let i=0;i<240;i++){const u=K.hash(i*2.2),j=(u*30)|0,[x,y]=strip[j],z=(y-H)/300+.04,xx=x+(K.hash(i*5.5)-.5)*(y-H)*1.6+(K.hash(i)-.5)*30,yy=y+(K.hash(i*8)-.5)*30*z,r=2+K.hash(i*4)*16*z;
    if(yy<H+4)continue;K.ellipse(g,xx,yy,r,r*.36,'rgba(62,44,36,.75)');K.ellipse(g,xx,yy+r*.14,r*.8,r*.2,'rgba(200,170,130,.4)')}
  for(const k of[-.95,-.6,.62,1]){const p=off(k);g.beginPath();p.forEach(([x,y],i)=>{const z=i%2?1:-1;g.lineTo(x+z*(2+(y-H)*.05),y)});g.strokeStyle='#3c2c24';g.lineWidth=3;g.stroke();g.beginPath();p.forEach(([x,y],i)=>g.lineTo(x+(i%2?1:-1)*(2+(y-H)*.05)+3,y-2));g.strokeStyle='rgba(224,198,150,.55)';g.lineWidth=1.4;g.stroke()}
  // river and road
  g.beginPath();g.moveTo(330,H+2);g.bezierCurveTo(420,660,180,690,300,730);g.bezierCurveTo(420,780,120,820,60,960);g.strokeStyle='rgba(236,206,170,.65)';g.lineWidth=5;g.stroke();
  g.fillStyle=K.grad(g,0,H-30,0,H+120,[[0,rgba('#e8bea0',0)],[.22,rgba('#e8bea0',.85)],[1,rgba('#e8bea0',0)]]);g.fillRect(-100,H-30,1800,150);
  // low broken cloud over the fields
  for(let i=0;i<14;i++)K.cloud(g,-60+K.hash(i*3.7)*1750,H+6+K.hash(i)*26,120+K.hash(i*2)*170,200+i,'#fbe0c4','#b094a0',.6)}
})();
