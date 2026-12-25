// Saturn V and Apollo 11: pad 39A at dawn, first-stage separation, Eagle landing.
(()=>{
// stars whose twinkle completes whole cycles, so the loop has no seam
const twinkle=(c,t,loop,n,yMax,a,seed)=>{const{hash,TAU}=K,o=c.globalAlpha;for(let i=0;i<n;i++){const m=hash(i*1.7+seed),z=m>.96?2.2:.7+m;c.globalAlpha=o*a*(.65+.35*Math.sin(t*TAU/loop*(2+Math.floor(m*5))+i))*(.25+.75*m*m);c.fillStyle=m>.9?'#ffe2bd':m<.12?'#bcd4ff':'#fff';c.fillRect(hash(i*3.1+seed)*1800-100,hash(i*7.7+seed)*yMax,z,z)}c.globalAlpha=o};
const S=5.2,RX=985,PY=690; // px per metre, rocket axis, deck of the launcher

// ---------- the vehicle, drawn in metres: origin at the F-1 nozzle exits, up is negative ----------
function cyl(g,y0,y1,r0,r1,fill,a=-Math.PI/2,b=Math.PI/2){const A=Math.sin(a),B=Math.sin(b);K.poly(g,[[A*r0,-y0],[B*r0,-y0],[B*r1,-y1],[A*r1,-y1]],fill)}
function shade(g,y0,y1,r0,r1){const r=Math.max(r0,r1);cyl(g,y0,y1,r0,r1,K.grad(g,-r,0,r,0,[[0,'rgba(255,190,130,.45)'],[.14,'rgba(255,240,220,.12)'],[.35,'rgba(255,255,255,0)'],[.6,'rgba(20,24,60,.16)'],[.88,'rgba(10,12,38,.55)'],[.97,'rgba(10,12,38,.6)'],[1,'rgba(100,130,190,.45)']]))}
const W='#eceae3',B='#1a1b20';
const seam=(g,y,r)=>{K.line(g,-r,-y,r,-y,'rgba(30,30,45,.45)',.14);K.line(g,-r,-y-.22,r,-y-.22,'rgba(255,255,255,.25)',.1)};
function bell(g,x,s){K.poly(g,[[x-1*s,-4.2],[x+1*s,-4.2],[x+1.95*s,0],[x-1.95*s,0]],K.grad(g,x-2*s,0,x+2*s,0,['#a88a78','#5a4c4a','#16151a']));
  for(let i=1;i<4;i++)K.line(g,x-(1+i*.23)*s,-4.2+i,x+(1+i*.23)*s,-4.2+i,'rgba(0,0,0,.35)',.12)}
function stage1(g){const{poly,line,grad}=K,r=5.05,H=Math.PI/2;
  bell(g,-2.3,.8);bell(g,2.3,.8);bell(g,-4.9,1);bell(g,4.9,1);bell(g,0,1.05);
  cyl(g,3.4,45,r,r,W);
  // roll pattern
  cyl(g,11,23,r,r,B,-H,-.75);cyl(g,11,23,r,r,B,.05,.75);cyl(g,4,11,r,r,B,-.75,.05);cyl(g,4,11,r,r,B,.75,H);
  cyl(g,37.5,45,r,r,B,-.75,.05);cyl(g,37.5,45,r,r,B,.75,H);
  for(let i=-12;i<=12;i++){const x=r*Math.sin(i/12.6*H);line(g,x,-31,x,-37.5,'rgba(60,60,80,.35)',.13);line(g,x,-45.2,x,-49.6,'rgba(60,60,80,.3)',.13)}
  // USA and the flag
  g.save();g.fillStyle='#b3262c';g.font='bold 3.3px Arial, sans-serif';g.textAlign='center';['U','S','A'].forEach((ch,i)=>g.fillText(ch,-1.9,-33.6+i*3.5));g.restore();
  g.fillStyle='#e8e4dc';g.fillRect(-3.4,-23.6,3.2,2.1);for(let i=0;i<4;i++){g.fillStyle='#b3262c';g.fillRect(-3.4,-23.6+i*.56,3.2,.28)}g.fillStyle='#24366b';g.fillRect(-3.4,-23.6,1.45,1.1);
  // S-II interstage ring
  cyl(g,45,50,r,r,'#e4e2da');cyl(g,45,50,r,r,B,-.75,.05);cyl(g,45,50,r,r,B,.75,H);
  for(const y of[9,11,23,31,37.5,45,50])seam(g,y,r);shade(g,3.4,50,r,r);
  // engine fairings and fins
  for(const k of[-1,1]){g.beginPath();g.moveTo(k*4.7,-13.5);g.quadraticCurveTo(k*6.5,-9,k*7,-3);g.lineTo(k*4,-3);g.closePath();g.fillStyle=k<0?grad(g,-7,0,-4,0,['#f4d8c0','#d4d0ca']):grad(g,4,0,7,0,['#8d8b96','#35353f']);g.fill();
    poly(g,[[k*6.2,-9.4],[k*9.6,-5],[k*9.6,-2.8],[k*6.9,-3]],k<0?'#d8cabc':'#3a3a44');line(g,k*6.2,-9.4,k*9.6,-5,'rgba(255,210,170,.6)',.18)}
  poly(g,[[-1.5,-12],[-2,-3],[2,-3],[1.5,-12]],grad(g,-2,0,2,0,['#e6e2da','#77767f']));line(g,0,-10,0,-2.6,'#2a2b33',.5);
}
function stage2(g){const r=5.05,H=Math.PI/2;
  for(const x of[-3,-1,1,3])K.poly(g,[[x-.4,-50],[x+.4,-50],[x+.9,-47.3],[x-.9,-47.3]],'#3c3b42');
  cyl(g,50,70,r,r,W);
  cyl(g,70,76,r,3.3,W);cyl(g,70,76,r,3.3,B,-1.2,-.62);cyl(g,70,76,r,3.3,B,-.12,.45);cyl(g,70,76,r,3.3,B,.95,H);
  for(const y of[52,55,68,70])seam(g,y,r);
  for(const x of[-3.6,-1,2])K.line(g,x,-55,x,-68,'rgba(80,80,100,.25)',.2);
  shade(g,50,70,r,r);shade(g,70,76,r,3.3);
  cyl(g,76,88,3.3,3.3,W);cyl(g,76,77.6,3.3,3.3,B,-.8,.05);cyl(g,88,89,3.3,3.3,'#55565e');for(let i=-5;i<=5;i++)K.line(g,i*.55,-84,i*.55,-88,'rgba(60,60,80,.3)',.1);
  seam(g,76,3.3);seam(g,84,3.3);shade(g,76,89,3.3,3.3);
  cyl(g,89,97.5,3.3,1.95,W);seam(g,93.5,2.55);shade(g,89,97.5,3.3,1.95);
  cyl(g,97.5,101.5,1.95,1.95,'#c4c9d1');for(const x of[-1,.5])K.line(g,x,-97.6,x,-101.4,'#6c717d',.3);shade(g,97.5,101.5,1.95,1.95);
  cyl(g,101.5,105,1.95,.65,W);shade(g,101.5,105,1.95,.65);
}
function escape(g){const{line}=K;for(const k of[-1,1])line(g,k*.75,-104.8,k*.45,-108,'#c9563c',.22);
  for(let i=0;i<3;i++){const y=105+i;line(g,-.72+i*.09,-y,.63-i*.09,-y-1,'#c9563c',.13);line(g,.72-i*.09,-y,-.63+i*.09,-y-1,'#c9563c',.13)}
  cyl(g,108,112,.55,.55,W);cyl(g,110,110.6,.56,.56,B);shade(g,108,112,.55,.55);cyl(g,112,113.6,.55,.08,'#cfccc6');line(g,0,-113.6,0,-115,'#cfccc6',.16)}
const part=(name,fn)=>{const k=8*Math.max(K.q,.5),v=K.sprite('saturnv-'+name+K.q,Math.ceil(24*k),Math.ceil(120*k),g=>{g.scale(k,k);g.translate(12,117);fn(g)});return c=>c.drawImage(v,-12,-117,24,120)};

// ---------- pad 39A ----------
function padArt(g){const{poly,line,grad,hash,rgba,circle}=K;
  // marsh, sea line and the distant Vehicle Assembly Building
  g.fillStyle='#3a3557';g.fillRect(150,612,88,86);g.fillStyle='#57496a';g.fillRect(150,612,18,86);g.fillStyle='#22264a';g.fillRect(196,624,10,74);
  K.ridge(g,694,7,.02,4,'#25243f',.8);
  for(const x of[330,520,1420,1560]){line(g,x,700,x,616,'#2b2a47',2);for(let y=700;y>616;y-=12){line(g,x-5,y,x+5,y-12,'#2b2a47',1);line(g,x+5,y,x-5,y-12,'#2b2a47',1)}circle(g,x,614,2.5,'#ffcf9a')}
  g.fillStyle=grad(g,0,700,0,900,['#2a2742','#0c0d1c']);g.fillRect(-100,704,1800,260);
  for(let i=0;i<130;i++){const y=712+hash(i)*180,x=hash(i*3)*1800-100;line(g,x,y,x+20+hash(i*2)*90,y,rgba(i%3?'#e99a78':'#6a78b4',.16),1.5)}
  // hardstand
  poly(g,[[720,742],[1270,742],[1420,800],[560,800]],grad(g,0,742,0,800,['#6c5a66','#2c2638']));poly(g,[[950,746],[1020,746],[1050,800],[920,800]],'#15121f');
}
function deck(c){const{poly,line,grad,circle}=K;
  for(const x of[880,940,1060,1140]){c.fillStyle=grad(c,x,0,x+18,0,['#8a6a68','#272233']);c.fillRect(x,736,18,30)}
  c.fillStyle=grad(c,0,PY,0,740,['#9a8b90','#3b354b']);c.fillRect(850,PY,340,48);
  c.fillStyle='#1b1828';c.fillRect(948,PY,74,13);line(c,850,PY,948,PY,'#ffd6b0',2);line(c,1022,PY,1190,PY,'#e8b9a0',2);
  for(let x=862;x<1186;x+=27){c.fillStyle='rgba(20,16,34,.5)';c.fillRect(x,708,15,20)}
  for(let x=854;x<1190;x+=12)line(c,x,PY,x,PY-6,'#4a3c4c',1);line(c,850,PY-6,940,PY-6,'#6a5260',1);
}
function towerArt(g){const{line,poly,circle}=K,x0=1070,x1=1138,top=88,red='#b5432f',lit='#e2714a',dk='#6e2733';
  for(let y=PY;y>top;y-=30){const y1=Math.max(y-30,top);line(g,x0,y,x1,y1,dk,2.2);line(g,x1,y,x0,y1,dk,2.2);line(g,x0,y1,x1,y1,red,3.4);line(g,x0,y1-7,x1,y1-7,'rgba(120,40,40,.6)',1)}
  for(const[x,col,w]of[[x0,lit,6],[x0+24,dk,3],[x1,red,6]])line(g,x,PY,x,top,col,w);
  g.fillStyle='#8e3430';g.fillRect(x0+28,top,13,PY-top);
  // hammerhead crane and lightning mast
  g.fillStyle=red;g.fillRect(x0+12,66,46,24);line(g,x0-44,62,x1+44,62,lit,6);for(let x=x0-44;x<x1+40;x+=18){line(g,x,62,x+9,74,red,2);line(g,x+9,74,x+18,62,red,2)}line(g,x0-44,74,x1+44,74,dk,2);
  line(g,x0+34,62,x0+34,8,'#b9a9ae',2.5);line(g,x0-30,62,x0-30,100,'#4a2a32',1.2);
}
function arms(c,t){const{line,step,circle}=K;
  [[14,0],[26,.12],[38,.3],[52,.2],[63,.42],[74,.34],[86,.5],[95,.6],[103,.05]].forEach(([m,d],i)=>{
    const rr=m<70?5.2:m<89?3.4:2.4,u=step(t,3.2+d*.8,4.2+d),y=PY-m*S,x0=1070,tip=K.lerp(RX+rr*S,1058,u),yt=y+u*7;
    line(c,x0,y-7,tip,yt-4,'#c9573b',3);line(c,x0,y+6,tip,yt+4,'#8d3330',3);
    const n=Math.max(1,Math.round((x0-tip)/11));for(let j=0;j<n;j++){const a=j/n,b=(j+1)/n;line(c,K.lerp(x0,tip,a),K.lerp(y-7,yt-4,a),K.lerp(x0,tip,b),K.lerp(y+6,yt+4,b),'#9c3b31',1.2)}
    c.fillStyle='#d8cfc8';c.fillRect(tip-1,yt-6,5,12);
    circle(c,x0+2,y-10,1.6,'#ffe1a8')});
}

const altM=t=>118*Math.pow(K.prog(t,3.7,10.4),2.35);
function pad(c,t,s){
  const{sky,sun,stars,cloud,layer,emit,puff,glow,flame,hash,noise,lerp,clamp,prog,step,mix,grad,rgba,at,TAU,line,out}=K,px=s.px;
  const a=altM(t)*S,cam=Math.max(0,a-110*(1-Math.exp(-a/110))),shake=step(t,2.2,3)*(1-step(t,6,10))*2.2,
    sx=noise(t*31)*shake,sy=noise(t*37+9)*shake;
  sky(c,s,[[0,s.sky[0]],[.45,s.sky[1]],[.78,s.sky[2]]]);
  twinkle(c,t,18,130,330,.55,8);
  c.save();c.translate(sx,sy);
  sun(c,470+px*-5,668+cam*.25,24,'#ffd9a0',.85);
  for(let i=0;i<10;i++){const y=420+hash(i*5)*220+cam*.35,x=hash(i*11)*1700-50+px*-8+10*Math.sin(t*TAU/18+i);
    for(let k=0;k<5;k++)at(c,x+(k-2)*55,y+noise(i*7+k)*8,0,[1,.1],()=>puff(c,0,0,90+hash(i+k)*70,i%2?'#ffb08a':'#6e5a90',.6))}
  layer(c,'saturnv-pad',padArt,px*-10,cam*.8);
  const d=cam,x=RX+px*-16,by=PY+3-a+d;
  c.translate(px*-16,0);
  if(d<300)layer(c,'saturnv-tower',towerArt,0,d);else at(c,0,d,0,1,()=>towerArt(c));
  c.save();c.translate(0,d);arms(c,t);
  // searchlights
  c.globalCompositeOperation='lighter';for(const[x0,x1]of[[620,955],[1330,1025],[760,1000]]){c.fillStyle=grad(c,x0,760,x1,300,['rgba(190,210,255,.17)','rgba(190,210,255,0)']);K.poly(c,[[x0-4,762],[x1-46,210],[x1+46,210],[x0+4,762]],c.fillStyle)}c.restore();
  const burn=step(t,2.2,3.4),below=by-d;
  // the vehicle
  at(c,RX,by,0,S,()=>{part('s1',stage1)(c);part('s2',stage2)(c);part('les',escape)(c)});
  if(burn>0){glow(c,RX,by+40,330,'#ff8a34',.6*burn);
    const len=lerp(70,400,step(t,3.4,7.5))*burn;
    for(const[k,w,l]of[[-22,38,.8],[22,38,.8],[0,88,1]])flame(c,RX+k,by-3,len*l,w*(.55+.45*burn),t+k,Math.PI/2,'#fff6da','#ff7b24');
    glow(c,RX,by+26,110,'#fff0c0',.9*burn)}
  // LOX boil-off before release
  emit(t,9,2.2,(i,u,n)=>{const h=[88,70,45][n%3];puff(c,RX-(n%3?27:18)-u*70,by-h*S+u*40+noise(n)*4,7+u*24,'#dfe2f2',.45*(1-u)*Math.min(1,u*5))},-10,4);
  // ice shaking off the tanks
  emit(t,55,1.5,(i,u,n)=>{const te=i/55,age=u*1.5,m=20+hash(n*1.7)*66,ix=RX+(hash(n*3.3)*2-1)*27+(hash(n*5)-.5)*40*age,iy=PY+3-altM(te)*S+d-m*S+240*age*age;
    if(iy<PY+d)K.poly(c,[[ix,iy-3],[ix+2+hash(n)*2,iy],[ix,iy+3],[ix-2,iy+1]],rgba('#eef4ff',.85*(1-u)))},2.3,6.4);
  c.save();c.translate(0,d);deck(c);c.restore();
  // exhaust deluge rolling out of the flame trench
  if(t>2.3)emit(t,30,4.6,(i,u,n)=>{const dir=n%2?1:-1,v=.4+hash(n*3)*.6,e=out(u),qx=RX+dir*(40+e*640*v)+noise(n)*30,qy=752+d+hash(n*7)*30-e*e*230*hash(n*11)*(.4+v*.6),r=26+e*125*v;
    if(qy-r<900)puff(c,qx,qy,r,mix('#ffc078',hash(n)>.5?'#b9a0ae':'#7d6e8e',clamp(u*2.6)),.75*(1-u)*Math.min(1,u*8))},2.3,9.5);
  if(burn>0)glow(c,RX,752+d,420,'#ff8a3c',.4*burn*Math.exp(-a/300));
  c.restore();
}

// ---------- first stage separation ----------
function staging(c,t,s){
  const{stars,sun,glow,flame,puff,emit,hash,noise,step,prog,at,grad,rgba,planet,circle,line,out,inn,TAU}=K,px=s.px,u=t-9.2;
  c.fillStyle=grad(c,0,0,0,900,['#02040d','#081230','#28407a']);c.fillRect(-100,-60,1800,1020);
  twinkle(c,t,18,240,700,.9,3);sun(c,330+px*-4,170,15,'#fff6e0',.8);
  // the Atlantic far below
  const ex=780+px*-10,ey=2620+u*5,R=1960;
  planet(c,ex,ey,R,'#1d4c86','#7ab8ff',g=>{for(let i=0;i<170;i++){const x=ex-1000+((hash(i*3)*2000-u*14+2000)%2000),y=ey-R+20+hash(i*7)*330;g.save();g.translate(x,y);g.rotate(noise(i)*.25);g.scale(1,.22);puff(g,0,0,18+hash(i*5)*80,'#ffffff',.2+.4*hash(i));g.restore()}});
  glow(c,330,ey-R+170,420,'#ff9a68',.28);
  const ang=.95+u*.012,off=out(prog(t,10.1,13)),sepd=Math.pow(prog(t,10.1,13.4),1.6),cx=930+px*-18+u*16,cy=340-u*8;
  const sh=(1-prog(t,9.8,10.2))*1.8;
  at(c,cx+noise(t*33)*sh,cy+noise(t*39)*sh,ang,5.5,()=>{
    c.translate(0,66); // pivot near the S-II
    const k=1/5.5;
    // spent first stage falls behind
    c.save();c.translate(-sepd*3,sepd*52);c.translate(0,-25);c.rotate(-sepd*.16);c.translate(0,25);
    const b1=1-step(t,9.85,10.15);
    if(b1>0){c.save();c.scale(k,k);flame(c,0,-14,430*b1,110,t,Math.PI/2,'#fff4d8','#ff7a2a');glow(c,0,30,150,'#ffd9a0',b1);c.restore()}
    part('s1',stage1)(c);
    // retro motors
    const rp=K.pulse(t,10.1,11,.15);if(rp>0){c.save();c.scale(k,k);for(const q of[-1,1])flame(c,q*32,-12*5.5,80*rp,14,t+q,-Math.PI/2+q*.5,'#fff','#ffb060');c.restore()}
    c.restore();
    // second stage lights five J-2s
    const j=step(t,10.7,11.2);
    if(j>0){c.save();c.translate(0,-47.5);c.scale(k,k);for(const q of[-16,0,16])flame(c,q,0,(230-Math.abs(q)*3)*j,34,t+q,Math.PI/2,'#ffffff','#8fb8ff',3);glow(c,0,12,120,'#bcd4ff',.8*j);c.restore()}
    c.save();if(t<10.1){}part('s2',stage2)(c);c.restore();
    const les=Math.pow(prog(t,11.9,13.4),2);
    c.save();c.translate(les*9,-les*46);c.translate(0,-105);c.rotate(les*.25);c.translate(0,105);part('les',escape)(c);
    if(t>11.9){c.save();c.translate(0,-108);c.scale(k,k);for(const q of[-1,1])flame(c,q*4,0,70*step(t,11.9,12.05)*(1-prog(t,12.6,13.3)),16,t+q,Math.PI/2+q*.35,'#fff','#ffa050');c.restore()}
    c.restore();
  });
  // separation debris and gas
  if(t>10.1)for(let i=0;i<60;i++){const age=t-10.1,a=hash(i)*TAU,v=20+hash(i*3)*120,sx=cx-Math.sin(ang)*-1*0,x=cx-Math.sin(ang)*100+Math.cos(a)*v*age-age*20,y=cy+Math.cos(ang)*100+Math.sin(a)*v*age*.6;
    c.fillStyle=rgba('#e8f0ff',Math.max(0,.9-age*.35)*(.5+.5*Math.sin(t*9+i)));c.fillRect(x,y,2,2)}
}

// ---------- the Eagle ----------
function moonArt(g){const{ridge,grad,hash,ellipse,rgba}=K;
  ridge(g,575,16,.006,2,grad(g,0,550,0,700,['#8d8a93','#4a4856']),.5);
  ridge(g,612,12,.004,8,grad(g,0,600,0,900,['#a7a29f','#6c6871','#24232f']),.3);
  for(let i=0;i<150;i++){const d=hash(i*2.1),y=628+d*d*290,x=hash(i*7.3)*1800-100,r=(3+hash(i*3)*hash(i*5)*60)*(.3+d),h=r*(.14+.14*d);
    ellipse(g,x,y,r,h,rgba('#cfc7bd',.34));ellipse(g,x+r*.06,y-h*.14,r*.86,h*.78,rgba('#2b2936',.55));ellipse(g,x-r*.1,y+h*.14,r*.66,h*.5,rgba('#b3aca6',.28))}
  for(let i=0;i<120;i++){const d=hash(i*9.1),y=640+d*270,x=hash(i*4.7)*1800-100,r=1+hash(i)*7*d*d;ellipse(g,x+r*.8,y+r*.25,r*1.4,r*.4,'rgba(12,12,22,.55)');ellipse(g,x,y,r,r*.62,'#8d8886');ellipse(g,x-r*.25,y-r*.2,r*.55,r*.3,'#d4cdc2')}
}
function lander(g){const{poly,line,grad,circle,ellipse,hash,rgba,rrect}=K;
  const foil=(pts)=>{poly(g,pts,grad(g,-90,-130,90,-60,['#ffe09a','#c58a32','#6e4520']));g.save();g.beginPath();pts.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.clip();
    for(let i=0;i<130;i++){const x=hash(i*3)*200-100,y=-135+hash(i*7)*75;poly(g,[[x,y],[x+6+hash(i)*14,y+hash(i*2)*8-4],[x+hash(i*5)*10,y+7+hash(i*4)*9]],rgba(hash(i*9)>.55?'#ffeab0':'#5c3614',.3))}g.restore()};
  const leg=(x0,y0,x1,y1,w)=>{line(g,x0,y0,x1,y1,'#9a7434',w);line(g,x0-1.5,y0-1,x1-1.5,y1-1,'#f3d186',w*.3)};
  // rear and side legs
  leg(-20,-118,-50,-22,5);ellipse(g,-50,-20,15,4,'#8d8070');
  for(const k of[-1,1]){line(g,k*66,-74,k*133,-26,'#b9b4ac',3.5);line(g,k*40,-66,k*140,-18,'#8a857f',2.5);leg(k*78,-124,k*148,-4,9);ellipse(g,k*150,-2,24,6.5,k<0?'#d8c9a8':'#94846a');line(g,k*150,3,k*156,22,'#c9c4bc',1.2)}
  poly(g,[[-18,-64],[18,-64],[30,-36],[-30,-36]],grad(g,-30,0,30,0,['#8d8a90','#4a4750','#15141c']));
  foil([[-92,-126],[-58,-134],[58,-134],[92,-126],[84,-66],[50,-58],[-50,-58],[-84,-66]]);
  poly(g,[[-50,-134],[-50,-58],[-84,-66],[-92,-126]],'rgba(255,225,160,.14)');poly(g,[[50,-134],[50,-58],[84,-66],[92,-126]],'rgba(20,10,30,.38)');
  line(g,-92,-126,92,-126,'#d8d3c6',3);rrect(g,56,-112,22,30,3,'#17161c');rrect(g,-80,-108,18,22,3,'#2a2420');
  g.fillStyle='#e8e4dc';g.fillRect(-42,-104,17,11);g.fillStyle='#b3262c';for(let i=0;i<4;i++)g.fillRect(-42,-104+i*3,17,1.5);g.fillStyle='#24366b';g.fillRect(-42,-104,8,6);
  // front leg, porch and ladder
  line(g,-10,-122,-10,-24,'#c9c3b8',2.5);line(g,14,-122,14,-24,'#c9c3b8',2.5);for(let y=-110;y<-26;y+=12)line(g,-10,y,14,y,'#e4ddd0',2);
  rrect(g,-20,-135,44,9,2,'#bdb6aa');for(const x of[-20,23]){line(g,x,-134,x+2,-154,'#d8d2c6',1.5)}line(g,-20,-154,-6,-156,'#d8d2c6',1.5);
  leg(2,-60,2,8,7);ellipse(g,2,10,24,7,'#b7a888');
  // ascent stage
  const metal=grad(g,-90,-260,90,-140,['#e9e6e0','#9b99a0','#41404c']);
  ellipse(g,66,-180,30,36,grad(g,40,-210,94,-150,['#b9b7bc','#33323e']));
  poly(g,[[-88,-168],[-70,-214],[-52,-214],[-52,-136],[-80,-140]],grad(g,-88,-214,-52,-140,['#d9d6d0','#77757f']));
  poly(g,[[-60,-136],[-60,-206],[-38,-244],[36,-244],[58,-206],[58,-136]],metal);
  poly(g,[[-48,-222],[-12,-216],[-20,-188],[-47,-198]],'#111626');poly(g,[[48,-222],[12,-216],[20,-188],[47,-198]],'#0b0f1c');
  line(g,-46,-219,-16,-214,'#8fb4e8',1.5);line(g,15,-214,40,-218,'#6a8cc0',1);
  rrect(g,-15,-180,30,38,4,'#6e6c74');rrect(g,-11,-176,22,30,3,'#8f8d94');circle(g,6,-160,2,'#2a2a33');
  poly(g,[[-38,-244],[36,-244],[30,-252],[-30,-252]],'#2c2b34');poly(g,[[-16,-252],[16,-252],[12,-264],[-12,-264]],grad(g,-16,0,16,0,['#cfccc6','#55545e']));
  for(const[a,b,d,e]of[[-60,-206,58,-206],[-38,-244,-60,-206],[36,-244,58,-206],[-28,-244,-34,-216],[26,-244,34,-216]])line(g,a,b,d,e,'rgba(30,30,45,.55)',1.2);
  for(const k of[-1,1]){const x=k*92,y=-200;line(g,k*60,-192,x,y,'#8c8a92',4);rrect(g,x-6,y-7,12,14,2,k<0?'#d8d4cc':'#6b6973');for(const[dx,dy]of[[0,-1],[0,1],[k,0]]){poly(g,[[x+dx*7-dy*2,y+dy*8-dx*2],[x+dx*17-dy*6,y+dy*19-dx*6],[x+dx*17+dy*6,y+dy*19+dx*6],[x+dx*7+dy*2,y+dy*8+dx*2]],'#38363f')}}
  line(g,30,-246,62,-268,'#bbb8b2',2);ellipse(g,68,-272,17,13,grad(g,52,-285,85,-260,['#f4f1ea','#77757f']),.5);circle(g,68,-272,2.5,'#2a2a33');
  line(g,-30,-248,-46,-282,'#cfccc4',1.5);ellipse(g,-47,-284,8,3,'#cfccc4',.4);line(g,-58,-212,-82,-246,'#a9a6a0',1);line(g,-82,-246,-92,-240,'#a9a6a0',3);
}
function moon(c,t,s){
  const{stars,planet,layer,glow,puff,emit,hash,noise,step,prog,at,rgba,out,lerp,ellipse,line,io,TAU}=K,px=s.px,u=t-12.6;
  c.fillStyle='#01020a';c.fillRect(-100,-60,1800,1020);glow(c,900,640,900,'#232a55',.5);
  twinkle(c,t,18,260,600,.75,21);
  planet(c,520+px*-4,210,66,'#2b6ac0','#8fc4ff',g=>{const x=520+px*-4;for(let i=0;i<16;i++)ellipse(g,x+(hash(i)*2-1)*60,210+(hash(i*3)*2-1)*60,8+hash(i*5)*26,3+hash(i)*7,rgba(i%4?'#ffffff':'#7a8a52',.7),.4)});
  layer(c,'saturnv-moon',moonArt,px*-14,0);
  const d=prog(t,12.4,15.6),e=out(d),x=lerp(1250,1030,e)+px*-24,y=lerp(120,715,io(d*.82+.09*step(t,12.4,15.6)*2)),land=step(t,15.45,15.6),
    tilt=-.2*(1-step(t,12.8,15))+.006*noise(t*3)*(1-land),sz=lerp(1.12,1.5,e),thr=1-step(t,15.5,15.75);
  const h=Math.max(0,718-y),near=Math.max(0,1-h/300);
  ellipse(c,x+60+h*.5,724,170*sz*(.5+near*.5),15,rgba('#08080f',.3+.45*near));
  // regolith blown out in flat sheets
  if(near>0)emit(t,110,.8,(i,v,n)=>{const dir=n%2?1:-1,q=.4+hash(n*3)*.6,qx=x+dir*(30+v*520*q),qy=728-v*46*hash(n*7)+hash(n*9)*22;
    at(c,qx,qy,0,[1,.3],()=>puff(c,0,0,18+v*80,'#c9bfb2',.55*(1-v)*near))},12.6,15.55);
  at(c,x,y,tilt,sz,()=>{if(thr>0){glow(c,0,-20,90,'#ffd2a0',.55*thr*(.85+.15*noise(t*29)));K.flame(c,0,-36,70*thr,38,t,Math.PI/2,'#ffe9c8','#b98a9c')}
    const v=K.sprite('saturnv-lm'+K.q,Math.ceil(380*K.q*1.6),Math.ceil(330*K.q*1.6),g=>{g.scale(K.q*1.6,K.q*1.6);g.translate(190,300);lander(g)});c.drawImage(v,-190,-300,380,330)});
}

// offscreen copy so a whole shot can dissolve cleanly
function over(c,a,fn){if(a<=0)return;if(a>=1)return fn(c);const k=K.q,v=K.sprite('saturnv-fx'+k,Math.ceil(1800*k),Math.ceil(1020*k),()=>{}),g=v.getContext('2d');
  g.setTransform(k,0,0,k,100*k,60*k);g.globalAlpha=1;g.globalCompositeOperation='source-over';g.lineCap='round';g.lineJoin='round';g.save();fn(g);g.restore();
  c.globalAlpha=a;c.drawImage(v,-100,-60,1800,1020);c.globalAlpha=1}

K.scene('saturnv',{loop:18,poster:6.4,draw(c,t,s){
  const{step}=K;
  if(t<9.9)pad(c,t,s);
  if(t>=9&&t<13.4)over(c,step(t,9,9.9),g=>staging(g,t,s));
  if(t>=12.6)over(c,step(t,12.6,13.4),g=>moon(g,t,s));
  if(t>16.7)over(c,step(t,16.7,18),g=>pad(g,t-18,s));
}});
})();
