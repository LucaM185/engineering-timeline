// 1940: Spitfire Mk I chasing a Bf 109 E over the white cliffs.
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
const GREEN='#4d5b38', EARTH='#806444', SKY='#b7ccbd';
// ---------------- Spitfire Mk I ----------------
const SPAN=5.62;
const ell=(()=>{const le=[],te=[];for(let i=0;i<=26;i++){const a=i/26*TAU/4,u=SPAN*Math.sin(a),k=Math.pow(Math.cos(a),.92);le.push([u,.86*k+.06]);te.push([u,-1.68*k-.06])}return[...le,...te.reverse()]})();
const RAF=[[1,'#21386e'],[.42,'#a82c28']], RAFA=[[1.2,'#e0bd3c'],[1,'#21386e'],[.66,'#e8e4d6'],[.33,'#a82c28']];
function spitfireModel(spin){const P=[];
  const camo=(x,a)=>{if(x>4.12)return'#2c2f30';const s=Math.sin(a),c=Math.cos(a);if(s<-.42+.1*Math.sin(x*1.3))return SKY;return Math.sin(x*1.55+1.3*s+.9*c)+.5*Math.sin(x*.7-2.6*s+2)>.25?EARTH:GREEN};
  P.push(body([[4.78,0,.02,.02,.02],[4.55,0,.21,.21,.21],[4.14,0,.34,.34,.34],[4.1,0,.4,.44,.37],[3.2,.02,.55,.62,.45],[1.8,.04,.6,.74,.5],[.7,.04,.68,.74,.52],[-.5,.05,.66,.68,.48],[-1.7,.08,.55,.52,.37],[-3.1,.12,.4,.34,.22],[-4.3,.2,.2,.16,.07],[-4.65,.22,.08,.08,.02]],camo,{sub:4,seg:24,pow:2.15}));
  for(const sd of[1,-1]){const d=.105;
    P.push(surf([.55,-.46,0],[0,Math.sin(d),sd*Math.cos(d)],[1,0,0],[0,Math.cos(d),-sd*Math.sin(d)],ell,{top:GREEN,bottom:SKY,th:.13,
      paint:c=>{const k=sd>0?3:11;blob(c,1.3,.1,.9,1.3,EARTH,k);blob(c,3.5,-.7,.85,.9,EARTH,k+4);blob(c,4.4,.5,.7,.55,EARTH,k+9);
        roundel(c,3.7,-.3,.66,RAF);
        for(const u of[1.6,2.0,2.4]){seg2(c,u,.9,u,.6,'#15140f',.07)}                    // gun ports
        seg2(c,2.5,-1.0,4.9,-.5,'rgba(10,14,8,.6)',.03);seg2(c,2.5,-1.0,2.5,-1.7,'rgba(10,14,8,.5)',.025);seg2(c,.6,-1.05,2.4,-1.02,'rgba(10,14,8,.45)',.025);
        for(const u of[1,2,3,4])seg2(c,u,-1.6,u,.7,'rgba(15,18,10,.14)',.02);seg2(c,0,.1,5.4,.02,'rgba(235,240,200,.18)',.025);c.fillStyle='rgba(10,10,8,.18)';c.fillRect(0,-1.8,.3,3)},
      under:c=>{roundel(c,3.7,-.3,.66,[[1.0,'#21386e'],[.66,'#e8e4d6'],[.33,'#a82c28']]);for(const u of[1,2,3,4])seg2(c,u,-1.6,u,.7,'rgba(20,40,30,.15)',.02)}}));
    P.push(surf([-3.85,.22,0],[0,0,sd],[1,0,0],[0,1,0],smooth([[0,.55],[.8,.4],[1.4,.15],[1.66,-.15],[1.45,-.48],[.8,-.65],[0,-.62]],4),{top:GREEN,bottom:SKY,th:.07,paint:c=>{blob(c,1,0,.6,.45,EARTH,sd*5);seg2(c,0,-.25,1.6,-.25,'#22271a',.03)}}));
    // exhaust stubs
    for(let i=0;i<6;i++){const x=2.05+i*.27;P.push(strut([x,.27,sd*.5],[x-.2,.25,sd*.57],'#2a211d',.12,sd*.35))}
    P.push(disc([-1.75,.1,sd*.43],(c,o,n)=>{if(n[2]*sd>.05)roundel(c,0,0,.4,RAFA)},sd*.6,[1,0,0],[0,1,0]));
  }
  const tail=c=>{blob(c,-.2,1.1,.6,.5,EARTH,21);c.fillStyle='#a82c28';c.fillRect(-.22,.35,.2,.62);c.fillStyle='#e8e4d6';c.fillRect(-.42,.35,.2,.62);c.fillStyle='#21386e';c.fillRect(-.62,.35,.2,.62);seg2(c,-.62,-.1,-.62,1.55,'#1f2418',.035)};
  P.push(surf([-3.75,.3,0],[1,0,0],[0,1,0],[0,0,1],smooth([[.85,0],[.2,.45],[-.1,1.1],[-.5,1.55],[-.92,1.52],[-1.15,1.05],[-1.12,.35],[-.9,-.2],[-.2,-.1]],4),{top:GREEN,bottom:GREEN,th:.08,paint:tail,under:tail,bias:.05}));
  // radiator and oil cooler
  P.push(body([[.9,-.72,.1,.17,.3,1.35],[.3,-.74,.1,.25,.33,1.35],[-.45,-.68,.06,.12,.3,1.35]],(x,a)=>x>.8?'#1c1f1d':SKY,{sub:2,seg:10,pow:5}));
  P.push(body([[.7,-.68,.05,.1,.16,-1.3],[.1,-.7,.05,.14,.18,-1.3],[-.3,-.64,.03,.06,.15,-1.3]],()=>SKY,{sub:2,seg:10,pow:4}));
  // canopy: bulged hood with frames
  P.push(body([[1.05,.66,.03,.03,.18],[.62,.7,.36,.05,.31],[.1,.72,.48,.05,.35],[-.45,.7,.42,.05,.32],[-1.3,.6,.04,.04,.1]],x=>'#8fbccd',{sub:4,seg:18,alpha:.93,bias:.12}));
  P.push({mid:[0,1,0],bias:.5,draw(c,M,o){const p=v=>{const q=M(v);return[o.x+q[0]*o.s,o.y-q[1]*o.s]};const head=p([-.05,.9,0]);dot(c,...head,.17*o.s,'#3b2a20');dot(c,head[0]+.08*o.s,head[1]+.03*o.s,.08*o.s,'#b98a66');
    const near=M([0,0,1])[2]>0?1:-1;for(const[x,h,w]of[[.62,1.06,.31],[-.45,1.12,.32]]){c.beginPath();for(let i=0;i<=10;i++){const a=i/10*Math.PI,q=p([x,.72+Math.sin(a)*(h-.72),Math.cos(a)*w]);i?c.lineTo(...q):c.moveTo(...q)}c.strokeStyle='#39422c';c.lineWidth=.05*o.s;c.stroke()}
    c.beginPath();c.moveTo(...p([.5,1.02,near*.14]));c.quadraticCurveTo(...p([.1,1.22,near*.12]),...p([-.3,1.12,near*.14]));c.strokeStyle='rgba(255,255,255,.75)';c.lineWidth=.045*o.s;c.stroke();
    c.beginPath();c.moveTo(...p([-.5,1.12,0]));c.lineTo(...p([-1.55,1.45,0]));c.strokeStyle='#2a2a26';c.lineWidth=.035*o.s;c.stroke()}});   // aerial mast
  P.push(propDisc([4.42,0,0],1.66,3,spin,'#2b2420',.4));
  return P}
