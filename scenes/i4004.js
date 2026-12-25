// Intel 4004: white ceramic DIP with gold lid; the lid lifts and the camera dives into the die.
(()=>{
const LOOP=16, W=640, H=230, TH=42;                    // package length, width, thickness
const DW=1400, DH=1000;                                 // die artwork (10x package units)
// buses in die coordinates; pulses travel along these
const BUS=[
 [[150,500],[420,500],[420,360],[760,360],[760,170],[830,170]],
 [[150,540],[460,540],[460,600],[880,600],[880,520],[1250,520]],
 [[250,850],[250,690],[520,690],[520,540],[800,540],[800,790],[850,790]],
 [[700,130],[700,330],[960,330],[960,480],[1270,480],[1270,200],[1330,200]],
 [[420,150],[420,330],[190,330],[190,640],[80,640]],
 [[1330,800],[1120,800],[1120,560],[620,560],[620,880],[560,880]],
 [[100,250],[380,250],[380,440],[640,440],[640,700],[700,700]],
 [[900,880],[900,940],[380,940],[380,760],[200,760]]];
const lenOf=p=>p.reduce((a,q,i)=>i?a+Math.hypot(q[0]-p[i-1][0],q[1]-p[i-1][1]):0,0);
const BL=BUS.map(lenOf);
const along=(p,d)=>{for(let i=1;i<p.length;i++){const l=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);if(d<=l){const u=d/l;return[K.lerp(p[i-1][0],p[i][0],u),K.lerp(p[i-1][1],p[i][1],u)]}d-=l}return p[p.length-1]};
// functional blocks: x,y,w,h
const BLOCKS=[[830,100,450,330],[120,100,500,200],[540,620,300,260],[850,640,420,260],[130,700,230,180],[500,390,240,120],[860,360,300,90],[140,370,200,90]];
const PADS=[];for(let i=0;i<5;i++){PADS.push([190+i*255,28,0],[190+i*255,972,2])}for(let i=0;i<3;i++){PADS.push([28,250+i*250,3],[1372,250+i*250,1])}

function dieArt(g){
  const{grad,rgba,hash,line}=K;
  const box=(x,y,w,h,f)=>{g.fillStyle=f;g.fillRect(x,y,w,h)};
  box(0,0,DW,DH,grad(g,0,0,DW,DH,['#10525a','#082d3c','#0b3d46','#051a2a']));
  g.strokeStyle='#c99b52';g.lineWidth=7;g.strokeRect(6,6,DW-12,DH-12);g.strokeStyle='#2fb7ad';g.lineWidth=4;g.strokeRect(64,64,DW-128,DH-128);
  // random wiring underneath everything
  for(let i=0;i<520;i++){let x=80+Math.floor(hash(i)*124)*10,y=80+Math.floor(hash(i*3)*84)*10;g.beginPath();g.moveTo(x,y);
    for(let k=0;k<3;k++){const d=(hash(i*7+k)-.5)*170;(i+k)%2?x+=d:y+=d;x=K.clamp(x,80,1320);y=K.clamp(y,80,920);g.lineTo(x,y)}
    g.strokeStyle=rgba(i%7?'#3fd0c4':'#f0c070',.16+hash(i*2)*.3);g.lineWidth=3;g.stroke()}
  // blocks, raised like city districts
  BLOCKS.forEach(([x,y,w,h],b)=>{
    box(x+16,y+18,w,h,'rgba(0,8,16,.6)');box(x,y,w,h,grad(g,x,y,x+w,y+h,['#17626a','#0a3442']));
    g.strokeStyle='#58ded0';g.lineWidth=3;g.strokeRect(x,y,w,h);
    const cell=(cx,cy,cw,ch,tone,lift)=>{box(cx+lift,cy+lift,cw,ch,'rgba(0,8,14,.65)');box(cx,cy,cw,ch,tone);box(cx,cy,cw,2.5,'rgba(230,255,250,.6)');box(cx,cy,2.5,ch,'rgba(230,255,250,.3)')};
    if(b===0){ // sixteen index registers: a very regular array
      for(let r=0;r<8;r++)for(let k=0;k<12;k++)cell(x+18+k*35.5,y+18+r*38,24,26,(k%4<2)?'#c89a54':'#2a9c98',5);
      for(let r=0;r<9;r++)box(x+8,y+10+r*38,w-16,3,rgba('#ffe1a0',.55))}
    else if(b===1){ // program counter and address stack
      for(let r=0;r<4;r++){box(x+14,y+16+r*45,w-28,34,'#0c3f4c');for(let k=0;k<12;k++)cell(x+22+k*39,y+20+r*45,28,24,r===0?'#d2a55c':'#238a8c',4)}}
    else if(b===2){ // decoder: a logic array, dotted
      for(let k=0;k<22;k++)box(x+14+k*12.6,y+10,4,h-20,rgba('#63e3d2',.5));
      for(let r=0;r<17;r++){box(x+10,y+16+r*14,w-20,3,rgba('#e8b766',.6));for(let k=0;k<22;k++)if(hash(r*31+k)>.62)box(x+11+k*12.6,y+12+r*14,10,10,'#f3d28c')}}
    else if(b===3){ // arithmetic logic unit: four bit slices
      for(let k=0;k<4;k++){const X=x+20+k*99;box(X,y+16,84,h-32,'#0d4650');for(let i=0;i<13;i++){const cw=20+hash(k*0+i)*46;cell(X+8+hash(i*5)*(68-cw),y+24+i*17,cw,11,i%3?'#2fa9a2':'#d9a95a',4)}box(X+40,y+8,5,h-16,rgba('#ffe1a0',.5))}}
    else for(let i=0;i<Math.floor(w*h/900);i++){const cw=12+hash(b*50+i)*30,ch=8+hash(b*70+i)*20;cell(x+8+hash(b+i*3.3)*(w-cw-20),y+8+hash(b+i*9.1)*(h-ch-20),cw,ch,['#2aa39e','#1c7380','#c7964f','#47c9b8'][i%4],3+hash(i)*7)}
  });
  // the metal buses
  for(const p of BUS)for(let k=-2;k<=2;k++){const path=()=>{g.beginPath();p.forEach((q,i)=>i?g.lineTo(q[0]+k*9,q[1]+k*9):g.moveTo(q[0]+k*9,q[1]+k*9))};
    g.save();g.translate(4,6);path();g.strokeStyle='rgba(0,6,12,.55)';g.lineWidth=5.5;g.stroke();g.restore();path();g.strokeStyle=k===0?'#f2cd80':k%2?'#49d8c8':'#b98d48';g.lineWidth=k===0?6:4;g.stroke()}
  // bonding pads with their leads
  for(const[x,y]of PADS){const ix=K.clamp(x,110,1290),iy=K.clamp(y,110,890);line(g,x,y,ix,iy,'#c99b52',12);
    box(x-28,y-24,60,56,'rgba(0,6,12,.6)');box(x-30,y-28,60,56,grad(g,x-30,y-28,x+30,y+28,['#fff0b8','#d7a94e','#8c6428']));g.strokeStyle='#5c421c';g.lineWidth=3;g.strokeRect(x-19,y-18,38,36)}
  g.fillStyle='#f2cd80';g.font='bold 30px monospace';g.fillText('4004',1185,948);g.font='bold 24px monospace';g.fillText('F.F.',96,950);
}
const TOWERS=(()=>{const a=[],ord=[2,0,1,3];for(let i=0;i<90;i++){const b=[0,1,3,4,5,6,7][i%7],[x,y,w,h]=BLOCKS[b],tw=22+K.hash(i*4.2)*34,td=18+K.hash(i*6.6)*26;
  a.push({i,b:ord[b]??(b%4),x:x+30+K.hash(i*1.3)*(w-60),y:y+24+K.hash(i*2.9)*(h-48),w:tw,d:td,h:1.2+Math.pow(K.hash(i*8.8),2)*6.5,gold:K.hash(i*3.7)>.7})}
  return a.sort((p,q)=>p.y-q.y)})();
function back(g,s){
  const{grad,rgrad,rgba,hash,line,circle,glow,puff}=K;
  K.sky(g,s,[[0,s.sky[0]],[.55,s.sky[1]],[1,'#08131e']]);
  glow(g,900,330,720,'#2f9a9a',.3);glow(g,1420,120,420,'#d8a04e',.28);
  // a drafting table in perspective, ruled like a mask layout
  g.fillStyle=grad(g,0,470,0,900,[[0,'rgba(10,32,46,0)'],[.15,'#0e2a3a'],[1,'#050c16']]);g.fillRect(-100,470,1800,500);
  for(let i=-16;i<=16;i++)line(g,900+i*75,490,900+i*230,960,rgba('#5fd0c8',.11),1.3);
  for(let i=0;i<10;i++){const y=495+i*i*5+i*8;line(g,-100,y,1700,y,rgba('#5fd0c8',.13-i*.008),1.3)}
  for(let i=0;i<38;i++){const x=hash(i*4.7)*1800-100,y=40+hash(i*2.3)*430;puff(g,x,y,8+hash(i)*36,i%3?'#56c8c0':'#e0aa58',.13+hash(i*9)*.14)}
  // faint traces running across the far wall
  for(let i=0;i<22;i++){let x=-100+hash(i*6)*1700,y=50+hash(i*8)*370;g.beginPath();g.moveTo(x,y);x+=80+hash(i)*180;g.lineTo(x,y);y+=(hash(i*3)-.5)*90;x+=Math.abs((hash(i*3)-.5)*90);g.lineTo(x,y);g.lineTo(x+60+hash(i*5)*140,y);g.strokeStyle=rgba('#4fb8b4',.13);g.lineWidth=2;g.stroke();circle(g,x,y,3,rgba('#d8a04e',.3))}
}

K.scene('i4004',{loop:LOOP,poster:9,draw(c,t,s){
  const{TAU,clamp,lerp,prog,step,io,grad,rgrad,rgba,line,poly,circle,glow,puff,hash,sprite}=K;
  const u=step(t,4.2,7)-step(t,12,14.6);                         // camera: 0 package, 1 die
  const lift=step(t,2.2,4.4)-step(t,14,15.6), lidA=1-step(t,4.3,5.6)+step(t,13.2,14.4);
  const deep=u>.985;                                       // the package fills the frame
  K.layer(c,'i4004-back',g=>back(g,s),s.px*-8*(1-u));
  const S=1.22*Math.pow(6.3/1.22,u)*(1+.05*u*Math.sin(prog(t,7,12)*Math.PI)), r=lerp(-.22,-.075,u)+.02*u*Math.sin(t*TAU/LOOP*2), ky=lerp(.6,.72,u), zk=Math.sqrt(1-ky*ky);
  const bob=Math.sin(t*TAU/LOOP*4)*7*(1-u), cx=900+s.px*-24*(1-u), cy=lerp(338,368,u)+bob;
  const cr=Math.cos(r), sr=Math.sin(r);
  const P=(X,Y,z=0)=>[cx+(X*cr-Y*sr)*S, cy+((X*sr+Y*cr)*ky-z*zk)*S];
  const plane=(z,fn)=>{c.save();c.translate(cx,cy-z*zk*S);c.scale(S,S*ky);c.rotate(r);fn();c.restore()};
  const quad=(pts,fill,stroke,lw)=>poly(c,pts.map(p=>P(...p)),fill,stroke,lw);

  // shadow on the table
  if(u<.98){c.save();c.globalAlpha=1-u;c.translate(cx+30,540);c.scale(1,.2);glow(c,0,0,10,'#000000',0);c.fillStyle=rgrad(c,0,0,520,[[0,'rgba(0,4,10,.75)'],[.7,'rgba(0,4,10,.4)'],[1,'rgba(0,4,10,0)']]);c.beginPath();c.arc(0,0,520-bob*3,0,TAU);c.fill();c.restore()}

  const goldG=(a,b)=>grad(c,a[0],a[1],b[0],b[1],['#fff2bf','#e2b354','#9a6c25','#f1c96e','#7c531c']);
  const pins=side=>{if(u>.96)return;for(let i=0;i<8;i++){const X=-276+i*79,e=side*H/2,o=e+side*30,o2=e+side*40;
    quad([[X-18,e,-18],[X+18,e,-18],[X+18,o,-18],[X-18,o,-18]],goldG(P(X-18,e),P(X+18,o)));
    quad([[X-18,o,-18],[X+18,o,-18],[X+14,o2,-48],[X-14,o2,-48]],grad(c,...P(X-18,o),...P(X+18,o),['#f6d488','#a9772c']));
    quad([[X-8,o2,-48],[X+8,o2,-48],[X+6,o2,-104],[X-6,o2,-104]],grad(c,...P(X-8,o2,-60),...P(X+8,o2,-60),['#ffe9a8','#b98632','#6e4816']));
    const a=P(X-16,o,-18),b=P(X+16,o,-18);line(c,a[0],a[1],b[0],b[1],rgba('#fff8d8',.8),1.4*Math.min(S,2))}};
  pins(-1);
  // ceramic body: visible side faces, then the top
  const C=[[-W/2,-H/2],[W/2,-H/2],[W/2,H/2],[-W/2,H/2]], N=[[0,-1],[1,0],[0,1],[-1,0]];
  C.forEach((a,i)=>{const b=C[(i+1)%4],n=N[i];if(n[0]*sr+n[1]*cr<=.01)return;quad([[...a,0],[...b,0],[...b,-TH],[...a,-TH]],grad(c,...P(...a,0),...P(...a,-TH),i===2?['#d8d3c8','#847f7c']:['#b4afa8','#5c5a62']))});
  if(!deep){quad(C.map(p=>[...p,0]),grad(c,...P(-W/2,-H/2),...P(W/2,H/2),['#fffdf4','#e9e4d8','#cbc6c0','#aaa7ad']));
  quad(C.map(p=>[...p,0]),null,rgba('#ffffff',.85),2)}
  pins(1);
  plane(0,()=>{
    // grain, buried leads, markings
    if(u<.9){for(let i=0;i<260;i++){c.fillStyle=rgba(i%2?'#8d877f':'#ffffff',.28);c.fillRect(hash(i*2.2)*W-W/2,hash(i*5.9)*H-H/2,1.6,1.6)}
      for(let i=0;i<8;i++)for(const k of[-1,1]){const X=-276+i*79,x1=clamp(X*.34,-84,84);c.beginPath();c.moveTo(X,k*H/2);c.lineTo(X,k*92);c.lineTo(x1,k*80);c.strokeStyle=rgba('#b58a3e',.4);c.lineWidth=4;c.stroke();
        c.fillStyle=goldG([X-18,k*100],[X+18,k*H/2]);c.fillRect(X-17,k>0?H/2-12:-H/2,34,12)}
      c.fillStyle='#3d3a40';c.font='bold 54px Helvetica, Arial, sans-serif';c.textAlign='center';c.fillText('C4004',-204,20);
      c.font='bold 46px Helvetica, Arial, sans-serif';c.fillText('intel',202,8);c.font='22px Helvetica, Arial, sans-serif';c.fillText('7126',202,44);
      c.fillStyle='#9b968f';c.beginPath();c.arc(-W/2,0,24,-Math.PI/2,Math.PI/2);c.fill()}
    // diving in: the ceramic falls into shadow
    if(u>0&&!deep){c.fillStyle=rgba('#06222c',.94*u);c.fillRect(-W/2,-H/2,W,H)}
    if(u>0){c.save();if(deep){c.fillStyle=rgrad(c,0,0,230,['#1b6568','#0e404a','#08252f']);c.fillRect(-W/2,-H/2,W,H)}else{c.fillStyle=rgrad(c,0,0,200,[rgba('#2fd0c4',.25*u),rgba('#1a8a90',0)]);c.fillRect(-200,-H/2,400,H)}c.globalCompositeOperation='lighter';
      for(let i=0;i<8;i++)for(const k of[-1,1]){const X=-276+i*79,x1=clamp(X*.34,-84,84),pts=[[X,k*H/2],[X,k*92],[x1,k*76]];c.beginPath();pts.forEach((p,j)=>j?c.lineTo(...p):c.moveTo(...p));c.strokeStyle=rgba('#d8a04e',.45*u);c.lineWidth=2.5;c.stroke();
        const v=(t/2+hash(i*3+k))%1,q=along(pts,v*lenOf(pts));puff(c,q[0],q[1],7,'#ffd070',u*Math.sin(v*Math.PI))}c.restore()}
    // cavity with its gold floor and bond fingers
    c.fillStyle=grad(c,-96,-72,96,72,['#6d5228','#c49a4e','#8a6a32']);c.fillRect(-96,-72,192,144);
    c.fillStyle=rgba('#04141c',.25+.66*u);c.fillRect(-96,-72,192,144);
    c.strokeStyle=rgba('#ffe4a0',.8);c.lineWidth=1.5;c.strokeRect(-96,-72,192,144);
    for(const[x,y,side]of PADS){const fx=side===3?-85:side===1?85:(x/DW-.5)*176,fy=side===0?-62:side===2?62:(y/DH-.5)*120;
      c.fillStyle=goldG([fx-6,fy-6],[fx+6,fy+6]);side%2?c.fillRect(fx-9,fy-3.5,18,7):c.fillRect(fx-3.5,fy-9,7,18)}
    c.fillStyle='rgba(0,5,10,.6)';c.fillRect(-68,-47,142,101);
    c.drawImage(sprite('i4004-die',DW,DH,dieArt),-70,-50,140,100);

    // ---- life on the die ----
    const clk=t*2, tick=Math.floor(clk)+io(clamp((clk%1)*1.7));      // two clock beats a second, 32 per loop
    c.save();c.translate(-70,-50);c.scale(.1,.1);c.globalCompositeOperation='lighter';
    // districts wake in turn: fetch, decode, registers, arithmetic
    const order=[1,2,0,3];
    for(let i=0;i<4;i++){let d=((t/2-i*.25)%1+1)%1;const a=d<.34?Math.sin(d/.34*Math.PI):0;if(a<=0)continue;const[x,y,w,h]=BLOCKS[order[i]];
      c.fillStyle=rgba(i%2?'#ffd080':'#5ffff0',.2*a);c.fillRect(x,y,w,h);c.strokeStyle=rgba('#dffff8',.85*a);c.lineWidth=6;c.strokeRect(x,y,w,h);puff(c,x+w/2,y+h/2,Math.max(w,h)*.7,'#40e0d0',.22*a)}
    // register and stack cells flicker with the data
    const beat=Math.floor(clk);
    for(let i=0;i<22;i++){const k=Math.floor(hash(i+beat*7.3)*12),rw=Math.floor(hash(i*3+beat*3.1)*8),a=Math.sin((clk%1)*Math.PI);
      c.fillStyle=rgba('#fff0c0',.55*a);i<15?c.fillRect(848+k*35.5,118+rw*38,24,26):c.fillRect(142+k*39,120+(rw%4)*45,28,24)}
    // pulses on the buses
    BUS.forEach((p,i)=>{const L=BL[i],gap=L/3;
      for(let k=0;k<3;k++){const d=(tick*gap*3/16+k*gap+i*97)%L,col=i%2?'#ffc860':'#6ffff0';
        for(let j=0;j<7;j++){const dd=d-j*15;if(dd<0)continue;const q=along(p,dd);c.fillStyle=rgba(col,.9*(1-j/7));c.beginPath();c.arc(q[0],q[1],11-j,0,TAU);c.fill()}
        const q=along(p,d);puff(c,q[0],q[1],55,col,.75);puff(c,q[0],q[1],14,'#ffffff',1)}});
    // the clock ring around the edge
    const per=2*(1272+872),head=(tick/16%1)*per,edge=d=>{d=(d%per+per)%per;return d<1272?[64+d,64]:d<2144?[1336,64+d-1272]:d<3416?[1336-(d-2144),936]:[64,936-(d-3416)]};
    for(let j=0;j<40;j++){const q=edge(head-j*9);c.fillStyle=rgba('#eafff8',.8*(1-j/40));c.fillRect(q[0]-5,q[1]-5,10,10)}
    for(let i=0;i<PADS.length;i++){const a=Math.max(0,Math.sin(clk*Math.PI*.5+i*2.4));puff(c,PADS[i][0],PADS[i][1],60,'#ffd070',.35*a*a)}
    c.restore();
  });
  // the city: towers rise from the die as we arrive
  if(u>.02){const rise=io(clamp((u-.35)/.65));
    for(const w of TOWERS){const X=w.x/10-70,Y=w.y/10-50,a=w.w/20,b=w.d/20,h=w.h*rise*(1+.12*Math.sin(t*TAU/LOOP*8+w.i));
      const a0=((t/2-w.b*.25)%1+1)%1,wake=a0<.34?Math.sin(a0/.34*Math.PI):0;
      const T=[P(X-a,Y-b,h),P(X+a,Y-b,h),P(X+a,Y+b,h),P(X-a,Y+b,h)],B=[P(X-a,Y-b),P(X+a,Y-b),P(X+a,Y+b),P(X-a,Y+b)];
      poly(c,[T[0],T[3],B[3],B[0]],w.gold?'#8a6428':'#0f5660');
      poly(c,[T[3],T[2],B[2],B[3]],w.gold?'#b88a3c':'#177a80');
      poly(c,T,w.gold?(wake>.4?'#ffe6a8':'#e4b866'):(wake>.4?'#8ffff0':'#35b4ac'),rgba('#eafff8',.35+.6*wake),1);
      if(wake>.05||w.i%9===0){const m=P(X,Y,h);puff(c,m[0],m[1],S*(3+4*wake),w.gold?'#ffd070':'#60fff0',.25+.5*wake)}}}
  // bond wires arc from the die to the fingers
  PADS.forEach(([x,y,side],i)=>{const dx=x/10-70,dy=y/10-50,fx=side===3?-85:side===1?85:(x/DW-.5)*176,fy=side===0?-62:side===2?62:(y/DH-.5)*120;
    const a=P(dx,dy,1),b=P(fx,fy,0),m=P(lerp(dx,fx,.45),lerp(dy,fy,.45),22),lw=Math.max(.8,.9*S);
    const wire=(col,w,o=0)=>{c.beginPath();c.moveTo(a[0],a[1]-o);c.quadraticCurveTo(m[0],m[1]-o,b[0],b[1]-o);c.strokeStyle=col;c.lineWidth=w;c.stroke()};
    wire('rgba(0,6,12,.4)',lw,-3*S);wire('#b8862f',lw);wire('#ffe7a2',lw*.45,lw*.2);
    const v=((t/2+hash(i))%1),q=(1-v),px=q*q*a[0]+2*q*v*m[0]+v*v*b[0],py=q*q*a[1]+2*q*v*m[1]+v*v*b[1];
    if(u>.3)puff(c,px,py,4*S,'#fff4c8',u*Math.sin(v*Math.PI));
    circle(c,a[0],a[1],lw*.9,'#ffdf90');circle(c,b[0],b[1],lw*.9,'#ffdf90')});

  // ---- the gold lid ----
  if(lidA>.01){c.save();c.globalAlpha=clamp(lidA);
    const z=8+lift*190,ox=lift*185,oy=-lift*30,w=112,h=88,tl=Math.sin(lift*Math.PI)*16+lift*16;
    const L=[[ox-w,oy-h,z+tl],[ox+w,oy-h,z-tl*.2],[ox+w,oy+h,z-tl],[ox-w,oy+h,z+tl*.2]];
    if(lift>.02){quad([[-96,-72,1],[96,-72,1],[96,72,1],[-96,72,1]],rgba('#fff0c0',0));glow(c,...P(0,0,30),130*S,'#ffd880',.35*Math.sin(clamp(lift)*Math.PI))}
    for(const[i,j]of[[3,2],[0,3],[1,2]]){const a=L[i],b=L[j];quad([a,b,[b[0],b[1],b[2]-10],[a[0],a[1],a[2]-10]],grad(c,...P(...a),...P(...b),['#b98a36','#6e4a18','#a87a2c']))}
    const sh=(t/LOOP*5)%1;
    quad(L,grad(c,...P(...L[0]),...P(...L[2]),[[0,'#fff6cc'],[.3,'#e8bc5c'],[.62,'#b48332'],[.85,'#f0cb74'],[1,'#8f6522']]));
    c.save();c.beginPath();L.map(p=>P(...p)).forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.closePath();c.clip();
    const g0=P(ox-260+sh*520,oy,z),g1=P(ox-190+sh*520,oy+40,z);c.fillStyle=grad(c,...g0,...g1,['rgba(255,255,240,0)','rgba(255,255,240,.75)','rgba(255,255,240,0)']);c.fillRect(-100,-60,1800,1020);c.restore();
    quad(L,null,rgba('#fff8d4',.9),1.8);
    quad(L.map(([X,Y,Z])=>[ox+(X-ox)*.8,oy+(Y-oy)*.8,Z]),null,rgba('#7c551c',.5),1.5);
    c.restore()}
  // glints and dust in the lamp light
  const gl=Math.pow(Math.max(0,Math.sin(t*TAU/LOOP*3+1)),12)*(1-u)*(1-lift);
  if(gl>.01){const[x,y]=P(-100,-80,8);glow(c,x,y,70,'#fff0c0',gl);line(c,x-44*gl,y,x+44*gl,y,rgba('#fffbe8',gl),1.5);line(c,x,y-30*gl,x,y+30*gl,rgba('#fffbe8',gl),1.5)}
  for(let i=0;i<46;i++){const x=hash(i*3.7)*1600+Math.sin(t*TAU/LOOP+i)*30+s.px*-34,y=60+hash(i*8.3)*640+Math.cos(t*TAU/LOOP*2+i*2)*14;puff(c,x,y,2+hash(i)*7,i%3?'#7fe8dc':'#ffd58a',.18+.2*hash(i*2))}
}});
})();
