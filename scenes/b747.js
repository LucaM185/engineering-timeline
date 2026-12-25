// Boeing 747-100 prototype: take-off at sunset.
K.scene('b747',{loop:16,poster:9,draw(c,t,s){
  const {TAU,clamp,lerp,prog,step,pulse,at,line,poly,circle,ellipse,rgba,grad,rgrad,noise,hash,glow,puff}=K;
  const L=s.loop,px=s.px;
  K.sky(c,s); K.sun(c,1230+px*-4,470,40,'#fff0c4');
  // long soft sunset streaks, drifting a whole cycle per loop
  for(let i=0;i<14;i++){const y=130+hash(i)*330,w=260+hash(i+3)*420,x=((hash(i+7)*2800+t/L*2800*(i%3?0:1))%2800)-600+px*-8;
    at(c,x,y,0,[w/2,7+hash(i+2)*13],()=>{c.fillStyle=rgrad(c,0,0,1,[[0,rgba(i%2?'#ffd9b0':'#8a6a94',.3)],[.55,rgba(i%2?'#ffd9b0':'#8a6a94',.14)],[1,rgba('#ffc8a0',0)]]);circle(c,0,0,1,c.fillStyle)})}
  K.cloud(c,330+px*-16,240,420,3,'#ffd2b4','#6d5a88',.7);K.cloud(c,1420+px*-20,190,360,8,'#ffdcb8','#7a628c',.7);
  // far hills, terminal, tower and the older airliners
  K.layer(c,'b747-far',g=>{
    K.ridge(g,566,18,.005,4,'#8d6680'); K.ridge(g,590,8,.008,9,'#70506a');
    g.fillStyle=grad(g,0,594,0,660,['#6a4a60','#4d384c']);g.fillRect(-100,594,1800,380);
    // control tower
    poly(g,[[196,600],[204,478],[216,478],[224,600]],grad(g,196,0,224,0,['#4a3448','#c28a80']));
    poly(g,[[186,478],[192,456],[228,456],[234,478]],'#3b2a40');for(let i=0;i<5;i++)g.fillStyle='#ffd18a',g.fillRect(193+i*7.4,461,5,11);
    line(g,210,456,210,430,'#3b2a40',2);
    // terminal with a row of lit windows
    g.fillStyle=grad(g,0,556,0,600,['#a87580','#4e374c']);g.fillRect(250,562,330,40);g.fillStyle='#d39a88';g.fillRect(250,560,330,4);
    g.fillRect(300,546,90,14);for(let i=0;i<30;i++){g.fillStyle=hash(i)>.25?'#ffc97a':'#6d4c5c';g.fillRect(256+i*10.8,574,7,9)}
    // parked propliners (triple tail) and early jets
    const old=(x,y,k,prop)=>at(g,x,y,0,k,()=>{const col=grad(g,0,-14,0,8,['#ffd9bc','#8f6a80']);
      g.beginPath();g.moveTo(62,0);g.quadraticCurveTo(58,-9,40,-9);g.lineTo(-38,-7);g.lineTo(-62,-3);g.lineTo(-34,5);g.lineTo(42,6);g.quadraticCurveTo(60,5,62,0);g.fillStyle=col;g.fill();
      if(prop){poly(g,[[-48,-6],[-60,-27],[-52,-27],[-40,-7]],col);for(const q of[-48,-57])ellipse(g,q,-18,3,11,'#b88a90')}else poly(g,[[-40,-7],[-62,-34],[-52,-34],[-24,-7]],col);
      poly(g,[[12,1],[-20,16],[-30,16],[-12,1]],'#a47b8c');
      for(const q of[2,-12]){g.fillStyle='#e0ac9a';g.beginPath();g.roundRect(q-4,6-q*.45,18,6,3);g.fill()}
      for(let i=0;i<12;i++){g.fillStyle='#4d384c';g.fillRect(-30+i*6,-4,2.5,2.5)}
      line(g,30,6,30,15,'#32232f',2);line(g,-8,8,-8,15,'#32232f',2.5);circle(g,30,15,2.5,'#32232f');circle(g,-8,15,3,'#32232f')});
    old(660,597,1,1);old(806,603,1.12,0);old(1500,598,.95,1);
  },px*-10);
  // apron, grass and runway
  K.layer(c,'b747-ground',g=>{
    g.fillStyle=grad(g,0,622,0,660,['#7a5260','#553c4c']);g.fillRect(-100,622,1800,40);
    g.fillStyle=grad(g,0,650,0,745,['#8a6670','#3c2d42','#2e2338']);g.fillRect(-100,648,1800,100);
    line(g,-100,650,1700,650,rgba('#ffcf9a',.55),2);line(g,-100,744,1700,744,rgba('#ffcf9a',.3),2);
    g.fillStyle=grad(g,0,746,0,900,['#4a3440','#1c1424']);g.fillRect(-100,746,1800,220);
    for(let i=0;i<420;i++){const x=hash(i*3)*1800-100,y=752+hash(i)*150;line(g,x,y,x+hash(i*5)*6-3,y-4-hash(i*2)*9,rgba(i%3?'#b07a60':'#1a1020',.35),1.4)}
    for(let i=0;i<90;i++){const x=hash(i*9)*1800-100,y=655+hash(i*4)*85;line(g,x,y,x+20+hash(i)*90,y,rgba('#ffc9a0',.07),1+hash(i*2)*2)}
  },px*-18);
  const lamp=K.sprite('b747-lamp',64,64,g=>{g.fillStyle=rgrad(g,32,32,32,[[0,'rgba(255,215,130,.75)'],[.25,'rgba(255,205,120,.3)'],[1,'rgba(255,200,110,0)']]);g.fillRect(0,0,64,64)});
  // runway centreline and edge lights rushing past (whole cycles per loop)
  for(let i=-2;i<12;i++){const x=i*180-((t/L*36)%1)*180+px*-24;c.fillStyle=rgba('#ffe6cc',.55);poly(c,[[x,697],[x+80,697],[x+74,701],[x-6,701]],c.fillStyle)}
  for(let i=-2;i<14;i++){const x=i*150-((t/L*40)%1)*150+px*-24;
    for(const[y,r,col]of[[652,2.4,'#ffdf9a'],[742,4,'#ffd27a']]){line(c,x,y,x,y+r*2,'#1c1424',2);c.drawImage(lamp,x-r*6,y-r*6,r*12,r*12);circle(c,x,y,r,'#fff4d8')}}
  // the flight
  const u=t/L,d=u-.5,X=870+650*d+9000*d*d*d;
  const rot=step(t,5.6,7.4),climb=prog(t,6.8,15.5),alt=410*Math.pow(climb,1.3)+26*step(t,6.8,8.4);
  const pitch=-(.17*rot-.02*step(t,11,14))+.004*noise(t*3)*rot,k=.92;
  const Y=648-104*k-alt+(1-rot)*noise(t*17)*1.2-(rot*14);
  const gear=step(t,8.3,11.2),flap=1-.8*step(t,11.6,14.4);
  const sh=clamp(1-alt/300);ellipse(c,X-20,682,420*(.5+.5*sh),12,rgba('#140a1c',.45*sh));
  // tyre smoke and dust kicked up while still low
  K.emit(t,22,1.5,(i,a)=>{const e=i/22,de=e/L-.5,ex=870+650*de+9000*de*de*de;puff(c,ex-200-a*420+hash(i)*60,672-a*36-hash(i*2)*14,16+a*70,'#c99a94',.34*(1-a))},2,7.8);
  // hot exhaust trailing behind the engines
  at(c,X,Y,pitch,k,()=>{for(const[ex,ey]of[[-4,103],[-112,142]]){
    for(let i=0;i<9;i++){const a=(t*2.4+i/9)%1;puff(c,ex-20-a*360,ey+a*18+noise(i*3+t*9)*9*a,12+a*40,i%2?'#ffd2b0':'#9a7a9a',.2*(1-a))}
    for(let j=0;j<3;j++){c.beginPath();for(let q=0;q<=18;q++){const x=ex-30-q*18,y=ey+(j-1)*10+Math.sin(q*1.3-t*TAU*3+j*2)*q*.45;q?c.lineTo(x,y):c.moveTo(x,y)}c.strokeStyle=rgba('#ffe4c8',.07);c.lineWidth=2;c.stroke()}}});
  at(c,X,Y,pitch,k,()=>jumbo(gear));
  // heat shimmer along the far edge of the runway
  for(let i=0;i<46;i++){const x=hash(i*5)*1800-100,y=618+hash(i)*30;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+25,y+2.5*Math.sin(t*TAU/L*24+i),x+50+hash(i*3)*40,y);c.strokeStyle=rgba('#ffd6b0',.16);c.lineWidth=1.5;c.stroke()}
  // foreground grass
  for(let i=0;i<110;i++){const x=hash(i*7)*1800-100+px*-40,y=850+hash(i*3)*80,h=24+hash(i)*44,b=6+6*Math.sin(t*TAU/L*9+x*.012);
    c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+b*.3,y-h*.6,x+b*1.5,y-h);c.strokeStyle=i%4?'#22162a':'#6a4248';c.lineWidth=2.5;c.stroke()}

  function wheel(x,y,r,far){circle(c,x,y,r,far?'#130d18':'#1d1622');circle(c,x,y,r*.55,far?'#3d3040':'#8d7a86');circle(c,x,y,r*.22,'#2a2030');
    c.beginPath();c.arc(x,y,r-1,-1.9,-.3);c.strokeStyle=rgba('#ffc49a',far?.25:.65);c.lineWidth=1.6;c.stroke()}
  function bogie(x,y,len,far,up){if(up>=.98)return;const q=1-up;at(c,x,y,up*1.25,1,()=>{const l=len*q;
    line(c,0,0,0,l,far?'#4a3a4c':'#b9a4ae',7*(far?.8:1));line(c,-2,l*.3,-22*q,0,'#5a485a',3);
    line(c,-15,l,15,l,'#5a485a',6);for(const w of[-14,14]){wheel(w+7,l-3,12*(.5+.5*q),1);wheel(w,l,13*(.5+.5*q),far)}})}
  function engine(x,y,far,le,aft){const k=far?.86:1.14;
    if(le){poly(c,[le,[x+22,y-18],[x-22,y-16],aft],grad(c,le[0],le[1],x,y-14,['#f6e9e8','#8a748e']));line(c,le[0],le[1],x+22,y-18,'#fffaf0',2.2);line(c,aft[0],aft[1],x-22,y-16,'#5a4664',1.4)}
    at(c,x,y,0,k,()=>{
    if(!le)poly(c,[[-6,-30],[30,-18],[16,-8],[-30,-14]],'#77657c'); // pylon
    const body=grad(c,0,-19,0,19,far?['#b9a3ae','#6a566e','#3c2e48']:[[0,'#fffaf2'],[.3,'#ecd9d4'],[.65,'#a18da2'],[1,'#c07a66']]);
    poly(c,[[-46,-8],[-60,-4],[-60,5],[-46,9]],'#3b2e3e'); // core nozzle and plug
    c.beginPath();c.moveTo(-20,-11);c.lineTo(-48,-9);c.lineTo(-48,10);c.lineTo(-20,12);c.fillStyle=grad(c,0,-11,0,12,['#cdb8b0','#4d3c4c']);c.fill();
    c.beginPath();c.moveTo(48,-18);c.bezierCurveTo(20,-23,-6,-19,-24,-14);c.lineTo(-24,15);c.bezierCurveTo(-4,20,24,22,48,18);c.quadraticCurveTo(54,0,48,-18);c.fillStyle=body;c.fill();
    ellipse(c,48,0,6.5,18,'#e9d9d6');ellipse(c,48.6,0,4.6,15,'#241a2c');ellipse(c,48,0,1.8,4,'#c9b4b4');
    line(c,28,-20,28,20,rgba('#3a2a44',.3),1);line(c,-20,-12,42,-17,rgba('#ffffff',.6),1.4)})}
  function jumbo(gear){
    // far wing and far tailplane
    poly(c,[[96,-6],[-196,-78],[-216,-82],[-240,-80],[-118,-30],[-92,0]],grad(c,0,-80,0,0,['#d9c2c8','#6c5874']));line(c,96,-6,-196,-78,rgba('#ffe2c4',.85),1.8);
    poly(c,[[-320,-18],[-428,-54],[-448,-54],[-392,-16]],'#8d768e');
    // far engines and far gear
    engine(128,40,1);engine(78,44,1);
    bogie(-22,30,58,1,gear);bogie(52,30,56,1,gear);bogie(352,30,58,1,gear);
    // fuselage
    const body=()=>{c.beginPath();c.moveTo(452,6);
      c.bezierCurveTo(450,-14,432,-30,410,-40);c.bezierCurveTo(398,-55,386,-64,362,-67);
      c.bezierCurveTo(325,-71,285,-66,258,-57);c.bezierCurveTo(232,-47,215,-41,180,-41);
      c.lineTo(-270,-41);c.bezierCurveTo(-350,-39,-420,-30,-458,-20);c.quadraticCurveTo(-464,-14,-455,-10);
      c.bezierCurveTo(-380,4,-280,37,-150,42);c.lineTo(340,42);c.bezierCurveTo(410,42,450,28,452,6);c.closePath()};
    // vertical fin
    poly(c,[[-258,-38],[-300,-48],[-420,-182],[-468,-184],[-430,-28]],grad(c,-460,-180,-300,-30,['#fff2e6','#e6cdd0','#a98fa6']));
    poly(c,[[-372,-128],[-386,-144],[-457,-146],[-452,-130]],'#c4303c');poly(c,[[-362,-117],[-368,-123],[-451,-125],[-450,-119]],'#c4303c');
    line(c,-447,-178,-412,-38,rgba('#5a4060',.45),1.4);line(c,-300,-48,-420,-182,'#fffdf6',2.5);
    c.fillStyle='#b82a38';c.font='bold 25px sans-serif';c.fillText('747',-412,-76);
    body();c.fillStyle=grad(c,0,-68,0,42,[[0,'#fffdf7'],[.38,'#fbeee6'],[.68,'#d8c3ca'],[1,'#a996ac']]);c.fill();
    c.save();body();c.clip();
    // bare metal belly, warm ground bounce
    c.fillStyle=grad(c,0,10,0,42,[[0,'#d9d3da'],[.25,'#8f879c'],[.55,'#c5b4bc'],[.8,'#6b5a70'],[1,'#d98a68']]);
    c.beginPath();c.moveTo(-470,-6);c.bezierCurveTo(-300,14,-220,13,-80,13);c.lineTo(350,13);c.quadraticCurveTo(420,14,460,4);c.lineTo(460,60);c.lineTo(-470,60);c.fill();
    // red cheatline through the window row
    c.beginPath();c.moveTo(-465,-19);c.bezierCurveTo(-350,-8,-300,-7,-200,-7);c.lineTo(370,-7);c.quadraticCurveTo(420,-6,456,3);c.quadraticCurveTo(420,10,360,11);c.lineTo(-200,11);c.bezierCurveTo(-320,10,-400,-6,-465,-15);
    c.fillStyle=grad(c,0,-7,0,11,['#e0424a','#a51e34']);c.fill();
    line(c,-300,15,380,15,'#c4303c',1.6);
    for(let x=-292;x<392;x+=9.6){if((x>-105&&x<-88)||(x>98&&x<114)||(x>282&&x<298))continue;K.rrect(c,x,-4,4.4,7.5,2,'#3a2a46');c.fillStyle=rgba('#ffd7a0',.8);c.fillRect(x+1,0,2.4,2.4)}
    for(const x of[-312,-100,102,286,396]){c.strokeStyle=rgba('#4a3050',.55);c.lineWidth=1.3;c.strokeRect(x,-13,13,28)}
    for(const x of[262,286,310])K.rrect(c,x,-50,5,8,2.5,'#3a2a46');           // upper deck windows
    for(let x=-230;x<330;x+=64)line(c,x,-42,x,-12,rgba('#6a5070',.14),1);
    // sun glint sliding down the fuselage
    const gx=lerp(620,-620,prog(t,7.2,12.6));c.globalCompositeOperation='lighter';
    c.fillStyle=grad(c,gx-120,0,gx+120,0,[[0,rgba('#ffd9a0',0)],[.5,rgba('#ffe4b8',.55*pulse(t,7.2,12.6,1))],[1,rgba('#ffd9a0',0)]]);c.fillRect(gx-120,-75,240,100);
    c.restore();
    // cockpit glazing
    poly(c,[[380,-52],[394,-55],[403,-45],[387,-42]],'#2b2040');poly(c,[[366,-53],[376,-52],[383,-42],[370,-42]],'#2b2040');line(c,381,-52,393,-54,rgba('#ffe0b0',.9),1.4);
    c.beginPath();c.moveTo(428,-31);c.bezierCurveTo(400,-60,385,-66,360,-67);c.bezierCurveTo(320,-71,285,-66,255,-56);c.strokeStyle='#fffefa';c.lineWidth=2.2;c.stroke();line(c,180,-41,-270,-41,'#fffefa',2);
    // tailplane, near
    poly(c,[[-316,-12],[-452,6],[-482,4],[-412,-16]],grad(c,0,-16,0,8,['#fff0e4','#a58ca4']));line(c,-316,-12,-452,6,'#fffaf0',2);
    // wing root fairing
    ellipse(c,0,30,150,15,grad(c,0,16,0,46,['#d3c3ca','#776580']));
    // near wing: 37 degrees of sweep coming toward us, bare-metal underside
    const wing=()=>{c.beginPath();c.moveTo(168,12);c.lineTo(-196,158);c.quadraticCurveTo(-212,167,-232,165);c.lineTo(-268,161);c.lineTo(-156,83);c.lineTo(-138,30);c.closePath()};
    // triple-slotted flaps run out behind the trailing edge for take-off
    for(const[x0,y0,x1,y1]of[[-139,34,-155,80],[-160,87,-228,135]])for(let n=2;n>=1;n--){const dx=-19*n*flap,dy=7*n*flap,w=17-n*3;
      poly(c,[[x0+dx,y0+dy],[x1+dx,y1+dy],[x1+dx-w,y1+dy+2],[x0+dx-w,y0+dy+2]],grad(c,x0+dx,y0,x0+dx-w,y0+4,['#efe2e2','#6f5c7a']));line(c,x0+dx,y0+dy,x1+dx,y1+dy,'#fff3e4',1.4)}
    wing();c.fillStyle=grad(c,120,20,-200,190,['#e9dde2','#b2a0b4','#8b7894','#c9a9a6']);c.fill();
    c.save();wing();c.clip();
    c.fillStyle=grad(c,0,20,-70,80,[[0,rgba('#4a3458',.4)],[1,rgba('#4a3458',0)]]);c.fillRect(-280,0,460,210);
    for(const[a,b,d,e]of[[120,19,-226,160],[20,27,-240,159],[-70,32,-196,126]])line(c,a,b,d,e,rgba('#4a3458',.3),1.3);
    c.restore();
    line(c,168,12,-196,158,'#fffaf0',5);line(c,168,16,-192,160,rgba('#6a5070',.6),1.2);line(c,-232,165,-268,161,'#fff0e0',2);
    for(const[x,y]of[[-124,57],[-158,94],[-200,122]])poly(c,[[x+34,y-9],[x-44*(.6+.4*flap),y+12],[x+2,y+3]],grad(c,x,y-9,x,y+12,['#c9b4c2','#6a5678'])); // flap track fairings
    // main gear, four bogies, sixteen wheels
    bogie(-70,40,54,0,gear);bogie(6,36,62,0,gear);bogie(366,32,60,0,gear);
    // both near engines, slung ahead of and below the leading edge on their pylons
    engine(34,103,0,[34,66],[-30,91]);engine(-74,142,0,[-78,111],[-134,134]);
    // beacons
    const b=Math.pow(Math.max(0,Math.sin(t*TAU/L*14)),12);glow(c,0,-43,30,'#ff4a3c',b);circle(c,0,-42,3,'#c4303c');glow(c,-266,161,22,'#ff5040',.8);
    glow(c,398,-52,46,'#ffd9a0',.35*pulse(t,6,13,1.5));
  }
}});