// ---------------- Bf 109 E ----------------
const G1='#56665a', G2='#3f4c45', BLUE='#a9c0c8', YEL='#e6b526';
function cross(c,x,y,r){const plus=(w,l,col)=>{c.fillStyle=col;c.fillRect(x-l,y-w,l*2,w*2);c.fillRect(x-w,y-l,w*2,l*2)};plus(r*.42,r*1.06,'#eeeadc');plus(r*.24,r,'#16181a')}
function bfModel(spin){const P=[];
  const paint=(x,a)=>{if(x>4.15)return'#2e3a34';if(x>2.55)return YEL;const s=Math.sin(a);if(s>.62)return K.noise(x*1.4+a)>.2?G2:G1;if(s<-.5)return BLUE;return K.noise(x*3.1+a*5)+K.noise(x*1.3-a*3)>.45?'#6f8079':'#aab9b6'};
  P.push(body([[4.55,0,.02,.02,.02],[4.33,0,.22,.22,.22],[3.95,0,.34,.34,.33],[3.9,0,.46,.55,.38],[2.6,.02,.55,.68,.43],[1.2,.04,.62,.68,.45],[0,.05,.6,.62,.42],[-1.6,.08,.47,.45,.3],[-3.2,.13,.32,.27,.15],[-4.25,.2,.2,.15,.05]],paint,{sub:4,seg:24,pow:2.7}));
  for(const sd of[1,-1]){const d=.115;
    P.push(surf([.55,-.45,0],[0,Math.sin(d),sd*Math.cos(d)],[1,0,0],[0,Math.cos(d),-sd*Math.sin(d)],[[0,1.02],[4.6,.42],[4.92,.25],[4.98,-.45],[4.75,-.68],[3,-.9],[0,-1.15]],{top:G1,bottom:BLUE,th:.12,
      paint:c=>{blob(c,1.4,.4,1,.9,G2,sd*2+5);blob(c,3.8,-.4,1,.6,G2,sd*3+8);cross(c,3.55,-.12,.5);seg2(c,2.5,-.62,4.9,-.45,'rgba(10,18,14,.6)',.035);seg2(c,.5,-.78,2.5,-.62,'rgba(10,18,14,.5)',.03);seg2(c,4.1,.45,4.1,-.7,'rgba(10,18,14,.2)',.02);for(const u of[1,2,3])seg2(c,u,-1,u,.7,'rgba(10,18,14,.17)',.02)},
      under:c=>{cross(c,3.5,-.12,.55);seg2(c,2.5,-.62,4.9,-.45,'rgba(10,30,40,.4)',.03)}}));
    P.push(surf([-3.8,.66,0],[0,0,sd],[1,0,0],[0,1,0],[[0,.5],[1.35,.18],[1.58,-.02],[1.58,-.3],[1.4,-.45],[0,-.48]],{top:G1,bottom:BLUE,th:.06,paint:c=>seg2(c,0,-.2,1.55,-.2,'#222c26',.03)}));
    P.push(strut([-3.65,.05,sd*.1],[-3.85,.62,sd*.85],'#8da0a0',.07,sd*.1));
    for(let i=0;i<6;i++){const x=2.15+i*.24;P.push(strut([x,.2,sd*.42],[x-.18,.17,sd*.5],'#3a2a1c',.11,sd*.35))}
    P.push(disc([-1.45,.1,sd*.33],(c,o,n)=>{if(n[2]*sd>.05)cross(c,0,0,.34)},sd*.6,[1,0,0],[0,1,0]));
  }
  const fin=c=>{c.fillStyle=YEL;c.fillRect(-2,-.3,1.55,3);seg2(c,-.45,-.1,-.45,1.55,'#2a2a1a',.035)};
  P.push(surf([-3.75,.28,0],[1,0,0],[0,1,0],[0,0,1],smooth([[.8,0],[.15,.65],[-.08,1.25],[-.45,1.52],[-.85,1.4],[-.98,.9],[-.9,.2],[-.6,-.1]],4),{top:'#93a5a3',bottom:'#93a5a3',th:.08,paint:fin,under:fin,bias:.05}));
  P.push(body([[2.75,.14,.08,.08,.1,-.52],[2.2,.14,.14,.14,.14,-.52],[1.6,.12,.05,.05,.05,-.45]],x=>x>2.6?'#181818':'#8da0a0',{sub:2,seg:10}));  // blower intake
  // framed, flat paned canopy
  const rows=[[1.2,.62,.04,.05,.26],[.72,.66,.46,.05,.3],[-.35,.66,.48,.05,.29],[-.95,.55,.16,.05,.22]];
  P.push(body(rows,()=>'#93bdc9',{sub:1,seg:8,pow:1.7,alpha:.93,bias:.12,caps:false}));
  P.push({mid:[0,.95,0],bias:.45,draw(c,M,o){const p=v=>{const q=M(v);return[o.x+q[0]*o.s,o.y-q[1]*o.s]};const h=p([0,.84,0]);dot(c,...h,.16*o.s,'#2e2620');dot(c,h[0]+.08*o.s,h[1]+.02*o.s,.075*o.s,'#b98a66');
    const near=M([0,0,1])[2]>0?1:-1,line=(a,b,w=.045)=>{c.beginPath();c.moveTo(...p(a));c.lineTo(...p(b));c.strokeStyle='#2d3a34';c.lineWidth=w*o.s;c.stroke()};
    for(let i=0;i<rows.length;i++){const[x,y,t,,w]=rows[i],pt=[[x,y,near*w],[x,y+t*.82,near*w*.62],[x,y+t,0],[x,y+t*.82,-near*w*.62]];for(let j=0;j<3;j++)line(pt[j],pt[j+1]);if(i<3){const[x2,y2,t2,,w2]=rows[i+1];line(pt[1],[x2,y2+t2*.82,near*w2*.62]);line(pt[2],[x2,y2+t2,0],.03)}}
    line([-.6,1.05,0],[-.7,1.45,0],.035);line([-.7,1.45,0],[-4.4,1.75,0],.012)}});
  P.push(propDisc([4.2,0,0],1.55,3,spin+2,'#26241f',.4));
  return P}

