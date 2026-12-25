// The first point-contact transistor, Bell Labs, December 1947, seen very close.
K.scene('transistor',{loop:13,poster:6.4,draw(c,t,s){
  const {TAU,clamp,lerp,prog,step,pulse,hash,noise,rgba,mix,grad,rgrad,at,poly,line,circle,ellipse,rrect,glow,puff}=K;
  const w=TAU/s.loop, env=tau=>pulse(tau,.6,9.6,1.2), sig=tau=>env(tau)*Math.sin(tau*w*13);
  const E=[905,438],C=[937,438];

  // bench, far out of focus
  K.layer(c,'transistor-bg',g=>{
    g.fillStyle=grad(g,0,-60,0,900,[[0,s.sky[0]],[.45,s.sky[1]],[.66,mix(s.sky[1],s.sky[2],.45)],[.67,'#3b2420'],[1,'#120b10']]);g.fillRect(-100,-60,1800,1020);
    const soft=(x,y,rx,ry,col,a)=>at(g,x,y,0,[rx/100,ry/100],()=>{g.fillStyle=rgrad(g,0,0,100,[[0,rgba(col,a)],[.62,rgba(col,a*.85)],[1,rgba(col,0)]]);g.fillRect(-100,-100,200,200)});
    // blurred lamp, instrument cases, coils, jars
    soft(60,80,330,260,s.sky[2],.55);soft(40,60,90,80,'#ffe2b0',.8);
    soft(1420,200,230,200,'#120e1a',.95);soft(1600,330,160,250,'#171020',.9);soft(230,470,210,130,'#15101c',.9);soft(120,420,60,60,'#c08048',.4);
    for(const[x,y]of[[180,500],[260,500],[1500,330],[1570,330]]){soft(x,y,30,30,'#05040a',.9);soft(x-8,y-9,9,9,'#e8b070',.7)}
    for(let i=0;i<6;i++){soft(420+i*24,450,16,70,'#8a4c30',.55);soft(416+i*24,430,5,40,'#f0b070',.4)}
    soft(1180,470,60,110,'#6a6a80',.35);soft(1165,440,10,70,'#e8d8f0',.35);
    for(let i=0;i<26;i++){const x=hash(i*3)*1700-50,y=hash(i*7)*440,r=10+hash(i*5)*30;g.fillStyle=rgrad(g,x,y,r,[[0,rgba('#ffcf90',.1)],[.8,rgba('#ffcf90',.14)],[1,rgba('#ffcf90',0)]]);g.fillRect(x-r,y-r,r*2,r*2)}
    // bench top
    for(let i=0;i<180;i++){const y=600+hash(i)*340,x=hash(i*3)*1800-100;line(g,x,y,x+40+hash(i*9)*160,y+noise(i)*3,rgba(i%2?'#a86c44':'#080408',.14),1+hash(i*2)*2)}
    g.fillStyle=grad(g,0,602,0,618,[rgba('#e8a86a',.3),rgba('#e8a86a',0)]);g.fillRect(-100,602,1800,16);
  },s.px*-5);

  // oscilloscope, soft, with a live trace
  at(c,1405+s.px*-9,165,0,1,()=>{glow(c,0,0,230,'#7dffb0',.22);circle(c,0,0,92,rgba('#06120e',.85));circle(c,0,0,82,rgba('#1d5a40',.45));
    for(let k=-2;k<=2;k++){line(c,k*30,-72,k*30,72,rgba('#8dffc0',.1),3);line(c,-72,k*30,72,k*30,rgba('#8dffc0',.1),3)}
    const a=8+46*env(t-2);for(const[lw,al]of[[14,.12],[7,.3],[2.5,.8]]){c.beginPath();for(let x=-72;x<=72;x+=4){const y=Math.sin(x*.09-t*w*9)*a*Math.cos(x/90);x>-72?c.lineTo(x,y):c.moveTo(x,y)}c.strokeStyle=rgba('#9dffc8',al);c.lineWidth=lw;c.stroke()}
    c.strokeStyle=rgba('#e0a870',.35);c.lineWidth=12;c.beginPath();c.arc(0,0,98,0,TAU);c.stroke()});

  // the device
  K.layer(c,'transistor-body',g=>{
    ellipse(g,910,668,560,46,rgba('#05020a',.6));
    // brass base block
    poly(g,[[420,560],[500,470],[1400,470],[1330,560]],grad(g,0,470,0,560,['#6d4f33','#c99d60']));
    poly(g,[[420,560],[1330,560],[1330,656],[420,656]],grad(g,420,0,1330,0,[[0,'#6a4a2e'],[.18,'#b0844c'],[.34,'#5d3f28'],[.7,'#7c5832'],[.92,'#3a2618'],[1,'#25170f']]));
    poly(g,[[1330,560],[1400,470],[1400,560],[1330,656]],grad(g,1330,0,1400,0,['#4a321f','#1d120c']));
    line(g,420,560,1330,560,'#ffe0a4',2.5);line(g,1330,560,1400,470,rgba('#ffd090',.6),1.5);line(g,424,654,1326,654,rgba('#e8a868',.35),2);
    for(let i=0;i<300;i++){const x=424+hash(i*3)*880,y=564+hash(i)*88;line(g,x,y,x+8+hash(i*7)*40,y,rgba(i%2?'#ffd89a':'#1a0e08',.13),1)}
    for(const x of[470,1280]){circle(g,x,608,20,'#2a1b12');circle(g,x,608,16,rgrad(g,x,608,16,['#ffe2a8','#8a6434','#3a2616'],x-6,608-6));line(g,x-11,615,x+11,601,'#2a1b12',4)}
    // germanium slab
    ellipse(g,930,532,420,22,rgba('#160c08',.55));
    const top=[[575,475],[655,398],[1275,398],[1215,475]],front=[[575,475],[1215,475],[1210,556],[590,556]],side=[[1215,475],[1275,398],[1272,462],[1210,556]];
    poly(g,top,grad(g,600,398,1250,475,[[0,'#b9c2cf'],[.3,'#6f7887'],[.55,'#9aa4b4'],[1,'#454b59']]));
    poly(g,front,grad(g,0,475,0,556,['#4b5262','#1d2029']));poly(g,side,grad(g,1215,0,1275,0,['#282c38','#12141c']));
    for(const[pts,n]of[[top,0],[front,1]]){g.save();g.beginPath();pts.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.clip();
      for(let i=0;i<34;i++){const x=575+hash(i*3+n)*700,y=398+n*77+hash(i*7+n)*(n?84:72),r=14+hash(i)*50;poly(g,[[x,y],[x+r,y-r*.25*hash(i*2)],[x+r*.55,y+r*.45]],rgba(hash(i*11+n)>.5?'#e4ecff':'#0c0e18',.09))}
      for(let i=0;i<420;i++){const x=575+hash(i*5+n)*700,y=398+n*77+hash(i*9+n)*(n?82:77);circle(g,x,y,.6+hash(i)*1.1,rgba(i%3?'#e8f0ff':'#05060c',.3))}g.restore()}
    line(g,575,475,1215,475,'#eef3ff',2.5);line(g,655,398,1275,398,rgba('#ffd8a8',.8),1.8);line(g,575,475,655,398,rgba('#e8efff',.7),1.5);line(g,1215,475,1275,398,rgba('#cfd6e8',.6),1.2);
    ellipse(g,925,440,75,13,rgba('#0a0a14',.4));
    // binding posts for the two leads
    for(const x of[470,1345]){ellipse(g,x,500,34,10,rgba('#05030a',.5));rrect(g,x-22,470,44,30,5,grad(g,x-22,0,x+22,0,['#3a2a20','#8a6a48','#18100c']));
      rrect(g,x-9,412,18,60,3,grad(g,x-9,0,x+9,0,['#7a5826','#ffe4a0','#5a3c16']));for(const y of[426,450])rrect(g,x-18,y,36,13,5,grad(g,x-18,0,x+18,0,['#8a6228','#f6d488','#54370f']));circle(g,x,412,9,'#ffe2a0')}
  },s.px*-14);

  c.save();c.translate(s.px*-14,0);
  const drive=env(t-1.5), mod=clamp(.5+.5*Math.sin((t-1.5)*w*13)), live=.16+drive*(.35+.65*mod);
  // charge carriers inside the crystal
  c.save();c.globalCompositeOperation='lighter';
  puff(c,921,478,120+35*live,'#ff9b45',.15+.3*live);
  const P=(a,b,d,e,u)=>{const v=1-u;return[v*v*v*a[0]+3*v*v*u*b[0]+3*v*u*u*d[0]+u*u*u*e[0],v*v*v*a[1]+3*v*v*u*b[1]+3*v*u*u*d[1]+u*u*u*e[1]]};
  const flows=[];
  for(let i=0;i<5;i++){const d=i/4;flows.push([E,[E[0]-30-120*d,462+92*d],[C[0]+30+120*d,462+92*d],C,'#ffc25a'])}
  for(let i=0;i<7;i++){const x=640+i*92;flows.push([C,[C[0]+(x-C[0])*.25,515],[x,486],[x+(x-920)*.12,553],'#5fd6ff'])}
  flows.forEach((f,j)=>{const col=f[4],main=j<5;
    c.beginPath();c.moveTo(...f[0]);c.bezierCurveTo(...f[1],...f[2],...f[3]);c.strokeStyle=rgba(col,(main?.45:.14)*live);c.lineWidth=main?3:2;c.stroke();
    const n=main?9:5,cyc=main?8:5;for(let k=0;k<n;k++){const u=(k/n+t/s.loop*cyc+hash(j))%1,[x,y]=P(f[0],f[1],f[2],f[3],u),a=clamp(live*1.3)*Math.min(1,u*8,(1-u)*(main?8:2.2));
      puff(c,x,y,main?9:10,col,a*(main?.8:1));circle(c,x,y,main?2.6:1.9,rgba('#fff6e0',a))}});
  c.restore();

  // leads: emitter to the left post, collector to the right
  const wire=(pts)=>{const d=(o)=>{c.beginPath();c.moveTo(pts[0],pts[1]+o);c.bezierCurveTo(pts[2],pts[3]+o,pts[4],pts[5]+o,pts[6],pts[7]+o)};d(0);c.strokeStyle='#2a150c';c.lineWidth=8;c.stroke();d(0);c.strokeStyle='#b0683a';c.lineWidth=5.5;c.stroke();d(-1.5);c.strokeStyle=rgba('#ffd2a0',.8);c.lineWidth=1.5;c.stroke()};
  wire([470,434,540,300,700,190,802,232]);wire([1345,434,1290,290,1150,190,1038,232]);

  // plastic wedge: back face, sides, then the clear front
  const T=[921,436],L=[768,200],R=[1074,200],off=([x,y])=>[x+46,y-30];
  poly(c,[off(L),off(R),off(T)],rgba('#c9b8e0',.16),rgba('#f4e8ff',.35),1.5);
  poly(c,[L,R,off(R),off(L)],grad(c,0,170,0,200,[rgba('#fff4e0',.75),rgba('#cfb8d8',.35)]),rgba('#fff6e8',.7),1.5);
  poly(c,[R,off(R),off(T),T],rgba('#8a7aa8',.34));
  poly(c,[L,R,T],grad(c,768,200,1070,330,[[0,rgba('#fff0d8',.5)],[.35,rgba('#d8c4e4',.2)],[.6,rgba('#fff8ee',.34)],[1,rgba('#8c7cae',.3)]]),rgba('#fff2e2',.75),1.8);
  poly(c,[[800,208],[850,208],[926,388],[916,400]],rgba('#ffffff',.14));
  // gold foil along both slanted edges, parted by a hair at the point
  const foil=(a,b,d,e)=>{poly(c,[a,b,d,e],grad(c,a[0],a[1],d[0],d[1],['#ffe9a8','#d69a34','#fff0b4','#a86e1e','#f2c860']),'#6a430f',1.2);line(c,...a,...b,rgba('#fffbe0',.85),2)};
  foil([760,200],[802,200],[914,427],[912,438]);foil([1082,200],[1040,200],[928,427],[930,438]);
  poly(c,[[760,200],[806,170],[848,170],[802,200]],grad(c,760,0,848,0,['#ffeeb0','#b87e26']));poly(c,[[1040,200],[1086,170],[1128,170],[1082,200]],grad(c,1040,0,1128,0,['#e8bc58','#8a5a18']));
  line(c,921,418,921,437,'#1c1420',3);
  for(const x of[802,1038]){circle(c,x,232,9,'#d8dbe4');circle(c,x-2,229,4,'#fff')}
  // contact sparks
  for(const p of[E,C]){glow(c,p[0],p[1],16+18*live,'#ffd27a',.25+.45*live)}

  // bent wire spring pressing down, held from above
  const spring=()=>{c.beginPath();c.moveTo(944,-60);c.lineTo(944,30);c.bezierCurveTo(944,58,848,42,850,72);c.bezierCurveTo(852,100,1018,84,1018,112);c.bezierCurveTo(1018,138,872,122,876,148);c.bezierCurveTo(880,168,944,150,944,184)};
  for(const[col,lw,dx,dy]of[['#181420',17,0,0],['#8d8c9c',12,0,0],['#f4ecf4',3,-3,-2],['#ffb870',1.5,4,3]]){c.save();c.translate(dx,dy);spring();c.strokeStyle=col;c.lineWidth=lw;c.stroke();c.restore()}
  rrect(c,912,-60,64,86,8,grad(c,912,0,976,0,['#2c2434','#6c5868','#140e1a']));circle(c,944,2,9,'#d8a860');line(c,938,6,950,-2,'#4a3018',3);
  rrect(c,914,180,62,17,5,grad(c,0,180,0,197,['#e8e0ea','#4c465a']));

  // the signal: a whisper goes in, a much larger copy comes out
  const trace=(x0,x1,y,amp,delay,col)=>{c.save();c.globalCompositeOperation='lighter';
    const pt=x=>{const tau=t-delay-(x-x0)/280,f=Math.min(1,(x-x0)/45,(x1-x)/45);return[x,y-sig(tau)*amp*f,f,env(tau)]};
    for(let x=x0;x<x1;x+=45){const[, ,f]=pt(x+22);line(c,x,y,x+20,y,rgba(col,.22*Math.max(f,0)),1.5)}
    for(const[lw,a]of[[15,.09],[7,.24],[2.8,.95]]){let prev=pt(x0);for(let x=x0+40;x<=x1+.1;x+=40){c.beginPath();c.moveTo(prev[0],prev[1]);let last=prev;for(let q=x-35;q<=x+.1;q+=5){last=pt(q);c.lineTo(last[0],last[1])}
      c.strokeStyle=rgba(col,a*clamp(.18+last[3])*Math.max(last[2],.1));c.lineWidth=lw;c.stroke();prev=last}}
    c.restore()};
  trace(250,690,322,17,0,'#6fe0ff');
  trace(1120,1490,338,96,2.1,'#ffb24e');
  c.restore();

  // drifting motes and a soft vignette
  for(let i=0;i<46;i++){const x=hash(i*3)*1800-100+24*Math.sin(t*w+i)+s.px*-30,y=hash(i*7)*700+20*Math.sin(t*w*2+i);circle(c,x,y,.8+hash(i)*1.6,rgba('#ffd9b0',.1+.25*(.5+.5*Math.sin(t*w*(1+i%3)+i*2))))}
  K.layer(c,'transistor-vg',g=>{g.fillStyle=rgrad(g,900,370,1100,[[0,'rgba(0,0,0,0)'],[.5,'rgba(0,0,0,0)'],[1,'rgba(8,4,14,.65)']]);g.fillRect(-100,-60,1800,1020)});
}});
