// Panama Canal, 1914: a lock chamber cut away. A steamship is lifted to the higher level while electric mules haul her through.
(()=>{
const LOW=610,HIGH=468,WALL=438,FLOOR=800,UPFLOOR=668,G0=420,G1=1300,SC=1.15;

function ship(g){ // bow to the right, waterline at y=0, stern at x=0, length 620
  const {grad,rgba,line,circle,ellipse,rrect,poly,hash}=K;
  const wire=rgba('#2b241f',.6);
  for(const[a,b,c2,d]of[[130,-250,0,-70],[130,-250,330,-178],[470,-240,330,-178],[470,-240,620,-78],[130,-200,240,-92],[470,-196,376,-92]])line(g,a,b,c2,d,wire,1);
  for(const[x,h]of[[130,-258],[470,-248]]){line(g,x,-56,x,h,'#8a5a34',6);line(g,x-1.5,-56,x-1.5,h,rgba('#ffdfae',.5),1.5);line(g,x-18,h+44,x+18,h+44,'#6a4428',3);
    line(g,x,-72,x+62,-124,'#7a4f2e',4);line(g,x,-72,x-58,-118,'#7a4f2e',4)}
  // funnel
  g.fillStyle=grad(g,278,0,336,0,['#f8d995','#d9a95c','#85602f']);g.beginPath();g.moveTo(280,-108);g.lineTo(286,-214);g.lineTo(334,-214);g.lineTo(330,-108);g.fill();
  g.fillStyle=grad(g,286,0,334,0,['#4a4038','#141312']);g.fillRect(285,-216,49,26);ellipse(g,309.5,-216,24.5,4.5,'#0e0d0d');line(g,283,-168,332,-168,rgba('#5a3a1c',.5),2);
  for(const x of[256,352]){line(g,x,-106,x,-136,'#e8dfc8',7);line(g,x,-136,x+8,-141,'#e8dfc8',10);circle(g,x+10,-141,4,'#9c3b2c')}
  // white superstructure, two decks and bridge
  const deck=(x,y,w,h,n)=>{g.fillStyle=grad(g,0,y,0,y+h,['#fffaea','#c7c3b4']);g.fillRect(x,y,w,h);line(g,x-7,y,x+w+9,y,'#fffdf2',3);line(g,x-7,y+2.5,x+w+9,y+2.5,rgba('#5a5148',.5),1.5);
    for(let i=0;i<n;i++){const xx=x+10+i*(w-20)/n;rrect(g,xx,y+9,8,h-16,2,'#4e5a63')}
    for(let i=0;i<=w;i+=14){line(g,x+i,y,x+i,y-9,rgba('#4a433a',.55),1)}line(g,x,y-9,x+w,y-9,rgba('#4a433a',.65),1)};
  deck(178,-82,240,30,13);deck(216,-108,176,26,9);deck(366,-128,42,20,3);
  // lifeboats on davits
  for(const x of[196,226,334]){g.fillStyle=grad(g,0,-122,0,-108,['#fdf6e2','#948a76']);g.beginPath();g.moveTo(x,-121);g.lineTo(x+40,-121);g.quadraticCurveTo(x+34,-107,x+20,-108);g.quadraticCurveTo(x+4,-108,x,-121);g.fill();line(g,x,-121,x+40,-121,'#8a5a34',2);line(g,x+5,-108,x+5,-126,'#3d3a36',1.6);line(g,x+35,-108,x+35,-126,'#3d3a36',1.6)}
  // hull
  const hull=()=>{g.beginPath();g.moveTo(2,-72);g.lineTo(84,-70);g.lineTo(86,-54);g.bezierCurveTo(250,-50,400,-50,520,-54);g.lineTo(522,-72);g.lineTo(624,-80);
    g.lineTo(617,20);g.quadraticCurveTo(614,58,586,62);g.lineTo(66,62);g.bezierCurveTo(46,62,40,44,42,22);g.bezierCurveTo(36,0,2,-8,-8,-28);g.quadraticCurveTo(-14,-56,2,-72);g.closePath()};
  hull();g.fillStyle=grad(g,0,-80,0,8,[[0,'#4a4a52'],[.3,'#2c2e36'],[1,'#15171e']]);g.fill();
  g.save();hull();g.clip();g.fillStyle=grad(g,0,6,0,62,['#b4452f','#5c2118']);g.fillRect(-30,8,680,60);g.fillStyle='#e9e2cc';g.fillRect(-30,3,680,6);
  g.fillStyle=grad(g,0,0,624,0,[[0,rgba('#ffe2a8',.16)],[.5,rgba('#ffe2a8',0)],[1,rgba('#000015',.25)]]);g.fillRect(-30,-90,680,160);
  for(let x=40;x<600;x+=44)line(g,x,-60,x,60,rgba('#000000',.18),1);line(g,-20,36,640,36,rgba('#000000',.2),1);g.restore();
  g.beginPath();g.moveTo(2,-72);g.lineTo(84,-70);g.lineTo(86,-54);g.bezierCurveTo(250,-50,400,-50,520,-54);g.lineTo(522,-72);g.lineTo(624,-80);g.strokeStyle='#f3dfae';g.lineWidth=2.5;g.stroke();
  for(let x=20;x<606;x+=19){if(x>92&&x<510||x<76||x>534){circle(g,x,x>92&&x<510?-33:-49,3,'#8d7c58');circle(g,x,x>92&&x<510?-33:-49,1.8,'#f8dc98')}}
  line(g,598,-55,606,-38,'#0c0d10',4);circle(g,598,-56,4,'#0c0d10');
  line(g,6,-70,-12,-132,'#3d2c1e',2.5);
}

K.scene('panama',{loop:18,poster:8.4,draw(c,t,s){
  const {lerp,clamp,prog,step,pulse,at,line,poly,circle,ellipse,rrect,rgba,mix,grad,hash,noise,glow,puff,TAU}=K;
  const L=s.loop,cyc=n=>t*TAU*n/L,mod=(a,m)=>((a%m)+m)%m;
  K.sky(c,s); K.sun(c,1270+s.px*-3,150,34,'#fff3cc',.9);
  for(let i=0;i<5;i++){const x=mod(hash(i+11)*2100+(i%2?t/L*2100:0),2100)-250;K.cloud(c,x+s.px*-6,80+hash(i*4)*150,260+hash(i*8)*260,i+21,'#fff6dc','#8fb4ad',.8)}
  // jungle hills and mist
  K.layer(c,'pn-far',g=>{K.ridge(g,300,62,.0042,7,'#86b4a8',.3)},s.px*-5);
  const mist=(y,a,n,off)=>{for(let i=0;i<n;i++){const x=mod(hash(i+off)*2000+t/L*2000*(off%2?1:0),2000)-200+Math.sin(cyc(1)+i)*30;c.save();c.translate(x,y+hash(i*3+off)*26);c.scale(3.4,1);puff(c,0,0,42+hash(i)*30,'#f4f3df',a);c.restore()}};
  mist(330,.5,8,2);
  const jungle=(g,y,amp,f,seed,base,lit,r)=>{K.ridge(g,y,amp,f,seed,base,.3);
    for(let i=0;i<520;i++){const x=hash(i*3.7+seed)*1800-100,yy=y+amp*noise(x*f+seed)+amp*.3*noise(x*f*3.7+seed*2)+hash(i*1.3+seed)**2*90,rr=r*(.5+hash(i+seed));circle(g,x,yy+3,rr,base);ellipse(g,x-rr*.2,yy-rr*.2,rr*.7,rr*.5,rgba(lit,.45))}};
  const palm=(g,x,y,h,lean,col)=>{g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+lean*.2,y-h*.6,x+lean,y-h);g.strokeStyle=col;g.lineWidth=4.5;g.stroke();
    for(let i=0;i<8;i++){const a=-Math.PI*.98+i*Math.PI*.96/7,l=h*.42;g.beginPath();g.moveTo(x+lean,y-h);g.quadraticCurveTo(x+lean+Math.cos(a)*l*.7,y-h+Math.sin(a)*l*.7-10,x+lean+Math.cos(a)*l,y-h+Math.sin(a)*l*.5+14);g.lineWidth=4;g.stroke()}};
  K.layer(c,'pn-mid',g=>{jungle(g,348,44,.0058,19,'#4f8a78','#9cc9a0',11)},s.px*-10);
  mist(385,.42,7,5);
  K.layer(c,'pn-near',g=>{jungle(g,400,26,.008,31,'#2f6456','#86b073',13);
    for(const[x,h,l]of[[60,120,16],[120,92,-12],[360,70,10],[1480,104,-18],[1560,136,14],[1200,66,-8]])palm(g,x,412,h,l,'#24503f')},s.px*-16);

  // state of the lock
  const rise=step(t,5,10.2)*(1-step(t,15.6,17.6));
  const level=lerp(LOW,HIGH,rise);
  const lowOpen=t<9?1-step(t,3.9,5):step(t,17.2,17.95);
  const upOpen=step(t,10.2,11.3)*(1-step(t,14.6,15.5));
  // ship 1 goes from waiting into the chamber and out; ship 2 then steams up to take the waiting place
  const WAIT=-375,IN=535;
  const x1=t<5?lerp(WAIT,IN,step(t,0,3.9)):IN+1450*Math.pow(prog(t,11.1,16.4),1.7);
  const x2=t>11?lerp(-800,WAIT,K.out(prog(t,11,18))):-800;
  const y1=(t<5?LOW:level)*1; const sy1=x1>G1-200&&t>9?HIGH:y1;
  // far lock wall with its coping, lamp posts, control house
  const wx=s.px*-20;
  K.layer(c,'pn-wall',g=>{
    g.fillStyle=grad(g,0,WALL,0,FLOOR,['#cfc7ab','#8f8c78','#55584f']);g.fillRect(-100,WALL,1800,FLOOR-WALL);
    for(let x=-80;x<1700;x+=96){line(g,x,WALL+12,x,FLOOR,rgba('#4a4a3e',.3),2);line(g,x+2,WALL+12,x+2,FLOOR,rgba('#f6edd0',.22),1)}
    for(let y=WALL+52;y<FLOOR;y+=46)line(g,-100,y,1700,y,rgba('#4a4a3e',.2),1);
    for(let i=0;i<150;i++){const x=hash(i)*1800-100,y=WALL+14+hash(i*3)*30;line(g,x,y,x+noise(i)*2,y+30+hash(i*7)*110,rgba(i%3?'#3f4a36':'#efe6c8',.13),2+hash(i*2)*3)}
    for(const x of[500,780,1060]){rrect(g,x,486,9,190,3,'#4b4d44');for(let y=492;y<670;y+=16)line(g,x-3,y,x+12,y,'#34362f',2)}
    g.fillStyle='#e8dfc0';g.fillRect(-100,WALL-4,1800,13);g.fillStyle=rgba('#33342a',.4);g.fillRect(-100,WALL+9,1800,7);line(g,-100,WALL-5,1700,WALL-5,'#fff6d6',2);
    line(g,-100,WALL-7,1700,WALL-7,'#5a5a4c',3);for(let x=-90;x<1700;x+=13)line(g,x,WALL-11,x,WALL-5,'#5a5a4c',3);
    for(let x=40;x<1700;x+=190){line(g,x,WALL-5,x,WALL-84,'#c9c1a4',5);line(g,x-2,WALL-5,x-2,WALL-84,'#efe7ca',1.5);ellipse(g,x,WALL-88,9,6,'#4c5248');circle(g,x,WALL-84,3.5,'#fff0b8')}
    // control house
    g.fillStyle=grad(g,1350,0,1500,0,['#f6ecd0','#b7ad92']);g.fillRect(1356,WALL-80,132,76);poly(g,[[1340,WALL-78],[1380,WALL-118],[1466,WALL-118],[1504,WALL-78]],grad(g,0,WALL-118,0,WALL-78,['#c4603f','#823627']));
    for(let x=1368;x<1480;x+=28){g.fillStyle='#3f5355';g.beginPath();g.roundRect(x,WALL-58,15,34,[8,8,0,0]);g.fill()}line(g,1340,WALL-78,1504,WALL-78,'#e9c9a0',2);
  },wx);

  // gate leaf swung back into its recess in the far wall (only its face shows once open)
  const leaf=(x,open,bottom,dir)=>{if(open<=.01)return;const w=118*open,x0=dir>0?x:x-w,top=HIGH-24;
    c.fillStyle=grad(c,x0,0,x0+w+1,0,['#7b8280','#525b5c']);c.fillRect(x0,top,w,bottom-top);
    for(let y=top+22;y<bottom;y+=30){line(c,x0,y,x0+w,y,rgba('#2a3234',.7),3);line(c,x0,y-3,x0+w,y-3,rgba('#d8ddc8',.3),1)}
    for(let i=0;i<=3;i++)line(c,x0+w*i/3,top,x0+w*i/3,bottom,rgba('#2a3234',.55),2.5);
    rrect(c,x0-3,top-7,w+6,9,2,'#c9c2a8');for(let i=0;i<=4;i++)line(c,x0+w*i/4,top-7,x0+w*i/4,top-20,'#3d423e',2);line(c,x0,top-20,x0+w,top-20,'#3d423e',2)};
  leaf(G0,lowOpen,FLOOR,1); leaf(G1,upOpen,UPFLOOR,-1);

  // the ships
  const q=K.q,spr=K.sprite('panama-ship@'+q,Math.ceil(660*q),Math.ceil(340*q),g=>{g.scale(q,q);g.translate(20,270);ship(g)});
  const vessel=(px,y,wake)=>at(c,px,y+1.6*Math.sin(cyc(5)+px*.01),0,SC,()=>{const x=0,yy=0;
    for(let j=0;j<26;j++){const N=Math.round(9*L),k=Math.floor(t*9)-j,u=(t-k/9)/2.9;if(u<0||u>=1)continue;const h=hash(mod(k,N));
      puff(c,x+310-u*u*170-u*30+noise(u*5+h*30)*14,yy-222-Math.sqrt(u)*(70+h*40),12+u*48,mix('#4a423c','#b9b4a4',Math.round(u*5)/5),.6*(1-u)*clamp(u*12+.3))}
    c.drawImage(spr,x-20,yy-270,660,340);
    const f=Math.sin(cyc(18));c.beginPath();c.moveTo(x-12,yy-132);c.quadraticCurveTo(x-34,yy-136+f*4,x-54,yy-129-f*3);c.lineTo(x-52,yy-108-f*3);c.quadraticCurveTo(x-32,yy-114+f*4,x-9,yy-111);c.fillStyle='#b23a34';c.fill();line(c,x-14,yy-122,x-52,yy-118,'#f4ecd8',4);
    if(wake>0){for(let i=0;i<34;i++){const u=mod(hash(i*4)+t*5/L,1);c.globalAlpha=wake*(1-u)*.75;ellipse(c,x+10-u*190,yy+2+hash(i*7)*7-3,6+u*22,2,'#fdf6dc')}
      c.globalAlpha=wake;ellipse(c,x+620,yy+2,26,5,'#fdf6dc');c.globalAlpha=1}
  });
  // towing locomotives on the far wall
  const mule=(mx,hx,hy,a)=>{if(a<=0)return;c.globalAlpha=a;const y=WALL-6;
    c.beginPath();c.moveTo(mx,y-24);c.quadraticCurveTo((mx+hx)/2,Math.max(y-24,hy)+14,hx,hy);c.strokeStyle='#2f2c28';c.lineWidth=2;c.stroke();
    c.save();c.translate(mx,y);c.scale(1.25,1.25);c.translate(-mx,-y);
    const body=grad(c,0,y-44,0,y-6,['#f2f3e6','#848e8d']);
    c.fillStyle=body;c.fillRect(mx-46,y-20,92,13);
    for(const k of[-1,1]){c.beginPath();c.moveTo(mx+k*46,y-18);c.lineTo(mx+k*44,y-32);c.lineTo(mx+k*36,y-42);c.quadraticCurveTo(mx+k*28,y-46,mx+k*18,y-43);c.lineTo(mx+k*17,y-18);c.fillStyle=body;c.fill();
      rrect(c,mx+k*28-7,y-39,14,11,2,'#2c4046');line(c,mx+k*19,y-43,mx+k*35,y-42,'#fff',1.4);circle(c,mx+k*43,y-25,2.6,'#fff0a8')}
    circle(c,mx,y-23,9,'#4a4f4c');circle(c,mx,y-23,4,'#c0c4b8');line(c,mx-46,y-14,mx+46,y-14,'#c4513a',2.5);
    for(const k of[-31,-15,15,31]){circle(c,mx+k,y-5,6,'#262826');circle(c,mx+k,y-5,2,'#a9aea6')}glow(c,mx+43,y-25,14,'#ffe28a',.5);c.restore();c.globalAlpha=1};
  if(t<5){const a=prog(x1,-60,120);mule(x1-40,x1+4,LOW-80,a);mule(x1+762,x1+710,LOW-92,prog(x1,-500,-300))}
  else{mule(x1-40,x1+4,sy1-80,1-prog(x1,1500,1650));mule(x1+762,x1+710,sy1-92,1-prog(x1,900,1100))}
  if(x2>-500){const a=prog(x2,-500,-300);mule(x2+762,x2+710,LOW-92,a)}

  if(x2>-790)vessel(x2,LOW,clamp(1-prog(t,16,17.8)));
  if(x1<1750)vessel(x1,sy1,t<5?pulse(t,0,3.9,.8):pulse(t,11.1,18,1.2));

  // water, translucent so the hulls show below the surface
  const surf=(a,b,y,amp)=>{c.beginPath();c.moveTo(a,y);for(let x=a;x<=b;x+=12)c.lineTo(x,y+amp*Math.sin(x*.045+cyc(9))+amp*.7*Math.sin(x*.017-cyc(5)));c.lineTo(b,y)};
  const water=(a,b,y,floor,amp)=>{surf(a,b,y,amp);c.lineTo(b,floor);c.lineTo(a,floor);c.closePath();c.fillStyle=grad(c,0,y,0,floor,[[0,'rgba(120,190,170,.34)'],[.12,'rgba(62,140,137,.46)'],[.5,'rgba(30,95,105,.7)'],[1,'rgba(12,54,70,.93)']]);c.fill();
    surf(a,b,y,amp);c.strokeStyle=rgba('#f4f7d8',.75);c.lineWidth=1.8;c.stroke();
    for(let i=0;i<(b-a)/13;i++){const w=10+hash(i*3+a)*46,x=a+mod(hash(i+a)*(b-a)+t*(i%2?1:-1)*(b-a)/L,Math.max(1,b-a-w)),yy=y+5+hash(i*7+a)**2*70;c.globalAlpha=.34*(.5+.5*Math.sin(cyc(5+i%4)+i));c.fillStyle='#f6f2c8';c.fillRect(x,yy,w,1.6)}c.globalAlpha=1};
  water(-100,G0,LOW,FLOOR,2);
  const churn=pulse(t,5,10.4,1),drain=pulse(t,15.6,17.8,.5);
  water(G0,G1,level,FLOOR,1.6+churn*2.4);
  water(G1,1700,HIGH,UPFLOOR,1.6);
  // culverts in the chamber floor: water boils up to fill, swirls down to drain
  for(let k=0;k<7;k++){const x=G0+70+k*125;
    if(churn>0){for(let i=0;i<13;i++){const u=mod(hash(k*31+i)+t*9/L,1),y=FLOOR-u*(FLOOR-level-6);c.globalAlpha=churn*(1-u*.55)*.65;circle(c,x+noise(u*5+i+k*7)*(12+u*34),y,1.5+hash(i+k)*3.5*(.4+u),'#e6fbee')}
      c.globalAlpha=churn*.8;puff(c,x,FLOOR-30,60,'#bfe8d8',.45);for(let i=0;i<4;i++){const u=mod(hash(k*9+i)+t*14/L,1);ellipse(c,x+(hash(i+k*3)-.5)*90,level+2,6+u*28,1.6+u*2,rgba('#fbfbe4',.8*(1-u)))}}
    if(drain>0)for(let i=0;i<7;i++){const u=mod(hash(k*13+i)+t*18/L,1);c.globalAlpha=drain*.6;circle(c,x+(hash(i+k)-.5)*80*(1-u),lerp(level+30,FLOOR,u*u),2.2,'#dff6ea')}
    c.globalAlpha=1}
  // concrete floors, cut through, with culverts
  const slab=(a,b,y)=>{c.fillStyle=grad(c,0,y,0,960,['#8b8a76','#3a3e38']);c.fillRect(a,y,b-a,960-y);line(c,a,y,b,y,rgba('#f0e8c6',.55),2);for(let x=a+20;x<b-10;x+=37)line(c,x,y+10+hash(x)*90,x+16,y-6+hash(x)*90+10,rgba('#222620',.25),1.5)};
  slab(-100,G0,FLOOR);slab(G0,G1,FLOOR);slab(G1,1700,UPFLOOR);
  for(let k=0;k<7;k++){const x=G0+70+k*125;ellipse(c,x,FLOOR+2,17,5,'#1c2624')}
  for(let k=0;k<7;k++)rrect(c,G0+62+k*125,FLOOR,16,56,3,'#283230');rrect(c,G0+30,848,840,26,13,'#222b2a');rrect(c,G0+36,858,828,12,6,rgba('#2f6a6a',.8));
  // sill under the upper gate
  c.fillStyle=grad(c,G1-24,0,G1+20,0,['#a39f86','#66675a']);c.fillRect(G1-6,UPFLOOR,26,FLOOR-UPFLOOR);
  // cut edge of the near gate leaves, closed
  const cut=(x,open,bottom,seam)=>{const a=1-open;if(a<=.01)return;c.globalAlpha=Math.min(1,a*1.6);const w=40*(.35+.65*a),top=HIGH-30;
    c.fillStyle=grad(c,x-w/2,0,x+w/2,0,['#aab0a8','#6a7372','#333d40']);c.fillRect(x-w/2,top,w,bottom-top);
    for(let y=top+20;y<bottom;y+=30){line(c,x-w/2,y,x+w/2,y,rgba('#1f282a',.7),3);circle(c,x-w*.25,y+8,1.8,'#d5d8c4');circle(c,x+w*.25,y+8,1.8,'#d5d8c4')}
    rrect(c,x-w/2-12,top-8,w+24,10,2,'#d6ceb0');for(const k of[-1,1])line(c,x+k*(w/2+8),top-8,x+k*(w/2+8),top-24,'#3d423e',2.5);line(c,x-w/2-8,top-24,x+w/2+8,top-24,'#3d423e',2.5);
    c.globalAlpha=1};
  cut(G0,lowOpen,FLOOR);cut(G1,upOpen,UPFLOOR);
  // seepage spray at the closed gate while there is a head of water
  const head=(level-HIGH)/(LOW-HIGH);
  for(let i=0;i<14;i++){const u=mod(hash(i)+t*22/L,1);if(1-lowOpen>0.9&&rise>.05){c.globalAlpha=rise*.8;circle(c,G0-14-u*26*hash(i+2),level+u*u*(LOW-level),1.8,'#f4fbe8')}
    if(upOpen<.05&&head>.05){c.globalAlpha=head*.8;circle(c,G1-16-u*24*hash(i+3),HIGH+u*u*(level-HIGH),1.8,'#f4fbe8')}}
  c.globalAlpha=1;
  // egrets
  for(let i=0;i<4;i++){const x=mod(t/L*2000+i*38+hash(i)*30+300,2000)-200,y=190+i*17+12*Math.sin(cyc(3)+i),f=Math.sin(cyc(27)+i*1.4)*8;c.beginPath();c.moveTo(x-13,y-f);c.quadraticCurveTo(x-6,y-4,x,y+1);c.quadraticCurveTo(x+6,y-4,x+13,y-f);c.strokeStyle='#fdfbee';c.lineWidth=2.6;c.stroke()}
}});
})();