const LOOP=13.2, W=TAU/LOOP;
K.scene('spitfire',{loop:LOOP,poster:6.4,draw(c,t,s){
  const {noise,hash,grad,glow,puff,step,pulse,out,io,inn}=K;
  K.sky(c,s); K.sun(c,300+s.px*-4,170,30,'#fff6da');
  K.layer(c,'sp-high',g=>{ // old fights written across the sky
    const trail=(a,b,cc,d,w,al)=>{for(let i=0;i<140;i++){const u=i/139,v=1-u,x=v*v*v*a[0]+3*v*v*u*b[0]+3*v*u*u*cc[0]+u*u*u*d[0],y=v*v*v*a[1]+3*v*v*u*b[1]+3*v*u*u*cc[1]+u*u*u*d[1];puff(g,x+noise(i*.3)*5,y+noise(i*.37+9)*5,w*(1.8-u),'#ffffff',al*(.25+.75*u))}};
    trail([-60,330],[500,260],[560,40],[380,70],9,.3);trail([380,70],[200,110],[520,190],[760,100],7,.3);trail([1720,60],[1300,90],[1150,300],[1330,330],10,.26);trail([1330,330],[1500,350],[1500,190],[1370,205],7,.26);trail([700,30],[900,60],[1000,50],[1190,140],6,.22);
    for(let i=0;i<9;i++)K.cloud(g,-60+hash(i*3.3)*1750,420+hash(i)*120,180+hash(i*7)*230,30+i,'#fff3dc','#9fb4c8',.85)},s.px*-8);
  // the Channel, the cliffs
  c.fillStyle=grad(c,0,590,0,960,['#86aeb6','#1f4f70']);c.fillRect(-100,590,1800,370);
  for(let i=0;i<170;i++){const d=hash(i*2.3),y=593+367*d*d,k=.2+d,x=((hash(i*5.1)*1900+t/LOOP*1900*(d>.6?1:0))%1900)-150+(d>.6?0:14*Math.sin(t*W+i)),near=Math.exp(-Math.pow((x-330)/(120+260*d),2)),w=(16+70*hash(i*3.3))*k;
    c.globalAlpha=(.07+.6*near)*(.5+.5*Math.sin(t*W*(3+(i%4))+i*2));c.fillStyle='#fff1c8';c.fillRect(x-w/2,y,w,1+2.4*k)}c.globalAlpha=1;
  K.layer(c,'sp-cliffs',g=>cliffs(g),s.px*-16);
  // surf breathing at the foot of the chalk
  for(let i=0;i<70;i++){const x=640+i*16+s.px*-16,y=base(640+i*16)+3+2*Math.sin(t*W*4+i);K.ellipse(c,x,y,9+6*hash(i),1.6+hash(i*3),K.rgba('#f4fbf6',.35+.35*Math.sin(t*W*5+i*1.7)))}
  // convoy and barrage balloons
  for(const[x,y,k]of[[330,618,1],[470,606,.65],[190,603,.55]]){const xx=x+s.px*-10+22*Math.sin(t*W+k);c.fillStyle='#3d566a';c.beginPath();c.moveTo(xx-30*k,y);c.lineTo(xx+34*k,y);c.lineTo(xx+25*k,y+8*k);c.lineTo(xx-25*k,y+8*k);c.fill();c.fillRect(xx-8*k,y-8*k,14*k,8*k);c.fillRect(xx-2*k,y-17*k,4*k,9*k);for(let i=0;i<6;i++)puff(c,xx-i*11*k,y-18*k-i*3*k,(4+i*2)*k,'#56606c',.4*(1-i/6));K.line(c,xx-32*k,y+9*k,xx-95*k,y+10*k,'rgba(235,248,245,.45)',2*k)}
  for(const[x,y,k]of[[1420,470,1],[1530,500,.75],[1340,515,.55]]){const yy=y+4*Math.sin(t*W*2+x),xx=x+s.px*-16;K.line(c,xx,yy,xx-12,base(x)-80,'rgba(60,70,90,.35)',1);K.ellipse(c,xx,yy,22*k,9*k,'#aab4bf');K.ellipse(c,xx-2*k,yy-3*k,17*k,4*k,'#dce3e6');for(const d of[-1,1])K.poly(c,[[xx-16*k,yy],[xx-28*k,yy+d*11*k],[xx-22*k,yy]],'#8995a3')}
  // wind driven wisps in the foreground sky
  for(let i=0;i<8;i++){const n=2+(i%2),x=1900-((hash(i*3)*2200+t/LOOP*2200*n)%2200)-200,y=60+hash(i*7)*520;K.cloud(c,x+s.px*-26,y,130+hash(i)*200,70+i,'#ffffff','#b9cbd8',.3)}

  // ---- the chase. 109 enters first, half rolls and dives; the Spitfire follows it down. ----
  const bf=a=>{const inK=out(K.prog(a,0,2.4)),roll=step(a,7.8,9.2),dive=inn(K.prog(a,8.3,11.4));
    return{s:44,x:K.lerp(-330,1195,inK)+48*Math.sin(a*1.5)+dive*720+s.px*-24,y:285+34*Math.sin(a*1.9+1)+(1-inK)*60+dive*800,
      pitch:.03+.06*Math.cos(a*1.9+1)-.75*step(a,8.2,10.2),roll:.5+.35*Math.sin(a*2.3)*(1-roll)+roll*Math.PI,yaw:-.2+.1*Math.sin(a*.9),elev:.14}};
  const sp=a=>{const inK=out(K.prog(a,.15,3)),roll=step(a,9.2,10.5),dive=inn(K.prog(a,9.6,12.9));
    return{s:62,x:K.lerp(-520,650,inK)+40*Math.sin(a*1.3+2)+dive*1350+s.px*-36,y:390+28*Math.sin(a*1.7)+(1-inK)*120+dive*820,
      pitch:.07+.05*Math.cos(a*1.7)-.62*step(a,9.6,11.4),roll:.66+.2*Math.sin(a*1.9+1)*(1-roll)+roll*(Math.PI*.9),yaw:-.22+.08*Math.sin(a*1.1),elev:.15}};
  const trails=(fn,tips,al,w)=>{for(const tip of tips){let prev=null;for(let i=0;i<=26;i++){const age=i*.045,q=project(fn(t-age),tip);q[0]-=age*560;
    if(prev){for(const[wk,ak]of[[1,.55],[2.6,.2]]){c.strokeStyle=K.rgba('#ffffff',al*(1-.65*pulse(t,9,12.4,.6))*(1-step(t,11.4,12.6))*ak*Math.pow(1-i/27,1.3));c.lineWidth=w*(1+i*.3)*wk;c.lineCap='butt';c.beginPath();c.moveTo(prev[0],prev[1]);c.lineTo(q[0],q[1]);c.stroke()}}prev=q}}};
  const spin=t*TAU*59/LOOP, a=bf(t), b=sp(t);
  trails(bf,[[.4,.1,4.9],[.4,.1,-4.9]],.55,2);
  render(c,bfModel(spin),a);
  // hits and a thread of black smoke from the 109
  const hurt=pulse(t,5.6,11,.5);for(let i=1;i<30;i++){const age=i*.04,q=project(bf(t-age),[1,-.4,0]);puff(c,q[0]-age*520+Math.sin(i*1.3-t*W*19)*4,q[1]+Math.sin(i*.9-t*W*15)*5,6+i*1.2,'#35333a',.42*hurt*(1-i/30)*step(t-age,5.6,6))}
  const burst=Math.max(pulse(t,3.9,4.9,.08),pulse(t,5.3,6.4,.08),pulse(t,7,7.7,.08));
  const aim=project(a,[0,0,0]);
  const guns=[1.62,-1.62,2.35,-2.35].map(z=>project(b,[1.5,-.3,z]));
  const fire=(g,i)=>{const d=[aim[0]-g[0],aim[1]-g[1]+(i-1.5)*14],l=Math.hypot(...d);tracers(c,g,[d[0]/l,d[1]/l],t+i*.13,burst,i%2?'#ffd060':'#ff8a3a',Math.max(l-60,100))};
  guns.forEach((g,i)=>{if(g[2]<0)fire(g,i)});
  trails(sp,[[.3,.15,5.55],[.3,.15,-5.55]],.62,2.6);
  render(c,spitfireModel(spin*1.07),b);
  guns.forEach((g,i)=>{if(g[2]>=0)fire(g,i)});
  for(const k of[5.75,6.2,7.35]){const f=pulse(t,k,k+.28,.06);if(f){const q=project(a,[.5,0,1.5*Math.sin(k*9)]);glow(c,q[0],q[1],46,'#ffb050',f)}}
  // sun flashing off the hoods
  for(const[pose,p,times]of[[b,[0,1.15,.1],[4.4,8.9]],[a,[.4,1.1,.1],[3.1,7.9]]])for(const k of times){const f=pulse(t,k,k+.55,.22);if(f){const q=project(pose,p);glow(c,q[0],q[1],90*f,'#fff6d8',f);c.save();c.globalCompositeOperation='lighter';K.line(c,q[0]-90*f,q[1],q[0]+90*f,q[1],K.rgba('#fff6d8',.7*f),1.5);K.line(c,q[0],q[1]-42*f,q[0],q[1]+42*f,K.rgba('#fff6d8',.6*f),1.5);c.restore()}}
}});
function base(x){return 668+Math.max(0,x-900)*.035}
function cliffs(g){const {noise,hash}=K;
  const top=x=>{const u=(x-640)/190+.34*noise(x*.0071+4),hump=Math.pow(Math.abs(Math.sin(u*Math.PI)),.45);return base(x)-(66+38*hump+34*noise(x*.0045+2)+9*noise(x*.025))*Math.min(1,(x-640)/110)};
  const face=()=>{g.beginPath();g.moveTo(640,base(640));for(let x=640;x<=1700;x+=6)g.lineTo(x,top(x));g.lineTo(1700,base(1700));for(let x=1700;x>=640;x-=20)g.lineTo(x,base(x)+2);g.closePath()};
  face();g.fillStyle=K.grad(g,0,560,0,700,['#fffaec','#e3dccb','#bdb7b0']);g.fill();g.save();face();g.clip();
  for(let i=0;i<300;i++){const x=640+hash(i*2.1)*1060,y=top(x)+hash(i)*30;K.line(g,x,y,x+noise(i)*7,y+14+hash(i*3)*70,K.rgba(i%3?'#8d8c94':'#ffffff',.22),1+hash(i*5)*3)}
  for(let x=665;x<1700;x+=97+90*hash(x)){g.fillStyle=K.grad(g,x,0,x+70,0,['rgba(80,96,130,.38)','rgba(80,96,130,0)']);g.fillRect(x,500,70,220)}
  for(let k=0;k<4;k++){g.beginPath();for(let x=640;x<=1700;x+=12)g.lineTo(x,top(x)+22+k*17+noise(x*.03+k)*4);g.strokeStyle='rgba(130,116,100,.2)';g.lineWidth=1.3;g.stroke()}g.restore();
  // turf along the crest
  g.beginPath();g.moveTo(640,base(640));for(let x=640;x<=1700;x+=6)g.lineTo(x,top(x));for(let x=1700;x>=640;x-=6)g.lineTo(x,top(x)+(8+4*noise(x*.09))*Math.min(1,(x-640)/110));g.closePath();g.fillStyle=K.grad(g,0,560,0,690,['#a3ae5c','#5e7a41']);g.fill();
  // lighthouse
  K.poly(g,[[1262,top(1262)+2],[1266,top(1262)-30],[1276,top(1262)-30],[1280,top(1262)+2]],'#f3efe4');g.fillStyle='#a8382e';g.fillRect(1264,top(1262)-19,14,7);g.fillStyle='#3a3a42';g.fillRect(1265,top(1262)-38,12,8);
  // rocks in the shallows
  for(let i=0;i<50;i++){const x=690+hash(i*9)*1000;K.ellipse(g,x,base(x)+1+hash(i)*5,3+hash(i*2)*8,2+hash(i*3)*2,'#8b8a86')}}
})();
