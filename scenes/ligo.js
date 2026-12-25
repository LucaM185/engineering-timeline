// LIGO: two black holes merge, spacetime ripples, the desert observatory feels it, the chirp is recorded.
(()=>{
const LOOP=16, TM=9, LAG=.8;                 // merger time, and how long the wave takes to reach the ground
const BX=900, BY=262;                        // centre of the binary
const F0=.22, F1=1.45;
const phase=t=>t<TM?F0*t+(F1-F0)*Math.pow(Math.max(t,0),5)/(5*Math.pow(TM,4)):F0*TM+(F1-F0)*TM/5+F1*(t-TM); // orbits
const amp=t=>t<0?0:t<TM?K.prog(t,0,1.5)*(.22+.78*Math.pow(t/TM,3)):Math.exp(-(t-TM)*1.5);
const strain=t=>amp(t)*Math.cos(phase(t)*2*K.TAU);
const CORNER=[1075,672], END_A=[400,492], END_B=[1420,492];

function back(g,s){
  const{rgba,hash,noise,grad,circle,puff}=K;
  K.sky(g,s,[[0,s.sky[0]],[.34,s.sky[1]],[.52,s.sky[2]]]);
  K.glow(g,1400,190,130,'#b8a8ff',.3);circle(g,1400,190,22,'#f4eeff');circle(g,1392,184,6,'rgba(150,135,200,.35)');circle(g,1408,197,4,'rgba(150,135,200,.3)');circle(g,1403,180,3,'rgba(150,135,200,.3)');
  for(let i=0;i<150;i++){const u=hash(i*2.1),x=-100+u*1800,y=60+u*250+noise(i*.7)*40+(hash(i*9)-.5)*150;puff(g,x,y,40+hash(i*4)*80,i%4?'#6a58b8':'#d48ac0',.07)}
  for(let i=0;i<700;i++){const u=hash(i*5.3),x=-100+u*1800,y=60+u*250+(hash(i*8.1)-.5)*190;g.fillStyle=rgba('#e8e0ff',.15+hash(i)*.3);g.fillRect(x,y,1.1,1.1)}
}
function land(g){
  const{rgba,hash,noise,grad,ridge,line,circle,ellipse}=K;
  ridge(g,468,17,.006,4,grad(g,0,445,0,500,['#4a3670','#2c214c']),.6);
  ridge(g,490,9,.004,21,grad(g,0,478,0,520,['#322553','#1f1839']),.5);
  g.fillStyle=grad(g,0,498,0,900,[[0,'#2b2148'],[.25,'#2a1f3d'],[1,'#0e0a1a']]);g.fillRect(-100,498,1800,470);
  // dry washes and moonlit sand
  for(let i=0;i<200;i++){const d=hash(i*1.9),y=503+d*d*390,x=hash(i*4.3)*1900-150;line(g,x,y,x+20+d*110,y+noise(i)*3,rgba(i%3?'#8b72b0':'#05030c',.13),1+d*2)}
  // sagebrush
  for(let i=0;i<260;i++){const d=hash(i*7.1),y=505+d*d*400,x=hash(i*2.9)*1900-150,r=2+d*d*15;
    ellipse(g,x+r*.6,y+r*.35,r*1.5,r*.4,rgba('#05030c',.45));
    for(let k=0;k<6;k++)circle(g,x+(hash(i+k)-.5)*r*2,y-hash(i+k*3)*r*.8,r*(.35+hash(k+i*5)*.3),k<3?'#1b1730':'#2d2a47');
    circle(g,x-r*.4,y-r*.75,r*.25,rgba('#a9a2d8',.3))}
}
function station(c,x,y,k,lit){ // building at the end or corner of an arm
  const{grad,poly,rgba,glow,line}=K;
  poly(c,[[x-30*k,y],[x-30*k,y-24*k],[x+8*k,y-27*k],[x+8*k,y+3*k]],grad(c,x-30*k,y-27*k,x+8*k,y,['#d9d6ee','#8e88b6']));
  poly(c,[[x+8*k,y+3*k],[x+8*k,y-27*k],[x+32*k,y-21*k],[x+32*k,y-2*k]],'#514b7a');
  poly(c,[[x-30*k,y-24*k],[x-8*k,y-31*k],[x+32*k,y-21*k],[x+8*k,y-27*k]],'#eeeaff');
  for(let i=0;i<4;i++){c.fillStyle=rgba('#ffd590',.95);c.fillRect(x-25*k+i*8*k,y-13*k,4*k,5*k)}
  glow(c,x-12*k,y-6*k,36*k,'#ffb860',.3*lit);
}
function arm(c,a,b,wa,wb,t,pow){
  const{lerp,poly,grad,line,rgba,glow,circle}=K;
  const dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy),nx=-dy/l*(dx<0?-1:1),ny=Math.abs(dx/l); // normal pointing down
  poly(c,[[a[0],a[1]+wa*.3],[b[0],b[1]+wb*.3],[b[0]+wb*.9,b[1]+wb*1.5],[a[0]+wa*.9,a[1]+wa*1.5]],rgba('#05030e',.5)); // shadow
  poly(c,[[a[0],a[1]-wa/2],[b[0],b[1]-wb/2],[b[0],b[1]+wb/2],[a[0],a[1]+wa/2]],grad(c,(a[0]+b[0])/2,(a[1]+b[1])/2-(wa+wb)/4,(a[0]+b[0])/2+nx*(wa+wb)/2,(a[1]+b[1])/2+ny*(wa+wb)/4,['#dcd8f4','#8c86b8','#3c3766']));
  line(c,a[0],a[1]-wa/2,b[0],b[1]-wb/2,rgba('#ffffff',.6),1.5);
  // precast concrete segments; spacing follows the perspective
  for(let i=1;i<30;i++){const u=i/30,f=u*wa/(u*wa+(1-u)*wb),x=lerp(a[0],b[0],f),y=lerp(a[1],b[1],f),w=lerp(wa,wb,f);line(c,x,y-w/2,x,y+w/2,rgba('#1c1840',.4),1+w*.04)}
  // the laser inside, with light bouncing to the end mirror and back
  c.save();c.globalCompositeOperation='lighter';
  line(c,a[0],a[1]-wa*.12,b[0],b[1]-wb*.12,rgba('#ff3d5a',.22+.15*pow),(wa+wb)*.22);
  line(c,a[0],a[1]-wa*.12,b[0],b[1]-wb*.12,rgba('#ff8a90',.85),1.8);
  c.restore();
  for(let k=0;k<3;k++){let u=(t/LOOP*10+k/3)%1;u=u<.5?u*2:2-u*2;const f=u*wa/(u*wa+(1-u)*wb),w=lerp(wa,wb,f);
    glow(c,lerp(a[0],b[0],f),lerp(a[1],b[1],f)-w*.12,9+w*.7,'#ff6a78',.85);circle(c,lerp(a[0],b[0],f),lerp(a[1],b[1],f)-w*.12,1+w*.08,'#fff1ee')}
}
function hole(c,x,y,r,t,a){
  const{TAU,glow,circle,rgba,grad}=K;
  if(a<=0)return;c.save();c.globalAlpha=a;
  glow(c,x,y,r*4.2,'#8a6cff',.35);
  const disk=(front)=>{c.save();c.translate(x,y);c.rotate(-.17);c.globalCompositeOperation='lighter';
    for(let i=0;i<9;i++){const R=r*(1.35+i*.17),al=(1-i/10)*.55;c.beginPath();c.ellipse(0,0,R,R*.27,0,front?0:Math.PI,front?Math.PI:TAU);
      c.strokeStyle=grad(c,-R,0,R,0,[rgba('#fff0cf',al),rgba('#ff9c55',al*.8),rgba('#8a4cff',al*.45)]);c.lineWidth=r*.13;c.stroke();
      c.setLineDash([R*.25,R*.45]);c.lineDashOffset=-t/LOOP*(R*.7)*(30-i*2);c.strokeStyle=rgba('#ffe6c0',al*.8);c.lineWidth=r*.05;c.stroke();c.setLineDash([])}
    c.restore()};
  disk(false);
  // the far side of the disc, bent up and over by gravity
  c.save();c.globalCompositeOperation='lighter';c.translate(x,y);c.rotate(-.17);
  for(const[R,w,al]of[[1.34,.3,.28],[1.22,.14,.65],[1.1,.05,.9]]){c.beginPath();c.arc(0,0,r*R,Math.PI*1.02,Math.PI*1.98);c.strokeStyle=rgba('#ffb86a',al);c.lineWidth=r*w;c.stroke();c.beginPath();c.arc(0,0,r*R,Math.PI*.15,Math.PI*.85);c.strokeStyle=rgba('#c58cff',al*.45);c.stroke()}
  c.restore();
  circle(c,x,y,r,'#010006');
  c.beginPath();c.arc(x,y,r*1.03,0,TAU);c.strokeStyle=rgba('#ffe9c8',.9);c.lineWidth=1.6;c.stroke();
  disk(true);c.restore();
}

K.scene('ligo',{loop:LOOP,poster:11.6,draw(c,t,s){
  const{TAU,clamp,lerp,prog,step,out,grad,rgba,line,poly,circle,ellipse,glow,hash,noise}=K;
  const alive=step(t,0,1.3)*(1-step(t,13.8,15.7)), merged=step(t,TM-.15,TM+.2);
  K.layer(c,'ligo-sky',g=>back(g,s),s.px*-5);
  // stars, pushed outward by the holes' gravity (Einstein lensing)
  const E=(78+22*merged)*alive;
  for(let i=0;i<240;i++){let x=hash(i*3.1+2)*1800-100+s.px*-6,y=hash(i*7.7+1)*455;const dx=x-BX,dy=y-BY,d=Math.hypot(dx,dy)+.01,m=hash(i*1.7);let mag=1;
    if(d<420&&E>1){const q=(d+Math.sqrt(d*d+4*E*E))/2;x=BX+dx/d*q;y=BY+dy/d*q;mag=1+1.8*Math.exp(-d/90)*alive}
    c.fillStyle=rgba(m>.9?'#ffdcb4':m<.15?'#b4ccff':'#ffffff',clamp((.2+.8*m*m)*(.75+.25*Math.sin(t*TAU/LOOP*(4+i%9)+i))));const z=(.8+m*1.5)*mag;c.fillRect(x,y,z,z)}

  // ---- the spacetime grid ----
  const ph=phase(t)*TAU, sep=t<TM?10+132*Math.pow(1-clamp(t/TM),.32):0;
  const h1=[Math.cos(ph)*sep,Math.sin(ph)*sep],h2=[-h1[0],-h1[1]];
  const node=(gx,gz)=>{const r=Math.hypot(gx,gz),te=t-r/430,th=Math.atan2(gz,gx);
    let dip=0;if(t<TM+.2){for(const h of[h1,h2]){const d2=(gx-h[0])**2+(gz-h[1])**2;dip+=46/(1+d2/5200)}}
    dip=lerp(dip,105/(1+r*r/11000),merged)*alive;
    const a=amp(te),w=a?a*Math.cos(phase(te)*2*TAU-2*th)*25*clamp((r-50)/150):0;
    const burst=36*Math.exp(-(((te-TM)/.3)**2))*clamp((r-40)/100);
    const fall=1/(1+r/700);
    return[BX+gx*(1+gz*.00045),300+gz*.29+dip-(w+burst)*fall,Math.abs(w+burst)*fall]};
  const gridA=.34+.2*alive;
  c.save();c.globalCompositeOperation='lighter';
  const strip=(pts,base)=>{ // faint line, brighter on wave crests
    c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.strokeStyle=rgba('#7d8cff',base);c.lineWidth=1.1;c.stroke();
    if(!pts.some(p=>p[2]>9))return;c.beginPath();let on=false;for(const p of pts){if(p[2]>9){on?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]);on=true}else on=false}c.strokeStyle=rgba('#aee6ff',base*1.15);c.lineWidth=1.7;c.stroke()};
  for(let j=0;j<=14;j++){const gz=-540+j*1080/14,pts=[];for(let i=0;i<=52;i++)pts.push(node(-720+i*1440/52,gz));strip(pts,gridA*(1-.6*Math.abs(j-7)/7))}
  for(let i=0;i<=22;i++){const gx=-720+i*1440/22,pts=[];for(let j=0;j<=27;j++)pts.push(node(gx,-540+j*40));strip(pts,gridA*(1-.75*Math.abs(i-11)/11))}
  c.restore();

  // ---- black holes ----
  if(t<TM+.2){
    const hs=[[h1,31],[h2,25]].sort((a,b)=>a[0][1]-b[0][1]);
    // glowing wakes
    c.save();c.globalCompositeOperation='lighter';
    for(const[k,col]of[[0,'#ffb070'],[Math.PI,'#b48cff']]){for(let i=1;i<34;i++){const tt=t-i*.028;if(tt<0)break;const p=phase(tt)*TAU+k,d=10+132*Math.pow(1-clamp(tt/TM),.32);
      circle(c,BX+Math.cos(p)*d,BY+Math.sin(p)*d*.34,6*(1-i/34),rgba(col,.35*(1-i/34)*alive))}}
    c.restore();
    for(const[h,r]of hs)hole(c,BX+h[0],BY+h[1]*.34,r*(1+h[1]/900),t,alive*(1-prog(t,TM-.05,TM+.2)));
  }
  if(merged>0){const q=t-TM,wob=1+.16*Math.exp(-q*2.2)*Math.sin(q*16);hole(c,BX,BY,50*wob,t,merged*alive)}
  // the merger flash and the outgoing shells
  const q=t-TM;
  if(q>-.2&&q<2.6){glow(c,BX,BY,330,'#d9c2ff',.85*Math.exp(-((q/.35)**2)));c.save();c.globalCompositeOperation='lighter';
    for(const d of[0,.22,.5]){const u=q-d;if(u<=0)continue;c.beginPath();c.ellipse(BX,BY+u*26,30+u*430,(30+u*430)*.46,0,0,TAU);c.strokeStyle=rgba('#d8ccff',.55*Math.max(0,1-u/2));c.lineWidth=2+9*Math.max(0,1-u);c.stroke()}c.restore()}

  // ---- desert ----
  K.layer(c,'ligo-land',land,s.px*-14);
  c.save();c.translate(s.px*-16,0);
  // moonlight along the horizon
  glow(c,1330,470,330,'#8a5cb0',.22);
  const arrive=t-TM-LAG, hg=strain(t-LAG)*.8+(arrive>0?.5*Math.exp(-arrive*1.6)*Math.sin(arrive*15):0);
  // the wave sweeping over the land
  if(arrive>-.2&&arrive<1.8){c.save();c.globalCompositeOperation='lighter';for(const d of[0,.2,.45]){const u=arrive-d;if(u<0)continue;const y=488+u*u*170+u*60;if(y>920)continue;c.beginPath();c.moveTo(-100,y-20);c.quadraticCurveTo(800,y+40,1700,y-20);c.strokeStyle=rgba('#9fb8ff',.34*Math.max(0,1-u/1.6));c.lineWidth=3+u*9;c.stroke()}c.restore()}
  // arms stretch and squeeze in opposite senses (hugely exaggerated)
  const stretch=(e,k)=>[CORNER[0]+(e[0]-CORNER[0])*k,CORNER[1]+(e[1]-CORNER[1])*k];
  const A=stretch(END_A,1+.055*hg),B=stretch(END_B,1-.055*hg),pow=Math.min(1,Math.abs(hg)*1.4);
  station(c,A[0]-6,A[1]+3,.55,1);
  arm(c,CORNER,A,30,7,t,pow);
  arm(c,CORNER,B,30,8,t,pow);
  // mid stations
  station(c,lerp(CORNER[0],A[0],.42)-2,lerp(CORNER[1],A[1],.42)+2,.42,.6);
  station(c,B[0]+6,B[1]+3,.65,1);
  station(c,lerp(CORNER[0],B[0],.45)+2,lerp(CORNER[1],B[1],.45)+2,.5,.6);
  // corner station: the big laser and detector hall
  const X=CORNER[0],Y=CORNER[1];
  ellipse(c,X+10,Y+24,160,24,rgba('#05030e',.55));
  station(c,X-62,Y+10,1.5,1);station(c,X+14,Y+22,2.6,1);
  poly(c,[[X-22,Y-30],[X-22,Y-62],[X+6,Y-68],[X+6,Y-32]],grad(c,X-22,Y-68,X+6,Y-30,['#d6d2ee','#7e78a8']));poly(c,[[X+6,Y-32],[X+6,Y-68],[X+22,Y-62],[X+22,Y-30]],'#453f6c');
  line(c,X-8,Y-66,X-8,Y-92,'#b8b2e0',2);circle(c,X-8,Y-93,2.6,'#ff6070');glow(c,X-8,Y-93,16,'#ff4050',.5+.4*Math.sin(t*TAU/LOOP*12));
  glow(c,X,Y-16,70+90*pow,'#ff6a80',.25+.55*pow);
  for(const[px,py]of[[X-135,Y+34],[X+130,Y+48],[X+190,Y+14]]){line(c,px,py,px,py-24,'#4a446e',2);circle(c,px,py-25,2.4,'#ffe0a8');glow(c,px,py-25,28,'#ffbe6a',.55);ellipse(c,px,py+2,22,5,rgba('#ffc880',.12))}
  // a service truck crawling along the far arm
  const u=step(t,.5,15.5),ta=K.pulse(t,.5,15.5,1),tx=lerp(640,880,u),ty=CORNER[1]+(tx-CORNER[0])/(END_A[0]-CORNER[0])*(END_A[1]-CORNER[1])+17;
  c.globalAlpha=ta;K.rrect(c,tx-9,ty-7,18,7,2,'#7a74a4');K.rrect(c,tx+1,ty-11,7,6,2,'#9a94c4');circle(c,tx+10,ty-4,1.6,'#fff2c0');glow(c,tx+20,ty-2,22,'#ffe2a0',.5);c.globalAlpha=1;
  c.restore();

  // ---- the chirp: recorded strain, drawing itself ----
  const draw=prog(t,TM+LAG,TM+LAG+2.6),va=(1-step(t,14,15.4))*step(t,TM+LAG-.5,TM+LAG);
  if(va>0){const x0=500,x1=1350,y0=92;
    const wave=u=>{if(u<.86){const r=(.9-u)/.9;return Math.min(58,9*Math.pow(r,-.55))*Math.sin(TAU*17*(1-Math.pow(r,.625)))}
      const r=.04/.9,v=u-.86;return Math.min(58,9*Math.pow(r,-.55))*Math.exp(-v*38)*Math.sin(TAU*17*(1-Math.pow(r,.625))+v*330)};
    c.save();c.globalAlpha=va;c.globalCompositeOperation='lighter';
    line(c,x0,y0,x1,y0,rgba('#8a7cd8',.22),1);for(let i=0;i<=17;i++)line(c,x0+i*50,y0-4,x0+i*50,y0+4,rgba('#b0a4f0',.35),1);
    if(draw>0){const n=Math.max(2,Math.ceil(draw*520));c.beginPath();for(let i=0;i<=n;i++){const u=draw*i/n;c.lineTo(lerp(x0,x1,u),y0-wave(u))}
      for(const[w,col,a]of[[11,'#3fd8ff',.14],[5,'#5fe6ff',.4],[2,'#eafdff',1]]){c.strokeStyle=rgba(col,a);c.lineWidth=w;c.stroke()}
      if(draw<1){const hx=lerp(x0,x1,draw),hy=y0-wave(draw);glow(c,hx,hy,34,'#8ff0ff',.9);circle(c,hx,hy,3.5,'#fff')}}
    c.restore()}
}});
})();
