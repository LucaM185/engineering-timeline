// USS Nautilus, SSN-571, gliding beneath the Arctic pack ice.
(()=>{
const P=1800; // the ice repeats every P units and travels exactly one period per loop

function iceEdge(x){const {noise,hash,TAU}=K,u=((x%P)+P)%P,a=u/P*TAU;
  let y=138+34*Math.sin(a*3+1)+22*Math.sin(a*7+4)+14*Math.sin(a*13);
  const k=Math.floor(u/36),f=(u%36)/36,n=P/36;y+=K.lerp(hash(k),hash((k+1)%n),f)*44-14;
  for(const[cx,w,d]of[[260,80,95],[760,50,60],[1180,110,120],[1560,45,55]]){const q=Math.abs(u-cx)/w;if(q<1)y+=d*Math.pow(1-q,1.4)*(1+.22*Math.sin(u*.11))}
  return y}
const CRACKS=[[120,15],[520,26],[950,18],[1400,30],[1690,11]];

function ice(g){
  const {grad,rgba,line,hash,noise,glow,poly}=K;
  g.beginPath();g.moveTo(-100,-60);for(let x=-100;x<=P+1800;x+=9)g.lineTo(x,iceEdge(x));g.lineTo(P+1800,-60);g.closePath();
  g.fillStyle=grad(g,0,-60,0,290,[[0,'#0b3048'],[.35,'#1d5a70'],[.62,'#57a1ae'],[.85,'#b4e4df'],[1,'#e2fbf2']]);g.fill();
  g.save();g.clip();
  for(let i=0;i<260;i++){const x=hash(i*3.1)*P,y=hash(i*7.3)*230-20,w=20+hash(i)*75,h=14+hash(i*2)*44,sk=noise(i)*24,col=i%3?rgba('#06293f',.11):rgba('#dffcf4',.07);
    for(const o of[-P,0,P])poly(g,[[x+o,y],[x+o+w,y+sk*.4],[x+o+w*.65+sk,y+h],[x+o+w*.15,y+h*.7]],col)}
  for(const[cx,w]of CRACKS)for(const o of[0,P,2*P]){const x=cx+o;g.beginPath();g.moveTo(x-w,-60);let px=x;for(let y=-20;y<=330;y+=30){px=x+noise(y*.018+cx)*16;g.lineTo(px-w*(1-y/420)*.4,y)}for(let y=330;y>=-20;y-=30){px=x+noise(y*.018+cx)*16;g.lineTo(px+w*(1-y/420)*.4,y)}g.lineTo(x+w,-60);g.fillStyle=grad(g,0,-60,0,300,[[0,rgba('#cdf6ee',.25)],[.4,rgba('#dcfbf4',.75)],[1,'#f4fffa']]);g.fill();
    glow(g,x,150,w*6,'#aef4e8',.35)}
  g.restore();
  g.beginPath();for(let x=-100;x<=P+1800;x+=9)g.lineTo(x,iceEdge(x)-2);g.strokeStyle=rgba('#f2fffa',.75);g.lineWidth=2.5;g.stroke();
}

const HULL=g=>{g.beginPath();g.moveTo(0,4);g.bezierCurveTo(80,-6,200,-42,330,-50);g.bezierCurveTo(500,-58,760,-58,880,-55);g.bezierCurveTo(950,-52,1000,-34,1006,-2);g.bezierCurveTo(1010,32,968,58,890,62);g.bezierCurveTo(720,70,480,68,350,58);g.bezierCurveTo(210,46,80,20,0,4);g.closePath()};

function boat(g){ // bow to the right; x 0 = stern tip, length about 1006
  const {grad,rgba,line,circle,ellipse,rrect,hash,poly}=K;
  // stern planes, rudders (far screw shaft behind)
  line(g,150,20,55,36,'#13232c',7);ellipse(g,52,37,6,24,'#1b303a');
  poly(g,[[58,-2],[30,-68],[66,-70],[126,-18]],grad(g,0,-70,0,0,['#486571','#172a33']));line(g,31,-68,66,-70,'#a9e0de',2);
  poly(g,[[62,10],[40,58],[68,60],[122,24]],'#12232c');
  // deck casing
  g.fillStyle=grad(g,0,-70,0,-44,['#557480','#1b303a']);g.beginPath();g.moveTo(190,-32);g.bezierCurveTo(300,-64,420,-66,560,-66);g.lineTo(900,-65);g.quadraticCurveTo(976,-58,996,-30);g.lineTo(900,-46);g.lineTo(330,-42);g.closePath();g.fill();
  line(g,420,-66,900,-65,'#b5e6e2',1.8);for(let x=300;x<920;x+=22){rrect(g,x,-58,9,3,1,'#0b1a22')}
  // sail: long, tall, rounded leading edge, raked trailing edge
  const sail=()=>{g.beginPath();g.moveTo(540,-62);g.bezierCurveTo(572,-100,580,-152,602,-174);g.quadraticCurveTo(610,-182,628,-182);g.lineTo(718,-180);g.bezierCurveTo(748,-176,758,-150,760,-120);g.lineTo(764,-62);g.closePath()};
  sail();g.fillStyle=grad(g,540,0,766,0,[[0,'#152832'],[.45,'#2c4753'],[.82,'#55757f'],[1,'#263f4a']]);g.fill();
  g.save();sail();g.clip();g.fillStyle=grad(g,0,-182,0,-62,[rgba('#bdeee6',.28),rgba('#000a12',.3)]);g.fillRect(530,-190,250,140);line(g,590,-156,756,-154,rgba('#04121a',.6),1.5);line(g,700,-182,704,-62,rgba('#04121a',.35),1.2);g.restore();
  g.beginPath();g.moveTo(548,-72);g.bezierCurveTo(573,-103,580,-152,602,-174);g.quadraticCurveTo(610,-182,628,-182);g.lineTo(718,-180);g.quadraticCurveTo(744,-177,753,-156);g.strokeStyle='#c4f0ea';g.lineWidth=2.2;g.stroke();
  for(let i=0;i<4;i++)rrect(g,690+i*14,-168,8,6,2,'#08161e');
  for(const[x,h,w]of[[636,-222,5],[654,-240,4],[674,-214,7]]){line(g,x,-180,x,h,'#2b434e',w);line(g,x-1,-180,x-1,h,rgba('#bdeee6',.45),1.2)}rrect(g,650,-246,11,8,3,'#2b434e');
  // hull number
  g.fillStyle='#d9ece8';g.font='bold 38px "Helvetica Neue",Arial,sans-serif';g.textAlign='center';g.fillText('571',648,-108);
  // hull
  HULL(g);g.fillStyle=grad(g,0,-58,0,70,[[0,'#6b8d97'],[.1,'#3b5762'],[.4,'#203742'],[.75,'#10212b'],[1,'#1d3c48']]);g.fill();
  g.save();HULL(g);g.clip();
  g.fillStyle=grad(g,0,0,1006,0,[[0,rgba('#02101a',.4)],[.3,rgba('#02101a',0)],[.9,rgba('#9fdcd8',0)],[1,rgba('#9fdcd8',.16)]]);g.fillRect(0,-60,1010,132);
  ellipse(g,900,-22,90,20,rgba('#b7e8e2',.14));
  g.beginPath();g.moveTo(20,8);g.bezierCurveTo(300,6,700,0,1006,-6);g.strokeStyle=rgba('#02101a',.55);g.lineWidth=1.6;g.stroke();
  for(let x=190;x<980;x+=47)line(g,x,-60,x+3,70,rgba('#02101a',.22),1);
  for(let x=330;x<900;x+=26)rrect(g,x,30,10,4,2,rgba('#01090f',.75));
  for(let i=0;i<90;i++){const x=hash(i*2.7)*1000,y=-45+hash(i*5.3)*105;line(g,x,y,x+4+hash(i)*16,y,rgba(i%2?'#a5d6d4':'#01090f',.14),1.4)}
  g.restore();
  g.beginPath();g.moveTo(40,-4);g.bezierCurveTo(100,-14,210,-43,330,-50);g.bezierCurveTo(500,-58,760,-58,880,-55);g.bezierCurveTo(950,-52,1000,-34,1006,-2);g.strokeStyle='#bfeeea';g.lineWidth=2;g.stroke();
  // bow plane, folded flush, and sonar windows
  rrect(g,884,-16,56,10,5,'#172d38');line(g,886,-16,938,-16,'#86bcc0',1.4);
  for(let i=0;i<6;i++)circle(g,958+i*5,16+i*2.5,1.6,'#6d9aa2');
  // near stern plane and screw shaft
  poly(g,[[70,8],[34,18],[52,27],[142,20]],grad(g,0,6,0,28,['#4d6b76','#152832']));line(g,70,9,142,12,'#9ed0d2',1.4);
  line(g,178,34,66,40,'#2a444f',9);line(g,178,32,66,38,rgba('#bfeeea',.4),2);
}

K.scene('nautilus',{loop:16,poster:6.5,draw(c,t,s){
  const {lerp,clamp,prog,step,pulse,at,line,poly,circle,ellipse,rrect,rgba,mix,grad,rgrad,hash,noise,glow,puff,TAU}=K;
  const L=s.loop,cyc=n=>t*TAU*n/L,mod=(a,m)=>((a%m)+m)%m;
  K.sky(c,s,[[0,s.sky[1]],[.28,mix(s.sky[1],s.sky[2],.35)],[.55,s.sky[1]],[.78,s.sky[0]],[1,'#041824']]);
  const scroll=t/L*P;
  // distant keels of ice, hazy
  for(let i=0;i<9;i++){const x=mod(i*240+hash(i)*90-t/L*2160*.5*2+s.px*-5,2160)-280,w=90+hash(i*3)*140,h=70+hash(i*7)*130;
    poly(c,[[x-w,100],[x-w*.4,150+h*.5],[x-w*.1,150+h],[x+w*.15,140+h*.65],[x+w*.4,150+h*.8],[x+w,110]],rgba('#5aa9b0',.2))}
  // seabed far below
  K.layer(c,'nt-bed',g=>{K.ridge(g,790,45,.0044,5,'#0a3346',.5);K.ridge(g,848,30,.006,23,'#051f2e',.6)},s.px*-8);
  // ice pack
  const q=Math.min(K.q,1.25),sh=360;
  const spr=K.sprite('nautilus-ice@'+q,Math.ceil((P+1900)*q),Math.ceil(sh*q),g=>{g.scale(q,q);g.translate(100,30);ice(g)});
  const ix=-scroll+s.px*-10;
  c.drawImage(spr,ix-100,-30,P+1900,sh);
  // light shafts through the leads
  c.save();c.globalCompositeOperation='lighter';
  CRACKS.forEach(([cx,w],i)=>{for(const o of[-P,0,P,2*P]){const x=cx+o+ix;if(x<-250||x>1950)continue;
    for(let j=0;j<2;j++){const sway=Math.sin(cyc(2+j)+i+j*2)*18,a=(.19-j*.05)*(.75+.25*Math.sin(cyc(3+j)+i*3+j)),tw=w*(.7+j*1.3),x0=x+(j-.5)*w*.7,lean=-190+sway+j*26;
      c.fillStyle=grad(c,0,60,0,820,[[0,rgba('#c4fff0',0)],[.12,rgba('#c4fff0',a*1.4)],[.45,rgba('#86e8de',a*.65)],[1,rgba('#50c0c8',0)]]);
      c.beginPath();c.moveTo(x0-tw*.4,60);c.lineTo(x0+tw*.4,60);c.lineTo(x0+lean+tw*2.6,820);c.lineTo(x0+lean-tw*.6,820);c.closePath();c.fill()}
    glow(c,x,110,95,'#c8fff0',.3)}});
  c.restore();
  // marine snow
  const snow=(n,seed,m,a,r)=>{for(let i=0;i<n;i++){const x=mod(hash(i+seed)*1800-t/L*1800*m,1800)-100,y=160+hash(i*3+seed)*720+Math.sin(cyc(2)+i)*9;c.globalAlpha=a*(.4+.6*hash(i*7));circle(c,x,y,r*(.5+hash(i*5)),'#d9fff4')}c.globalAlpha=1};
  snow(90,3,1,.35,1.6);
  // a school of Arctic cod, far off
  for(let i=0;i<28;i++){const x=mod(1500+hash(i)*230-t/L*2200+s.px*-10,2200)-250,y=635+hash(i*3)*90+Math.sin(cyc(4)+i)*8,d=Math.sin(cyc(24)+i*2)*2;
    ellipse(c,x,y,11,3,rgba('#9fd8d6',.5));poly(c,[[x+9,y],[x+17,y-4+d],[x+17,y+4+d]],rgba('#9fd8d6',.45))}
  // narwhal passing overhead
  {const u=t/L,x=lerp(1900,-420,u)+s.px*-18,y=232+18*Math.sin(cyc(2)),beat=Math.sin(cyc(14));
   at(c,x,y,.05*Math.sin(cyc(2)+1),.95,()=>{ // heads left
    line(c,-74,-2,-160,-12,'#e8f2e6',3.5);line(c,-78,-4,-152,-13,'#8fa9a6',1);
    c.fillStyle=grad(c,0,-26,0,24,['#5f8088','#9bbec0','#e2f4ec']);c.beginPath();c.moveTo(-78,0);c.bezierCurveTo(-74,-28,-20,-30,30,-16);c.bezierCurveTo(60,-8,80,-3+beat*5,100,beat*9);c.bezierCurveTo(76,4+beat*5,60,10,30,18);c.bezierCurveTo(-20,30,-70,20,-78,0);c.fill();
    poly(c,[[96,beat*9],[124,beat*18-13],[117,beat*14],[126,beat*18+12]],'#5d7c86');
    c.beginPath();c.moveTo(-30,12);c.quadraticCurveTo(-18,34+beat*5,4,34+beat*7);c.quadraticCurveTo(-6,22,-8,15);c.fillStyle='#55767f';c.fill();
    for(let i=0;i<30;i++)circle(c,-50+hash(i)*120,-18+hash(i*3)*22,1+hash(i*5)*2.4,rgba('#2e4d58',.45));circle(c,-56,-3,2.6,'#0c1c24')})}
  // Nautilus
  const bx=300+s.px*-26+14*Math.sin(cyc(1)),by=488+9*Math.sin(cyc(2)),pitch=.009*Math.sin(cyc(2)+1.4);
  const bq=K.q,sub=K.sprite('nautilus-boat@'+bq,Math.ceil(1040*bq),Math.ceil(330*bq),g=>{g.scale(bq,bq);g.translate(16,252);boat(g)});
  at(c,bx+503,by,pitch,1,()=>{c.translate(-503,0);
    c.drawImage(sub,-16,-252,1040,330);
    // screw, turning
    at(c,62,39,0,[.3,1],()=>{circle(c,0,0,40,rgba('#9fd8d6',.09));for(let i=0;i<5;i++){const a=cyc(26)+i*TAU/5;c.save();c.rotate(a);ellipse(c,20,4,21,9,'#8d8a62',.35);ellipse(c,22,2,15,3,rgba('#f2e6b0',.55),.35);c.restore()}circle(c,0,0,8,'#5e6a5c')});
    // caustic light rippling across the upper hull and sail
    c.save();HULL(c);c.moveTo(540,-62);c.bezierCurveTo(572,-100,580,-152,602,-174);c.lineTo(718,-180);c.bezierCurveTo(748,-176,758,-150,764,-62);c.clip();c.globalCompositeOperation='lighter';
    for(let r=0;r<10;r++){const y0=-175+r*17,a=r<7?.16-Math.max(0,r-4)*.035:.045;c.beginPath();for(let x=0;x<=1010;x+=14)c.lineTo(x,y0+8*Math.sin(x*.041+cyc(6)+r*2.1)+6*Math.sin(x*.097-cyc(9)+r));c.strokeStyle=rgba('#a6fff0',a*(.7+.3*Math.sin(cyc(5)+r)));c.lineWidth=2.4;c.stroke()}
    // bright patches where she passes under a lead
    CRACKS.forEach(([cx,w])=>{for(const o of[-P,0,P,2*P]){const x=cx+o+ix-120-bx;if(x>-150&&x<1150)glow(c,x,-80,150,'#8ff5e4',.3)}});
    c.restore();
    // running light
    glow(c,752,-170,16,'#ff6a52',.55+.35*Math.sin(cyc(8)));circle(c,752,-170,2.6,'#ffd0c0')});
  // bubbles from the screws, and a few from the casing
  const emit=(rate,life,fn)=>{const N=Math.round(rate*L);for(let i=Math.ceil((t-life)*rate);i<=Math.floor(t*rate);i++)fn(mod(i,N),(t-i/rate)/life)};
  const bubble=(x,y,r,a)=>{c.beginPath();c.arc(x,y,r,0,TAU);c.strokeStyle=rgba('#d6fff6',a);c.lineWidth=1.2;c.stroke();circle(c,x-r*.3,y-r*.3,r*.3,rgba('#ffffff',a))};
  emit(44,3.4,(k,u)=>{const h=hash(k),h2=hash(k*7);bubble(bx+50-u*(330+h*200)+noise(u*9+h*30)*8,by+39+(h2-.5)*46*(.3+u)-u*u*(70+h*90),1.2+h2*h2*4.6*(.5+u),.8*(1-u))});
  emit(9,3,(k,u)=>{const h=hash(k+5);bubble(bx+320+h*560-u*190,by-62-u*(90+h*90)+noise(u*8+h*9)*6,1+hash(k*3)*3,.55*(1-u)*clamp(u*6))});
  for(let i=0;i<7;i++)puff(c,bx+30-i*46,by+38-i*i*2.4,22+i*9,'#bff6ea',.13*(1-i/8));
  snow(34,71,2,.3,3);
  for(const[x0,x1,a]of[[-100,420,.5],[1700,1340,.4]]){c.fillStyle=grad(c,x0,0,x1,0,[rgba('#000a16',a),rgba('#000a16',0)]);c.fillRect(Math.min(x0,x1),-60,Math.abs(x1-x0),1020)}
}});
})();
