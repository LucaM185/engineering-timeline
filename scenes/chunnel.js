// Channel Tunnel: two boring machines meet under the sea, then Eurostar goes through.
(()=>{
const SEA=158,CY=468,R=94,MID=915,FLOOR=CY+63;
const bed=x=>292+44*Math.sin(Math.PI*K.clamp((x-80)/1500))+7*K.noise(x*.012);
const box=(c,key,x0,y0,w,h,fn,dx=0)=>{const q=K.q,v=K.sprite(key+'@'+q,Math.ceil(w*q),Math.ceil(h*q),g=>{g.scale(q,q);g.translate(-x0,-y0);fn(g)});c.drawImage(v,x0+dx,y0,w,h)};

function curve(g,f,fill){g.beginPath();g.moveTo(-100,960);for(let x=-100;x<=1700;x+=10)g.lineTo(x,f(x));g.lineTo(1700,960);g.fillStyle=fill;g.fill()}
function strata(g){const{grad,hash,noise,rgba,ellipse,line}=K;
  const s1=x=>bed(x)+9,s2=x=>370+14*Math.sin(x*.004+1)+5*noise(x*.02),s3=x=>625+16*Math.sin(x*.0035+2)+6*noise(x*.016+4),s4=x=>760+12*Math.sin(x*.005)+7*noise(x*.02+9);
  curve(g,bed,'#8d7c60');                                                    // seabed silt
  curve(g,s1,grad(g,0,310,0,390,['#e6dcc0','#c9bb98']));                     // upper chalk
  curve(g,s2,grad(g,0,370,0,630,['#b9ac8c','#a2967a','#8b8470']));           // chalk marl
  curve(g,s3,grad(g,0,625,0,780,['#5e6a70','#39434e']));                     // gault clay
  curve(g,s4,grad(g,0,760,0,900,['#4a4438','#25221f']));
  for(const[f,col]of[[s1,'#fff6dc'],[s2,'#e8d9b4'],[s3,'#a9b6b6'],[s4,'#8a7f68']]){g.beginPath();for(let x=-100;x<=1700;x+=10)g.lineTo(x,f(x)+1);g.strokeStyle=rgba(col,.55);g.lineWidth=2.5;g.stroke()}
  for(let i=0;i<900;i++){const x=hash(i*1.7)*1800-100,y=bed(x)+12+hash(i*3.9)*(900-bed(x));
    g.fillStyle=rgba(i%2?'#fff4d8':'#2c2620',y>625?.09:.15);g.fillRect(x,y,2+hash(i)*7,1.5+hash(i*2))}
  for(let k=0;k<5;k++){const f=x=>398+k*48+9*Math.sin(x*.006+k*2)+3*noise(x*.03+k);g.beginPath();for(let x=-100;x<=1700;x+=12)g.lineTo(x,f(x));g.strokeStyle=rgba('#4c4434',.14);g.lineWidth=1.4;g.stroke()}
  for(let i=0;i<70;i++){const x=hash(i*4.4)*1800-100,y=s2(x)-14-hash(i)*16;ellipse(g,x,y,3+hash(i*2)*6,2+hash(i*3)*3,'#57534e',hash(i*5)*3)} // flints
  for(const[x,y,r]of[[1210,682,19],[350,668,13],[1490,345,11]]){g.strokeStyle=rgba('#e9dcc0',.55);g.lineWidth=2.4;g.beginPath();for(let a=0;a<K.TAU*2.6;a+=.2){const q=r*Math.exp(-(K.TAU*2.6-a)*.17);g.lineTo(x+q*Math.cos(a),y+q*Math.sin(a))}g.stroke();for(let a=0;a<K.TAU;a+=.45)line(g,x+r*.62*Math.cos(a),y+r*.62*Math.sin(a),x+r*.92*Math.cos(a+.2),y+r*.92*Math.sin(a+.2),rgba('#e9dcc0',.45),1.4)} // ammonites
}

// the finished, lined tunnel, full width
function bore(g){const{grad,rgba,line,glow}=K;
  g.fillStyle=grad(g,0,CY-R,0,CY+R,[[0,'#20222a'],[.3,'#52504e'],[.55,'#66605a'],[.8,'#3c3836'],[1,'#1c1a1c']]);g.fillRect(-100,CY-R,1800,R*2);
  for(let x=-90;x<1700;x+=44){g.beginPath();g.moveTo(x,CY-R+10);g.bezierCurveTo(x+17,CY-R+40,x+17,CY+R-40,x,CY+R-14);g.strokeStyle=rgba('#14141a',.55);g.lineWidth=2.5;g.stroke();g.translate(3,0);g.strokeStyle=rgba('#d8cdb8',.2);g.lineWidth=1.2;g.stroke();g.translate(-3,0)}
  for(const y of[CY-44,CY+6])line(g,-100,y,1700,y,rgba('#17161c',.3),1.5);
  line(g,-100,CY-58,1700,CY-58,'#22202a',4);line(g,-100,CY-51,1700,CY-51,'#8a4a34',2.5);
  for(const[y,h]of[[CY-R,11],[CY+R-12,12]]){g.fillStyle=grad(g,0,y,0,y+h,['#d9d0bc','#8d8678']);g.fillRect(-100,y,1800,h);for(let x=-80;x<1700;x+=44)line(g,x,y,x,y+h,rgba('#3a342e',.7),1.5)}
  g.fillStyle='#4b4640';g.fillRect(-100,FLOOR+5,1800,R-63-16);
  for(let x=-90;x<1700;x+=18){g.fillStyle='#2b2724';g.fillRect(x,FLOOR+4,9,6)}
  line(g,-100,FLOOR+2,1700,FLOOR+2,'#c8ccd4',3);
  for(let x=20;x<1700;x+=132){g.fillStyle='#fff0c0';g.fillRect(x-7,CY-R+13,14,4);glow(g,x,CY-R+16,62,'#ffd28a',.45)}}

function worker(c,x,y,h,suit,hat,dir,walk=0){const{line,circle,ellipse,rgba}=K,k=h/60;
  c.save();c.translate(x,y);c.scale(k*dir,k);
  for(const j of[-1,1]){line(c,0,-27,j*(5+walk*6),-1,j<0?'#252a3a':'#343b50',6);line(c,j*(5+walk*6),-1,j*(5+walk*6)+4,-1,'#171418',4.5)}
  line(c,0,-28,1,-45,suit,13);line(c,-4,-36,7,-36,'#f2f6d8',2.2);circle(c,2,-54,5.5,'#d99c76');
  c.beginPath();c.arc(2,-56,7,Math.PI,0);c.fillStyle=hat;c.fill();line(c,-6,-56,11,-56,hat,2.4);line(c,-1,-61,4,-62,rgba('#ffffff',.8),1.2);c.restore()}

// one boring machine working to the right, face at x. d=-1 mirrors it
function machine(c,t,x,d,adv,run){const{grad,rgba,line,circle,ellipse,poly,hash,glow,puff,TAU,emit}=K;
  c.save();c.translate(x,CY);c.scale(d,1);
  const m=(y0,y1,a)=>grad(c,0,y0,0,y1,a);
  // conveyor carrying the spoil back out
  const cy=-22;line(c,-1150,cy+22,-150,cy,'#1d1c22',10);line(c,-1150,cy+17,-150,cy-5,'#77737a',2);
  for(let k=0;k<54;k++){const u=((k/54+t*.095*(1))%1),px=-150-u*1000,py=cy+u*22-8;if(u>.99)continue;
    c.fillStyle=k%3?'#d8cca8':'#b0a484';c.beginPath();c.moveTo(px-7,py+3);c.lineTo(px-3,py-3-hash(k)*4);c.lineTo(px+4,py-2-hash(k*2)*3);c.lineTo(px+7,py+3);c.fill()}
  // backup gantries
  for(let k=0;k<3;k++){const gx=-290-k*128;
    c.fillStyle=m(20,62,['#d8a23a','#8a5a20']);c.fillRect(gx-55,26,112,9);
    for(const px of[-50,0,50]){line(c,gx+px,30,gx+px,-48,'#c4902e',4);line(c,gx+px,-48,gx+px,cy,'#c4902e',4)}
    line(c,gx-55,-48,gx+55,-48,'#e6b54c',5);line(c,gx-50,26,gx,-10,'#8a6426',2);line(c,gx,-10,gx+50,26,'#8a6426',2);
    K.rrect(c,gx-44,36,36,22,3,'#4c6a7a');K.rrect(c,gx+2,40,42,18,3,'#8a3c30');
    for(const w of[-38,38]){circle(c,gx+w,FLOOR-CY-5,7,'#19171c');circle(c,gx+w,FLOOR-CY-5,2.5,'#8a8690')}
    line(c,gx-64,32,gx-55,32,'#55505a',5);glow(c,gx+22,-42,26,'#ffd890',.7)}
  worker(c,-262,26,44,'#e8742c','#f7d23c',1,Math.sin(t*3)*.15);worker(c,-396,26,44,'#e8742c','#ffffff',-1);
  // segment erector placing lining rings
  const phase=(t*.85)%1,a=Math.PI/2-phase*Math.PI*1.35;
  line(c,-222,0,-222+Math.cos(a)*14,Math.sin(a)*66,'#e6b54c',7);circle(c,-222,0,13,'#55525c');circle(c,-222,0,5,'#c8c4cc');
  c.beginPath();c.ellipse(-226,0,22,R-9,0,a-.34,a+.34);c.strokeStyle='#e0d8c4';c.lineWidth=11;c.lineCap='butt';c.stroke();c.lineCap='round';
  // shield
  const body=m(-R,R,[[0,'#59606e'],[.17,'#e8ecf0'],[.38,'#aab2be'],[.75,'#5a606e'],[1,'#2a2c38']]);
  c.fillStyle=body;c.fillRect(-196,-R,180,R*2);
  c.fillStyle='#24232c';c.fillRect(-170,-48,112,96); // cutaway window into the drive
  c.strokeStyle=rgba('#f2f4f8',.7);c.lineWidth=2;c.strokeRect(-170,-48,112,96);
  for(const y of[-30,4,34]){line(c,-166,y,-116,y,'#d8dce2',5);line(c,-122,y,-62,y,'#878d9a',10);circle(c,-61,y,6,'#c9a046')}
  worker(c,-112,47,54,'#e8742c','#f7d23c',1,0);glow(c,-95,-28,44,'#ffd890',.6);
  for(const px of[-192,-180,-52,-40,-22]){line(c,px,-R+2,px,R-2,rgba('#262a38',.4),1.5);for(let y=-R+10;y<R;y+=16)circle(c,px+5,y,1.4,rgba('#20222c',.55))}
  c.fillStyle='#d89a34';c.fillRect(-48,-R,9,R*2);for(let y=-R+4;y<R-8;y+=20)poly(c,[[-48,y],[-39,y+8],[-39,y+17],[-48,y+9]],'#2c2830');
  line(c,-196,-R+1,-16,-R+1,'#ffffff',1.5);
  // cutterhead, seen slightly from the front
  const spin=run?t*3.4:t*3.4;
  c.fillStyle=body;c.fillRect(-20,-R-3,18,R*2+6);
  ellipse(c,-2,0,27,R+4,'#383b48');ellipse(c,2,0,24,R+1,grad(c,-20,-R,26,R,['#c6ccd6','#6a7180','#31333f']));
  for(let k=0;k<6;k++){const q=spin+k*TAU/6,y=Math.sin(q),z=Math.cos(q);
    line(c,3,0,3+z*19,y*(R-6),'#2e303c',11);line(c,3,0,3+z*19,y*(R-6),'#e0a63c',6);
    for(const r of[.36,.62,.88]){const px=4+z*21*r,py=y*(R-4)*r;ellipse(c,px+3,py,4.5,6.5,'#2b2c36');ellipse(c,px+4,py,2.6,4.2,'#f0f2f6')}
    const q2=q+TAU/12;ellipse(c,3+Math.cos(q2)*13,Math.sin(q2)*R*.66,5,13,'#22222c')}
  ellipse(c,6,0,8,17,'#8d94a2');ellipse(c,8,-2,4,9,'#eef0f4');
  c.restore();
  // chalk chips and dust at the face
  if(run>0){emit(t,30,.8,(i,u,k)=>{const y=CY+(hash(k)*2-1)*R*.9,px=x+d*(20+hash(k*3)*26*u-u*8);
      puff(c,px,y+u*u*30,7+u*20,'#efe5c8',.55*(1-u)*run);c.fillStyle=rgba('#fff6dc',(1-u)*run);c.fillRect(px+d*hash(k*7)*14*u,y+u*u*60,3,3)})}}

function ferry(g){const{grad,line,rrect,rgba}=K; // bow to the left
  g.beginPath();g.moveTo(-150,-30);g.lineTo(148,-30);g.lineTo(142,8);g.lineTo(-112,8);g.quadraticCurveTo(-135,-6,-150,-30);g.fillStyle=grad(g,0,-30,0,8,['#2c4f80','#142844']);g.fill();
  line(g,-146,-29,148,-29,'#ffffff',3);line(g,-120,2,141,2,'#c4483c',4);
  for(const[x,y,w,h]of[[-104,-52,238,22],[-84,-72,196,20],[-70,-88,62,17]]){g.fillStyle=grad(g,0,y,0,y+h,['#ffffff','#c4ccd6']);g.fillRect(x,y,w,h);for(let i=x+7;i<x+w-6;i+=10){g.fillStyle='#31506e';g.fillRect(i,y+6,5,6)}}
  g.beginPath();g.moveTo(46,-72);g.lineTo(58,-112);g.lineTo(92,-112);g.lineTo(96,-72);g.fillStyle=grad(g,46,0,96,0,['#e2654c','#8c2c28']);g.fill();g.fillStyle='#1c2638';g.fillRect(58,-117,34,7);g.fillStyle='#fff';g.fillRect(53,-98,41,5);
  line(g,-44,-88,-44,-122,'#dfe4ea',2);line(g,-54,-112,-34,-112,'#dfe4ea',1.5);for(let i=0;i<4;i++)rrect(g,-44+i*34,-61,26,8,4,'#e8862c')}

// Eurostar (Class 373), facing right, nose tip at x=0, rail at y=0
function cab(g){const{grad,line,rgba}=K;
  const shape=()=>{g.beginPath();g.moveTo(-340,-124);g.lineTo(-150,-124);g.bezierCurveTo(-92,-122,-62,-92,-34,-70);g.bezierCurveTo(-4,-50,6,-34,-4,-20);g.lineTo(-12,-12);g.lineTo(-340,-12);g.closePath()};
  shape();g.fillStyle=grad(g,0,-124,0,-12,[[0,'#c9d2de'],[.16,'#ffffff'],[.6,'#eef1f5'],[1,'#98a2b4']]);g.fill();
  g.save();shape();g.clip();
  g.beginPath();g.moveTo(-132,-126);g.bezierCurveTo(-104,-96,-112,-60,-176,-34);g.lineTo(-340,-34);g.lineTo(-340,-22);g.lineTo(20,-22);g.lineTo(20,-130);g.fillStyle=grad(g,0,-124,0,-20,['#ffe76a','#f4bd12','#c88a0a']);g.fill();
  g.fillStyle='#34405c';g.fillRect(-340,-22,360,12);g.fillStyle=rgba('#39456a',.9);g.fillRect(-340,-124,188,9);
  g.restore();
  g.beginPath();g.moveTo(-126,-112);g.bezierCurveTo(-96,-110,-78,-94,-64,-79);g.lineTo(-108,-82);g.quadraticCurveTo(-120,-92,-126,-112);g.fillStyle=grad(g,-126,-112,-64,-79,['#7890b0','#141c30','#0c1020']);g.fill();line(g,-119,-108,-92,-98,'#e8f0ff',1.5);
  K.rrect(g,-168,-98,26,20,5,'#1a2238');
  for(let x=-326;x<-200;x+=26){g.fillStyle='#3a4668';g.fillRect(x,-92,18,30);for(let j=0;j<3;j++)line(g,x+2,-86+j*9,x+16,-86+j*9,'#7a86a8',1)}
  line(g,-340,-44,-186,-44,'#f2bc18',4);K.circle(g,-10,-33,4.5,'#fff8d0');line(g,-150,-121,-70,-86,rgba('#ffffff',.8),2)}
function car(g){const{grad,line,rrect,rgba}=K; // -262..0
  rrect(g,-260,-124,258,114,10,grad(g,0,-124,0,-10,[[0,'#c9d2de'],[.16,'#ffffff'],[.6,'#eef1f5'],[1,'#98a2b4']]));
  g.fillStyle='#39456a';g.fillRect(-258,-124,254,9);g.fillRect(-260,-22,258,12);
  g.fillStyle='#232c46';g.fillRect(-236,-95,208,34);for(let x=-232;x<-36;x+=33){rrect(g,x,-91,27,26,5,'#ffdc94');g.fillStyle=rgba('#6a4a30',.75);g.beginPath();g.arc(x+9,-68,5,0,K.TAU);g.arc(x+19,-70,4,0,K.TAU);g.fill()}
  line(g,-260,-44,-2,-44,'#f2bc18',4);line(g,-20,-114,-20,-24,rgba('#4a5470',.6),1.5)}
function train(c,t,head){const{line,circle,rrect,at}=K;const y=FLOOR;
  const wheels=x=>{rrect(c,x-34,y-17,68,11,4,'#1c1c26');for(const k of[-20,20]){circle(c,x+k,y-8,9,'#14141a');circle(c,x+k,y-8,4,'#9aa0ac');const a=t*30;line(c,x+k-Math.cos(a)*4,y-8-Math.sin(a)*4,x+k+Math.cos(a)*4,y-8+Math.sin(a)*4,'#2a2a34',1.2)}};
  const coach=(x,fn,w,h,x0,flip)=>{if(x-w>1720||x<-120)return;const q=K.q,v=K.sprite('ch-'+fn.name+'@'+q,Math.ceil(w*q),Math.ceil(140*q),g=>{g.scale(q,q);g.translate(x0,130);fn(g)});
    if(flip)at(c,x-w,y,0,[-1,1],()=>c.drawImage(v,-x0,-130,w,140));else c.drawImage(v,x-x0,y-130,w,140)};
  let x=head;coach(x,cab,350,140,342,false);wheels(x-70);wheels(x-300);x-=342;
  for(let i=0;i<6;i++){coach(x,car,264,140,262,false);line(c,x,y-100,x+6,y-100,'#2a3048',5);c.fillStyle='#2a3048';c.fillRect(x-2,y-112,6,96);wheels(x);x-=264}
  wheels(x-30);if(x>-120&&x-350<1720){c.save();c.translate(x-342,y);c.scale(-1,1);const q=K.q,v=K.sprite('ch-cab@'+q,Math.ceil(350*q),Math.ceil(140*q),g=>{g.scale(q,q);g.translate(342,130);cab(g)});c.drawImage(v,-342,-130,350,140);c.restore();wheels(x-270)}}

K.scene('chunnel',{loop:16,poster:4.6,draw(c,t,s){
  const{lerp,prog,step,pulse,at,line,poly,circle,ellipse,rgba,grad,glow,noise,hash,puff,TAU,io,mix}=K,L=s.loop,w=TAU/L;
  // sky, cliffs on both shores
  K.sky(c,s,[[0,s.sky[0]],[.1,mix(s.sky[0],'#8fc0d8',.6)],[.18,'#f0d8b0']]);
  K.sun(c,1010,70,22,'#fff0c8');
  for(let i=0;i<5;i++){const x=((hash(i+3)*2200+t/L*2200)%2200)-300;K.cloud(c,x,30+hash(i*9)*55,150+hash(i)*140,i+31,'#fff5de','#8fa8bc',.8)}
  box(c,'ch-cliffs',-100,40,1800,130,g=>{
    for(const[pts,seed]of[[[[-100,56],[40,62],[150,78],[235,92],[262,SEA+2],[-100,SEA+2]],1],[[[1700,70],[1590,78],[1500,104],[1420,112],[1372,SEA+2],[1700,SEA+2]],2]]){
      poly(g,pts,grad(g,0,60,0,SEA,['#fffaf0','#c9c6b8']));g.save();g.clip();for(let i=0;i<90;i++){const x=hash(i*2.2+seed)*1800-100;line(g,x,75+hash(i)*60,x+hash(i*3)*5-2,SEA,rgba('#7a7c70',.25),1.5+hash(i*5)*3)}g.restore();
      g.beginPath();for(const p of pts.slice(0,4))g.lineTo(p[0],p[1]);g.strokeStyle='#6f8a52';g.lineWidth=9;g.stroke()}
    g.fillStyle='#f4efe2';g.fillRect(96,48,13,24);g.fillStyle='#b8463c';g.fillRect(94,43,17,6)},s.px*-6);
  // gulls
  for(let i=0;i<5;i++){const x=260+i*67+90*Math.sin(t*w+i),y=62+hash(i)*50+9*Math.sin(t*w*3+i*2),f=4*Math.sin(t*w*16+i*3);c.beginPath();c.moveTo(x-9,y-f);c.quadraticCurveTo(x-3,y-4,x,y);c.quadraticCurveTo(x+3,y-4,x+9,y-f);c.strokeStyle='#3c5468';c.lineWidth=1.6;c.stroke()}
  // ferry crossing: off screen at both ends of the loop
  const fx=1900-t/L*2250,bob=2.5*Math.sin(t*w*6);
  K.emit(t,3,2.6,(i,u,k)=>{const x0=1900-(i/3)/L*2250;c.globalAlpha=.3*(1-u);puff(c,x0+75+u*60,SEA-112-u*30,9+u*24,'#dfe4e6',1);c.globalAlpha=1},0,L);
  at(c,fx,SEA+bob,.006*Math.sin(t*w*5),.86,()=>ferry(c));
  // water
  c.fillStyle=grad(c,0,SEA,0,350,[[0,rgba('#3f93a8',.93)],[.2,'#236c8a'],[1,'#0b2c48']]);c.fillRect(-100,SEA+2,1800,230);
  c.save();c.globalCompositeOperation='lighter';for(let i=0;i<9;i++){const x=-60+i*210+55*Math.sin(t*w*(1+i%2)+i);c.fillStyle=grad(c,0,SEA,0,330,[rgba('#bfeee4',.13),rgba('#bfeee4',0)]);poly(c,[[x,SEA],[x+26+hash(i)*40,SEA],[x+110,336],[x+20,336]],c.fillStyle)}c.restore();
  for(let i=0;i<120;i++){const x=((hash(i*3)*1800+34*Math.sin(t*w*2+i))%1800)-100,y=SEA+2+hash(i*7)**3*26;c.globalAlpha=.25+.3*Math.sin(t*w*7+i);c.fillStyle='#eafff4';c.fillRect(x,y,10+hash(i)*30,1.6)}c.globalAlpha=1;
  for(let i=0;i<24;i++){const x=fx+110+i*17,y=SEA+2+hash(i)*7+Math.sin(t*9+i);c.globalAlpha=.7*(1-i/24);c.fillStyle='#fff';c.fillRect(x,y,16,2.5)}
  ellipse(c,fx-124,SEA+2,26,4,rgba('#ffffff',.8));c.globalAlpha=1;
  // two shoals of fish
  for(const[cx,cy,dir,n]of[[430,246,1,16],[1240,262,-1,12]])for(let i=0;i<n;i++){const x=cx+150*Math.sin(t*w+i*.05)*dir+(hash(i*3+n)-.5)*150,y=cy+(hash(i*5+n)-.5)*48+4*Math.sin(t*w*5+i),h=Math.cos(t*w)*dir>0?1:-1;
    ellipse(c,x,y,7,2.6,'#8fc4c4');poly(c,[[x-h*6,y],[x-h*11,y-3.5+Math.sin(t*12+i)],[x-h*11,y+3.5]],'#8fc4c4')}
  for(let i=0;i<46;i++){const x=hash(i*5.7)*1800-100,y=bed(x)+4,h=10+hash(i)*26;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x-5,y-h*.5,x+7*Math.sin(t*w*3+i),y-h);c.strokeStyle=i%3?'#2e6a5c':'#1f4c50';c.lineWidth=3;c.stroke()}
  box(c,'ch-rock',-100,270,1800,690,strata);

  // ---- the tunnel ----
  const back=step(t,14.3,15.9),fin=step(t,7.1,8.3)*(1-back),adv=io(prog(t,.1,6.5))*.55+prog(t,.1,6.5)*.45;
  const state=(adv,a,tm,run)=>{
    const hl=lerp(470,MID-27,adv),hr=lerp(1360,MID+27,adv);
    c.globalAlpha=a;c.save();c.beginPath();c.rect(-100,CY-R,hl+100-10,R*2);c.rect(hr+10,CY-R,1700-hr,R*2);c.clip();box(c,'ch-bore',-100,CY-R,1800,R*2,bore);c.restore();
    machine(c,tm,hl,1,adv,run);machine(c,tm+.4,hr,-1,adv,run);c.globalAlpha=1};
  if(fin<1&&t<14)state(adv,1,t,pulse(t,0,7,.3));
  if(fin>0){c.globalAlpha=fin;box(c,'ch-bore',-100,CY-R,1800,R*2,bore);c.globalAlpha=1}
  if(t>=14){ // finished tunnel dissolves back to the start
    if(back<1)box(c,'ch-bore',-100,CY-R,1800,R*2,bore);
    c.globalAlpha=back;c.save();c.beginPath();c.rect(-100,CY-R-6,1800,R*2+12);c.clip();box(c,'ch-rock',-100,270,1800,690,strata);c.restore();state(0,back,t-L,0)}
  // breakthrough
  const bt=prog(t,6.4,7.9);
  if(bt>0&&bt<1){glow(c,MID,CY,230*K.out(bt)+40,'#fff0c0',(1-bt)*(1-bt)*1.2);
    for(let i=0;i<70;i++){const a=hash(i)*TAU,r=K.out(bt)*(40+hash(i*3)*170),x=MID+Math.cos(a)*r*1.3,y=CY+Math.sin(a)*r*.55+bt*bt*50*hash(i*2);
      puff(c,x,y,10+bt*36*hash(i*5),'#f2e6c6',.5*(1-bt));if(i<34){c.fillStyle=rgba('#fff4d6',1-bt);c.fillRect(x+Math.cos(a)*12,y,4+hash(i*7)*5,4)}}}
  // the handshake, England meets France
  const hs=pulse(t,7.5,10.15,.6);
  if(hs>0){c.globalAlpha=hs;const app=K.out(prog(t,7.5,8.7)),shake=t>8.6?5*Math.sin((t-8.6)*14)*(1-prog(t,9.3,10)):0;
    glow(c,MID,CY,200,'#ffd890',.5*hs);
    for(const d of[1,-1]){const x=MID-d*lerp(130,54,app),sy=FLOOR-82,suit=d>0?'#e8742c':'#e2a52c';
      // flag
      const fx0=x-d*42,fy0=CY-66;line(c,fx0,FLOOR,fx0,fy0,'#d8d4cc',3);
      at(c,fx0-(d>0?54:0),fy0+2*Math.sin(t*5+d),0,1,()=>{ if(d>0){c.fillStyle='#1f3577';c.fillRect(0,0,54,34);c.save();c.beginPath();c.rect(0,0,54,34);c.clip();line(c,0,0,54,34,'#fff',7);line(c,54,0,0,34,'#fff',7);line(c,0,0,54,34,'#c8202e',2.5);line(c,54,0,0,34,'#c8202e',2.5);c.restore();c.fillStyle='#fff';c.fillRect(21,0,12,34);c.fillRect(0,11,54,12);c.fillStyle='#c8202e';c.fillRect(23.5,0,7,34);c.fillRect(0,13.5,54,7)}
        else['#1f3f92','#f6f4ee','#d02c34'].forEach((col,i)=>{c.fillStyle=col;c.fillRect(i*18,0,18,34)})});
      worker(c,x,FLOOR+1,128,suit,d>0?'#ffffff':'#f7d23c',d,app<1?Math.sin(t*9)*.6:0);
      line(c,x,sy,x+d*24,sy+20,suit,11);line(c,x+d*24,sy+20,lerp(x+d*30,MID,app),sy+15+shake,suit,9)}
    circle(c,MID,FLOOR-67+shake,7.5,'#d99c76');c.globalAlpha=1}
  // Eurostar sweeps through
  const tp=prog(t,9.9,14.2);
  if(tp>0&&tp<1){const head=lerp(-290,4150,tp*.55+io(tp)*.45);
    c.save();c.beginPath();c.rect(-100,CY-R+11,1800,R*2-22);c.clip();
    glow(c,head+20,FLOOR-34,170,'#fff2c8',.8);c.save();c.globalCompositeOperation='lighter';poly(c,[[head,FLOOR-36],[head+330,FLOOR-84],[head+330,FLOOR]],grad(c,head,0,head+330,0,[rgba('#fff0c0',.35),rgba('#fff0c0',0)]));c.restore();
    train(c,t,head);
    for(let i=0;i<30;i++){const x=((hash(i)*2200-t*1500)%2200+2200)%2200-300;if(x<head){c.fillStyle=rgba('#fff2cc',.22*hash(i*3)+.06);c.fillRect(x,CY-70+hash(i*7)*125,60+hash(i*2)*130,1.6)}}
    c.restore()}
  // soft depth at the rock's foot
  c.fillStyle=grad(c,0,700,0,900,[rgba('#0c1420',0),rgba('#0c1420',.55)]);c.fillRect(-100,700,1800,260);
}});
})();
