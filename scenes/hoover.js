// Hoover Dam from downstream and above: arch face, intake towers, U-shaped powerhouse, canyon-wall jets.
K.scene('hoover',{loop:16,poster:8.5,draw(c,t,s){
  const {TAU,lerp,clamp,step,hash,noise,rgba,mix,grad,rgrad,poly,line,circle,ellipse,glow,puff}=K;
  const L=s.loop,bez=(a,b,d,u)=>[(1-u)*(1-u)*a[0]+2*u*(1-u)*b[0]+u*u*d[0],(1-u)*(1-u)*a[1]+2*u*(1-u)*b[1]+u*u*d[1]];
  const crest=u=>[lerp(490,1390,u),306-56*Math.sin(Math.PI*u)];
  const toe=u=>[lerp(772,1108,u),668-16*Math.sin(Math.PI*u)];
  // face point: u across, v down (0 crest, 1 toe); the flanks follow a V-shaped canyon
  const face=(u,v)=>{const a=crest(u),b=toe(u),k=Math.pow(v,.82);return[lerp(a[0],b[0],k),lerp(a[1],b[1],v)]};
  const bg=s.px*-8,fg=s.px*-22;

  K.sky(c,s);K.sun(c,170+bg,118,26,'#fff0c4');
  for(let i=0;i<4;i++){const x=((hash(i+3)*2200+t/L*2200)%2200)-300;K.cloud(c,x,70+hash(i*5)*80,240+hash(i)*180,i+3,'#fff0d8','#c79a92',.6)}

  // distant ranges, the far canyon and Lake Mead
  K.layer(c,'hoover-far',g=>{
    K.ridge(g,190,30,.006,4,'#b98579',.5);K.ridge(g,215,24,.009,9,'#a66b62',.5);
    g.fillStyle=grad(g,0,214,0,330,['#7fb0b4','#24687c']);g.fillRect(-100,218,1800,200);
    for(let i=0;i<70;i++){const x=480+hash(i)*900,y=222+hash(i*3)*70;line(g,x,y,x+12+hash(i*7)*36,y,rgba('#eaf6ee',.2),1)}
    for(const [pts,col] of [[[[380,150],[470,160],[540,190],[610,196],[660,228],[700,250],[640,262],[560,300],[380,340]],'#9c5a4e'],
      [[[1500,140],[1400,170],[1330,166],[1270,205],[1190,214],[1150,240],[1230,262],[1300,300],[1500,340]],'#b86c50'],
      [[[700,206],[760,196],[820,212],[900,218],[880,224],[760,226]],'#a8766c'],[[[1000,218],[1070,200],[1130,206],[1200,192],[1230,226],[1080,228]],'#b07a69']]){
      poly(g,pts,col);for(let k=0;k<pts.length-3;k++){const p=pts[k];poly(g,[p,[p[0]+22,p[1]+8],[p[0]+8,p[1]+55]],rgba('#4a2a30',.22))}}
  },bg);

  // intake towers standing in the lake, with their footbridges
  const tower=(x,y,h,r)=>{
    const body=grad(c,x-r,0,x+r,0,['#f6e3c2','#d8bd9a','#8b7268']);
    poly(c,[[x-r*1.08,y],[x-r*.86,y-h],[x+r*.86,y-h],[x+r*1.08,y]],body);
    for(const k of[-.62,-.2,.24,.66])line(c,x+k*r*1.05,y,x+k*r*.85,y-h+4,rgba('#5d4640',.38),r*.11);
    K.rrect(c,x-r*1.12,y-h-6,r*2.24,8,2,body);K.rrect(c,x-r*.8,y-h-r*.9,r*1.6,r*.9,1,body);
    for(let k=-2;k<=2;k++)line(c,x+k*r*.3,y-h-r*.75,x+k*r*.3,y-h-r*.15,rgba('#4a3438',.7),r*.1);
    poly(c,[[x-r*.62,y-h-r*.9],[x,y-h-r*1.35],[x+r*.62,y-h-r*.9]],'#a9785f');line(c,x,y-h-r*1.35,x,y-h-r*2,'#6d4c44',1.4);
    for(let i=0;i<3;i++)line(c,x-r*1.4,y+3+i*5,x+r*1.4,y+3+i*5,rgba('#f4e8cc',.22-.05*i),1.5)};
  c.save();c.translate(bg*.3,0);
  for(const[x,y,h,r,ux] of[[788,252,86,13,.34],[1092,250,84,13,.66],[705,296,128,19,.22],[1178,292,126,19,.79]]){
    const q=crest(ux);line(c,x,y-h*.55,q[0],q[1]-4,'#c9ad90',4);line(c,x,y-h*.55+4,q[0],q[1],'#7c625c',2);tower(x,y,h,r)}
  c.restore();

  // the concrete face
  K.layer(c,'hoover-dam',g=>{
    const outline=(grow)=>{g.beginPath();for(let i=0;i<=40;i++){const p=crest(i/40);i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1])}
      for(let i=0;i<=20;i++){const p=face(1,i/20);g.lineTo(p[0]+grow,p[1])}for(let i=30;i>=0;i--){const p=toe(i/30);g.lineTo(p[0],p[1]+grow)}
      for(let i=20;i>=0;i--){const p=face(0,i/20);g.lineTo(p[0]-grow,p[1])}g.closePath()};
    outline(24);g.fillStyle=grad(g,500,0,1380,0,[[0,'#8d766f'],[.28,'#a89080'],[.55,'#e3c7a2'],[.8,'#f7dcb0'],[1,'#dcbd97']]);g.fill();
    g.save();g.clip();
    g.fillStyle=grad(g,0,270,0,680,[[0,'rgba(255,238,205,.16)'],[.45,'rgba(90,70,90,0)'],[1,'rgba(62,42,66,.5)']]);g.fillRect(400,230,1100,460);
    for(let i=1;i<34;i++){const u=i/34;g.beginPath();for(let k=0;k<=12;k++){const p=face(u,k/12);k?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1])}g.strokeStyle=rgba('#5c4650',.17);g.lineWidth=1;g.stroke()}
    for(let j=1;j<30;j++){g.beginPath();for(let k=0;k<=30;k++){const p=face(k/30,j/30);k?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1])}g.strokeStyle=rgba(j%2?'#fff0d4':'#5c4650',.13);g.lineWidth=1.2;g.stroke()}
    for(let i=0;i<190;i++){const u=hash(i*1.7),v=hash(i*4.3),p=face(u,v*.9);line(g,p[0],p[1],p[0]+noise(i)*2,p[1]+8+hash(i)*34,rgba('#6a5058',.06+.05*hash(i*9)),2+hash(i*2)*3)}
    // shadow thrown by the left canyon wall
    poly(g,[[480,290],[600,290],[690,370],[700,430],[775,470],[765,540],[852,600],[840,690],[700,690]],rgba('#3b2748',.34));
    g.restore();
    // parapet corbels
    for(let i=0;i<=72;i++){const p=crest(i/72);poly(g,[[p[0]-4,p[1]+3],[p[0]+4,p[1]+3],[p[0]+2,p[1]+17],[p[0]-2,p[1]+17]],rgba('#fce6c0',.85));line(g,p[0]+5,p[1]+5,p[0]+4,p[1]+17,rgba('#59424a',.45),3)}
    // crest roadway and walls
    for(const[dy,col,w] of[[-4,'#6e5c60',15],[3,'#f8e2bb',4],[-12,'#e9cfa8',3]]){g.beginPath();for(let i=0;i<=50;i++){const p=crest(i/50);i?g.lineTo(p[0],p[1]+dy):g.moveTo(p[0],p[1]+dy)}g.strokeStyle=col;g.lineWidth=w;g.stroke()}
  });

  // cars on the crest (ends are hidden behind the canyon walls)
  for(let i=0;i<6;i++){const dir=i%2?1:-1,u=((i/6+hash(i)*.07+dir*t/L)%1+1)%1,p=crest(u),q=crest(u+.01),col=['#2b2028','#7a2f28','#243a4c','#2b2028','#d9c9a2','#2f4434'][i];
    K.at(c,p[0],p[1]-(dir>0?3:8),Math.atan2(q[1]-p[1],q[0]-p[0]),[dir,1],()=>{
      ellipse(c,0,1,17,3,rgba('#2a1a28',.35));K.rrect(c,-14,-9,27,7,3,col);K.rrect(c,-9,-16,15,9,[5,5,1,1],col);K.rrect(c,6,-9,9,5,2,col);
      c.fillStyle='#bfe0e4';c.fillRect(-6,-14,4,4);c.fillRect(0,-14,4,4);line(c,-8,-16,4,-16,rgba('#fff4da',.7),1);
      for(const x of[-9,9]){circle(c,x,-2,3.6,'#171218');circle(c,x,-2,1.3,'#b9a58c')}})}

  // art deco elevator towers projecting from the face
  for(const[u,len,w,h] of[[.2,62,13,18],[.4,130,19,34],[.6,130,19,34],[.8,62,13,18]]){
    const p=crest(u),x=p[0],y=p[1];
    poly(c,[[x-w/2-6,y+2],[x-w/2,y+2],[x-w*.3,y+len]],rgba('#3b2748',.3));
    poly(c,[[x-w/2,y-h],[x+w/2,y-h],[x+w*.36,y+len],[x-w*.36,y+len]],grad(c,x-w/2,0,x+w/2,0,['#c9ab8c','#fbe3b8','#e8cba2']));
    for(const k of[-.2,0,.2])line(c,x+k*w,y-h+6,x+k*w*.8,y+len-10,rgba('#634850',.45),1.4);
    K.rrect(c,x-w*.38,y-h-6,w*.76,7,1,'#f3d8ae');K.rrect(c,x-w*.22,y-h-11,w*.44,6,1,'#e2c49c');
    for(const k of[-.22,.22]){c.fillStyle='#5a3f46';c.fillRect(x+k*w-1.5,y-h+3,3,8)}}

  // river
  c.save();c.beginPath();[[776,662],[860,652],[940,649],[1030,653],[1105,662],[1420,960],[520,960]].forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.clip();
  c.fillStyle=grad(c,0,650,0,900,['#4f8f8a','#2a6a70','#123c4c']);c.fillRect(400,640,1100,320);
  poly(c,[[840,656],[1040,656],[990,800],[900,800]],rgba('#f3d9b0',.16));
  for(let i=0;i<110;i++){const d=hash(i*2.1),y=660+d*d*240,ph=(hash(i)+t/L*(2+i%3))%1,x=930+(hash(i*5)-.5)*(330+d*520)+Math.sin(ph*TAU)*9;
    line(c,x,y+ph*7,x+10+34*d,y+ph*7,rgba('#d5f2e4',.34*Math.sin(ph*Math.PI)),1+d*1.6)}
  c.restore();

  // canyon walls
  const wall=(g,pts,cols,seed,lit)=>{
    g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.fillStyle=grad(g,0,110,0,900,cols);g.fill();g.save();g.clip();
    const x0=lit?1060:-100,wd=lit?660:900;
    for(let i=0;i<170;i++){const x=x0+hash(i+seed)*wd,y=100+hash(i*3+seed)*800,w=10+hash(i*7+seed)*46,h=34+hash(i*5+seed)*140,sk=noise(i+seed)*16;
      poly(g,[[x,y],[x+w*.5,y-8],[x+w*.62+sk,y+h*.7],[x+w*.25+sk,y+h],[x+sk*.5-5,y+h*.45]],rgba(lit?'#ffb27a':'#b8645a',lit?.17:.13));
      poly(g,[[x+w*.5,y-8],[x+w,y+6],[x+w*.9+sk,y+h*.8],[x+w*.62+sk,y+h*.7]],rgba('#2e1424',lit?.27:.34));
      line(g,x,y,x+w*.5,y-8,rgba(lit?'#ffd9a8':'#d79076',lit?.55:.25),1.6)}
    for(let j=0;j<13;j++){g.beginPath();for(let x=-100;x<=1700;x+=20){const y=150+j*58+noise(x*.01+j+seed)*13+(x-800)*(lit?-.05:.05);x>-100?g.lineTo(x,y):g.moveTo(x,y)}g.strokeStyle=rgba(j%3?'#3a1a26':'#e9a679',j%3?.22:.16);g.lineWidth=j%3?2:5;g.stroke()}
    g.restore();
    g.beginPath();pts.slice(0,lit?10:14).forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.strokeStyle=rgba(lit?'#ffd49c':'#e3977a',lit?.85:.5);g.lineWidth=2.5;g.stroke()};
  K.layer(c,'hoover-walls',g=>{
    wall(g,[[-100,128],[20,150],[105,132],[170,185],[255,192],[300,232],[385,228],[425,266],[492,272],[528,312],[556,366],[603,420],[618,455],[668,492],[702,548],[738,598],[748,636],[784,664],[718,722],[688,786],[622,848],[560,960],[-100,960]],['#8a4a42','#5e303a','#2b1826'],2,false);
    wall(g,[[1700,96],[1590,150],[1520,136],[1475,202],[1430,215],[1398,292],[1350,318],[1335,372],[1286,422],[1262,470],[1212,506],[1176,572],[1128,604],[1100,664],[1188,722],[1220,790],[1300,850],[1390,960],[1700,960]],['#e08a55','#b35c42','#5a2b35'],31,true);
    g.fillStyle=grad(g,0,640,0,900,['rgba(35,16,36,0)','rgba(35,16,36,.45)']);g.fillRect(-100,640,1800,320);
    // leaning transmission towers on the rims
    for(const[x,y,h,lean] of[[1452,214,92,-.3],[1565,148,66,-.22],[375,232,56,.3],[132,152,70,.22]]){K.at(g,x,y,lean,1,()=>{const col='#4a2a34';
      line(g,-h*.2,0,-h*.07,-h,col,2);line(g,h*.2,0,h*.07,-h,col,2);for(let k=0;k<5;k++){const a=k/5,b=(k+1)/5,w=q=>h*lerp(.2,.07,q);line(g,-w(a),-h*a,w(b),-h*b,col,1);line(g,w(a),-h*a,-w(b),-h*b,col,1)}
      for(const k of[1,.84])line(g,-h*.2,-h*k,h*.2,-h*k,col,2)})}
    // outlet portals
    for(const[x,y] of[[655,514],[690,558],[1228,498],[1196,546]]){K.rrect(g,x-12,y-12,24,23,[10,10,2,2],'#b9917a');K.rrect(g,x-7,y-7,14,17,[7,7,1,1],'#2e1a28');line(g,x-16,y+12,x+16,y+12,'#d4ab8a',3)}
  });

  // U-shaped powerhouse at the foot of the dam
  K.layer(c,'hoover-power',g=>{
    const wing=(a,b,ha,hb,side)=>{ // a far end, b near end
      const at=(u,v)=>[lerp(a[0],b[0],u),lerp(a[1],b[1],u)-v*lerp(ha,hb,u)];
      poly(g,[at(0,1),at(1,1),[at(1,1)[0]+side*26,at(1,1)[1]-13],[at(0,1)[0]+side*13,at(0,1)[1]-7]],side>0?'#c99d7a':'#9a7866');
      poly(g,[at(0,0),at(1,0),at(1,1),at(0,1)],grad(g,a[0],0,b[0],0,side>0?['#e7cba4','#c9a686']:['#c3a48e','#9c8076']));
      poly(g,[at(1,0),at(1,1),[at(1,1)[0]+side*26,at(1,1)[1]-13],[b[0]+side*26,b[1]-13]],'#7a5a58');
      for(let i=0;i<13;i++){const u=(i+.3)/13;poly(g,[at(u,.22),at(u+.032,.22),at(u+.032,.74),at(u,.74)],'#523a48');poly(g,[at(u+.006,.26),at(u+.022,.26),at(u+.022,.66),at(u+.006,.66)],'#ffc978');
        line(g,...at(u-.018,0),...at(u-.018,1.05),rgba('#fff0cc',.6),2)}
      line(g,...at(0,1),...at(1,1),'#ffe9c2',3);line(g,...at(0,.86),...at(1,.86),rgba('#6a4a50',.5),1.5);line(g,...at(0,0),...at(1,0),'#4a3040',3)};
    poly(g,[[782,668],[790,628],[1090,628],[1100,668],[940,652]],'#bd9e86');
    for(let i=0;i<19;i++){const x=806+i*15,y=634-6*Math.sin(Math.PI*i/18);g.fillStyle='#584050';g.fillRect(x,y,6,16);g.fillStyle='#ffc978';g.fillRect(x+1.5,y+3,3,9)}
    line(g,790,628,940,618,'#f4dbb4',3);line(g,940,618,1090,628,'#f4dbb4',3);
    wing([812,656],[668,800],36,72,-1);wing([1070,656],[1232,800],36,72,1);
  },0);

  // jet-flow releases: open, roar, then shut off and let the tail fall away
  const jets=[[[655,516],[856,424],[926,718],1.6,0],[[690,560],[818,516],[868,770],2.1,1],[[1228,500],[1018,410],[962,716],1.8,2],[[1196,548],[1060,506],[1014,774],2.3,3]];
  let flow=step(t,1.8,4.5)*(1-step(t,12.6,15));
  for(const[a,b,d,t0,id] of jets){
    const head=step(t,t0,t0+1.5),tail=step(t,11.8+id*.2,13.6+id*.2);if(head-tail<.005)continue;
    const near=id%2,W=near?60:50,up=[],dn=[];
    for(let i=0;i<=24;i++){const u=lerp(tail,head,i/24),p=bez(a,b,d,u),q=bez(a,b,d,u+.01),an=Math.atan2(q[1]-p[1],q[0]-p[0])+Math.PI/2,w=(5+W*Math.pow(u,1.3))*(1+.12*noise(u*14-t*9+id*5))/2;
      up.push([p[0]-Math.cos(an)*w,p[1]-Math.sin(an)*w]);dn.push([p[0]+Math.cos(an)*w,p[1]+Math.sin(an)*w])}
    poly(c,up.concat(dn.reverse()),grad(c,a[0],a[1],d[0],d[1],[[0,'rgba(255,255,255,.97)'],[.45,'rgba(236,248,250,.78)'],[.82,'rgba(228,244,248,.3)'],[1,'rgba(225,242,248,0)']]));
    for(let k=-1;k<=1;k++){c.beginPath();for(let i=0;i<=20;i++){const u=lerp(tail,head*.86,i/20),p=bez(a,b,d,u),y=p[1]+k*(2+W*Math.pow(u,1.3)*.24)+noise(u*9-t*8+k*3+id)*3;i?c.lineTo(p[0],y):c.moveTo(p[0],y)}c.strokeStyle=rgba(k>0?'#8fc3cf':'#ffffff',k>0?.5:.7);c.lineWidth=1.6;c.stroke()}
    for(let i=0;i<30;i++){const u=(hash(i+id*40)+t/L*(13+i%5))%1;if(u<tail||u>head)continue;const p=bez(a,b,d,u),w=(5+W*u)*.55;
      puff(c,p[0]+(hash(i*3+id)-.5)*w*1.4,p[1]+(hash(i*7+id)-.5)*w+u*u*7,4+w*.5,'#ffffff',.75);
      if(i%3==0){const q=bez(a,b,d,Math.min(1,u+.06));line(c,p[0],p[1]+w*.4,q[0],q[1]+w*.55,rgba('#ffffff',.6),1.6)}}
  }
  if(flow>.003)for(let i=0;i<26;i++){const ph=(hash(i*6.6)+t/L*(9+i%3))%1,x=940+(hash(i*8.8)-.5)*200,y=742+hash(i*5)*52;
    c.beginPath();c.ellipse(x,y,6+ph*34,2+ph*7,0,0,TAU);c.strokeStyle=rgba('#eafaf6',.6*flow*(1-ph));c.lineWidth=2;c.stroke()}
  // mist boiling up where the jets land, and a rainbow in it
  if(flow>.003){
    for(let i=0;i<70;i++){const ph=(hash(i*2.2)+t/L*(5+i%4))%1,x=940+(hash(i*4.4)-.5)*290+noise(i+ph*3)*22,y=748-ph*(70+hash(i)*90)+hash(i*9)*34;
      puff(c,x,y,20+ph*46,i%4?'#f4fbfa':'#ffe8cf',.5*flow*Math.sin(ph*Math.PI))}
    c.save();c.globalCompositeOperation='screen';c.lineCap='butt';
    ['#ff4d55','#ff9a3c','#ffe45a','#62e07a','#4ab8ff','#8a6cff'].forEach((col,i)=>{const r=214-i*7;c.strokeStyle=grad(c,940-r,0,940+r,0,[[0,rgba(col,0)],[.3,rgba(col,.68*flow)],[.72,rgba(col,.68*flow)],[1,rgba(col,0)]]);c.lineWidth=7.5;c.beginPath();c.arc(940,790,r,Math.PI*1.08,Math.PI*1.92);c.stroke()});
    c.restore()}

  // swifts over the gorge
  for(let i=0;i<5;i++){const a=t/L*TAU*(i%2+1)+i*1.4,x=420+i*34+Math.cos(a)*(90+i*14),y=120+i*17+Math.sin(a*2)*24,f=Math.sin(t/L*TAU*(26+i))*4,z=1+hash(i)*.5;
    c.beginPath();c.moveTo(x-9*z,y-f);c.quadraticCurveTo(x-3*z,y-3,x,y);c.quadraticCurveTo(x+3*z,y-3,x+9*z,y-f);c.strokeStyle=rgba('#3a2a3c',.75);c.lineWidth=2;c.stroke()}
  // foreground boulders and brush
  K.layer(c,'hoover-fg',g=>{
    poly(g,[[-100,960],[-100,800],[30,772],[110,812],[190,806],[260,850],[330,862],[380,960]],'#2a1624');
    poly(g,[[1700,960],[1700,752],[1590,770],[1530,830],[1450,838],[1400,900],[1360,960]],'#3d1f2b');
    line(g,1700,752,1590,770,rgba('#f0a068',.7),3);line(g,1590,770,1530,830,rgba('#f0a068',.5),2);
    for(let i=0;i<70;i++){const x=i<35?hash(i)*340-60:1420+hash(i)*260,y=(i<35?820+x*.12:800)+hash(i*3)*80;line(g,x,y,x+noise(i)*16,y-10-hash(i*7)*22,i<35?'#43293a':'#6d4038',2)}
  },fg);
}});
