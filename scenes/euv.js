// ASML EUV lithography: tin droplets, two laser hits, collector, mirrors, reticle, wafer.
(()=>{
const LOOP=12, P=.75;                       // one droplet (and one soft flash) every 0.75 s
const PL=[455,370], IF=[708,305];           // plasma (first focus) and intermediate focus
// the light path after the intermediate focus, with beam half-width at each point
const PATH=[PL,IF,[868,452],[778,212],[1012,130],[1056,432],[944,288],[1318,388],[1300,208],[1138,486],[1198,248],[1192,648]];
const WID=[10,4,34,28,30,21,17,23,19,14,30,2];
const LEN=[0];for(let i=1;i<PATH.length;i++)LEN[i]=LEN[i-1]+Math.hypot(PATH[i][0]-PATH[i-1][0],PATH[i][1]-PATH[i-1][1]);
const at_=d=>{let i=1;while(i<PATH.length-1&&d>LEN[i])i++;const u=K.clamp((d-LEN[i-1])/(LEN[i]-LEN[i-1]));return[K.lerp(PATH[i-1][0],PATH[i][0],u),K.lerp(PATH[i-1][1],PATH[i][1],u),K.lerp(WID[i-1],WID[i],u)]};
// collector: ellipsoidal dish, concave face towards the plasma, hole in the middle for the laser
const colX=y=>292+Math.pow((y-370)/182,2)*92;
const DIES=[];for(let r=0;r<4;r++){const n=[3,5,5,3][r];for(let i=0;i<n;i++){const j=r%2?n-1-i:i;DIES.push([(j-(n-1)/2)*50,(r-1.5)*23])}}

function mirror(c,i,size){ // mirror at PATH[i], turned so it really reflects in -> out
  const{grad,rgba,at}=K,[x,y]=PATH[i],a=PATH[i-1],b=PATH[i+1];
  const u=(p)=>{const dx=p[0]-x,dy=p[1]-y,l=Math.hypot(dx,dy);return[dx/l,dy/l]};
  const A=u(a),B=u(b),n=Math.atan2(A[1]+B[1],A[0]+B[0]);
  at(c,x,y,n,1,()=>{ // +x is the reflecting side
    c.fillStyle=grad(c,-44,0,-16,0,['#1c1a36','#4a4670']);c.fillRect(-42,-7,26,14);K.rrect(c,-50,-16,12,32,3,'#2b2850');
    c.beginPath();c.moveTo(6,-size);c.quadraticCurveTo(-8,0,6,size);c.lineTo(-18,size*.92);c.quadraticCurveTo(-27,0,-18,-size*.92);c.closePath();
    c.fillStyle=grad(c,0,-size,0,size,['#dfe6ff','#777fb4','#31305a','#5d5a92']);c.fill();
    c.beginPath();c.moveTo(6,-size);c.quadraticCurveTo(-8,0,6,size);c.strokeStyle=grad(c,0,-size,0,size,['#ffffff','#b9a4ff','#8fe6ff','#f0d8ff']);c.lineWidth=3.5;c.stroke();
    c.strokeStyle=rgba('#ffffff',.25);c.lineWidth=1;c.beginPath();c.moveTo(-18,-size*.9);c.quadraticCurveTo(-26,0,-18,size*.9);c.stroke();
  });
}
function bolts(g,x0,y0,x1,y1,n){for(let i=0;i<=n;i++){const x=K.lerp(x0,x1,i/n),y=K.lerp(y0,y1,i/n);K.circle(g,x,y,3,'#0d0b20');K.circle(g,x-.8,y-.8,1.6,'#8f88c4')}}

function back(g,s){
  const{grad,rgrad,rgba,line,rrect,circle,ellipse,hash}=K;
  K.sky(g,s,[[0,s.sky[0]],[.55,s.sky[1]],[1,'#171035']]);
  // cleanroom behind: ceiling filter panels, far tool cabinets, floor
  for(let i=-1;i<14;i++){const x=i*134-30;rrect(g,x,-20,112,44,6,rgba('#b9a8ff',.16));rrect(g,x+8,-10,96,24,4,rgba('#e8dcff',.14))}
  for(let i=0;i<13;i++){const x=i*142-90,h=330+hash(i)*250;rrect(g,x,780-h,118,h,8,rgba('#0e0a28',.55));line(g,x+6,784-h,x+112,784-h,rgba('#a98cff',.25),2);for(let k=0;k<3;k++)rrect(g,x+18,800-h+k*30,38,6,3,rgba(k==1?'#7ff0e0':'#c8b0ff',.3))}
  g.fillStyle=grad(g,0,752,0,960,['#2a1d55','#07061a']);g.fillRect(-100,752,1800,210);
  for(let i=-8;i<=8;i++)line(g,800+i*110,752,800+i*260,960,rgba('#9a7cff',.1),1.5);
  // the machine: white panelled shell cut open
  const shell=()=>{g.beginPath();g.moveTo(186,108);g.quadraticCurveTo(190,66,240,62);g.lineTo(690,62);g.lineTo(730,40);g.lineTo(1330,40);g.quadraticCurveTo(1420,44,1432,130);g.lineTo(1450,752);g.lineTo(174,752);g.closePath()};
  shell();g.fillStyle=grad(g,180,40,1450,750,[[0,'#e9e6fb'],[.3,'#9a92c4'],[.65,'#56507f'],[1,'#2c2850']]);g.fill();
  g.save();g.translate(810,400);g.scale(.962,.945);g.translate(-810,-400);shell();g.fillStyle=grad(g,0,60,0,750,['#1b1642','#100c2c','#0a0820']);g.fill();g.strokeStyle='#05040f';g.lineWidth=5;g.stroke();g.restore();
  bolts(g,240,73,680,73,14);bolts(g,745,52,1320,52,18);bolts(g,190,130,181,730,14);bolts(g,1423,140,1439,730,14);
  // source vessel: thick steel chamber narrowing to the intermediate focus
  const vessel=()=>{g.beginPath();g.moveTo(262,128);g.lineTo(540,128);g.bezierCurveTo(620,150,668,262,710,288);g.lineTo(710,322);g.bezierCurveTo(668,360,620,540,540,566);g.lineTo(262,566);g.quadraticCurveTo(232,560,232,530);g.lineTo(232,164);g.quadraticCurveTo(232,132,262,128);g.closePath()};
  vessel();g.fillStyle=rgrad(g,455,370,300,['#2c1c66','#171040','#0b0823']);g.fill();
  g.lineWidth=17;g.strokeStyle=grad(g,230,120,680,580,['#d8d4f2','#6f689c','#332e5c','#7d74ae']);g.stroke();
  g.lineWidth=2;g.strokeStyle=rgba('#fff',.35);g.stroke();
  bolts(g,270,128,525,128,7);bolts(g,270,566,525,566,7);bolts(g,232,180,232,330,4);bolts(g,232,420,232,520,3);
  // reticle stage rail, projection optics frame, wafer stage base
  rrect(g,862,76,330,24,5,grad(g,0,76,0,100,['#9d96c8','#38325f']));for(let i=0;i<16;i++)rrect(g,872+i*20,81,11,7,2,'#1a1538');
  g.beginPath();g.roundRect(902,168,462,372,26);g.fillStyle=rgba('#2a2260',.38);g.fill();g.lineWidth=9;g.strokeStyle=grad(g,900,160,1360,540,['#8d86bc','#3d3768','#5c5590']);g.stroke();
  bolts(g,930,168,1340,168,10);bolts(g,1364,200,1364,510,7);
  rrect(g,962,700,466,42,8,grad(g,0,700,0,742,['#8a83b6','#2d2852']));for(let i=0;i<22;i++)rrect(g,978+i*20,712,10,18,3,i%2?'#1b1739':'#3f3970');
  // pipes and cable runs
  for(const[pts,w,col]of[[[[232,600],[232,585],[560,585],[640,640],[900,646]],11,'#4a4380'],[[[232,620],[540,620],[620,690],[900,690]],6,'#6b5aa8'],[[[720,100],[760,110],[860,88]],9,'#514a86'],[[[1366,250],[1405,260],[1405,640],[1428,660]],10,'#4a4380']]){g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.strokeStyle=col;g.lineWidth=w;g.globalAlpha=.65;g.stroke();g.strokeStyle='#d8d0ff';g.globalAlpha=.18;g.lineWidth=2;g.stroke();g.globalAlpha=1}
}

K.scene('euv',{loop:LOOP,poster:6.2,draw(c,t,s){
  const{TAU,clamp,lerp,prog,step,grad,rgrad,rgba,at,line,poly,circle,ellipse,rrect,glow,hash,noise,io}=K;
  K.layer(c,'euv-back',g=>back(g,s),s.px*-7);
  // time since the latest main pulse, and a soft flash envelope that never goes dark
  const since=((t%P)+P)%P, env=a=>a<.09?io(a/.09):Math.exp(-(a-.09)*5.2), flash=env(since);

  // ---- light ----
  c.save();c.globalCompositeOperation='lighter';
  // plasma -> collector -> intermediate focus
  for(const side of[[190,330],[410,550]]){
    const n=6,y=i=>lerp(side[0],side[1],i/n);
    c.beginPath();c.moveTo(PL[0],PL[1]);for(let i=0;i<=n;i++)c.lineTo(colX(y(i))+16,y(i));c.closePath();
    c.fillStyle=rgrad(c,PL[0],PL[1],210,[rgba('#d9b8ff',.3+.12*flash),rgba('#8a52ff',.13),rgba('#7a3cff',.05)]);c.fill();
    c.beginPath();c.moveTo(IF[0],IF[1]);for(let i=0;i<=n;i++)c.lineTo(colX(y(i))+16,y(i));c.closePath();
    c.fillStyle=grad(c,colX(side[0]),0,IF[0],0,[rgba('#8a4cff',.1),rgba('#9a5cff',.17),rgba('#e2c8ff',.5)]);c.fill();
    for(let i=0;i<=n;i+=2){line(c,PL[0],PL[1],colX(y(i))+16,y(i),rgba('#a47cff',.2),1.2);line(c,colX(y(i))+16,y(i),IF[0],IF[1],rgba('#c9a6ff',.42),1.4)}
  }
  // ribbons between the mirrors
  for(let i=2;i<PATH.length;i++){const a=PATH[i-1],b=PATH[i],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy),nx=-dy/l,ny=dx/l,w0=WID[i-1],w1=WID[i];
    const dim=1.12-i*.035; // a little light is lost at every mirror
    for(const[k,al]of[[1.25,.1],[.8,.17*dim],[.28,.55*dim]])poly(c,[[a[0]+nx*w0*k,a[1]+ny*w0*k],[b[0]+nx*w1*k,b[1]+ny*w1*k],[b[0]-nx*w1*k,b[1]-ny*w1*k],[a[0]-nx*w0*k,a[1]-ny*w0*k]],rgba(k<.5?'#c9a2ff':'#7c42ff',al));
    for(const k of[-1,1])line(c,a[0]+nx*w0*k,a[1]+ny*w0*k,b[0]+nx*w1*k,b[1]+ny*w1*k,rgba('#b48cff',.35),1)}
  // bright packets: one per flash, travelling the whole path to the wafer
  const SPEED=1250,total=LEN[LEN.length-1];
  for(let k=0;k<4;k++){const d=(since+k*P)*SPEED;
    if(d>total+90)continue;
    for(let j=0;j<14;j++){const dd=d-j*9;if(dd<40||dd>total)continue;const[x,y,w]=at_(dd),f=1-j/14;glow(c,x,y,14+w*.8*f,'#d9bcff',.42*f*f);if(j<9)circle(c,x,y,1.5+4.2*f,rgba('#ffffff',.9*f))}}
  c.restore();

  // ---- collector mirror ----
  for(const[y0,y1]of[[188,350],[390,552]]){
    c.beginPath();for(let y=y0;y<=y1;y+=9)c.lineTo(colX(y)+18,y);c.lineTo(colX(y1)+18,y1);for(let y=y1;y>=y0;y-=9)c.lineTo(colX(y)-22,y);c.lineTo(colX(y0)-22,y0);c.closePath();
    c.fillStyle=grad(c,270,y0,390,y1,['#d7d2f4','#6d6799','#2c2852','#6b64a0']);c.fill();
    c.beginPath();for(let y=y0;y<=y1;y+=6)c.lineTo(colX(y)+18,y);c.lineTo(colX(y1)+18,y1);c.strokeStyle=grad(c,0,188,0,552,['#f7ecff','#a77cff','#ffffff','#8fd8ff','#e8d4ff']);c.lineWidth=5;c.stroke();
    for(let k=1;k<5;k++){const y=lerp(y0,y1,k/5);line(c,colX(y)-20,y,colX(y)+12,y,rgba('#0c0920',.45),1.5)}
  }
  for(const y of[208,532])rrect(c,240,y-9,colX(y)-258,18,4,'#48427a');

  // ---- CO2 laser: from the left, through the hole in the collector ----
  const toNext=P-since;                    // pre-pulse is 0.27 s ahead of the main pulse
  const pre=Math.exp(-Math.pow((toNext-.27)/.075,2)), main=Math.max(Math.exp(-Math.pow((toNext-.02)/.11,2)),Math.exp(-Math.pow((since+.02)/.11,2)));
  rrect(c,188,344,84,52,8,grad(c,0,344,0,396,['#c9c3ea','#4b4578','#2a2550']));rrect(c,268,354,22,32,4,'#6a63a0');
  for(let i=0;i<4;i++)line(c,202+i*16,350,202+i*16,390,rgba('#0b0820',.5),3);
  circle(c,281,370,7,'#ff7a5a');
  c.save();c.globalCompositeOperation='lighter';
  line(c,284,370,PL[0]-6,370,rgba('#ff5a48',.22),2);
  const beam=(a,w)=>{if(a<.02)return;line(c,284,370,PL[0]-4,370,rgba('#ff3c30',.35*a),w*2.6);line(c,284,370,PL[0]-4,370,rgba('#ff7a48',.8*a),w);line(c,284,370,PL[0]-4,370,rgba('#ffe4c0',.9*a),w*.3)};
  beam(pre,4);beam(main,11);
  c.restore();glow(c,PL[0]-4,370,26,'#ff6040',.7*pre);

  // ---- tin droplets ----
  // generator above, catcher below
  poly(c,[[428,112],[482,112],[476,160],[464,180],[446,180],[434,160]],grad(c,428,0,482,0,['#e4e0fa','#8a84b4','#302b58']));rrect(c,420,96,70,22,6,grad(c,0,96,0,118,['#aaa3d4','#4a447a']));
  rrect(c,449,178,12,10,2,'#c8c2ea');
  poly(c,[[426,524],[484,524],[470,558],[440,558]],grad(c,426,0,484,0,['#aaa4d0','#3d376a','#232045']));ellipse(c,455,524,29,7,'#0a0818');ellipse(c,455,524,29,7,rgba('#8a5cff',.2));
  const V=82/P; // px per second, slowed down a great deal for the eye
  for(let k=-3;k<=3;k++){
    const rel=since-k*P;               // seconds since this droplet's main pulse
    const y=370+rel*V;if(y<186||y>522)continue;
    if(rel>-.02&&rel<2){ // already vaporised: fading ions and debris
      if(rel<.55){const u=rel/.55;c.save();c.globalCompositeOperation='lighter';for(let i=0;i<16;i++){const a=hash(i*3.7)*TAU,r=10+u*(30+hash(i)*44);circle(c,PL[0]+Math.cos(a)*r,370+Math.sin(a)*r*1.15+u*u*14,1.8*(1-u),rgba(i%3?'#d8b8ff':'#9fe8ff',.8*(1-u)))}
        c.strokeStyle=rgba('#c8a4ff',.3*(1-u));c.lineWidth=2;c.beginPath();c.ellipse(PL[0],370,8+u*46,12+u*58,0,0,TAU);c.stroke();c.restore()}
      continue}
    const flat=step(rel,-.27,-.08);      // pre-pulse flattens the drop into a pancake
    at(c,455+flat*2,y,0,1,()=>{const rx=lerp(11,4.5,flat),ry=lerp(12.5,28,flat);
      glow(c,0,0,30,'#a870ff',.35);
      ellipse(c,0,0,rx,ry,grad(c,-rx,-ry,rx,ry,['#ffffff','#b8bcd8','#585a86','#c9a8ff']));
      circle(c,-rx*.35,-ry*.4,Math.min(rx,3)*.55,'#fff')});
  }
  // ---- plasma ----
  glow(c,PL[0],370,150,'#8c4cff',.48+.24*flash);glow(c,PL[0],370,70,'#c99bff',.55+.4*flash);glow(c,PL[0],370,22,'#ffffff',.35+.65*flash);
  c.save();c.globalCompositeOperation='lighter';
  for(let i=0;i<10;i++){const a=i*TAU/10+t*TAU/LOOP,r=(18+30*hash(i))*(.4+flash*.8);line(c,PL[0]+Math.cos(a)*7,370+Math.sin(a)*7,PL[0]+Math.cos(a)*r,370+Math.sin(a)*r,rgba('#e6d4ff',.45*flash),1.6)}
  c.restore();circle(c,PL[0],370,4+4*flash,rgba('#ffffff',.55+.45*flash));
  glow(c,colX(260)+20,265,70,'#b080ff',.14+.14*flash);glow(c,colX(475)+20,475,70,'#b080ff',.14+.14*flash);

  // intermediate focus aperture
  for(const k of[-1,1]){poly(c,[[698,305+k*7],[720,305+k*7],[724,305+k*40],[694,305+k*40]],grad(c,694,0,724,0,['#c8c2ec','#4d4780']))}
  glow(c,IF[0],IF[1],46,'#c49cff',.55+.25*env((since+P-LEN[1]/SPEED)%P));circle(c,IF[0],IF[1],4,'#fff');

  // ---- mirrors ----
  mirror(c,2,52);mirror(c,3,44);for(let i=5;i<=10;i++)mirror(c,i,[38,30,42,34,27,44][i-5]);
  // each mirror catches the passing packet
  for(const i of[2,3,4,5,6,7,8,9,10]){const a=((t-LEN[i]/SPEED)%P+P)%P,f=env(a);glow(c,PATH[i][0],PATH[i][1],48,'#d2b4ff',.2+.3*f)}

  // ---- reticle: reflective mask, face down, scanning ----
  const nD=DIES.length,T0=.3,per=.6,exposing=t>T0&&t<T0+nD*per;
  const scan=Math.sin((t-T0)/per*Math.PI)*(exposing?1:0);
  const rx=1012+scan*30;
  rrect(c,rx-100,96,200,18,4,grad(c,0,98,0,114,['#bdb6e2','#575092']));
  rrect(c,rx-84,113,168,17,2,grad(c,rx-84,0,rx+84,0,['#3a3566','#8d86c0','#302c58']));
  for(let i=0;i<40;i++){const x=rx-78+i*3.95,w=1+hash(i)*2.6;c.fillStyle=rgba(i%5?'#9ff0e0':'#ffd8a0',.8);c.fillRect(x,126-hash(i+3)*7,w,3+hash(i+3)*7)}
  line(c,rx-84,131,rx+84,131,'#eadcff',2);glow(c,1012,132,54,'#cfb0ff',.5);

  // ---- wafer on its scanning stage ----
  let die=clamp(Math.floor((t-T0)/per),0,nD-1),u=clamp((t-T0)/per-die);
  const target=i=>DIES[i];
  let off;if(t<T0+nD*per){const a=target(die),b=target(Math.max(die-1,0)),m=io(clamp(u/.3));off=[lerp(b[0],a[0],m)+Math.sin((u-.5)*Math.PI)*6*(die%2?-1:1),lerp(b[1],a[1],m)]}
  else{const m=io(prog(t,T0+nD*per,LOOP)),a=target(nD-1),b=target(0);off=[lerp(a[0],b[0],m),lerp(a[1],b[1],m)]}
  if(t<T0)off=target(0);
  const wx=1192-off[0],wy=648-off[1];
  rrect(c,wx-178,wy+38,356,24,8,grad(c,0,wy+38,0,wy+62,['#cfc9ee','#514b86','#262247']));
  rrect(c,wx-120,wy+58,240,700-wy-58+6,4,'#28234c');
  ellipse(c,wx,wy+12,164,66,'#171333');ellipse(c,wx,wy+6,160,63,'#6a639c');
  c.save();c.beginPath();c.ellipse(wx,wy,156,60,0,0,TAU);c.fillStyle=grad(c,wx-156,wy-60,wx+156,wy+60,['#8e86c8','#3b3a72','#2a5a7a','#6a3f86','#2a2452']);c.fill();c.clip();
  for(let x=-175;x<=175;x+=50)line(c,wx+x,wy-64,wx+x,wy+64,rgba('#cfc6ff',.2),1);
  for(let y=-69;y<=69;y+=23)line(c,wx-160,wy+y,wx+160,wy+y,rgba('#cfc6ff',.2),1);
  const fade=1-step(t,LOOP-1.4,LOOP-.15);
  DIES.forEach(([x,y],i)=>{const p=prog(t,T0+i*per+.18,T0+i*per+per)*fade,a=t<T0+i*per+.18?0:fade;if(a<=0)return;
    const X=wx+x-23,Y=wy+y-10,hue=['#56f0d8','#7aa8ff','#c87cff','#ff8ad0','#ffd27a'],H=hue[(i+Math.floor(x/50+9))%5],w=46*prog(t,T0+i*per+.18,T0+i*per+per*.95);
    c.globalAlpha=a;c.fillStyle=grad(c,X,Y,X+46,Y+20,[rgba(H,.9),rgba(hue[(i+2)%5],.65),rgba(H,.45)]);c.fillRect(X,Y,w,20);
    for(let k=0;k<7;k++){c.fillStyle=rgba('#120d30',.5);c.fillRect(X+2+k*6.4,Y+3+hash(i+k)*5,Math.min(3,Math.max(0,w-2-k*6.4)),6+hash(i*3+k)*8)}c.globalAlpha=1});
  c.restore();
  c.strokeStyle=rgba('#f2eaff',.6);c.lineWidth=1.5;c.beginPath();c.ellipse(wx,wy,156,60,0,Math.PI*.95,Math.PI*1.75);c.stroke();
  // exposure slit
  const lit=exposing?1:.4;rrect(c,1168,645,48,6,3,rgba('#ffffff',.85*lit));glow(c,1192,648,66,'#c090ff',.6*lit+.15*env((t-total/SPEED+P*9)%P));

  // ---- tiny engineers in clean suits, for scale ----
  for(const[x,y,sc,ph]of[[1488,790,1,0],[1540,782,.9,2]]){at(c,x+s.px*-18,y,0,sc,()=>{const b=Math.sin(t*TAU/LOOP*2+ph)*1.5;
    ellipse(c,0,2,30,6,rgba('#05040f',.5));for(const k of[-1,1])line(c,k*7,0,k*6,-34,'#b9b4dc',10);
    rrect(c,-15,-78+b,30,50,12,grad(c,-15,0,15,0,['#f4f0ff','#8c85bc']));circle(c,0,-90+b,13,'#e8e4fc');rrect(c,-10,-95+b,14,9,4,'#3a2c60');line(c,-13,-68+b,-27,-52+b+b,'#cfc9ee',8)})}
  // drifting clean-room light on the floor under the source
  glow(c,455,752,260,'#7a40ff',.14+.05*flash);glow(c,1192,752,200,'#9a60ff',.16);
}});
})();
