// Starship Super Heavy booster caught by the launch tower, 13 October 2024, Starbase, dawn.
K.scene('starship',{loop:16,poster:12.2,draw(c,t,s){
  const {TAU,clamp,lerp,prog,step,pulse,out,hash,noise,rgba,grad,rgrad,at,poly,line,circle,ellipse,rrect,glow,puff,emit,sprite}=K;
  const L=s.loop,q=K.q,GY=800,M=5.2,TX=1205,TW=64,TOP=52,FACE=TX-TW/2,AY=305;
  const band=(key,y0,y1,fn,dx=0)=>{const im=sprite('ssh-'+key+q,Math.ceil(1800*q),Math.ceil((y1-y0)*q),g=>{g.scale(q,q);g.translate(100,-y0);g.lineCap='round';g.lineJoin='round';fn(g)});c.drawImage(im,dx-100,y0,1800,y1-y0)};

  // ---- story
  const booster=pulse(t,.2,15.7,1);
  const fall=out(prog(t,.4,9.2)),side=step(t,6.4,10);
  const bx=lerp(850,905,fall)+(1040-905)*side, by=lerp(-470,AY-14,fall)+14*step(t,8.6,10.7);
  const tilt=.13*(1-step(t,2,7))+.085*Math.sin(prog(t,6.2,10.4)*Math.PI)-.012*Math.sin(prog(t,10.6,12.6)*TAU*1.5)*(1-prog(t,10.6,12.6));
  const thrust=pulse(t,.2,10.85,.3);
  const shut=step(t,8.7,10.6)*(1-step(t,14.7,15.95));
  const flick=thrust*(.9+.1*noise(t*19));
  const bottom=by+334, near=thrust*step(t,3.5,7);

  // ---- dawn sky
  K.sky(c,s);
  c.globalAlpha=1-.0; K.stars(c,t*0,60,220,.25,7); c.globalAlpha=1;
  K.sun(c,430+s.px*-4,668,30,'#ffe3ab',1);
  band('clouds',60,720,g=>{
    const streak=(x,y,w,h,col,a)=>{for(let i=0;i<22;i++){const u=hash(x+i)*2-1;ellipse(g,x+u*w*.5,y+(hash(y+i*3)-.5)*h,w*.22*(1-Math.abs(u)*.6),h*.32,rgba(col,a*(.3+.5*hash(i+w))))}};
    for(const[x,y,w,h]of[[200,330,620,30],[760,420,520,22],[1450,300,520,34],[1080,520,760,20],[260,560,640,18],[1500,590,420,14],[640,200,300,14]]){streak(x,y,w,h,'#7d5a86',.5);streak(x+14,y+h*.45,w*.85,h*.5,'#ffc193',.55)}},s.px*-8);
  for(let i=0;i<4;i++)K.cloud(c,i*480+60+30*Math.sin(TAU*t/L+i)+s.px*-10,470+hash(i*7)*110,240+hash(i)*160,i+31,'#ffd9b8','#8a6a94',.6);

  // ---- Gulf, barrier flats and distant tank farm
  c.fillStyle=grad(c,0,700,0,765,['#c98f86','#54506f']);c.fillRect(-100,700,1800,70);
  for(let i=0;i<80;i++){const d=hash(i*2.2),y=702+56*d*d,x=430+(hash(i*5)-.5)*(90+d*360);c.fillStyle=rgba('#ffe2ac',(.3+.5*hash(i))*(.55+.45*Math.sin(TAU*t/L*(6+i%5)+i)));c.fillRect(x,y,10+30*d,1.4+d)}
  band('flats',640,960,g=>{
    K.ridge(g,741,5,.01,8,'#4d415e');
    for(let i=0;i<8;i++){const x=1330+i*34,h=26+hash(i)*30;rrect(g,x,752-h,22,h,9,grad(g,x,0,x+22,0,['#d9a89a','#7b6480','#4a3f5c']))}
    for(let i=0;i<6;i++){const x=1320+i*55;line(g,x,752,x,700-hash(i*4)*30,'#4a3e58',1.5)}
    g.fillStyle=grad(g,0,756,0,900,[[0,'#86606a'],[.25,'#5a4150'],[1,'#241c2a']]);g.fillRect(-100,756,1800,200);
    for(let i=0;i<22;i++){const x=hash(i*8)*1800-100,y=766+hash(i*3)*105,w=40+hash(i)*150;ellipse(g,x,y,w,2+(y-750)*.035,rgba('#e8a48c',.3))}
    for(let i=0;i<420;i++){const x=hash(i*4.3)*1800-100,y=762+hash(i*9.1)*130,h=3+(y-755)*.09;line(g,x,y,x+(hash(i)-.5)*h,y-h,rgba(i%5?'#2b2433':'#c98a76',.6),1.2)}
  },s.px*-12);

  // ---- orbital launch mount
  band('olm',600,830,g=>{
    const steel=grad(g,930,0,1150,0,['#b98a84','#55505f','#2a2836']);
    for(const x of[966,996,1038,1082,1112]){poly(g,[[x-9,708],[x+9,708],[x+11,GY],[x-11,GY]],steel);line(g,x-9,710,x-11,GY,rgba('#ffc9a0',.6),1.5)}
    rrect(g,950,682,180,32,4,steel);line(g,952,683,1128,683,'#f0bc9a',2);for(let x=960;x<1125;x+=15)rrect(g,x,671,8,13,2,'#3a3645');for(let x=958;x<1120;x+=30)line(g,x,686,x+22,712,rgba('#1c1a26',.6),2);
    rrect(g,900,788,330,14,3,'#4a4050');
  });

  // ---- tower (static lattice)
  band('tower',0,830,g=>{
    const x0=FACE,x1=TX+TW/2,xm=x0+TW*.68;
    g.fillStyle=rgba('#2b2a38',.55);g.fillRect(x0+8,TOP,TW-16,GY-TOP);
    for(let y=GY;y>TOP+10;y-=44){const y1=Math.max(TOP,y-44);
      line(g,x0,y,xm,y1,'#454353',3.5);line(g,xm,y,x0,y1,'#454353',3.5);line(g,xm,y,x1,y1,'#2b2a38',3);line(g,x1,y,xm,y1,'#2b2a38',3);
      line(g,x0,y,x1,y,'#6a6070',3);line(g,x0,y-1.5,xm,y-1.5,rgba('#ffc39a',.45),1);
      line(g,x0,y,xm,y1,rgba('#ffb892',.28),1)}
    for(const[x,w,col]of[[x0,8,'#5d5666'],[xm,5,'#454252'],[x1,7,'#27262f']]){rrect(g,x-w/2,TOP,w,GY-TOP,1,col)}
    line(g,x0-3,TOP,x0-3,GY,'#f3b891',1.8);
    // cap, lightning rod, crane sheaves
    rrect(g,x0-10,TOP-14,TW+22,16,3,'#37343f');line(g,x0-10,TOP-14,x1+12,TOP-14,'#e9ab8c',1.6);poly(g,[[x0+6,TOP-14],[x0+28,TOP-36],[x0+52,TOP-14]],null,'#37343f',3);line(g,x0+28,TOP-36,x0+28,TOP-58,'#4a4552',2);
    // ship quick-disconnect arm, folded back
    for(const y of[TOP+92,TOP+112])line(g,x0,y,x0-92,y+4,'#3b3846',5);for(let i=0;i<5;i++)line(g,x0-i*18,TOP+92+i,x0-(i+1)*18,TOP+113+i,'#3b3846',2.5);rrect(g,x0-108,TOP+88,20,34,3,'#4b4754');line(g,x0-106,TOP+89,x0,TOP+91,'#e2a98e',1.4);
    rrect(g,x1,GY-90,34,90,2,'#3a3543');
  });
  for(const[x,y,p]of[[TX-4,TOP-58,0],[TX+TW/2+9,TOP+200,2],[TX+TW/2+9,TOP+460,4]]){const a=Math.pow(.5+.5*Math.sin(TAU*t/L*12+p),6);circle(c,x,y,2.6,rgba('#ff5a4a',.5+.5*a));glow(c,x,y,20,'#ff4a3a',a*.7)}

  // ---- chopsticks: drawn in oblique projection. z>0 is the near side
  const proj=(x,y,z)=>[x-z*.55,y+z*.85];
  const ang=lerp(.55,.035,shut),ARM=232,Z=24;
  function arm(side){const z0=side*Z,dx=-Math.cos(ang)*ARM,dz=side*Math.sin(ang)*ARM*.62;
    const pt=(u,h)=>proj(FACE+dx*u,AY+h,z0+dz*u);
    const lit=side>0?'#8a7686':'#5a5266',dk=side>0?'#2a2734':'#242230';
    poly(c,[pt(0,0),pt(1,0),pt(1,11),pt(.8,15),pt(0,44)],rgba(dk,.55));
    const top=u=>pt(u,0),bot=u=>pt(u,u<.8?44-u*36:15-(u-.8)*20);
    for(let i=0;i<10;i++){const a=i/10,b=(i+1)/10;line(c,...top(a),...bot(b),lit,2.4);line(c,...bot(b),...top(b),lit,2)}
    line(c,...bot(0),...bot(.8),dk,6);line(c,...bot(.8),...bot(1),dk,6);
    line(c,...top(0),...top(1),lit,8);line(c,...pt(0,-3),...pt(1,-3),side>0?'#ffc7a2':'#c89692',2);
    line(c,...pt(.3,-6),...pt(.97,-6),'#201e28',3);              // catch rail
    const tip=pt(1,5);circle(c,...tip,6,dk);circle(c,...tip,2.5,'#ffcf9e')}
  function carriage(){rrect(c,FACE-12,AY-30,TW+24,96,5,'#35323f');
    for(let i=0;i<4;i++){const x=FACE-8+i*(TW+16)/4;line(c,x,AY-24,x+(TW+16)/4,AY+60,'#6b6274',3);line(c,x+(TW+16)/4,AY-24,x,AY+60,'#4b4656',2)}
    line(c,FACE-12,AY-30,FACE+TW+12,AY-30,'#f0b694',2);line(c,FACE-12,AY-30,FACE-12,AY+66,'#d89a84',2);
    for(const x of[FACE+10,TX+22])line(c,x,TOP,x,AY-30,rgba('#211f2a',.8),1.4)}
  carriage();arm(-1);

  // ---- exhaust glow on everything nearby
  if(thrust>0)glow(c,bx,Math.min(bottom+70,GY),250,'#ff8b3d',.55*flick);

  // ---- booster
  if(booster>0){c.save();c.globalAlpha=booster;c.translate(bx,by);c.rotate(tilt);
    const W=54,h=W/2;
    if(thrust>.01){c.globalAlpha=booster*thrust;const len=(225+80*(1-fall))*(.75+.25*thrust)*(.93+.07*noise(t*23))*(1-.3*step(t,9.4,10.8));
      K.flame(c,0,328,Math.min(len,Math.max(70,GY-bottom+45)),W*1.15,t,Math.PI/2,'#fffbea','#ff7a30',5);
      K.flame(c,-10,328,len*.6,W*.4,t+3,Math.PI/2+.02,'#ffffff','#ffb35a');K.flame(c,11,328,len*.55,W*.4,t+7,Math.PI/2-.02,'#ffffff','#ffb35a');
      glow(c,0,338,75,'#fff0c8',.9*flick);c.globalAlpha=booster}
    const steel=grad(c,-h,0,h,0,[[0,'#ffd2ae'],[.07,'#fbe6da'],[.2,'#b9a9b4'],[.36,'#e9dcdc'],[.55,'#8b849a'],[.74,'#4d4a63'],[.9,'#7d6b80'],[1,'#383450']]);
    // engine bay and nozzles
    for(let i=-2;i<=2;i++)poly(c,[[i*9-3.5,320],[i*9+3.5,320],[i*9+5,332],[i*9-5,332]],thrust>.2?'#ffc27a':'#2b2730');
    poly(c,[[-h,8],[h,8],[h,316],[h-2,322],[-h+2,322],[-h,316]],steel);
    // ring welds and tank domes
    for(let y=18;y<316;y+=9.6){line(c,-h+1,y,h-1,y,rgba('#3a3050',.22),.8);line(c,-h+1,y+1.2,h-1,y+1.2,rgba('#fff2e8',.14),.8)}
    for(const y of[96,214])line(c,-h,y,h,y,rgba('#2e2844',.5),1.5);
    c.fillStyle=grad(c,0,96,0,214,[rgba('#eef2ff',0),rgba('#eef2ff',.16),rgba('#eef2ff',0)]);c.fillRect(-h,96,W,118);  // frost on the LOX tank
    c.fillStyle=grad(c,0,250,0,322,[rgba('#3a1c20',0),rgba('#4a2a30',.6)]);c.fillRect(-h,250,W,72);                      // re-entry soot
    line(c,8,30,8,296,rgba('#2e2a40',.55),3);line(c,6.5,30,6.5,296,rgba('#fff0e4',.35),1);
    // chines
    for(const[x,w,col]of[[-h-2,7,'#cfa89a'],[h-3,7,'#453f58'],[-9,5,'#a999a4']]){poly(c,[[x+w/2-1,222],[x+w,240],[x+w,318],[x,318],[x,240],[x+w/2-2,222]],col);line(c,x+1,240,x+1,318,rgba('#ffe0c8',.55),1)}
    line(c,-h+.8,10,-h+.8,318,'#ffdcb8',1.6);
    // hot staging ring
    rrect(c,-h,-37,W,45,2,grad(c,-h,0,h,0,['#d7b0a0','#8d8294','#55506a','#2f2b42']));
    for(let i=0;i<9;i++){const a=(i-4)*.32,x=Math.sin(a)*h*.97,w=Math.max(1.2,4.4*Math.cos(a));rrect(c,x-w/2,-27,w,25,2,'#171521')}
    line(c,-h,-37,h,-37,'#ffe0c4',2);line(c,-h,-30,h,-30,rgba('#171521',.7),2);line(c,-h,4,h,4,'#2b2638',3);
    ellipse(c,0,-37,h-2,3,'#2a2434');
    // grid fins: two in profile, one face-on
    for(const k of[-1,1]){const x=k*h,col=k<0?'#8d7480':'#3b3548';
      poly(c,[[x,9],[x+k*24,7],[x+k*26,14],[x+k*3,27]],col);line(c,x,9,x+k*24,7,k<0?'#ffd6b4':'#8d7a92',2);
      for(let i=1;i<5;i++)line(c,x+k*i*5.5,9,x+k*i*5,26-i*3.6,rgba('#1a1622',.7),1)}
    c.save();c.beginPath();c.rect(-14,8,27,31);c.fillStyle='#3d384a';c.fill();c.clip();for(let i=-6;i<7;i++){line(c,i*6-22,6,i*6+18,46,'#b39aa0',1.2);line(c,i*6+22,6,i*6-18,46,'#8a7686',1.2)}c.restore();
    c.strokeStyle='#d9b4a8';c.lineWidth=2;c.strokeRect(-14,8,27,31);
    for(const k of[-1,1])circle(c,k*(h+3),31,3.5,'#2a2634');   // catch pins
    // engine light licking up the hull
    if(thrust>0){c.globalCompositeOperation='lighter';c.fillStyle=grad(c,0,322,0,180,[rgba('#ff8a3a',.55*flick),rgba('#ff8a3a',0)]);c.fillRect(-h,180,W,142);c.globalCompositeOperation='source-over'}
    c.restore();}

  arm(1);
  // pivot housings
  for(const z of[-Z,Z]){const[x,y]=proj(FACE,AY+20,z);rrect(c,x-7,y-22,15,44,4,'#2c2936');line(c,x-6,y-20,x-6,y+20,'#c99282',1.5)}

  // ---- vapour after engine cut-off
  {const vent=(x,y,dir,t0,t1,rate,spread)=>emit(t,rate,2,(i,u)=>{const k=((i%(rate*L))+rate*L)%(rate*L),a=pulse(i/rate,t0,t1,.6);puff(c,x+dir*out(u)*spread*(.6+hash(k))+u*16,y+u*u*55+(hash(k*3)-.5)*14,6+u*30,'#ffe9e0',.6*a*(1-u)*booster)},t0,t1);
    vent(1040-26,AY+318,-1,10.8,14.4,14,75);vent(1040+26,AY+318,1,10.8,14.4,14,60);vent(1040-27,AY+108,-1,11.2,13.8,10,55);
    vent(1040,AY-36,-1,11,14,8,40)}

  // ---- billowing dust, lit from within
  {const rate=42,life=4.4,N=rate*L;
    emit(t,rate,life,(i,u)=>{const k=((i%N)+N)%N,h1=hash(k*1.7),h2=hash(k*5.3),born=i/rate,power=step(born,3.6,6.4)*(1-step(born,9.6,11.2));if(power<=0)return;
      const d=k%2?1:-1,x=1036+d*(20+out(u)*(90+h1*330)),y=GY-6-h2*30-out(u)*h2*h2*135,r=26+u*(62+56*h1),a=power*Math.min(1,u*8)*Math.pow(1-u,1.2);
      const lit=near*Math.exp(-Math.abs(x-bx)/150);
      puff(c,x,y+r*.18,r,'#5d4558',a*.75);puff(c,x,y-r*.12,r*.8,'#e7ab92',a*.8);if(lit>.05)puff(c,x,y,r*.75,'#ff9340',a*lit*.95)},3.6,11.2)}

  // ---- foreground: marsh water, onlookers, birds
  band('fore',760,960,g=>{
    g.beginPath();g.moveTo(-100,960);for(let x=-100;x<=1700;x+=14)g.lineTo(x,872+11*noise(x*.012)-22*Math.exp(-Math.pow((x-1420)/230,2)));g.lineTo(1700,960);g.closePath();g.fillStyle='#17121d';g.fill();
    for(let i=0;i<260;i++){const x=hash(i*6.7)*1800-100,y=882+hash(i)*40-22*Math.exp(-Math.pow((x-1420)/230,2)),h=10+hash(i*2)*30;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+4,y-h*.6,x+(hash(i*3)-.4)*18,y-h);g.strokeStyle='#17121d';g.lineWidth=1.8;g.stroke()}
  },s.px*-30);
  for(let i=0;i<13;i++){const x=1270+i*24+hash(i)*10+s.px*-30,y=855+11*noise((x-s.px*-30)*.012)-hash(i*3)*4,h=17+hash(i*7)*8,up=step(t,10.5+hash(i)*.8,11.3+hash(i)*.8)*(1-step(t,14,15));
    line(c,x,y,x,y-h,'#120e18',6);circle(c,x,y-h-4,4,'#120e18');line(c,x-3,y,x-3,y+9,'#120e18',2.6);line(c,x+3,y,x+3,y+9,'#120e18',2.6);
    if(i%3!=1)for(const k of[-1,1])line(c,x,y-h+4,x+k*8,y-h+12-up*(17+3*Math.sin(TAU*t/L*24+i)),'#120e18',2.4);
    line(c,x-2.5,y-h-5,x-2.5,y-4,rgba('#ffae78',.45),1)}
  for(let i=0;i<16;i++){const scare=step(t,4.5+hash(i)*1.5,13)*(1-step(t,13,15.9));
    const x=((hash(i*9)*1900+t*1900/L)%1900)-150+40*Math.sin(TAU*t/L+i),y=600+hash(i*4)*130-scare*hash(i*2)*110+8*Math.sin(TAU*t/L*4+i),f=Math.sin(TAU*t/L*(36+i%5*2)+i*2)*5,z=.6+hash(i*5)*.7;
    at(c,x,y,0,z,()=>{c.beginPath();c.moveTo(-10,-f);c.quadraticCurveTo(-4,-3,0,1);c.quadraticCurveTo(4,-3,10,-f);c.strokeStyle='#2a1f33';c.lineWidth=2;c.stroke()})}
}});
