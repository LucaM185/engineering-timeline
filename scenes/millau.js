// Millau Viaduct in perspective above a sea of morning cloud: deck launched from both ends, masts raised, cables fanned.
K.scene('millau',{loop:17,poster:12.6,draw(c,t,s){
  const {TAU,lerp,clamp,step,prog,hash,noise,rgba,mix,grad,poly,line,circle,ellipse,glow,puff,at,cloud}=K;
  const L=s.loop,F=1800,HZ=440,CAM=80,H=150,px=s.px*-12,wave=(n,p=0)=>Math.sin(t*TAU/L*n+p);
  // u = pier number from the near one (0) to the far one (6), h metres above the cloud, w across
  const P=(u,h,w=0)=>{const a=250-177.4*u+.844*w,D=900+278.5*u+.537*w;return[800+F*a/D+px,HZ-F*(h-CAM)/D,F/D]};
  const quad=(pts,fill)=>poly(c,pts.map(p=>P(...p)),fill);
  const seg=(a,b,col,w)=>{const p=P(...a),q=P(...b);line(c,p[0],p[1],q[0],q[1],col,w)};
  const haze=u=>clamp(u/6)*.5,tone=(col,u)=>mix(col,'#eab7a8',haze(u));
  const fade=Math.min(step(t,0,.7),1-step(t,15.5,16.8)),launch=step(t,.5,6.6),sweep=lerp(-500,2200,step(t,10.2,13.8));

  K.sky(c,s);K.sun(c,330+s.px*-4,268,30,'#fff3d2');
  for(let i=0;i<9;i++){const x=((hash(i+11)*2300+t/L*2300)%2300)-350,y=60+hash(i*3)*230,w=170+hash(i*7)*260;
    at(c,x,y,0,[1,.1],()=>{puff(c,0,0,w,'#fff0d8',.6);puff(c,w*.45,-w*.5,w*.6,'#ffffff',.35);puff(c,-w*.4,w*.6,w*.7,'#e49a94',.45)})}

  // the limestone plateaus on the horizon
  at(c,px*.3,0,0,1,g=>{
    const mesa=(pts,cols)=>{g.beginPath();g.moveTo(pts[0][0],470);pts.forEach(p=>g.lineTo(p[0],p[1]));g.lineTo(pts[pts.length-1][0],470);g.closePath();g.fillStyle=grad(g,0,370,0,465,cols);g.fill();g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.strokeStyle=rgba('#ffe0c0',.6);g.lineWidth=1.5;g.stroke()};
    mesa([[240,448],[330,418],[450,414],[490,426],[640,424],[700,440],[820,436],[900,412],[1010,408],[1060,420],[1190,416],[1260,434],[1400,404],[1560,400],[1700,388]],['#a98aa6','#c9a0a8']);
    mesa([[-100,372],[-10,378],[60,368],[150,388],[240,392],[262,404],[290,410],[310,428],[380,446],[430,462]],['#76607f','#a37f91']);
    for(let i=0;i<120;i++){const x=hash(i)*520-100,y=388+hash(i*3)*60;if(x<250)ellipse(g,x,y+(x<0?-10:0),4+hash(i*7)*7,3,rgba('#54496a',.45))}
  });

  // cloud sea: fixed far rows that breathe sideways, and nearer rows billowing
  const row=(g,r,dx)=>{const y=[452,468,494,540,610,712,800,865,935][r],w=[110,150,210,280,360,460,580,720,820][r],light=r<5?mix('#ffe0d0','#fff2ea',r/5):mix('#e9d6e0','#aaa6c8',(r-5)/3),shade=mix('#c79aac','#5f6498',r/7);
    for(let x=-260,i=0;x<1960;x+=w*.42,i++)cloud(g,x+dx+hash(r*31+i)*w*.2,y+noise(r*9+i*1.7)*w*.04,w*(.75+.5*hash(i+r*7)),1+((i+r)%5),light,shade,.98)};
  c.fillStyle=grad(c,0,446,0,900,[[0,'#e9bcb4'],[.25,'#c9a6b6'],[1,'#4d5282']]);c.fillRect(-100,446,1800,520);
  K.layer(c,'ml-sea1',g=>{for(let r=0;r<3;r++)row(g,r,0)},wave(1)*14+px*.4);
  K.layer(c,'ml-sea2',g=>{for(let r=3;r<5;r++)row(g,r,0)},wave(1,1.7)*26+px*.6);

  // temporary red steel props between the piers, needed only while the deck is being pushed
  const props=Math.max(1-step(t,7.4,8.6),step(t,15.8,17));
  const prop=u=>{if(props<=0)return;c.globalAlpha=props;for(const d of[-.012,.012])seg([u+d,-60,0],[u+d*.6,H-7,0],tone('#c8463a',u),Math.max(.8,1.3*F/(900+278*u)));
    for(let h=-52;h<136;h+=17){seg([u-.012,h,0],[u+.011,h+16,0],tone('#c8463a',u),.8);seg([u+.012,h,0],[u-.011,h+16,0],tone('#c8463a',u),.8)}c.globalAlpha=1};
  const pier=u=>{
    const e=h=>h<60?lerp(24,14,clamp((h+70)/130)):14,d=v=>u+v/330,lw=h=>h<60?lerp(9,6.5,clamp((h+40)/100)):6.5;
    // shaded end face, then the lit long face with its slot
    const hs=[-75,-20,25,60,144];
    poly(c,hs.map(h=>P(d(-e(h)),h,-lw(h))).concat(hs.slice().reverse().map(h=>P(d(-e(h)),h,lw(h)))),tone('#6e638c',u));
    const f=(v,h)=>P(d(v),h,-lw(h));
    const a=f(-11,60),b=f(11,60);
    poly(c,[f(-24,-75),f(-18,-20),f(-15,25),f(-14,60),f(-14,144),f(-6.5,144),f(-6.5,86),f(0,50),f(6.5,86),f(6.5,144),f(14,144),f(14,60),f(15,25),f(18,-20),f(24,-75)],
      grad(c,a[0],0,b[0],0,[tone('#ecd3c2',u),tone('#cfb6b8',u),tone('#a48fab',u)]));
    const k=F/(900+278*u);
    seg([d(-14),60,-6.5],[d(-14),144,-6.5],rgba('#ffffff',.9),Math.max(.7,k*.8));seg([d(3),86,-6.5],[d(3),143,-6.5],rgba('#ffffff',.6),Math.max(.6,k*.5));
    seg([d(0),-60,-8],[d(0),50,-6.5],rgba('#8f7890',.35),Math.max(.6,k*.6));
    // inner faces of the two slender legs, seen through the slot
    poly(c,[f(6.5,144),f(6.5,86),f(0,50),f(3,88),f(3,144)],tone('#6e638c',u));
    seg([d(14),60,-6.5],[d(14),144,-6.5],rgba('#5c4c74',.8),Math.max(.7,k*.8));
    const glint=Math.max(0,1-Math.abs(a[0]-sweep)/230);
    if(glint>0){c.globalAlpha=glint;seg([d(-12),-30,-7],[d(-11),144,-7],'#ffd58a',Math.max(1.5,k*3.5));c.globalAlpha=1;const p=P(d(-6),135,-6.5);glow(c,p[0],p[1],40*k,'#ffd08a',.55*glint)}
  };
  // banks of cloud wrapping each pier foot, rolling past
  const bank=(u,n,seed)=>{const p=P(u,-32),k=p[2];for(let i=0;i<n;i++){const ph=(hash(seed+i*3.3)+t/L)%1,x=p[0]+(ph-.5)*420*k;
      c.globalAlpha=Math.sin(ph*Math.PI);cloud(c,x,p[1]+(hash(seed+i)*26-4)*k,(100+hash(seed+i*5)*70)*k,1+(i+seed)%5,mix('#fbeee8','#ffe0d0',u/6),mix('#a89ac0','#c99caf',u/6),.95);c.globalAlpha=1}};
  for(let i=6;i>=0;i--){if(i<6)prop(i+.5);pier(i);bank(i,i<4?3:2,i*17+2)}

  // deck: launched from both abutments, meeting between the third and fourth piers
  const MEET=2.5,tipA=lerp(-.55,MEET,launch),tipB=lerp(6.6,MEET,launch);
  const deck=(u0,u1,moving)=>{if(u1-u0<.001)return;const n=Math.ceil((u1-u0)/.25);
    for(let j=n-1;j>=0;j--){const a=lerp(u0,u1,j/n),b=lerp(u0,u1,(j+1)/n),m=(a+b)/2,k=F/(900+278.5*m);
      quad([[a,H-7,-9],[b,H-7,-9],[b,H-7,9],[a,H-7,9]],tone('#6c6288',m));
      quad([[a,H-8,-9],[b,H-8,-9],[b,H-1.5,-16],[a,H-1.5,-16]],tone('#8d7fa4',m));
      quad([[a,H-1.5,-16],[b,H-1.5,-16],[b,H+1,-16],[a,H+1,-16]],tone('#fff4e2',m));
      seg([a,H-7,-9],[b,H-7,-9],rgba('#564a74',.7),Math.max(.6,k*.6));
      // glass wind screen
      quad([[a,H+1,-16],[b,H+1,-16],[b,H+5,-16],[a,H+5,-16]],'rgba(220,240,250,.3)');seg([a,H+5,-16],[b,H+5,-16],rgba('#ffffff',.75),Math.max(.6,k*.35))}
    for(let v=(moving||0)%.09;v<u1-u0;v+=.09){const u=moving>=0?u0+v:u1-v;seg([u,H-7,-9],[u,H+1,-16],rgba('#5a4c78',.3),1)}};
  // inverted-Y steel mast and its single plane of eleven cable pairs
  const mast=i=>{const up=step(t,7+i*.13,8.5+i*.13);if(t<6.6||fade<=0)return;
    const th=(1-up)*Math.PI*.48,pt=(du,dh)=>[i+(du*Math.cos(th)+dh*Math.sin(th))/330,H+1+dh*Math.cos(th)-du*Math.sin(th)*.15,0];
    const k=F/(900+278.5*i),fan=prog(t,8.5+i*.13,10.9+i*.13);
    if(fan>0)for(let n=10;n>=0;n--){const g=K.out(clamp(fan*2.2-n*.11));if(g<=0)continue;const h=52+n*3.2;
      for(const dir of[1,-1]){const a=pt(0,h),b=[i+dir*(30+n*13)/330,H+1,0];seg(a,[lerp(a[0],b[0],g),lerp(a[1],b[1],g),0],rgba(dir>0?'#f6e8ee':'#ffffff',.85),Math.max(.8,k*.62))}}
    const col=tone('#fffaf0',i),shade=tone('#b6a4bc',i);
    quad([pt(-14,0),pt(-8,0),pt(0,36),pt(-3,47)],col);quad([pt(14,0),pt(8,0),pt(0,36),pt(3,47)],shade);
    quad([pt(-4,38),pt(4,38),pt(1.8,88),pt(-1.8,88)],col);seg(pt(.8,40),pt(.4,87),shade,Math.max(.6,k*1.1));
    const tip=P(...pt(0,88));if(up>=1){const b=.5+.5*wave(12,i);circle(c,tip[0],tip[1],Math.max(1,k),'#ff5548');glow(c,tip[0],tip[1],9*k,'#ff5548',.7*b)}};
  c.save();
  if(fade>0){
    c.globalAlpha=fade;
    deck(Math.max(MEET,tipB),6.6,-(t<6.6?launch*3:0));
    for(let i=6;i>=3;i--)mast(i);
    deck(-.8,Math.min(MEET,tipA),t<6.6?launch*3:0);
    for(let i=2;i>=0;i--)mast(i);
    // launching noses
    if(t<6.6)for(const[tip,dir]of[[tipB,-1],[tipA,1]]){const e=tip+dir*.16*(1-step(t,6,6.6));seg([tip,H+1,-12],[e,H-2,-12],'#d8503e',1.6);seg([tip,H-7,-9],[e,H-2,-12],'#d8503e',1.6);
      for(let j=1;j<5;j++){const u=lerp(tip,e,j/5);seg([u,H+1-j*.6,-12],[u,H-7+j,-10],'#d8503e',1)}
      const p=P(tip,H,-14);glow(c,p[0],p[1],26*p[2],'#ffc26a',.7*(.7+.3*noise(t*9+dir)))}
  }
  c.restore();
  // the two halves meet
  const flash=K.pulse(t,6.4,8.2,.35);
  if(flash>0){const p=P(MEET,H,-12);glow(c,p[0],p[1],150,'#fff0c0',flash);
    for(let i=0;i<40;i++){const u=prog(t,6.55,8.3),an=hash(i)*TAU,r=(30+hash(i*3)*110)*K.out(u);if(u>0&&u<1)circle(c,p[0]+Math.cos(an)*r,p[1]+Math.sin(an)*r*.6+u*u*60,2*(1-u),i%3?'#ffd27a':'#ffffff')}}
  // cars and lorries
  const open=K.pulse(t,9.6,16.4,1);
  if(open>0){for(let i=0;i<16;i++){const dir=i%2?1:-1,ph=((hash(i*7.3)+i/16+dir*t/L)%1+1)%1,u=lerp(-.7,6.5,ph),w=dir>0?5:-9,p=P(u,H+1,w),q=P(u+.02,H+1,w),k=p[2],truck=i%5==0;
      c.globalAlpha=open*clamp(Math.min(ph,1-ph)*20);
      at(c,p[0],p[1],Math.atan2(q[1]-p[1],q[0]-p[0])+(q[0]<p[0]?Math.PI:0),k*1.2,()=>{
        if(truck){K.rrect(c,-7,-6.5,10,5,.5,'#f7f1ea');K.rrect(c,3.6,-5,3.4,3.6,1,'#2f5f9c')}else{K.rrect(c,-4,-3,8,2.2,1,['#c8382e','#2c3a58','#f4efe8','#e8a12e'][i%4]);K.rrect(c,-2.4,-4.6,4.4,2,1,'#3a3450')}
        circle(c,-2.6,-.6,1,'#241c30');circle(c,2.8,-.6,1,'#241c30')});
      puff(c,p[0],p[1]-3*k,5*k,'#fff0c0',.55)}c.globalAlpha=1}

  // drifting cloud that passes in front of the pier feet
  for(let i=0;i<5;i++){const x=((hash(i*9.7)*2500+t/L*2500)%2500)-450,y=[650,575,705,520,672][i],w=[360,200,430,150,250][i];
    c.globalAlpha=.8;cloud(c,x+px,y,w,i+1,'#f4e2e4','#8c80ac');c.globalAlpha=1}
  K.layer(c,'ml-sea3',g=>{row(g,6,0);row(g,7,60)},wave(1,3.4)*40+s.px*-26);
  // wooded hilltop with a stone village breaking through
  K.layer(c,'ml-hill',g=>{
    g.beginPath();g.moveTo(1180,960);g.bezierCurveTo(1280,870,1330,800,1430,778);g.bezierCurveTo(1520,758,1590,724,1700,716);g.lineTo(1700,960);g.closePath();g.fillStyle=grad(g,0,720,0,900,['#6d5a68','#2c2440']);g.fill();
    for(let i=0;i<230;i++){const x=1250+hash(i)*440,top=x<1430?lerp(895,778,clamp((x-1250)/180)):lerp(778,716,(x-1430)/270),y=top+hash(i*3)*hash(i*5)*130,r=5+hash(i*7)*9;
      ellipse(g,x,y,r*.8,r,hash(i*9)>.5?'#3f4156':'#514a54');ellipse(g,x-r*.25,y-r*.3,r*.4,r*.5,rgba('#e8a878',.4))}
    for(const[x,y,w,h] of[[1446,778,28,24],[1474,770,22,32],[1498,766,34,22],[1536,752,24,30],[1424,790,22,18]]){
      g.fillStyle='#efd2b6';g.fillRect(x,y-h,w*.65,h);g.fillStyle='#a98a8c';g.fillRect(x+w*.65,y-h,w*.35,h);poly(g,[[x-3,y-h],[x+w*.33,y-h-12],[x+w*.68,y-h]],'#a8503f');poly(g,[[x+w*.33,y-h-12],[x+w,y-h-7],[x+w+2,y-h],[x+w*.68,y-h]],'#7d3a3c');
      g.fillStyle='#5a3c50';g.fillRect(x+4,y-h+6,4,6);g.fillRect(x+12,y-h+6,4,6)}
    g.fillStyle='#e6c4ac';g.fillRect(1560,700,16,46);poly(g,[[1556,700],[1568,672],[1580,700]],'#8c4040');g.fillStyle='#5a3c50';g.fillRect(1565,708,6,9);
  },s.px*-34);
  for(let i=0;i<4;i++){const ph=(hash(i)+t/L*2)%1;c.globalAlpha=Math.sin(ph*Math.PI);cloud(c,1150+i*130+ph*90+s.px*-34,880+hash(i*3)*40,300,i+1,'#a7a2c6','#555a8c',.85);c.globalAlpha=1}

  // the sweep of sunlight
  if(t>10.2&&t<13.8){c.save();c.globalCompositeOperation='lighter';const x=sweep;c.translate(x,0);c.transform(1,0,-.35,1,160,0);
    c.fillStyle=grad(c,-260,0,260,0,[[0,'rgba(255,190,110,0)'],[.5,'rgba(255,196,120,.17)'],[1,'rgba(255,190,110,0)']]);c.fillRect(-260,-60,520,1020);c.restore()}

  // a paraglider riding the thermals
  const gx=760+430*wave(1,-.6),gy=175+34*wave(2,1),tilt=.14*Math.cos(t*TAU/L-.6)+.04*wave(7);
  at(c,gx,gy,tilt,1.15,()=>{
    for(const k of[-34,-20,-7,7,20,34])line(c,k,-3+k*k*.008,0,36,rgba('#4a3658',.55),.8);
    c.beginPath();c.moveTo(-42,8);c.bezierCurveTo(-30,-20,30,-20,42,8);c.bezierCurveTo(24,-6,-24,-6,-42,8);c.fillStyle=grad(c,0,-16,0,6,['#ff7048','#d8343c']);c.fill();
    for(let k=-30;k<=30;k+=10)line(c,k,-10+k*k*.006,k*.94,-4+k*k*.006,rgba('#ffd9a0',.6),1);
    c.beginPath();c.moveTo(-40,5);c.bezierCurveTo(-28,-19,28,-19,40,5);c.strokeStyle='#ffd27a';c.lineWidth=1.6;c.stroke();
    line(c,0,36,0,45,'#33284a',5);line(c,0,44,7,49,'#33284a',3);circle(c,0,33,3.2,'#fff0da')});
  for(let i=0;i<3;i++){const a=t/L*TAU+i*.5,x=1420+Math.cos(a)*70+i*24,y=190+Math.sin(a)*30+i*17,f=Math.sin(t*TAU/L*(17+i))*4;
    c.beginPath();c.moveTo(x-11,y-f);c.quadraticCurveTo(x-4,y-4,x,y);c.quadraticCurveTo(x+4,y-4,x+11,y-f);c.strokeStyle=rgba('#4a3658',.8);c.lineWidth=2;c.stroke()}
}});
