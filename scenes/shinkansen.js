// Tokaido Shinkansen, 0 Series, sweeping past Mount Fuji in cherry blossom season.
K.scene('shinkansen',{loop:12,poster:2.55,draw(c,t,s){
  const {TAU,clamp,hash,rgba,grad,rgrad,at,poly,line,circle,ellipse,rrect,glow,puff,sprite}=K;
  const L=s.loop,q=K.q,M=34,RAIL=540,V=900,nose=-140+V*(t-.9);
  const Y=h=>RAIL-h*M;
  // screen-width strip cached between y0 and y1, covering x -100..1700
  const band=(key,y0,y1,fn,dx=0)=>{const im=sprite('shk-'+key+q,Math.ceil(1800*q),Math.ceil((y1-y0)*q),g=>{g.scale(q,q);g.translate(100,-y0);g.lineCap='round';g.lineJoin='round';fn(g)});c.drawImage(im,dx-100,y0,1800,y1-y0)};
  const blossom=(g,x,y,r,a=1)=>{for(let i=0;i<5;i++){const th=i*TAU/5+x;g.beginPath();g.ellipse(x+Math.cos(th)*r*.6,y+Math.sin(th)*r*.6,r*.62,r*.45,th,0,TAU);g.fillStyle=rgba(i<2?'#ffe9f0':'#f9bfd1',a);g.fill()}g.beginPath();g.arc(x,y,r*.24,0,TAU);g.fillStyle=rgba('#d9587e',a);g.fill()};
  const clump=(g,x,y,r,seed)=>{for(let i=0;i<14;i++){const bx=x+(hash(seed+i)-.5)*r*2,by=y+(hash(seed*2+i)-.5)*r*1.2,br=r*(.3+.3*hash(seed+i*3));g.beginPath();g.arc(bx,by,br,0,TAU);g.fillStyle=rgrad(g,bx-br*.3,by-br*.4,br*1.5,[[0,'#fff0f4'],[.55,'#f4b4c8'],[1,'#c97f9d']]);g.fill()}
    for(let i=0;i<r*1.6;i++){const a=hash(seed+i*7)*TAU,d=Math.sqrt(hash(seed+i*11))*r*1.25;g.beginPath();g.arc(x+Math.cos(a)*d,y+Math.sin(a)*d*.65,1.4+hash(i)*2,0,TAU);g.fillStyle=i%3?'#fff4f7':'#e58aa8';g.fill()}};

  // ---- sky
  K.sky(c,s); K.sun(c,1420+s.px*-3,235,26,'#fff1d8',.9);
  for(let i=0;i<5;i++){const x=i*390-40+28*Math.sin(TAU*t/L+i*2);K.cloud(c,x+s.px*-6,75+hash(i+2)*120,230+hash(i)*200,i+11,'#ffffff','#a9c4dd',.7)}

  // ---- Fuji
  const FX=800,FT=128,FB=545;
  const fuji=g=>{g.beginPath();g.moveTo(FX-760,FB);g.bezierCurveTo(FX-460,FB-60,FX-250,FB-190,FX-78,FT+8);
    g.lineTo(FX-58,FT);g.lineTo(FX-30,FT+9);g.lineTo(FX-4,FT+2);g.lineTo(FX+28,FT+10);g.lineTo(FX+52,FT-1);g.lineTo(FX+76,FT+7);
    g.bezierCurveTo(FX+250,FB-195,FX+450,FB-55,FX+790,FB);g.closePath()};
  const snow=g=>{g.beginPath();g.moveTo(FX-300,FT-20);g.lineTo(FX-300,330);
    const tips=[[-240,306],[-205,268],[-182,312],[-150,262],[-128,284],[-106,322],[-88,256],[-66,276],[-46,340],[-30,290],[-14,268],[4,300],[22,262],[38,296],[52,358],[64,300],[80,272],[104,314],[126,258],[148,278],[168,318],[190,266],[226,322],[254,296],[300,335]];
    let px=FX-300,py=330;for(const[dx,y]of tips){const x=FX+dx;g.quadraticCurveTo((px+x)/2+(y>py?4:-4),(py+y)/2+(y>py?-10:10),x,y);px=x;py=y}g.lineTo(FX+300,FT-20);g.closePath()};
  band('fuji',100,570,g=>{
    fuji(g);g.fillStyle=grad(g,0,FT,0,FB,[[0,'#4f6b9c'],[.45,'#6684b0'],[1,'#b3cbdd']]);g.fill();
    g.save();fuji(g);g.clip();
    // warm lit flank to the right
    poly(g,[[FX+10,FT],[FX+90,FT],[FX+800,FB],[FX+130,FB]],grad(g,FX,0,FX+450,0,[rgba('#e7a9a9',0),rgba('#f0b6a4',.45)]));
    for(let i=0;i<34;i++){const u=hash(i*3)*2-1,x=FX+u*70;line(g,x,FT+20,FX+u*(360+hash(i)*300),FB,rgba(i%2?'#2f4670':'#c3d3ea',.13),2+hash(i*5)*5)}
    // snow cap with drip gullies
    snow(g);
    g.fillStyle=grad(g,FX-180,0,FX+200,0,[[0,'#cfdcf3'],[.45,'#f4f7ff'],[.7,'#fff6f0'],[1,'#ffd9cc']]);g.fill();
    g.save();g.clip();for(let i=0;i<22;i++){const u=hash(i*9)*2-1;line(g,FX+u*60,FT+12,FX+u*240+hash(i)*20,250+hash(i*4)*110,rgba(u<.1?'#8ea6d4':'#d9a9ac',.4),1.5+hash(i*2)*4)}g.restore();
    g.fillStyle=grad(g,0,360,0,FB,[rgba('#dcecf2',0),rgba('#dcecf2',.75)]);g.fillRect(FX-800,360,1600,FB-360);
    g.restore();
    line(g,FX-78,FT+8,FX-200,250,rgba('#ffffff',.35),1.5);
  },s.px*-7);

  // ---- rice paddies mirroring sky and mountain
  c.fillStyle=grad(c,0,600,0,900,[[0,'#f3dfd2'],[.2,'#a9cfe0'],[.65,'#4f92bd'],[1,'#2c658e']]);c.fillRect(-100,600,1800,360);
  band('mirror',600,960,g=>{g.save();g.translate(0,600);g.scale(1,-.78);g.translate(0,-545);fuji(g);g.fillStyle=grad(g,0,FT,0,FB,[[0,'#3f5c8e'],[1,'#8fb4cc']]);g.fill();g.save();fuji(g);g.clip();snow(g);g.fillStyle='#c3d5ee';g.fill();g.restore();g.restore()});
  {const im=sprite('shk-mirror'+q,1,1,()=>{}),dx=s.px*-7;c.save();c.globalAlpha=.45;for(let i=0;i<36;i++){const y=600+i*8,sh=Math.sin(TAU*t/L*5+i*.9)*(1+i*.25);c.drawImage(im,0,i*8*q,1800*q,8*q,dx-100+sh,y,1800,8)}c.restore()}
  band('paddy',590,960,g=>{
    const bund=(y0,y1,w)=>{g.beginPath();g.moveTo(-100,y0);g.lineTo(1700,y1);g.strokeStyle='#5f7a3c';g.lineWidth=w;g.stroke();g.beginPath();g.moveTo(-100,y0-w*.42);g.lineTo(1700,y1-w*.42);g.strokeStyle='#b3c46a';g.lineWidth=w*.22;g.stroke()};
    bund(604,602,8);bund(645,657,9);bund(722,704,13);bund(838,860,22);
    for(let k=-9;k<=9;k++){const x=800+k*230;line(g,800+k*95,604,x+k*120,900,'#647f3e',5);line(g,800+k*95,602,x+k*120,896,rgba('#c3d07a',.6),1.4)}
    for(let r=0;r<13;r++){const y=614+r*r*1.75+r*4,sc=(y-585)/240,gap=14+sc*44;for(let x=-100+hash(r)*gap;x<1700;x+=gap){const jx=x+(hash(x+r)-.5)*4;g.strokeStyle=rgba('#4f7d33',.7);g.lineWidth=.8+sc*1.4;g.beginPath();for(const d of[-1,0,1]){g.moveTo(jx,y);g.quadraticCurveTo(jx+d*sc*3,y-sc*8,jx+d*sc*9,y-sc*(13-Math.abs(d)*3))}g.stroke()}}
  });
  for(let i=0;i<60;i++){const y=585+hash(i*3)*300,x=hash(i*7)*1800-100;c.fillStyle=rgba('#ffffff',.2+.25*Math.sin(TAU*t/L*(4+i%5)+i));c.fillRect(x,y,16+hash(i)*50,1.6)}

  // ---- foothills, town and sakura along the valley
  band('hills',420,620,g=>{
    K.ridge(g,492,24,.006,4,grad(g,0,470,0,560,['#6f98ae','#a9c6c4']));
    K.ridge(g,536,14,.008,19,grad(g,0,515,0,590,['#5d8676','#86a985']));
    for(let i=0;i<60;i++){const x=hash(i*4.4)*1800-100,y=572+hash(i)*16,w=12+hash(i*2)*20;rrect(g,x,y,w,13,1,i%3?'#efe7da':'#cfd9e0');poly(g,[[x-4,y],[x+w*.25,y-7],[x+w*.75,y-7],[x+w+4,y]],i%4?'#4c5d72':'#8a5b52')}
    for(let i=0;i<70;i++){const x=hash(i*6.1)*1800-100,y=586+hash(i*3)*16,r=6+hash(i*8)*9;circle(g,x,y,r,rgrad(g,x-r*.3,y-r*.4,r*1.4,[[0,i%3?'#ffe4ee':'#7da56b'],[1,i%3?'#d88aa8':'#3f6a4c']]))}
  },s.px*-11);

  // ---- viaduct
  band('via',300,760,g=>{
    for(let x=-60;x<1720;x+=215){poly(g,[[x-16,RAIL+24],[x+16,RAIL+24],[x+21,690],[x-21,690]],grad(g,x-21,0,x+21,0,['#8f939c','#d9d6d0','#f3e6da']));rrect(g,x-34,RAIL+22,68,13,3,'#bdbab6');ellipse(g,x,691,34,5,rgba('#1f3a3a',.35));
      g.fillStyle=grad(g,0,694,0,755,[rgba('#e8e4de',.4),rgba('#e8e4de',0)]);g.fillRect(x-19,694,38,62)}
    g.fillStyle=grad(g,0,RAIL,0,RAIL+27,[[0,'#f6efe4'],[.3,'#d9d4cd'],[1,'#7e828d']]);g.fillRect(-100,RAIL+3,1800,23);
    line(g,-100,RAIL+9,1700,RAIL+9,rgba('#6a6d78',.55),1.5);for(let x=-90;x<1700;x+=54)line(g,x,RAIL+11,x,RAIL+24,rgba('#6a6d78',.35),1.2);
    line(g,-100,RAIL+2,1700,RAIL+2,'#5b5650',4);line(g,-100,RAIL,1700,RAIL,'#e9e4da',1.4);
    // catenary
    const gap=340;for(let x=-40;x<1720;x+=gap){g.fillStyle=grad(g,x-4,0,x+4,0,['#5d6672','#cfd6dc']);g.fillRect(x-4,328,8,RAIL-325);line(g,x,348,x+34,348,'#5d6672',3);line(g,x,372,x+34,386,'#5d6672',2);line(g,x,332,x+34,348,'#5d6672',1.5)}
    g.beginPath();for(let x=-40-gap;x<1720;x+=gap){g.moveTo(x+34,348);g.quadraticCurveTo(x+34+gap/2,394,x+34+gap,348);for(let k=1;k<7;k++){const u=k/7,y=348+92*u*(1-u);g.moveTo(x+34+u*gap,y);g.lineTo(x+34+u*gap,388)}}g.strokeStyle=rgba('#39424f',.65);g.lineWidth=1.1;g.stroke();
    line(g,-100,388,1700,388,rgba('#39424f',.8),1.4);
  });

  // ---- the train. Car sprites are drawn in metres: x = distance behind the tip, h = height above rail
  const CAR=25*M,H=190;
  const car=(lead,panto)=>sprite('shk-car'+lead+panto+q,Math.ceil((CAR+20)*q),Math.ceil(H*q),g=>{
    g.scale(q,q);g.lineCap='round';g.lineJoin='round';
    const X=d=>CAR+10-d*M,y=h=>175-h*M,P=(d,h)=>[X(d),y(h)];
    // bogies
    for(const d of[lead?5:3.4,21.6]){rrect(g,X(d+2),y(1),4*M,.55*M,6,'#23262e');for(const k of[-1.25,1.25]){circle(g,X(d+k),y(.45),.45*M,'#2b2e36');circle(g,X(d+k),y(.45),.27*M,'#767d88')}rrect(g,X(d+.7),y(.8),1.4*M,.3*M,4,'#4b505b')}
    const body=()=>{g.beginPath();
      if(lead){g.moveTo(...P(24.85,3.95));g.lineTo(...P(6.6,3.95));g.bezierCurveTo(...P(5.8,3.94),...P(5.5,3.8),...P(5,3.55));g.lineTo(...P(4.1,3.02));
        g.bezierCurveTo(...P(2.8,2.9),...P(1.3,2.75),...P(.65,2.28));g.bezierCurveTo(...P(.25,2),...P(.2,1.5),...P(.45,1.15));g.bezierCurveTo(...P(.9,.62),...P(1.7,.45),...P(3,.45));g.lineTo(...P(24.85,.62))}
      else{g.moveTo(...P(24.85,3.95));g.lineTo(...P(.4,3.95));g.quadraticCurveTo(...P(.05,3.93),...P(.05,3.55));g.lineTo(...P(.05,.62));g.lineTo(...P(24.85,.62))}
      g.lineTo(...P(24.95,3.55));g.quadraticCurveTo(...P(24.95,3.93),...P(24.85,3.95));g.closePath()};
    body();g.fillStyle=grad(g,0,y(3.95),0,y(.45),[[0,'#c9d3df'],[.08,'#ffffff'],[.4,'#fbf8f0'],[.72,'#efe9df'],[1,'#a9adb8']]);g.fill();
    g.save();body();g.clip();
      const blue=grad(g,0,y(3.05),0,y(2),['#1d5bb8','#0f3e8f']);
      // window band
      g.beginPath();g.moveTo(...P(25,3.05));
      if(lead){g.lineTo(...P(6.4,3.05));g.bezierCurveTo(...P(5.5,3.1),...P(5.2,3.75),...P(4.9,3.7));g.lineTo(...P(3.6,2.95));g.bezierCurveTo(...P(4.2,2.35),...P(5,2.1),...P(6.4,2.1))}else{g.lineTo(...P(0,3.05));g.lineTo(...P(0,2.1))}
      g.lineTo(...P(25,2.1));g.closePath();g.fillStyle=blue;g.fill();
      // skirt band, sweeping up round the nose
      g.beginPath();g.moveTo(...P(25,1.22));
      if(lead){g.lineTo(...P(4.5,1.22));g.bezierCurveTo(...P(2.4,1.22),...P(1.3,1.55),...P(.2,1.75));g.lineTo(...P(0,.2));g.lineTo(...P(3,.2));g.lineTo(...P(4.5,.82))}else{g.lineTo(...P(0,1.22));g.lineTo(...P(0,.82))}
      g.lineTo(...P(25,.82));g.closePath();g.fillStyle=grad(g,0,y(1.7),0,y(.6),['#2364c0','#0d3478']);g.fill();
      g.fillStyle=grad(g,0,y(.82),0,y(.45),['#8d94a2','#464b58']);g.fillRect(X(25),y(.8),CAR-(lead?4.6*M:0),.4*M);
      g.fillStyle=grad(g,0,y(2.1),0,y(1.3),[rgba('#ffb8a0',0),rgba('#ffb8a0',.16)]);g.fillRect(X(25),y(2.05),CAR,.75*M);
    g.restore();
    body();g.strokeStyle=rgba('#4b5a78',.45);g.lineWidth=1;g.stroke();
    line(g,...P(24.7,3.62),...P(lead?6.4:.3,3.62),rgba('#5c6a86',.4),1);
    // windows and doors
    const glass=(x,yy,w,h)=>{rrect(g,x-1.5,yy-1.5,w+3,h+3,7,'#e8edf4');rrect(g,x,yy,w,h,6,grad(g,x,yy,x+w*.4,yy+h,[[0,'#cfe6f5'],[.4,'#5b7b98'],[1,'#1a2a40']]));poly(g,[[x+w*.55,yy+2],[x+w*.72,yy+2],[x+w*.45,yy+h-2],[x+w*.28,yy+h-2]],rgba('#ffffff',.22))};
    for(let d=lead?7.9:2.3;d<21.6;d+=1.95)glass(X(d+1.45),y(2.9),1.45*M,.66*M);
    for(const d of lead?[6.5,22.8]:[.75,22.8]){g.strokeStyle=rgba('#3d4c6c',.6);g.lineWidth=1.3;g.strokeRect(X(d+.95),y(3.3),.95*M,2.35*M);glass(X(d+.72),y(2.95),.48*M,.7*M);line(g,...P(d+1.08,2.2),...P(d+1.08,1.4),'#8b94a8',2)}
    if(lead){
      poly(g,[P(5.45,3.68),P(5.02,3.5),P(4.3,3.07),P(5.3,3.07)],grad(g,X(5.4),y(3.7),X(4.4),y(3),['#d5effa','#416383','#132238']),'#eef2f8',2);
      poly(g,[P(6.15,3.55),P(5.65,3.55),P(5.5,3.07),P(6.15,3.07)],grad(g,0,y(3.55),0,y(3),['#9fc4da','#1a2c46']),'#eef2f8',2);
      // nose dome, headlight, coupler cover
      circle(g,...P(.42,1.72),.56*M,rgrad(g,X(.42)-4,y(1.72)-7,.75*M,[[0,'#ffffff'],[.5,'#f2ead6'],[1,'#a9a59c']]));
      g.beginPath();g.arc(...P(.42,1.72),.56*M,0,TAU);g.strokeStyle=rgba('#4b5a78',.4);g.lineWidth=1;g.stroke();
      ellipse(g,...P(1.5,1.78),9,6.5,'#1a2440',.2);ellipse(g,...P(1.48,1.78),6,4.4,'#fff5c8',.2);
      line(g,...P(3.2,2.82),...P(1,2.5),rgba('#ffffff',.95),3);line(g,...P(3,1.95),...P(1.4,2.05),rgba('#ffffff',.7),2);
      line(g,...P(4.2,3),...P(3.9,.7),rgba('#4b5a78',.3),1);
    }
    if(panto){line(g,...P(18,3.95),...P(17,4.3),'#3a414e',3);line(g,...P(17,4.3),...P(17.9,4.62),'#3a414e',2.4);line(g,...P(18.5,4.62),...P(17.3,4.62),'#2b303a',3)}
    for(const d of[9,13,17.5,21])if(!panto||d!=17.5)rrect(g,X(d+1.6),y(4.14),1.6*M,.2*M,4,'#b9c2cf');
  });
  const N=8,draw=(im,x,flip)=>{if(flip){c.save();c.translate(x,0);c.scale(-1,1);c.drawImage(im,-CAR-10,RAIL-175,CAR+20,H);c.restore()}else c.drawImage(im,x-CAR-10,RAIL-175,CAR+20,H)};
  // soft reflection glow and shadow under the train
  const tail=nose-N*CAR;
  if(nose>-100&&tail<1700){
    c.fillStyle=rgba('#2a3350',.3);c.fillRect(Math.max(-100,tail+40),RAIL-2,Math.max(0,Math.min(1700,nose-60)-Math.max(-100,tail+40)),6);
    c.fillStyle=grad(c,0,696,0,765,[rgba('#f6f4ee',.34),rgba('#f6f4ee',0)]);const a=Math.max(-100,tail),b=Math.min(1700,nose-20);if(b>a){c.fillRect(a,700,b-a,30);c.fillStyle=rgba('#1d5bb8',.3);c.fillRect(a,712,b-a,7)}
    for(let i=0;i<N;i++){const front=nose-i*CAR;if(front<-120||front-CAR>1720)continue;
      if(i==0)draw(car(true,false),front,false);else if(i==N-1)draw(car(true,false),front-CAR,true);else draw(car(false,i%2==1),front,false);
      if(i>0)rrect(c,front-4,Y(3.75),8,3.1*M,2,'#4a5163')}
    glow(c,nose-50,Y(1.78),24,'#fff0c0',.5);
    // air streaks peeling off the body
    for(let i=0;i<16;i++){const x=nose-60-((hash(i)*900+t*520)%900),y=Y(.7+hash(i*3)*3.6);if(x>tail)line(c,x,y,x-50-hash(i*5)*90,y,rgba('#ffffff',.35*hash(i*7)),1.5)}
  }

  // ---- foreground: cherry boughs and trees
  const bough=(key,x0,y0,fn,sw,px)=>{c.save();c.translate(x0+px,y0);c.rotate(sw);c.translate(-x0,-y0);band(key,-60,960,fn);c.restore()};
  bough('top',1720,-20,g=>{const br=(pts,w)=>{g.beginPath();g.moveTo(pts[0],pts[1]);g.bezierCurveTo(...pts.slice(2));g.strokeStyle='#4a2f33';g.lineWidth=w;g.stroke()};
    br([1720,10,1560,40,1470,130,1290,120],20);br([1560,60,1520,150,1540,200,1470,260],9);br([1450,118,1400,60,1320,50,1230,60],7);br([1700,40,1660,160,1650,230,1600,310],11);
    for(const[x,y,r,k]of[[1660,30,62,1],[1530,75,48,2],[1400,118,40,3],[1300,122,34,4],[1235,62,26,5],[1330,55,24,6],[1470,255,34,7],[1530,190,28,8],[1600,305,40,9],[1665,190,50,10],[1700,110,55,11]])clump(g,x,y,r,k*13);
    for(let i=0;i<26;i++)blossom(g,1240+hash(i*3)*420,60+hash(i*5)*190,4+hash(i)*5)},.012*Math.sin(TAU*t/L*2),s.px*-34);
  bough('low',1650,960,g=>{g.beginPath();g.moveTo(1640,930);g.bezierCurveTo(1600,800,1630,760,1570,700);g.strokeStyle='#4a2f33';g.lineWidth=30;g.stroke();line(g,1605,800,1490,730,'#4a2f33',10);line(g,1590,740,1660,650,'#4a2f33',9);
    for(const[x,y,r,k]of[[1560,690,66,21],[1660,650,70,22],[1480,735,44,23],[1650,760,60,24],[1420,850,30,25]])clump(g,x,y,r,k*7)},.008*Math.sin(TAU*t/L*3+1),s.px*-40);
  bough('left',-100,-60,g=>{g.beginPath();g.moveTo(-100,70);g.bezierCurveTo(40,80,90,40,230,70);g.strokeStyle='#4a2f33';g.lineWidth=13;g.stroke();
    for(const[x,y,r,k]of[[-40,60,60,31],[70,55,42,32],[170,66,30,33],[235,70,20,34]])clump(g,x,y,r,k*5)},.01*Math.sin(TAU*t/L*2+2),s.px*-30);

  // ---- petals: drifting, then whirled up by the passing train
  const petal=sprite('shk-petal',32,32,g=>{g.translate(16,16);g.beginPath();g.moveTo(-13,0);g.bezierCurveTo(-6,-12,9,-11,13,-3);g.lineTo(8,0);g.lineTo(13,3);g.bezierCurveTo(9,11,-6,12,-13,0);g.fillStyle=grad(g,-13,0,13,0,['#f08fae','#ffe3ec']);g.fill()});
  const wrap=(v,m)=>((v%m)+m)%m;
  for(let i=0;i<150;i++){const h1=hash(i*1.3),h2=hash(i*2.9),h3=hash(i*4.7);
    let x=wrap(h1*1900-t*1900/L*(1+(i%2)),1900)-150,y=wrap(h2*900+t*900/L*(1+(i%3==0)),900)+14*Math.sin(TAU*t/L*(3+i%4)+i),z=4+h3*h3*11;
    if(i>=80){y=Y(.2+hash(i*8)*4.6)+22*Math.sin(TAU*t/L*(2+i%3)+i);x=wrap(h1*1900-t*1900/L,1900)-150}
    const tau=(nose-200-x)/V;let fast=0;
    if(tau>0){const k=Math.min(1,tau*3)*Math.exp(-tau*.9);x+=k*(120+90*h2)+Math.cos(tau*8+i)*55*k;y+=Math.sin(tau*8+i)*62*k-k*35*h3;fast=k}
    c.save();c.translate(x+s.px*-24*h3,y);c.rotate(i+TAU*t/L*(2+i%5)+fast*9);c.scale(1,.35+.65*Math.abs(Math.sin(TAU*t/L*(3+i%4)+i)));c.drawImage(petal,-z,-z,z*2,z*2);c.restore()}
}});
