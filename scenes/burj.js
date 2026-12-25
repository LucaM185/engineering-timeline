// Burj Khalifa rising out of the desert haze at dusk, with the Dubai Fountain.
(()=>{
const CX=990,G=800,M=.905,Y=h=>G-h*M;
// stepped tubes of the three lobes: [x offset from centre, half width, top in metres]. Setbacks spiral left, right, front.
const T=[
 [-86,13,150],[-73,13,245],[-59,13,335],[-45,12,430],[-32,11,520],[-21,10,590],
 [88,13,190],[75,13,285],[61,13,380],[47,12,470],[33,11,555],[20,10,610],
 [-6,13,640],[7,11,675],
 [0,34,105],[3,26,215],[-3,21,310],[3,18,405],[-3,15,495],[2,13,572]];
const ORDER=[...T].sort((a,b)=>b[2]-a[2]); // tall ones behind
const box=(c,key,x0,y0,w,h,fn,dx=0)=>{const q=K.q,v=K.sprite(key+'@'+q,Math.ceil(w*q),Math.ceil(h*q),g=>{g.scale(q,q);g.translate(-x0,-y0);fn(g)});c.drawImage(v,x0+dx,y0,w,h)};

function outline(g){ // whole silhouette, used for clipping the light sweep
  g.beginPath();for(const[o,w,h]of T)g.rect(CX+o-w,Y(h),w*2,G-Y(h));g.rect(CX-9,Y(706),18,G-Y(706));g.rect(CX-4.5,Y(765),9,G-Y(765));g.rect(CX-1.8,Y(828),3.6,G-Y(828))}

function tube(g,o,w,h){const{grad,rgba,line}=K,x=CX+o-w,y=Y(h);
  const fill=grad(g,x,0,x+w*2,0,[[0,'#ffd9b4'],[.14,'#d9b9c0'],[.4,'#8d93bb'],[.68,'#59608f'],[.9,'#343a68'],[1,'#8a6a8c']]);
  g.fillStyle=fill;g.beginPath();g.moveTo(x,G);g.lineTo(x,y+7);g.quadraticCurveTo(x,y,x+w,y);g.quadraticCurveTo(x+w*2,y,x+w*2,y+7);g.lineTo(x+w*2,G);g.fill();
  for(let yy=y+7;yy<G;yy+=4.6)line(g,x+1,yy,x+w*2-1,yy,rgba('#23244a',.2),.8);
  for(let i=1;i<4;i++){const xx=x+w*2*(.5-.5*Math.cos(i/4*Math.PI));line(g,xx,y+4,xx,G,rgba(i<2?'#fff0dc':'#c6cdf0',.42),.9)}
  line(g,x+.7,y+7,x+.7,G,'#ffe6c6',1.5);line(g,x+w*2-.6,y+7,x+w*2-.6,G,rgba('#1c1a40',.6),1.2);
  g.fillStyle=rgba('#fff0d6',.9);g.fillRect(x+3,y+1,w*2-6,1.6);g.fillStyle=rgba('#1c1c42',.45);g.fillRect(x+1,y+5,w*2-2,3.4)}

function tower(g){const{grad,rgba,line,poly}=K;
  for(const[o,w,h]of ORDER)tube(g,o,w,h);
  // mechanical floor bands
  g.save();outline(g);g.clip();for(const h of[128,268,438,560]){g.fillStyle=rgba('#181a3c',.42);g.fillRect(CX-120,Y(h),240,6);g.fillStyle=rgba('#ffd9b0',.35);g.fillRect(CX-120,Y(h)-1.4,240,1.4)}g.restore();
  const m=grad(g,CX-9,0,CX+9,0,['#ffe2c4','#9a9cc0','#3c406c']);
  poly(g,[[CX-9,Y(640)],[CX-8,Y(706)],[CX+8,Y(706)],[CX+9,Y(640)]],m);poly(g,[[CX-4.6,Y(706)],[CX-3.4,Y(765)],[CX+3.4,Y(765)],[CX+4.6,Y(706)]],m);
  poly(g,[[CX-2,Y(765)],[CX-.5,Y(828)],[CX+.5,Y(828)],[CX+2,Y(765)]],m);for(const h of[660,688,706,735,765])line(g,CX-(h<706?8:4),Y(h),CX+(h<706?8:4),Y(h),'#e9cfc4',1.4);
  // podium wings
  for(const k of[-1,1]){g.beginPath();g.moveTo(CX+k*60,Y(42));g.quadraticCurveTo(CX+k*130,Y(36),CX+k*150,G);g.lineTo(CX+k*40,G);g.fillStyle=k<0?'#b9959c':'#4e4a72';g.fill();line(g,CX+k*66,Y(24),CX+k*138,Y(14),rgba('#ffe0c0',.6),1)}}

function facade(g,half){const{hash,rgba}=K;g.save();outline(g);g.clip();
  for(let y=Y(640);y<G;y+=4.6)for(let x=CX-105;x<CX+105;x+=5.2){const r=hash(x*7.3+y*3.1);if(r<.14&&(hash(x+y*1.9)>.5)===half){g.fillStyle=r<.03?'#eaf2ff':'#ffd79a';g.fillRect(x,y,2.6,2.6)}}
  g.restore();
  if(half)for(const[o,w,h]of T){g.fillStyle='#fff6de';g.fillRect(CX+o-w+3,Y(h)+.5,w*2-6,2)}}

// downtown towers, tiny next to the Burj. lit draws windows only
function town(g,seed,base,hmin,hmax,col,rim,lit){const{hash,rgba,grad,line}=K;
  for(let x=-100,i=0;x<1700;i++){const r=k=>hash(seed*31+i*5.3+k);const w=14+r(1)*26;let h=hmin+r(2)*r(2)*(hmax-hmin);if(x>830&&x<1140)h*=seed===4?.3:.55;
    if(!lit){g.fillStyle=grad(g,x,0,x+w,0,[col,K.mix(col,'#181640',.4)]);g.beginPath();g.moveTo(x,base+60);g.lineTo(x,base-h);
      if(r(4)>.7)g.quadraticCurveTo(x+w,base-h-22,x+w,base-h+8);else if(r(4)>.45){g.lineTo(x+w/2,base-h-12);g.lineTo(x+w,base-h)}else g.lineTo(x+w,base-h);
      g.lineTo(x+w,base+60);g.fill();line(g,x+.7,base-h,x+.7,base,rgba(rim,.55),1.2);if(r(5)>.75)line(g,x+w/2,base-h,x+w/2,base-h-22,col,1.2)}
    else for(let y=base-h+5;y<base;y+=6)for(let px=x+3;px<x+w-3;px+=5){const q=hash(px*3+y*7);if(q<.22){g.fillStyle=q<.05?'#dff0ff':'#ffc36e';g.fillRect(px,y,2.2,2.4)}}
    x+=w+3+r(3)*20}}

K.scene('burj',{loop:16,poster:11.6,draw(c,t,s){
  const{lerp,prog,step,pulse,at,line,poly,circle,ellipse,rgba,grad,glow,noise,hash,puff,TAU,out,io,mix}=K,L=s.loop;
  const back=step(t,14.3,16),night=step(t,5.8,10)*(1-back);
  const n=(a,b)=>mix(a,b,night);
  K.sky(c,s,[[0,n(s.sky[0],'#070b2c')],[.5,n(s.sky[1],'#4a2f62')],[.82,n(s.sky[2],'#d4707a')]]);
  c.globalAlpha=.25+.75*night;K.stars(c,t,190,470,1,9);c.globalAlpha=1;
  K.sun(c,455,lerp(555,690,night),32,'#ffc98a',1-night*.8);
  // thin evening cloud bands drifting
  for(let i=0;i<10;i++){const x=((hash(i)*2200+t/L*2200)%2200)-300,y=130+hash(i*5)*320;
    at(c,x,y,0,[1,.075],()=>{puff(c,0,0,150+hash(i*3)*150,n('#ffc6b0','#a0689c'),.55);puff(c,70,70,110,n('#ffb89c','#805890'),.4)})}
  { // a distant airliner blinking
    const u=prog(t,7.5,14);if(u>0&&u<1){const x=lerp(1760,-150,u),y=150+u*50;line(c,x+8,y-1,x+90,y-9,rgba('#ffd9d0',.18),1.5);ellipse(c,x,y,9,2,'#e9d6e4');if((t*2%1)<.18)glow(c,x,y,12,'#ff5a5a',1)}}
  // far desert ridges in haze
  box(c,'bj-dunes',-100,620,1800,200,g=>{K.ridge(g,668,18,.004,7,'#b47e8a');K.ridge(g,700,16,.003,19,'#8c6078')},s.px*-6);
  box(c,'bj-far',-100,480,1800,330,g=>town(g,1,742,30,140,'#8a5f86','#ffc4a0'),s.px*-10);
  c.globalAlpha=night;box(c,'bj-farL',-100,480,1800,330,g=>town(g,1,742,30,140,'#000','#000',true),s.px*-10);c.globalAlpha=1;
  const fog=(y,col,a,seed,sp,h=60)=>{for(let i=0;i<14;i++){const x=i*140-80+90*Math.sin(t*TAU/L*sp+i*2.3+seed),w=150+hash(i+seed)*130;c.globalAlpha=a;c.save();c.translate(x,y+hash(i*3+seed)*22);c.scale(1,h/w);puff(c,0,0,w,col,1);c.restore()}c.globalAlpha=1};
  fog(728,n('#f7b9a0','#9a6590'),.55,1,1);

  // ---- the tower ----
  c.save();c.translate(s.px*-16,0);
  // tier by tier climb
  const steps=[0,105,190,285,380,470,555,640,710];let grown=105;
  for(let i=1;i<steps.length;i++)grown+=(steps[i]-Math.max(steps[i-1],105))*io(prog(t,.2+(i-1)*.66,.2+i*.66-.08));
  const spire=step(t,5.7,7);grown=lerp(grown,832,spire);
  const lit=step(t,7,9.2)*(1-back);
  if(night>0)glow(c,CX,Y(280),360,'#8a9cff',.2*lit);
  const build=(h,a,lit)=>{c.globalAlpha=a;c.save();c.beginPath();c.rect(CX-170,h>=828?0:Y(h),340,1000);c.clip();
    box(c,'bj-tower',CX-160,30,320,780,tower);
    if(night>0){c.save();outline(c);c.clip();c.fillStyle=rgba('#0c0e34',.34*night);c.fillRect(CX-160,0,320,G);c.restore()}
    if(lit>0){const sy=lerp(G,0,out(prog(t,7,9.4)));
      c.save();c.beginPath();c.rect(CX-170,sy,340,1000);c.clip();c.globalAlpha=a*lit;box(c,'bj-l1',CX-160,30,320,780,g=>facade(g,true));
      c.globalAlpha=a*lit*(.75+.25*Math.sin(t*TAU/L*7));box(c,'bj-l2',CX-160,30,320,780,g=>facade(g,false));c.restore();
      // bands of light sweeping up the facade
      c.save();outline(c);c.clip();c.globalCompositeOperation='lighter';
      for(let k=0;k<3;k++){const u=((t-7)*.42+k/3)%1,y=lerp(G+80,-60,u);if(t<7)continue;c.fillStyle=grad(c,0,y-50,0,y+70,[rgba('#9fd0ff',0),rgba('#d8ecff',.55*lit*a),rgba('#9fd0ff',0)]);c.fillRect(CX-160,y-50,320,120)}
      c.restore()}
    c.restore();c.globalAlpha=1};
  build(grown,1-back,lit);
  if(back>0)build(105,back,0);
  // crane riding the top
  const ca=pulse(t,.05,7.1,.35);
  if(ca>0){c.globalAlpha=ca;const h=Math.min(grown,720),y=Y(h),sw=Math.sin(t*1.9);
    line(c,CX,y+4,CX,y-30,'#3a2240',3.5);const jx=CX+52*Math.cos(t*.9),bx=CX-22*Math.cos(t*.9);
    line(c,bx,y-30,jx,y-30,'#c8564c',3);line(c,CX,y-43,jx,y-30,rgba('#2a1c3a',.8),1);line(c,CX,y-43,bx,y-30,rgba('#2a1c3a',.8),1);line(c,CX,y-30,CX,y-43,'#3a2240',2);
    c.fillStyle='#3a2240';c.fillRect(bx-4,y-30,8,7);line(c,jx-4,y-30,jx-4+sw*3,y-6,rgba('#2a1c3a',.8),1);c.fillRect(jx-10+sw*3,y-6,12,4);
    glow(c,CX,y-44,9,'#ff4a4a',(t*3%1)<.4?1:.2);c.globalAlpha=1}
  const beacon=step(t,7,7.6)*(1-back);
  if(beacon>0){glow(c,CX,Y(828),34,'#ffffff',beacon*Math.pow(.5+.5*Math.sin(t*TAU/L*14),6));glow(c,CX,Y(828),9,'#ff6a6a',beacon)}
  c.restore();

  // low fog wrapping the base, and nearer towers
  fog(752,n('#f2a890','#80548a'),.55,5,2,55);
  box(c,'bj-near',-100,620,1800,200,g=>town(g,4,790,18,82,'#4c3560','#ffae90'),s.px*-20);
  c.globalAlpha=night;box(c,'bj-nearL',-100,620,1800,200,g=>town(g,4,790,18,82,'#000','#000',true),s.px*-20);c.globalAlpha=1;
  fog(792,n('#d88c8c','#5a3c78'),.4,9,1,40);

  // lake, with the tower's reflection
  c.fillStyle=grad(c,0,802,0,900,[n('#b9707c','#4a2e62'),n('#3a2a52','#0c0c28')]);c.fillRect(-100,802,1800,160);
  c.save();c.beginPath();c.rect(-100,802,1800,160);c.clip();c.translate(s.px*-18,G*1.32+3);c.scale(1,-.32);
  for(let i=0;i<1;i++){c.globalAlpha=.3+.15*night;box(c,'bj-tower',CX-160,30,320,780,tower);c.globalAlpha=lit*.6;box(c,'bj-l1',CX-160,30,320,780,g=>facade(g,true))}
  c.restore();c.globalAlpha=1;
  for(let i=0;i<120;i++){const d=hash(i*2.3),y=806+96*d,x=((hash(i*5.1)*1800+18*Math.sin(t*TAU/L*(1+i%3)+i))%1800)-100,near=Math.exp(-Math.pow((x-CX)/230,2));
    c.globalAlpha=(.1+.5*near)*(.5+.5*Math.sin(t*TAU/L*(5+i%6)+i));c.fillStyle=near>.3?'#ffd8a8':'#c89ad0';c.fillRect(x-14*d-5,y,10+30*d,1+1.6*d)}
  c.globalAlpha=1;

  // ---- Dubai Fountain ----
  const show=step(t,8,9.4)*(1-step(t,13.8,15));
  if(show>0){const beat=t*TAU/L;c.save();c.translate(s.px*-28,0);
    glow(c,CX,828,330,'#ffb870',.35*show);
    c.globalCompositeOperation='lighter';
    const N=47;
    for(let i=0;i<N;i++){const u=i/(N-1)*2-1,x=CX+10+u*320,y0=814+24*(1-u*u)+(i%2)*3;
      const wave=.5+.5*Math.sin(Math.abs(u)*7-beat*11),h=show*(16+78*wave*(1-.45*Math.abs(u))+(i%8===3?55*Math.pow(.5+.5*Math.sin(beat*8+i),3):0));
      const lean=Math.sin(beat*7+u*3)*h*.34;
      c.beginPath();c.moveTo(x-2.4,y0);c.quadraticCurveTo(x+lean*.2,y0-h*.8,x+lean,y0-h);c.quadraticCurveTo(x+lean*.45,y0-h*.75,x+2.4,y0);
      c.fillStyle=grad(c,0,y0,0,y0-h,[rgba('#ffdca0',.95*show),rgba('#ffe8d0',.6*show),rgba('#cfe4ff',.2*show)]);c.fill();
      puff(c,x+lean,y0-h,7+h*.07,'#dce6ff',.55*show);
      c.fillStyle=rgba('#ffc880',.22*show);c.fillRect(x-1.5,y0+2,3,h*.25);ellipse(c,x,y0,6,1.6,rgba('#fff0d0',.7*show))}
    // the tall central shooters
    for(const[du,a]of[[-.62,9.6],[0,10.9],[.62,12.2]]){const u=pulse(t,a,a+2,.9);if(u<=0)continue;const x=CX+du*330,h=190*io(u)*show;
      c.fillStyle=grad(c,0,836,0,836-h,[rgba('#fff0d0',.8),rgba('#cfe0ff',.15)]);poly(c,[[x-5,836],[x-1.5,836-h],[x+1.5,836-h],[x+5,836]],c.fillStyle);
      K.emit(t,26,1,(k,age,seed)=>{const vx=(hash(seed)-.5)*60;puff(c,x+vx*age,836-h+age*age*h*.55,5+age*16,'#e4ecff',.45*(1-age)*u)},a,a+2)}
    c.restore()}
  // shore promenade with palms, right of the caption
  c.save();c.translate(s.px*-40,0);
  c.fillStyle='#140f2a';c.beginPath();c.moveTo(1200,960);c.quadraticCurveTo(1340,858,1760,846);c.lineTo(1760,960);c.fill();
  c.beginPath();c.moveTo(-140,960);c.lineTo(-140,862);c.quadraticCurveTo(120,872,260,960);c.fill();
  for(const[x,y,h,k]of[[1430,872,150,1],[1510,868,105,2],[1375,884,80,3],[60,900,120,4]]){const w=Math.sin(t*TAU/L*3+k)*5,tx=x+w+(k%2?14:-10),ty=y-h;
    c.beginPath();c.moveTo(x-5,y+20);c.quadraticCurveTo(x-6,y-h*.5,tx-2,ty);c.lineTo(tx+3,ty);c.quadraticCurveTo(x+6,y-h*.5,x+6,y+20);c.fillStyle='#170f2c';c.fill();
    for(let i=0;i<8;i++){const a=-Math.PI+i/7*Math.PI+(i%2)*.1,r=h*.42,ex=tx+Math.cos(a)*r+w,ey=ty+Math.sin(a)*r*.6+r*.34;
      c.beginPath();c.moveTo(tx,ty);c.quadraticCurveTo(tx+Math.cos(a)*r*.6,ty+Math.sin(a)*r*.9-12,ex,ey);c.quadraticCurveTo(tx+Math.cos(a)*r*.55,ty+Math.sin(a)*r*.55-3,tx,ty+4);c.fillStyle='#170f2c';c.fill()}}
  for(let x=1290;x<1700;x+=46){const y=900-(x-1290)*.1;line(c,x,y,x,y-16,'#241a3c',2);glow(c,x,y-18,13,'#ffcf88',.35+.5*night)}
  c.restore();
}});
})();
