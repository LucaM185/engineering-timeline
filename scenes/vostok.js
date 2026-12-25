// Vostok 1, 1961. Orbit, retrofire, separation, plasma, and the next pass gliding in.
(()=>{
const R=150, EX=800, EY=2350, ER=1800, D=.56, TILT=-.14;
const spr=(key,x0,y0,w,h,fn)=>{const q=K.q,cv=K.sprite('vostok-'+key+'@'+q,Math.ceil(w*q),Math.ceil(h*q),g=>{g.scale(q,q);g.translate(-x0,-y0);g.lineCap='round';g.lineJoin='round';fn(g)});return c=>c.drawImage(cv,x0,y0,w,h)};
// day side of Earth: land, shoals and weather, one tile of a turning globe
function tile(){return K.sprite('vostok-tile',1300,400,g=>{const{hash,noise,puff,rgba,TAU}=K;g.translate(650,ER+20);
  const put=(a,d,fn)=>{g.save();g.rotate(a);g.translate(0,-ER+d);g.scale(1,.16+d/520);fn();g.restore()};
  const land=(a,d,r,seed,col)=>put(a,d,()=>{g.beginPath();for(let i=0;i<=60;i++){const q=i/60*TAU,k=r*(1+.45*noise(Math.cos(q)*2.3+seed)+.3*noise(Math.sin(q)*5+seed*3)+.14*noise(q*9+seed));g[i?'lineTo':'moveTo'](Math.cos(q)*k*1.6,Math.sin(q)*k)}g.fillStyle=col;g.fill()});
  for(const[a,d,r,sd]of[[-.2,120,95,3],[-.13,185,70,21],[-.06,310,52,5],[.05,70,30,8],[.1,240,120,9],[.17,190,66,31],[.2,48,34,14],[-.02,44,18,17]]){land(a,d,r*1.08,sd,rgba('#48b4c4',.45));land(a,d,r,sd,sd%2?'#5d7f55':'#8d8560');
    for(let i=0;i<44;i++)put(a+(hash(i+sd)-.5)*r/800,d+(hash(i*3+sd)-.5)*r*.8,()=>puff(g,0,0,8+hash(i*sd)*24,['#a99667','#3f6441','#8a7650','#d0c39a'][i%4],.55))}
  for(let k=0;k<20;k++){const a0=(hash(k*7.1)-.5)*D,d0=15+hash(k*3.9)*330,bend=(hash(k)-.5)*150,len=.05+hash(k*2.7)*.12;
    for(let i=0;i<34;i++){const u=i/33,a=a0+(u-.5)*len,d=d0+Math.sin(u*3.4+k)*bend*.4+(hash(k*50+i)-.5)*26,r=(9+hash(k*90+i)*30)*Math.sin(Math.PI*(.08+u*.84));
      put(a,d+7,()=>puff(g,9,0,r*1.15,'#0d2f66',.28));put(a,d,()=>puff(g,0,0,r,'#ffffff',.3+.4*hash(k+i*3)))}}
})}
// the descent sphere, silvered thermal film, hatch and straps (drawn once)
const sphere=()=>spr('sphere',-R-24,-R-24,R*2+48,R*2+48,g=>{const{circle,rgrad,grad,rgba,hash,line,TAU}=K;
  g.save();g.beginPath();g.arc(0,0,R,0,TAU);g.clip();
  g.fillStyle=rgrad(g,0,0,R*1.25,[[0,'#f6f8fb'],[.22,'#c6cdd8'],[.55,'#7d879b'],[.8,'#3d475f'],[1,'#222b42']],-R*.45,-R*.5);g.fillRect(-R,-R,R*2,R*2);
  for(let i=0;i<150;i++){const x=(hash(i*3.3)-.5)*R*2,y=(hash(i*5.9)-.5)*R*2;g.save();g.translate(x,y);g.rotate(hash(i)*TAU);K.puff(g,0,0,6+hash(i*2)*22,i%2?'#ffffff':'#26304a',.13);g.restore()}
  for(const k of[-.62,-.2,.55]){g.beginPath();g.ellipse(k*R,0,R*.28*(1-Math.abs(k)*.4),R*Math.sqrt(1-k*k),0,0,TAU);g.strokeStyle=rgba('#1a2238',.25);g.lineWidth=1.3;g.stroke()}
  // blue earthshine along the belly
  g.fillStyle=grad(g,0,R*.2,0,R,[[0,'rgba(70,150,255,0)'],[1,'rgba(90,175,255,.75)']]);g.fillRect(-R,0,R*2,R);
  g.restore();
  // hold-down straps over the top and under the belly
  for(const s of[-1,1]){const band=()=>{g.beginPath();g.moveTo(-R*.82,s*R*.6);g.bezierCurveTo(-R*.45,s*R*1.06,R*.45,s*R*1.02,R*.93,s*R*.36)};
    for(const[o,w,col]of[[2,15,'rgba(10,16,34,.5)'],[0,12,s<0?'#9aa3b5':'#56617c'],[-3,2.5,s<0?'#f1f4fa':'#98a8c8']]){g.save();g.translate(0,o);band();g.strokeStyle=col;g.lineWidth=w;g.stroke();g.restore()}
    for(let i=1;i<7;i++){const u=i/7,v=1-u,x=v*v*v*-R*.82+3*v*v*u*-R*.45+3*v*u*u*R*.45+u*u*u*R*.93,y=s*(v*v*v*R*.6+3*v*v*u*R*1.06+3*v*u*u*R*1.02+u*u*u*R*.36);circle(g,x,y,2.6,'#2a344e')}}
  // ejection hatch with its ring of bolts
  const hx=18,hy=4;circle(g,hx+3,hy+5,86,'rgba(12,18,36,.45)');circle(g,hx,hy,84,grad(g,hx-70,hy-70,hx+70,hy+70,['#e9edf4','#8a94aa','#414c68']));
  circle(g,hx,hy,70,grad(g,hx-60,hy-60,hx+60,hy+60,['#9aa3b6','#c9d0dc','#6c7790']));
  for(let i=0;i<30;i++){const a=i/30*TAU,x=hx+Math.cos(a)*77,y=hy+Math.sin(a)*77;circle(g,x+1,y+1.4,3.6,'#27314c');circle(g,x,y,2.5,'#eef2f9')}
  circle(g,hx,hy,60,grad(g,hx-50,hy-50,hx+50,hy+50,['#444e68','#cfd6e2','#f4f7fc']));
  for(let i=0;i<12;i++){const a=i/12*TAU;circle(g,hx+Math.cos(a)*56,hy+Math.sin(a)*56,2,'#222b44')}
  // small side porthole and vent caps
  for(const[x,y,r]of[[-104,-20,15],[104,58,11],[-60,96,8]]){circle(g,x,y,r+4,'#616c85');circle(g,x-1,y-1,r+2,'#cdd4e0');circle(g,x,y,r-2,'#131b30');circle(g,x-r*.3,y-r*.3,r*.22,'#9fd4ff')}
  g.beginPath();g.arc(0,0,R-1,Math.PI*.95,Math.PI*1.6);g.strokeStyle=rgba('#ffffff',.8);g.lineWidth=2;g.stroke();
});
// instrument module: two cones, shutters, retro nozzle, ring of gas bottles
const module_=()=>spr('module',-500,-200,420,400,g=>{const{grad,rgba,circle,line,poly,rrect,hash,TAU}=K;
  const metal=(h,a,b,d)=>grad(g,0,-h,0,h,[[0,a],[.22,'#f1f3f6'],[.45,b],[.8,d],[1,'#4b6c9c']]);
  poly(g,[[-392,-30],[-448,-50],[-448,50],[-392,30]],metal(50,'#6a6f7c','#545b6c','#191f30'));K.ellipse(g,-448,0,11,50,'#0b0f1b');K.ellipse(g,-446,0,7,38,'#2a2230');
  for(const x of[-432,-416,-402])line(g,x,-28-(-392-x)*.36,x,28+(-392-x)*.36,rgba('#dfe4ee',.45),2);
  const cone=()=>{g.beginPath();g.moveTo(-395,-64);g.lineTo(-198,-143);g.quadraticCurveTo(-185,-147,-174,-143);g.lineTo(-118,-116);g.lineTo(-118,116);g.lineTo(-174,143);g.quadraticCurveTo(-185,147,-198,143);g.lineTo(-395,64);g.closePath()};
  cone();g.fillStyle=metal(145,'#aab0ba','#949ba8','#3a425a');g.fill();g.save();cone();g.clip();
  for(let j=-8;j<=8;j++){const u=Math.sin(j/8.6*Math.PI/2);line(g,-398,u*64,-188,u*145,rgba('#222b44',.4),1.2);line(g,-188,u*145,-116,u*116,rgba('#222b44',.4),1.2)}
  // louvred thermal shutters
  for(let j=-3;j<=3;j++){const u=Math.sin((j+.5)/4.4*Math.PI/2),v=Math.sin((j+1.15)/4.4*Math.PI/2);for(let i=0;i<9;i++){const x=-340+i*14,h=64+(x+395)*.39;line(g,x,u*h+3,x,v*h-3,rgba('#1c2438',.55),3);line(g,x+3,u*h+3,x+3,v*h-3,rgba('#ffffff',.35),1.4)}}
  for(const[x,h]of[[-366,76],[-200,143],[-176,144]]){line(g,x,-h,x,h,rgba('#1b2338',.6),2);line(g,x+3,-h,x+3,h,rgba('#ffffff',.4),1)}
  for(let i=0;i<60;i++)circle(g,-390+hash(i)*260,(hash(i*7)-.5)*250,1.3,rgba('#1b2338',.6));
  g.restore();
  rrect(g,-403,-66,12,132,4,metal(66,'#70778a','#59627a','#232b42'));rrect(g,-124,-122,18,244,5,metal(122,'#8b93a5','#6a7388','#2a324a'));
  // gas bottles for attitude control, ringed round the joint
  for(const th of[-1.42,-1.08,-.74,-.4,-.06,.28,.62,.96,1.3].sort((a,b)=>Math.cos(a)-Math.cos(b))){const y=Math.sin(th)*130,z=Math.cos(th),x=-133-z*9,r=19+z*6;
    circle(g,x+3,y+4,r,'rgba(10,15,32,.55)');circle(g,x,y,r,K.rgrad(g,x,y,r*1.3,[[0,'#ffffff'],[.3,y<20?'#c3cad6':'#9aa4ba'],[.75,'#454f6c'],[1,'#3f68a8']],x-r*.4,y-r*.45));
    line(g,x-r*.95,y+r*.15,x+r*.95,y+r*.15,rgba('#27304c',.5),1.5)}
});
// Gagarin in the porthole
function pilot(c,t,w){const{circle,ellipse,grad,rgba,line,TAU}=K,x=18,y=4,r=44,rr=52;
  c.save();c.beginPath();c.arc(x,y,rr,0,TAU);c.clip();c.fillStyle=K.rgrad(c,x,y,r,[[0,'#5a3a2c'],[1,'#0c1020']],x+10,y+10);c.fillRect(x-rr,y-rr,rr*2,rr*2);
  c.translate(x,y);c.scale(1.18,1.18);c.translate(-x,-y);
  c.translate(x+2*Math.sin(t*w*2),y+2.5*Math.sin(t*w*3+1));
  c.beginPath();c.moveTo(-46,50);c.bezierCurveTo(-40,16,-18,18,0,20);c.bezierCurveTo(20,18,42,18,48,50);c.fillStyle=grad(c,-40,10,40,50,['#ff9438','#e4571c','#8c2a12']);c.fill();
  line(c,-18,26,-26,50,'#3a3f52',4);line(c,18,26,28,50,'#3a3f52',4);
  circle(c,0,-6,34,K.rgrad(c,0,-6,38,[[0,'#ffffff'],[.6,'#e2e6ee'],[1,'#8a93aa']],-12,-20));
  ellipse(c,0,23,21,6,'#7d879c');ellipse(c,0,21,19,4,'#d5dae4');
  ellipse(c,1,0,21.5,22,'#1b2236');ellipse(c,1,1,19,20,'#5a3626');
  ellipse(c,1,3,14.5,17,K.rgrad(c,1,3,19,[[0,'#ffd9b8'],[.7,'#e3a37c'],[1,'#a86650']],-5,-3));
  c.beginPath();c.ellipse(1,-5,15,10,0,Math.PI,TAU);c.fillStyle='#6b4a33';c.fill(); // leather cap
  const blink=((t*.5)%3)>2.9?.2:1;for(const e of[-6,8]){ellipse(c,e,0,2.6,1.8*blink,'#2c3550');line(c,e-4,-4,e+3,-4.6,'#7a4a34',1.5)}
  line(c,1,1,2.5,8,rgba('#a0604a',.7),1.5);c.beginPath();c.moveTo(-5,11);c.quadraticCurveTo(1,15.5,8,10.5);c.strokeStyle='#8c4038';c.lineWidth=1.8;c.stroke();
  c.fillStyle='#c8202a';c.font='bold 11px sans-serif';c.textAlign='center';c.fillText('\u0421\u0421\u0421\u0420',1,-24);
  c.restore();
  c.save();c.beginPath();c.arc(x,y,rr,0,TAU);c.clip();c.globalCompositeOperation='lighter';
  c.fillStyle=grad(c,x-rr,y-rr,x+rr,y+rr,[[.12,'rgba(160,200,255,0)'],[.22,'rgba(190,220,255,.4)'],[.32,'rgba(160,200,255,0)'],[.8,'rgba(80,150,255,0)'],[1,'rgba(90,170,255,.45)']]);c.fillRect(x-rr,y-rr,rr*2,rr*2);c.restore();
  c.beginPath();c.arc(x,y,rr+1,0,TAU);c.strokeStyle='#202942';c.lineWidth=4;c.stroke();c.beginPath();c.arc(x,y,rr+3.5,2.6,5.3);c.strokeStyle='#f4f7fc';c.lineWidth=1.6;c.stroke()}
function whip(c,x0,y0,x1,y1,bow,w=3){c.beginPath();c.moveTo(x0,y0);c.quadraticCurveTo((x0+x1)/2+bow,(y0+y1)/2+bow,x1,y1);c.strokeStyle='#aab6d0';c.lineWidth=w;c.stroke();K.circle(c,x1,y1,w*.95,'#eef3ff')}
K.scene('vostok',{loop:18,poster:3.5,draw(c,t,s){
  const{TAU,hash,noise,rgba,grad,glow,circle,line,puff,at,step,prog,lerp,out,pulse}=K,w=TAU/s.loop;
  const heat=t<14.5?pulse(t,9.7,15.3,1.5):0;
  K.sky(c,s,[[0,s.sky[0]],[.42,s.sky[1]],[.7,s.sky[2]]]);
  for(let i=0;i<190;i++){const x=hash(i*3.1+9)*1800-100,y=hash(i*7.7+9)*470,m=hash(i*1.7+9);c.globalAlpha=(.2+.7*m*m)*(1-y/560)*(.7+.3*Math.sin(t*w*(3+i%7)+i));c.fillStyle='#fff';c.fillRect(x+s.px*-6,y,.7+m,.7+m)}
  c.globalAlpha=1;
  // Earth
  const sx=360,sy=EY-Math.sqrt(ER*ER-(sx-EX)**2),burst=Math.pow(.5-.5*Math.cos(t*w*2+2.2),3);
  c.save();c.translate(s.px*-12,0);
  glow(c,sx,sy-4,170+110*burst,'#ffcf8a',.6+.3*burst);
  c.save();c.beginPath();c.arc(EX,EY,ER,0,TAU);c.clip();
  c.fillStyle=grad(c,0,EY-ER,0,900,[[0,'#7cc4ee'],[.07,'#2f86cc'],[.45,'#14579f'],[1,'#0a2c63']]);c.fillRect(-140,540,1900,420);
  const T=tile();for(let k=-2;k<=1;k++){c.save();c.translate(EX,EY);c.rotate((k+t/s.loop)*D);c.drawImage(T,-650,-ER-20);c.restore()}
  c.fillStyle=grad(c,0,EY-ER,0,EY-ER+150,[[0,'rgba(170,225,255,.75)'],[.3,'rgba(140,205,255,.25)'],[1,'rgba(140,205,255,0)']]);c.fillRect(-140,540,1900,420);
  c.fillStyle=grad(c,200,0,1700,0,[[0,'rgba(4,8,30,0)'],[.55,'rgba(4,8,30,.05)'],[1,'rgba(4,8,30,.6)']]);c.fillRect(-140,540,1900,420);
  c.restore();
  for(const[off,lw,col,al]of[[16,30,'#3a86e0',.16],[7,14,'#58a8f4',.35],[2.5,6,'#93d4ff',.7],[0,2,'#e8faff',.95]]){c.beginPath();c.arc(EX,EY,ER+off,-Math.PI*.82,-Math.PI*.18);c.strokeStyle=rgba(col,al);c.lineWidth=lw;c.stroke()}
  // sunrise burst on the limb
  glow(c,sx,sy,90+50*burst,'#ffffff',.8);
  c.save();c.globalCompositeOperation='lighter';c.translate(sx,sy);for(let i=0;i<8;i++){const a=i*TAU/8+.2,L=(i%2?90:190)*(.75+.6*burst);c.save();c.rotate(a);c.fillStyle=grad(c,0,0,L,0,[[0,rgba('#fff2d6',.7)],[1,'rgba(255,220,170,0)']]);K.poly(c,[[0,-2.2],[L,0],[0,2.2]],c.fillStyle);c.restore()}c.restore();
  c.restore();

  // flight
  const back=t>=14.5, k=back?out(prog(t,14.5,18)):1;
  const sep=back?0:step(t,8.8,12), fall=back?0:step(t,11.6,14.5);
  const bx=1110+s.px*-28+9*Math.sin(t*w)+(back?(1-k)*1100:0), by=318+10*Math.sin(t*w*2)-(back?(1-k)*60:0);
  const sphX=lerp(bx,990,sep)-fall*fall*520, sphY=lerp(by,355,sep)+fall*fall*330;
  const sc=1-.93*fall, alpha=back?1:1-step(t,13.8,14.5);
  const fire=back?0:pulse(t,6.4,8.6,.35);
  // drifting instrument module (before the sphere so the sphere overlaps the bottles)
  const mA=back?1:1-step(t,10,11.8);
  const mx=bx-Math.pow(sep,1.3)*420-(back?0:step(t,11,12)*120), my=by-sep*140+(back?0:8*fire*noise(t*30));
  const mr=TILT+sep*.45;
  if(mA>0){c.globalAlpha=mA;at(c,mx,my,mr,1,()=>{
      if(fire>0){K.flame(c,-447,0,330*fire,92,t,Math.PI,'#fff4dc','#ff8c3a',3);c.globalAlpha=mA}
      for(const[x,y,tx,ty]of[[-300,-102,-455,-235],[-300,102,-455,235],[-215,-135,-268,-275],[-215,135,-268,275]])whip(c,x,y,tx,ty+5*Math.sin(t*w*5+x+y),y>0?6:-6,2.4);
      module_()(c)});c.globalAlpha=1}
  if(alpha<=0)return;
  const wob=back?0:sep*.18*Math.sin((t-9)*1.5)*(1-step(t,11,12.5));
  const vel=Math.atan2(330,-520); // direction of fall
  if(heat>0){
    c.globalAlpha=heat*alpha;
    glow(c,sphX,sphY,(R*3)*sc+90,'#ff5a2a',.65);
    const tail=vel+Math.PI;
    K.flame(c,sphX+Math.cos(vel)*R*.55*sc,sphY+Math.sin(vel)*R*.55*sc,(340+620*step(t,10,13))*(.35+.65*sc),R*2.5*sc+26,t,tail,'#fff1cf','#ff6a2e');
    c.globalAlpha=heat*alpha;c.save();c.globalCompositeOperation='lighter';
    K.emit(t,70,.9,(i,u,seed)=>{const d=40+u*(520+hash(seed)*300),side=(hash(seed*3)-.5)*(R*2*sc+40+u*180),ex=sphX-Math.cos(vel)*d-Math.sin(vel)*side,ey=sphY-Math.sin(vel)*d+Math.cos(vel)*side;
      line(c,ex,ey,ex-Math.cos(vel)*(16+50*(1-u)),ey-Math.sin(vel)*(16+50*(1-u)),rgba(seed%3?'#ffb060':'#fff0c8',(1-u)*.9),1+2.4*(1-u))},10,14.5);
    c.restore();c.globalAlpha=1}
  c.globalAlpha=alpha;
  at(c,sphX,sphY,TILT+wob,sc,()=>{
    // whips and command antennas
    const fl=5*Math.sin(t*w*6), stow=1-step(t,9.6,10.6)*(back?0:1);
    if(stow>0){c.globalAlpha=alpha*stow;whip(c,20,-R+4,215,-R-105+fl,-10);whip(c,-22,-R+4,70,-R-135-fl,-8);whip(c,30,R-6,190,R+95-fl,10,2.6);whip(c,-20,R-6,45,R+130+fl,8,2.6);c.globalAlpha=alpha}
    if(sep<.02){ // umbilical conduit
      c.beginPath();c.moveTo(-190,-140);c.bezierCurveTo(-150,-205,-80,-190,-48,-146);c.strokeStyle='#343e5a';c.lineWidth=17;c.stroke();c.strokeStyle='#8d97ae';c.lineWidth=10;c.stroke();c.save();c.translate(0,-2);c.strokeStyle=rgba('#e8edf7',.7);c.lineWidth=2;c.stroke();c.restore()}
    K.rrect(c,-34,-R-13,66,22,7,grad(c,0,-R-13,0,-R+9,['#dde2ec','#59637c']));
    sphere()(c);pilot(c,t,w);
    if(heat>0){ // scorched face and bow shock
      const a=vel-TILT-wob;c.save();c.beginPath();c.arc(0,0,R,0,TAU);c.clip();c.globalAlpha=alpha*heat;
      c.fillStyle=grad(c,Math.cos(a)*R,Math.sin(a)*R,-Math.cos(a)*R,-Math.sin(a)*R,[[0,rgba('#ffd08a',.95)],[.25,rgba('#ff6a24',.7)],[.55,rgba('#6a1808',.45)],[1,'rgba(30,5,0,0)']]);c.fillRect(-R,-R,R*2,R*2);c.restore();
      c.save();c.globalCompositeOperation='lighter';c.globalAlpha=alpha*heat;for(const[r,lw,col,al,span]of[[R+34,30,'#ff5a1e',.25,1.5],[R+18,16,'#ff8a3a',.5,1.35],[R+7,7,'#ffd9a0',.9,1.1]]){const j=r+4*noise(t*19+r);c.beginPath();c.arc(0,0,j,a-span,a+span);c.strokeStyle=rgba(col,al);c.lineWidth=lw;c.stroke()}
      glow(c,Math.cos(a)*R,Math.sin(a)*R,110,'#fff0d0',.9);c.restore()}
  });
  c.globalAlpha=1;
  // separation puffs
  if(!back)K.emit(t,40,1.4,(i,u,seed)=>{const a=hash(seed)*TAU;puff(c,bx-140+Math.cos(a)*u*90-u*60,by+20+Math.sin(a)*(70+u*190),4+u*16,'#eef4ff',.7*(1-u))},8.8,9.3);
}});
})();
