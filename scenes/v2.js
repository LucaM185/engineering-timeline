// V-2 / A-4 test launch, Peenemuende, dusk, 1944. Camera climbs from the pines to the edge of space.
(()=>{
// stars whose twinkle completes whole cycles, so the loop has no seam
const twinkle=(c,t,loop,n,yMax,a,seed)=>{const{hash,TAU}=K,o=c.globalAlpha;for(let i=0;i<n;i++){const m=hash(i*1.7+seed),z=m>.96?2.2:.7+m;c.globalAlpha=o*a*(.65+.35*Math.sin(t*TAU/loop*(2+Math.floor(m*5))+i))*(.25+.75*m*m);c.fillStyle=m>.9?'#ffe2bd':m<.12?'#bcd4ff':'#fff';c.fillRect(hash(i*3.1+seed)*1800-100,hash(i*7.7+seed)*yMax,z,z)}c.globalAlpha=o};
const L=460,R=31,T0=2.4,LIFT=3.3;
// radius profile from nose tip (0) to tail (1)
const PR=[[0,0],[.03,.14],[.08,.33],[.15,.56],[.24,.77],[.34,.92],[.46,1],[.6,.99],[.72,.93],[.82,.84],[.9,.73],[1,.55]];
const rad=u=>{for(let i=1;i<PR.length;i++)if(u<=PR[i][0]){const[a,p]=PR[i-1],[b,q]=PR[i];return R*(p+(q-p)*(u-a)/(b-a))}return R*.55};
const altAt=t=>2900*Math.pow(K.prog(t,LIFT,13.6),2.25);
const camAt=t=>{const a=altAt(t);return a-200*(1-Math.exp(-a/200))};
const sizeAt=t=>1-.3*K.step(t,6,13.5)-.45*K.step(t,13.4,14.6);
const xAt=t=>960+120*Math.pow(K.prog(t,6,15),2);
const tiltAt=t=>.2*K.step(t,7,15);

// body strip between profile positions u0..u1 and longitudes a..b
function strip(g,u0,u1,a,b,fill){const sa=Math.sin(a),sb=Math.sin(b),n=14;g.beginPath();
  for(let i=0;i<=n;i++){const u=K.lerp(u0,u1,i/n);g[i?'lineTo':'moveTo'](sa*rad(u),u*L)}
  for(let i=n;i>=0;i--){const u=K.lerp(u0,u1,i/n);g.lineTo(sb*rad(u),u*L)}g.closePath();g.fillStyle=fill;g.fill()}

function rocketArt(g){ // origin: nose tip at (0,0), pointing up
  const{poly,line,grad,rgba}=K,H=Math.PI/2,W='#e4e0d6',B='#1b1c21';
  const fin=(k,c1,c2)=>{g.beginPath();g.moveTo(k*rad(.66)*.9,.66*L);g.bezierCurveTo(k*R*1.3,.73*L,k*R*1.95,.80*L,k*R*2.25,.875*L);g.lineTo(k*R*2.28,1.015*L);g.lineTo(k*R*1.65,1.015*L);g.bezierCurveTo(k*R*1.3,.975*L,k*R*.9,.975*L,k*R*.5,.985*L);g.closePath();g.fillStyle=c1;g.fill();
    g.save();g.clip();g.fillStyle=c2;g.fillRect(k>0?0:-R*3,.865*L,R*3,L);g.restore();
    line(g,k*rad(.66)*.9,.66*L,k*R*1.35,.735*L,rgba('#ffd2a0',.5),1.5);
    line(g,k*R*1.62,.93*L,k*R*2.24,.93*L,rgba('#777777',.5),1);
    poly(g,[[k*R*1.68,1.018*L],[k*R*2.12,1.018*L],[k*R*2.08,1.038*L],[k*R*1.74,1.038*L]],'#3a3b40');};
  fin(-1,'#d8d3c8','#22232a');fin(1,'#202128','#bcb8b0');
  // skin
  strip(g,0,1,-H,H,W);
  strip(g,0,.13,-H,H,B);
  strip(g,.13,.40,.12,H,B);strip(g,.13,.40,-H,-.9,B);
  strip(g,.40,.66,-.9,.12,B);
  strip(g,.66,.85,.12,H,B);strip(g,.66,.85,-H,-.9,B);
  strip(g,.85,1,-.9,.12,B);
  // cylindrical light: warm rim on the left from the sunset
  g.save();g.beginPath();for(let i=0;i<=40;i++){const u=i/40;g[i?'lineTo':'moveTo'](-rad(u),u*L)}for(let i=40;i>=0;i--){const u=i/40;g.lineTo(rad(u),u*L)}g.closePath();g.clip();
  g.fillStyle=grad(g,-R,0,R,0,[[0,'rgba(255,180,120,.55)'],[.1,'rgba(255,225,200,.22)'],[.3,'rgba(255,255,255,.08)'],[.55,'rgba(10,14,40,.12)'],[.85,'rgba(6,8,26,.55)'],[.96,'rgba(6,8,26,.62)'],[1,'rgba(90,120,180,.5)']]);g.fillRect(-R,0,R*2,L);
  for(const u of[.13,.24,.40,.53,.66,.76,.85,.94]){line(g,-rad(u),u*L,rad(u),u*L,'rgba(20,20,28,.35)',1);line(g,-rad(u),u*L+1.4,rad(u),u*L+1.4,'rgba(255,255,255,.12)',1)}
  for(let i=0;i<9;i++)K.circle(g,-rad(.56)+6+i*6.4,.555*L,.9,'rgba(130,130,135,.7)');
  K.rrect(g,-17,.57*L,10,15,2,'rgba(128,128,128,.28)');g.restore();
  // front fin, seen nearly edge on
  g.beginPath();g.moveTo(-9,.67*L);g.quadraticCurveTo(-18,.82*L,-22,.90*L);g.lineTo(-22,1.015*L);g.lineTo(-14,1.015*L);g.lineTo(-7,.97*L);g.closePath();
  g.fillStyle=grad(g,0,.67*L,0,L,[[0,'#cfcac0'],[.62,'#b6b0a6'],[.63,'#17181d'],[1,'#17181d']]);g.fill();line(g,-9,.67*L,-22,.90*L,'rgba(255,205,160,.6)',1.2);
  // venturi and the four graphite jet vanes
  poly(g,[[-13,L],[13,L],[16,L*1.022],[-16,L*1.022]],'#2a2b30');
  for(const x of[-11,0,11])poly(g,[[x-2.5,L*1.02],[x+2.5,L*1.02],[x+1.5,L*1.047],[x-3.5,L*1.047]],'#4a4640');
}
const rocket=()=>K.sprite('v2-rocket'+K.q,Math.ceil(180*K.q*1.5),Math.ceil(510*K.q*1.5),g=>{g.scale(K.q*1.5,K.q*1.5);g.translate(90,10);rocketArt(g)});

function pine(g,x,y,h,col,lit){const{line}=K;line(g,x,y,x,y-h*.9,col,Math.max(2,h*.03));
  g.fillStyle=col;g.beginPath();g.moveTo(x,y-h);const n=9,side=k=>{const pts=[];for(let i=1;i<=n;i++){const u=i/n,w=h*.2*Math.pow(u,.8)*(.75+.5*K.hash(x+i*k*3.1));pts.push([x+k*w,y-h+u*h*.86+K.hash(x*k+i)*h*.03],[x+k*w*.4,y-h+u*h*.86-h*.015])}return pts};
  for(const p of side(1))g.lineTo(p[0],p[1]);for(const p of side(-1).reverse())g.lineTo(p[0],p[1]);g.closePath();g.fill();
  if(lit)for(let i=2;i<n;i++){const u=i/n;line(g,x,y-h+u*h*.82,x-h*.16*u,y-h+u*h*.87,lit,1.2)}}

const farTrees=g=>{for(let i=0;i<190;i++){const x=K.hash(i*3.7)*1800-100,shore=x<620?0:1;if(!shore&&i%3)continue;pine(g,x,668+K.hash(i)*14-(shore?0:-8),(shore?44:16)+K.hash(i*5)*38*(shore?1:.3),'#232c42')}
  g.fillStyle=K.grad(g,0,660,0,780,['#232c42','#151a29']);g.fillRect(-100,674,1800,400)};
function nearArt(g){const{poly,line,grad,ellipse,hash,rgba}=K;
  // sandy clearing
  g.fillStyle=grad(g,0,700,0,930,[[0,'#6d5a52'],[.3,'#3f353a'],[1,'#14121c']]);g.beginPath();g.moveTo(-100,742);g.bezierCurveTo(300,718,600,712,960,716);g.bezierCurveTo(1250,718,1500,724,1700,736);g.lineTo(1700,1010);g.lineTo(-100,1010);g.fill();
  for(let i=0;i<300;i++){const y=730+hash(i)*180,x=hash(i*3)*1800-100;line(g,x,y,x+10+hash(i*2)*40,y,rgba(i%2?'#d9a67e':'#120f18',.14),1.5)}
  ellipse(g,960,756,150,18,'rgba(10,8,14,.45)');
  // trees framing the clearing
  for(let i=0;i<34;i++){const right=i%2,x=right?1330+hash(i*9)*390:-90+hash(i*9)*330,h=(right?190:90)+hash(i*4)*(right?170:80);pine(g,x,735+hash(i*2)*38,h,'#0c101b',i%3?0:'rgba(150,110,100,.25)')}
  for(const[x,h]of[[1420,400],[1560,460],[1665,350]])pine(g,x,800,h,'#090c15','rgba(190,130,100,.22)');
  // two crew by their vehicle, well back
  K.rrect(g,620,712,62,20,4,'#181a24');K.rrect(g,664,700,26,18,4,'#1d202b');for(const x of[632,674])K.circle(g,x,733,8,'#0b0b10');
  for(const x of[712,734]){line(g,x,732,x,716,'#101119',6);K.circle(g,x,710,4.4,'#101119');line(g,x-3,732,x-4,740,'#101119',3);line(g,x+3,732,x+4,740,'#101119',3)}
  // cable run
  g.beginPath();g.moveTo(930,752);g.bezierCurveTo(860,772,790,742,690,734);g.strokeStyle='#14131a';g.lineWidth=2.5;g.stroke();
}
function table(c){const{line,poly,grad,ellipse}=K;
  for(const[x0,x1,y]of[[-56,-74,752],[56,74,752],[-24,-30,762],[24,30,762]]){line(c,x0,724,x1,y,'#16161e',7);line(c,x0-2,724,x1-2,y,'#6a5a5c',1.5);ellipse(c,x1,y+1,11,3.5,'#16161e')}
  line(c,-64,740,64,740,'#1d1c25',3);
  poly(c,[[0,724],[-30,752],[30,752]],grad(c,-30,0,30,0,['#8d6f66','#1c1b24']));
  K.rrect(c,-68,716,136,11,4,grad(c,0,716,0,727,['#8a7672','#232029']));}

function exhaust(c,t,cam){const{emit,puff,clamp,hash,noise,prog,mix}=K;
  // ground cloud rolling out from the table
  c.save();
  emit(t,26,3.6,(i,u,n)=>{const dir=n%2?1:-1,v=.35+hash(n*3)*.65,e=K.out(u),x=960+dir*(20+e*420*v),y=738+cam+hash(n*7)*16-e*e*90*hash(n*11),r=16+e*78*v;
    if(y-r<900)puff(c,x,y,r,mix('#ffb46e','#5d5a70',clamp(u*2.2)),.62*(1-u)*(1-u*.3))},T0,6.2);
  // trail hanging in the sky
  emit(t,34,4.6,(i,u,n)=>{const te=i/34,a=altAt(te),sc=sizeAt(te),age=u*4.8,x=xAt(te)-Math.sin(tiltAt(te))*60+age*age*5*(noise(n*.13)+.6)+noise(n*.7)*age*7,y=728-a+cam+58+Math.min(age*46,40)+noise(n*1.9)*6;
    const r=(17+age*16)*sc;if(y-r<930&&y+r>-60)puff(c,x,Math.min(y,748+cam),r,mix('#ffc48a','#7d7f9a',clamp(age*1.6)),(1-u)*(.52-.2*prog(a,900,2900))*clamp((te-LIFT)*3))},LIFT+.05,13.6);
  c.restore()}

function world(c,t,s){
  const{lerp,clamp,prog,step,at,grad,rgba,glow,puff,emit,hash,noise,TAU,flame,mix}=K;
  const cam=camAt(t),h=prog(cam,0,2600),dark=Math.pow(prog(cam,150,2300),.8),px=s.px;
  K.sky(c,s,[[0,s.sky[0]],[.4,s.sky[1]],[.68,s.sky[2]]]);
  if(dark>0){c.fillStyle=grad(c,0,0,0,900,[[0,rgba('#01030b',dark)],[.62,rgba('#030718',dark*.93)],[1,rgba('#030718',dark*.6)]]);c.fillRect(-100,-60,1800,1020)}
  twinkle(c,t,16,220,720,.18+.82*dark,4);if(dark>0)twinkle(c,t,16,90,640,dark,11);
  // thin evening cloud bands, left behind as we climb
  for(let i=0;i<9;i++){const y=250+hash(i*5)*300+cam*(.5+hash(i)*.5),x=hash(i*11)*1700-50+px*-8+noise(i)*20+8*Math.sin(t*TAU/16+i);
    if(y<980)for(let k=0;k<5;k++){c.save();c.translate(x+(k-2)*50,y+noise(i*7+k)*7);c.scale(1,.11);puff(c,0,0,80+hash(i+k)*60,i%2?'#e7a47c':'#6c5b7c',.55*(1-h));c.restore()}}
  // the Earth: a flat sea horizon that bends into a limb
  const bend=Math.pow(prog(cam,100,2600),.6),Rr=lerp(40000,1900,Math.pow(bend,.35)),top=lerp(628,668,bend)-30*Math.sin(bend*Math.PI);
  const limb=dy=>{c.beginPath();c.arc(800,top+Rr,Rr-dy,0,TAU)};
  glow(c,430+px*-6,top+4,330,'#ffae6a',.55*(1-dark*.6));
  c.save();limb(0);c.clip();
  c.fillStyle=grad(c,0,top,0,900,[[0,mix('#b08377','#44689a',bend)],[.07,mix('#56607c','#20375f',bend)],[.45,mix('#2a3553','#0d1730',bend)],[1,'#050912']]);c.fillRect(-100,top-5,1800,1000);
  for(let i=0;i<80;i++){const d=hash(i*2.3),y=top+4+170*d*d,x=(hash(i*5.1)*900+40*Math.sin(t*TAU/16+i))-60;c.fillStyle=rgba('#ffc190',(1-bend)*(.12+.3*hash(i*9))*(.6+.4*Math.sin(t*TAU/16*6+i*2)));c.fillRect(x,y,14+60*d,1+2*d)}
  if(bend>0){c.globalAlpha=clamp(bend*1.6);
    // Baltic coast, Usedom and the lagoon seen from high up
    const blob=(pts,col)=>{const q=[];pts.forEach(([x,y],i)=>{const[x2,y2]=pts[(i+1)%pts.length];for(let k=0;k<5;k++){const u=k/5,j=noise(i*13.7+k*3.1+x*.1);q.push([lerp(x,x2,u)+j*16,top+lerp(y,y2,u)+noise(i*7.3+k*5.9)*(3+y*.04)])}});
      c.beginPath();q.forEach((v,i)=>{const w=q[(i+1)%q.length];i?c.quadraticCurveTo(v[0],v[1],(v[0]+w[0])/2,(v[1]+w[1])/2):c.moveTo((v[0]+w[0])/2,(v[1]+w[1])/2)});c.fillStyle=col;c.fill()};
    blob([[700,44],[790,50],[830,66],[900,70],[960,96],[1040,104],[1090,140],[1190,158],[1240,230],[1800,260],[1800,30],[1500,36],[1300,52],[1180,40],[1050,52],[940,38],[820,46]],'#10172a');
    blob([[980,72],[1070,82],[1130,76],[1230,108],[1330,104],[1390,128],[1290,138],[1180,124],[1100,112]],'#23395c');
    blob([[-100,120],[120,108],[260,132],[420,128],[520,160],[470,200],[560,260],[-100,260]],'#0c1222');
    for(let i=0;i<30;i++){c.fillStyle=rgba('#ffc58a',.5*hash(i));c.fillRect(1150+hash(i*3)*420,top+48+hash(i*5)*90,1.6,1.6)}
    c.globalAlpha=1}
  c.restore();
  if(bend>0){c.save();c.globalCompositeOperation='lighter';for(const[w,a,col]of[[46,.07,'#3f78d8'],[22,.14,'#5c96e8'],[8,.32,'#8fc0ff'],[2.5,.7,'#d8ecff']]){limb(-w*.35);c.strokeStyle=rgba(col,a*bend);c.lineWidth=w;c.stroke()}c.restore()}
  // forest layers falling away
  if(cam<330){c.globalAlpha=1-prog(cam,90,330);K.layer(c,'v2-far',farTrees,px*-8,cam*.62);c.globalAlpha=1}
  for(let i=0;i<9;i++){const x=((i*230+t/16*230)%2070)-200;c.save();c.translate(x,690+cam*.7+hash(i)*20);c.scale(1,.16);puff(c,0,0,190,'#8d86a8',.3*(1-h));c.restore()}
  if(cam<620)K.layer(c,'v2-near',nearArt,px*-16,cam);
  // where the rocket is
  const a=altAt(t),sc=sizeAt(t),tilt=tiltAt(t),x=xAt(t)+px*-16*(1-h),by=728-a+cam;
  const lit=K.pulse(t,T0,13.6,.5)*(1+.12*noise(t*23));
  if(cam<600){const gx=960+px*-16;at(c,gx,cam,0,1,()=>table(c))}
  exhaust(c,t,cam);
  if(lit>0&&cam<500){glow(c,x,742+cam,340,'#ff8a3c',.5*lit*Math.exp(-a/250))}
  const vis=1-step(t,13.7,14.6);if(vis>0)at(c,x,by,tilt,sc,()=>{c.globalAlpha=vis;
    const burn=step(t,T0,LIFT)*(1-step(t,12.9,13.6));
    if(burn>0){const len=(a<40?lerp(40,150,a/40):150+90*prog(a,40,500))*burn;flame(c,0,6,len,40*(.5+.5*burn),t,Math.PI/2,'#fff2cf','#ff7a2c',a>60?4:0);glow(c,0,10,75,'#ffd9a0',.8*burn)}
    c.drawImage(rocket(),-90,-L*1.047-10+4,180,510);
  });
  c.globalAlpha=1;
  // liquid oxygen vapour before launch
  emit(t,7,2.4,(i,u,n)=>{puff(c,x-22-u*90,by-L*.52+u*36+noise(n)*5,7+u*26,'#d8d9e8',.34*(1-u)*Math.min(1,u*6))},-10,LIFT+.3);
}
K.scene('v2',{loop:16,poster:5.6,draw(c,t,s){
  const back=K.step(t,14.5,16);
  if(back<1)world(c,t,s);
  if(back>0){const k=K.q,v=K.sprite('v2-fx'+k,Math.ceil(1800*k),Math.ceil(1020*k),()=>{}),g=v.getContext('2d');
    g.setTransform(k,0,0,k,100*k,60*k);g.globalAlpha=1;g.lineCap='round';g.lineJoin='round';world(g,t-16,s);
    c.globalAlpha=back;c.drawImage(v,-100,-60,1800,1020);c.globalAlpha=1}
}});
})();
