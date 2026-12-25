// International Space Station: assembled piece by piece, then whole, turning its golden wings to the sun.
(()=>{
const EX=800, EY=2420, ER=1870, D=.56, SX=880, SY=334;
const spr=(key,x0,y0,w,h,fn)=>{const q=K.q,cv=K.sprite('iss-'+key+'@'+q,Math.ceil(w*q),Math.ceil(h*q),g=>{g.scale(q,q);g.translate(-x0,-y0);g.lineCap='round';g.lineJoin='round';fn(g)});return c=>c.drawImage(cv,x0,y0,w,h)};
// one tile of the turning Earth: land, weather, and city lights that show on the night side
function tile(night){return K.sprite('iss-tile'+night,1300,400,g=>{const{hash,noise,puff,rgba,TAU}=K;g.translate(650,ER+20);
  const put=(a,d,fn)=>{g.save();g.rotate(a);g.translate(0,-ER+d);g.scale(1,.16+d/520);fn();g.restore()};
  const lands=[[-.2,190,80,4],[-.09,70,44,11],[.01,250,105,23],[.11,110,62,7],[.2,290,70,15],[.19,50,30,2]];
  for(const[a,d,r,sd]of lands){
    if(!night){put(a,d,()=>{for(const[k0,col]of[[1.09,rgba('#3fa9bd',.45)],[1,sd%2?'#587a58':'#8c805c']]){g.beginPath();for(let i=0;i<=60;i++){const q=i/60*TAU,k=r*k0*(1+.45*noise(Math.cos(q)*2.3+sd)+.3*noise(Math.sin(q)*5+sd*3)+.14*noise(q*9+sd));g[i?'lineTo':'moveTo'](Math.cos(q)*k*1.6,Math.sin(q)*k)}g.fillStyle=col;g.fill()}});
      for(let i=0;i<40;i++)put(a+(hash(i+sd)-.5)*r/800,d+(hash(i*3+sd)-.5)*r*.8,()=>puff(g,0,0,8+hash(i*sd)*22,['#a99667','#355a3e','#857250','#c8bd96'][i%4],.55))}
    else for(let k=0;k<5;k++){const ca=a+(hash(sd+k*7)-.5)*r/700,cd=d+(hash(sd*3+k)-.5)*r*.8;put(ca,cd,()=>{puff(g,0,0,26,'#ff9d3c',.4);for(let i=0;i<46;i++){const rr=Math.pow(hash(i*k+sd),1.5)*42,q=hash(i+k*31+sd)*TAU;g.fillStyle=rgba(i%7?'#ffb860':'#fff0cc',.4+.6*hash(i*5+k));g.fillRect(Math.cos(q)*rr*1.6,Math.sin(q)*rr,1.8,1.8)}
        for(let i=0;i<22;i++){g.fillStyle=rgba('#ffa94a',.55*(1-i/22));g.fillRect(i*(hash(k+sd)*10-5),Math.sin(i*.5+k)*9+i*(hash(k*3)*3-1.5),1.8,1.8)}})}
  }
  if(!night)for(let k=0;k<19;k++){const a0=(hash(k*7.7)-.5)*D,d0=15+hash(k*3.1)*330,bend=(hash(k)-.5)*150,len=.05+hash(k*2.9)*.12;
    for(let i=0;i<32;i++){const u=i/31,a=a0+(u-.5)*len,d=d0+Math.sin(u*3.4+k)*bend*.4+(hash(k*50+i)-.5)*26,r=(9+hash(k*90+i)*28)*Math.sin(Math.PI*(.08+u*.84));
      put(a,d+7,()=>puff(g,9,0,r*1.15,'#0d2f66',.25));put(a,d,()=>puff(g,0,0,r,'#ffffff',.26+.4*hash(k+i*3)))}}
})}
// ---- station hardware, in station coordinates: truss along x, the module stack along y (forward is up) ----
// pressurised cylinder from y0 down to y1, lit from the left
function barrel(g,y0,y1,r,tone){const{grad,rrect,rgba,line,circle}=K;
  const col=tone?['#8a7a66','#f7ecd8','#c9b598','#6d5c4c','#4d6a9a']:['#7d8798','#ffffff','#cfd5de','#667088','#4a6c9e'];
  const f=grad(g,-r,0,r,0,[[0,col[0]],[.25,col[1]],[.55,col[2]],[.88,col[3]],[1,col[4]]]);
  rrect(g,-r*.62,y0-1,r*1.24,y1-y0+2,3,f);rrect(g,-r,y0+7,r*2,y1-y0-14,9,f);
  for(let y=y0+9;y<y1-8;y+=17){line(g,-r+1,y,r-1,y,rgba('#26304a',.35),1.2);line(g,-r+1,y+2,r-1,y+2,rgba('#ffffff',.35),1)}
  for(let i=0;i<14;i++)K.rrect(g,-r+4+K.hash(i+y0)*(r*2-12),y0+10+K.hash(i*3+y0)*(y1-y0-24),4+K.hash(i)*7,4,1,rgba(i%2?'#2e3a55':'#ffffff',.4));
  circle(g,-r*.35,(y0+y1)/2,3.4,'#22304e')}
// Russian service arrays: slim blue paddles either side
function paddles(g,y,x0,x1,h){const{grad,rgba,line}=K;for(const s of[-1,1]){line(g,s*18,y,s*x0,y,'#c6ccd8',4);
  g.fillStyle=grad(g,s*x0,y-h/2,s*x1,y+h/2,['#27407c','#4f78bd','#1b2c5c']);g.fillRect(Math.min(s*x0,s*x1),y-h/2,x1-x0,h);
  for(let x=x0;x<=x1;x+=11)line(g,s*x,y-h/2,s*x,y+h/2,rgba('#b9d4ff',.4),1);
  line(g,s*x0,y,s*x1,y,'#d5dcea',2);line(g,s*x0,y-h/2,s*x1,y-h/2,rgba('#e8f1ff',.8),1.2)}}
const zarya=()=>spr('zarya',-135,100,270,112,g=>{paddles(g,158,34,128,26);barrel(g,105,207,23,1)});
const unity=()=>spr('unity',-30,50,60,64,g=>barrel(g,53,109,25));
const zvezda=()=>spr('zvezda',-180,200,360,112,g=>{paddles(g,254,32,172,30);barrel(g,205,270,23,1);barrel(g,268,306,16,1)});
const destiny=()=>spr('destiny',-32,-62,64,122,g=>barrel(g,-57,55,26));
const harmony=()=>spr('harmony',-32,-132,64,78,g=>barrel(g,-127,-57,25));
// side modules are barrels turned a quarter
const side=(g,x0,x1,y,r)=>{g.save();g.translate(0,y);g.rotate(-Math.PI/2);barrel(g,x0,x1,r);g.restore()};
const columbus=()=>spr('columbus',15,-124,110,64,g=>{side(g,23,106,-93,23);K.rrect(g,108,-106,10,26,2,'#8d96a8')});
const kibo=()=>spr('kibo',-190,-140,178,96,g=>{const{rrect,line,grad,rgba}=K;side(g,-128,-23,-93,25);
  rrect(g,-112,-137,34,24,9,grad(g,-112,0,-78,0,['#e8ebf0','#8b93a6']));
  for(let i=0;i<3;i++){rrect(g,-184+i*18,-114,15,44,2,grad(g,0,-114,0,-70,['#d9c38e','#8a744a']));line(g,-184+i*18,-92,-169+i*18,-92,rgba('#2a2010',.5),1)}
  line(g,-184,-117,-128,-117,'#c8cfdb',3);line(g,-184,-67,-128,-67,'#c8cfdb',3)});
const tranquility=()=>spr('tranq',-135,56,190,62,g=>{const{circle,poly,grad,line,TAU}=K;side(g,-98,-22,82,22);side(g,22,56,82,17);K.rrect(g,54,72,22,20,8,'#c3cad6');
  // the cupola: six side windows round a big one
  const P=r=>Array.from({length:6},(_,i)=>[-112+Math.cos(i*TAU/6)*r,82+Math.sin(i*TAU/6)*r]);
  poly(g,P(21),grad(g,-130,64,-94,100,['#f4f6fa','#8c94a8','#4b556f']));const o=P(17),n=P(8);
  for(let i=0;i<6;i++){const j=(i+1)%6;poly(g,[o[i],o[j],n[j],n[i]],i>1&&i<5?'#6fb6ec':'#1d3a66','#c9d0dd',2)}circle(g,-112,82,6.5,'#8fd0ff');circle(g,-114,80,2,'#ffffff')});
// lattice truss segment
function truss(g,x0,x1){const{line,rrect,rgba,grad,hash}=K,y=-4,h=17;
  line(g,x0,y-h,x1,y-h,'#e4e8f0',4);line(g,x0,y+h,x1,y+h,'#8690a8',4);
  const n=Math.max(1,Math.round((x1-x0)/26)),d=(x1-x0)/n;
  for(let i=0;i<=n;i++){const x=x0+i*d;line(g,x,y-h,x,y+h,'#b7bfd0',2.5);if(i<n){line(g,x,y-h,x+d,y+h,'#8d97ae',1.8);line(g,x,y+h,x+d,y-h,'#5f6a86',1.4)}}
  for(let i=0;i<n;i++)if(hash(i+x0)>.35){const x=x0+i*d+3,hh=10+hash(i*3+x0)*16;rrect(g,x,y-hh/2+(hash(i*5+x0)-.5)*8,d-6,hh,2,grad(g,0,y-hh/2,0,y+hh/2,hash(i*7+x0)>.6?['#e0b965','#8a662c']:['#f2f4f8','#98a1b5']))}}
const trussSpr=(key,x0,x1)=>spr('tr'+key,x0-5,-28,x1-x0+10,50,g=>truss(g,x0,x1));
// one golden blanket
const BL=240,BW=43;
const blanket=()=>spr('blanket',0,0,BW,BL,g=>{const{grad,line,rgba,hash}=K;
  g.fillStyle=grad(g,0,0,BW,BL,['#ffd478','#d9902f','#f0b14a','#a9661f']);g.fillRect(0,0,BW,BL);
  for(let i=0;i<31;i++){const y=i*BL/31;g.fillStyle=rgba(i%2?'#5a2c08':'#ffe6ac',.14+.1*hash(i));g.fillRect(0,y,BW,BL/31);line(g,0,y,BW,y,rgba('#4a2606',.6),1)}
  for(let x=BW/6;x<BW;x+=BW/6)line(g,x,0,x,BL,rgba('#5c3008',.4),.8);
  g.strokeStyle='#ffe2a0';g.lineWidth=1.6;g.strokeRect(.8,.8,BW-1.6,BL-1.6)});
// a wing: two blankets on a mast. u = unfolded 0..1, turn = how face-on it is
function wing(c,x,dir,u,turn,sheen){const{line,rgba,grad,circle}=K,L=14+(BL-14)*u,w=BW*turn,y0=dir<0?-30:24;
  c.save();c.translate(x,y0);c.scale(1,dir);const B=blanket();
  line(c,0,-12,0,16,'#aab3c6',7);
  for(const s of[-1,1]){const ox=s<0?-w-4:4;c.save();c.translate(ox,12);c.scale(w/BW,L/BL);B(c);c.restore();
    if(u<.995){const n=12;c.fillStyle=rgba('#3a1c04',.55*(1-u));for(let i=0;i<n;i++)c.fillRect(ox,12+i*L/n,w,L/n*.5)}
    // shading with attitude, plus a sun glint travelling down the cells
    c.fillStyle=rgba('#1a0e28',(1-turn)*.9);c.fillRect(ox,12,w,L);
    c.save();c.beginPath();c.rect(ox,12,w,L);c.clip();c.globalCompositeOperation='lighter';const gy=12-90+sheen*(L+180)+s*12;
    c.fillStyle=grad(c,0,gy-70,0,gy+70,[[0,'rgba(255,230,170,0)'],[.5,'rgba(255,236,190,.55)'],[1,'rgba(255,230,170,0)']]);c.fillRect(ox,gy-70,w,140);c.restore()}
  line(c,0,10,0,L+14,'#e9ecf4',3);line(c,-w-4,L+13,w+4,L+13,'#dfe4ef',4);circle(c,0,L+15,3,'#ffffff');
  c.restore()}
function radiator(c,x,u,dir){const{grad,line,rgba}=K,n=4,len=40*u+4;c.save();c.translate(x,14);line(c,0,-6,0,4,'#9aa4bb',6);
  for(let i=0;i<n;i++){const y=4+i*len,sk=(i%2?-1:1)*5*u;K.poly(c,[[-17+dir*i*3,y],[17+dir*i*3,y],[17+dir*(i+1)*3+sk*0,y+len-2],[-17+dir*(i+1)*3,y+len-2]],grad(c,-17,y,17,y+len,i%2?['#ffffff','#b9c6de']:['#d5deee','#8494b8']),'#6f7da0',1);
    for(let k=1;k<4;k++)line(c,-17+dir*i*3+k*8.5,y+2,-17+dir*(i+1)*3+k*8.5,y+len-4,rgba('#55678f',.35),1)}
  c.restore()}
function capsule(c,t,thrust){const{grad,poly,rrect,circle,line,puff,rgba}=K;
  // nose down toward the port, trunk and fins above
  rrect(c,-25,-86,50,34,3,grad(c,-25,0,25,0,['#aab2c2','#ffffff','#7c869e','#4b6696']));c.fillStyle='#20325c';c.fillRect(-25,-84,21,30);
  for(let y=-78;y<-54;y+=7)line(c,-24,y,-5,y,rgba('#9fc0ff',.5),1);
  for(const s of[-1,1])poly(c,[[s*24,-78],[s*36,-86],[s*36,-60],[s*24,-54]],'#c9d0dd');
  poly(c,[[-26,-52],[26,-52],[14,-12],[-14,-12]],grad(c,-26,0,26,0,['#c3cad8','#ffffff','#a7b0c4','#55688f']));
  rrect(c,-14,-13,28,11,4,'#39445f');line(c,-25,-52,25,-52,'#1c2440',4);for(const x of[-9,9])circle(c,x,-34,3.6,'#1c2a4c');
  if(thrust>0)for(const s of[-1,1])for(let i=0;i<5;i++){const u=(t*3+i/5)%1;puff(c,s*(24+u*34),-40-u*8,3+u*11,'#eaf2ff',thrust*(1-u)*.8)}}
function astronaut(c){const{rrect,circle,line,grad,ellipse}=K;
  rrect(c,-9,-10,18,21,5,'#b9c1d2');rrect(c,-7,-9,14,18,6,grad(c,-7,0,7,0,['#ffffff','#c6cddd']));
  c.lineWidth=5;for(const[a,b,d,e,f,g]of[[-6,-5,-14,-3,-16,-12],[6,-5,13,2,19,-2],[-4,9,-8,18,-5,26],[4,9,9,16,12,24]]){c.beginPath();c.moveTo(a,b);c.lineTo(d,e);c.lineTo(f,g);c.strokeStyle='#e8ecf5';c.stroke()}
  line(c,-7,1,7,1,'#d2342e',2);circle(c,0,-15,8,'#f4f6fa');ellipse(c,1.5,-15,5,4.6,grad(c,-3,-19,6,-11,['#ffd879','#8a5a16','#23325c']));circle(c,3,-17,1.2,'#fff')}
K.scene('iss',{loop:18,poster:13.6,draw(c,t,s){
  const{TAU,hash,noise,rgba,grad,glow,circle,line,puff,at,step,prog,lerp,out,io,pulse}=K,w=TAU/s.loop;
  K.sky(c,s,[[0,s.sky[0]],[.4,s.sky[1]],[.66,s.sky[2]]]);
  for(let i=0;i<230;i++){const x=hash(i*3.1+2)*1800-100,y=hash(i*7.7+2)*500,m=hash(i*1.7+2);c.globalAlpha=(.25+.7*m*m)*(1-y/640)*(.7+.3*Math.sin(t*w*(3+i%7)+i));c.fillStyle=m<.15?'#bcd4ff':'#fff';c.fillRect(x+s.px*-6,y,.7+m,.7+m)}
  c.globalAlpha=1;
  c.fillStyle=grad(c,500,0,1500,0,[[0,'rgba(3,6,24,0)'],[1,'rgba(3,6,24,.55)']]);c.fillRect(-100,-60,1800,900);
  // Earth: day on the left, night on the right
  c.save();c.translate(s.px*-12,0);
  glow(c,120,EY-Math.sqrt(ER*ER-680**2),260,'#ffe0b0',.5+.12*Math.sin(t*w));
  c.save();c.beginPath();c.arc(EX,EY,ER,0,TAU);c.clip();
  c.fillStyle=grad(c,0,EY-ER,0,900,[[0,'#78c2ee'],[.08,'#2b80c6'],[.5,'#12518f'],[1,'#092657']]);c.fillRect(-140,540,1900,420);
  const tiles=night=>{const T=tile(night);for(let k=-2;k<=1;k++){c.save();c.translate(EX,EY);c.rotate((k+t/s.loop)*D);c.drawImage(T,-650,-ER-20);c.restore()}};
  tiles(0);
  c.fillStyle=grad(c,0,EY-ER,0,EY-ER+130,[[0,'rgba(170,225,255,.7)'],[.35,'rgba(130,200,255,.2)'],[1,'rgba(130,200,255,0)']]);c.fillRect(-140,540,1900,420);
  c.fillStyle=grad(c,480,0,1250,0,[[0,'rgba(3,7,28,0)'],[.35,'rgba(40,18,50,.45)'],[.62,'rgba(4,9,32,.84)'],[1,'rgba(2,6,24,.9)']]);c.fillRect(-140,540,1900,420);
  c.globalCompositeOperation='lighter';
  // city lights fade in across the terminator, in strips
  for(const[x0,x1,a]of[[880,950,.25],[950,1020,.55],[1020,1090,.8],[1090,1780,1]]){c.save();c.beginPath();c.rect(x0,540,x1-x0,420);c.clip();c.globalAlpha=a;tiles(1);c.restore()}
  c.restore();
  for(const[off,lw,col,al]of[[16,30,'#3a86e0',.16],[7,14,'#58a8f4',.34],[2.5,6,'#93d4ff',.65],[0,2,'#e8faff',.9]]){c.beginPath();c.arc(EX,EY,ER+off,-Math.PI*.82,-Math.PI*.18);c.strokeStyle=rgba(col,al);c.lineWidth=lw;c.stroke()}
  // aurora curtains standing on the night limb
  c.save();c.globalCompositeOperation='lighter';
  const rays=K.sprite('iss-ray',16,128,g=>{for(let i=0;i<8;i++){g.fillStyle=grad(g,0,0,0,128,[[0,'rgba(150,80,255,0)'],[.3,'rgba(150,70,220,.2)'],[.7,'rgba(40,235,130,.6)'],[.86,'rgba(170,255,190,.75)'],[1,'rgba(60,255,160,0)']]);g.globalAlpha=.25;g.fillRect(i,0,16-i*2,128)}});
  for(let i=0;i<120;i++){const u=i/119,x=930+u*760,base=EY-Math.sqrt(ER*ER-(x-EX)**2)+6+9*Math.sin(u*17+t*w*2),h=34+40*(.5+.5*Math.sin(u*31-t*w*3))+24*(.5+.5*Math.sin(u*73+t*w*5)),a=Math.sin(Math.PI*u)*(.45+.35*Math.sin(u*23+t*w*4));
    if(a<=0)continue;c.globalAlpha=a;c.drawImage(rays,x-9,base-h,18,h+8)}
  c.restore();c.restore();

  // ---- the station ----
  const leave=io(prog(t,16,18)),G=1-step(t,16.7,17.85);
  if(G<=0)return;
  c.save();c.translate(SX+s.px*-30+leave*330,SY+5*Math.sin(t*w*2)-leave*130);c.rotate(-.075+.012*Math.sin(t*w)+leave*.1);const k0=1-.7*leave;c.scale(k0,k0);
  // a module or segment flies in from (dx,dy) and latches with a flash
  const part=(t0,dx,dy,fn,hx=0,hy=0,dur=1)=>{const u=prog(t,t0,t0+dur);if(u<=0)return;const e=1-out(u);c.save();c.globalAlpha=G*K.clamp(u*3.5);c.translate(dx*e,dy*e);c.rotate(e*.12*(dx>0?1:-1));fn();
    if(u<1&&u>.05)for(let i=0;i<4;i++){const v=(t*4+i/4)%1;puff(c,hx-Math.sign(dx)*0+dx*.04*v+(i-1.5)*9,hy+dy*.06*v,2+v*10,'#dcecff',(1-v)*e*1.6)}
    c.restore();const f=pulse(t,t0+dur-.12,t0+dur+.4,.12);if(f>0){c.globalAlpha=G;glow(c,hx,hy,46,'#bfe4ff',f*.9)}};
  c.globalAlpha=G;
  const turn=ph=>.6+.4*Math.abs(Math.cos(t*w+ph));
  // solar wings: unfold in pairs
  for(const[x,t0,dx,ph,key,a,b]of[[-488,5.2,-500,.2,'p6',-525,-420],[488,5.8,500,.5,'s6',420,525],[-362,6.4,-420,.35,'p4',-420,-300],[362,7,420,.65,'s4',300,420]]){
    part(t0-.2,dx,-60,()=>{const u=io(prog(t,t0+.85,t0+2.5));wing(c,x,-1,u,turn(ph),(t*2/s.loop+ph)%1);wing(c,x,1,u,turn(ph),(t*2/s.loop+ph+.5)%1);trussSpr(key,a,b)(c);circle(c,x,-4,13,'#c3cad8');circle(c,x-3,-7,6,'#f4f6fa')},x>0?x-62:x+62,-4,.8)}
  part(.2,-900,330,()=>{c.scale(1.18,1);zarya()(c)},0,106,1.1);
  part(1.1,-200,-700,()=>{c.scale(1.18,1);unity()(c)},0,106);
  part(1.9,160,520,()=>{c.scale(1.18,1);zvezda()(c)},0,206);
  part(2.7,-500,-420,()=>{c.scale(1.18,1);destiny()(c)},0,55,.9);
  // radiators, then the truss backbone over the lab
  for(const[x,t0,d]of[[-150,8.7,-1],[150,9,1]])part(t0,0,60,()=>radiator(c,x,io(prog(t,t0+.3,t0+1.7)),d),x,14,.6);
  part(3.5,0,-520,()=>trussSpr('s0',-75,75)(c),0,-4,.8);
  part(4.1,-620,0,()=>trussSpr('p1',-192,-75)(c),-75,-4,.8);part(4.3,620,0,()=>trussSpr('s1',75,192)(c),75,-4,.8);
  part(4.7,-640,90,()=>trussSpr('p3',-300,-192)(c),-192,-4,.8);part(4.9,640,90,()=>trussSpr('s3',192,300)(c),192,-4,.8);
  part(8,-80,-600,()=>{c.scale(1.18,1);harmony()(c)},0,-57);
  part(8.7,700,-300,()=>{c.scale(1.18,1);columbus()(c)},25,-93);
  part(9.3,-700,-280,()=>{c.scale(1.18,1);kibo()(c)},-25,-93);
  part(9.9,-420,520,()=>{c.scale(1.18,1);tranquility()(c)},-23,82);
  c.globalAlpha=G;
  // beacons
  for(const[x,y,col,ph,t0]of[[-522,-4,'#ff4a4a',0,6],[522,-4,'#5dff9a',.5,6.6],[0,306,'#ffffff',.25,3]]){if(t<t0)continue;const f=Math.pow(.5+.5*Math.sin((t*w*12)+ph*TAU),8);glow(c,x,y,20,col,f);circle(c,x,y,2.4,col)}
  // visiting capsule eases onto the forward port
  const ap=prog(t,10.4,13.8);if(ap>0){const e=1-out(ap);c.save();c.globalAlpha=G*K.clamp(ap*5);c.translate(e*e*150,-125-e*330);c.rotate(e*.22);c.scale(1.15,1.08);capsule(c,t,ap<.96?pulse(t,10.4,13.7,.3)*(.45+.55*Math.max(0,Math.sin(t*9))):0);c.restore();
    const f=pulse(t,13.6,14.5,.15);if(f>0){c.globalAlpha=G;glow(c,0,-126,58,'#bfffd8',f)}}
  // spacewalker on a tether
  const sw=step(t,10.6,11.8);if(sw>0){const ax=-218+34*Math.sin(t*w*2)+(1-sw)*150,ay=-74+13*Math.sin(t*w*3+1)+(1-sw)*55;c.globalAlpha=G*sw;
    c.beginPath();c.moveTo(-70,-18);c.bezierCurveTo(-90,-80,ax+90,ay+60,ax,ay+4);c.strokeStyle='#f1d58a';c.lineWidth=1.6;c.stroke();
    at(c,ax,ay,.35*Math.sin(t*w*2+.6),1.12,()=>astronaut(c))}
  c.restore();
}});
})();
