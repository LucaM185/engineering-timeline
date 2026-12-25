// Falcon 9 first stage returns to Landing Zone 1, Cape Canaveral, 21 December 2015, at night.
(()=>{
// stars whose twinkle completes whole cycles, so the loop has no seam
const twinkle=(c,t,loop,n,yMax,a,seed)=>{const{hash,TAU}=K,o=c.globalAlpha;for(let i=0;i<n;i++){const m=hash(i*1.7+seed),z=m>.96?2.2:.7+m;c.globalAlpha=o*a*(.65+.35*Math.sin(t*TAU/loop*(2+Math.floor(m*5))+i))*(.25+.75*m*m);c.fillStyle=m>.9?'#ffe2bd':m<.12?'#bcd4ff':'#fff';c.fillRect(hash(i*3.1+seed)*1800-100,hash(i*7.7+seed)*yMax,z,z)}c.globalAlpha=o};
const GY=736,PX=1050,H=462,R=19.5;
// cubic Hermite through [time, value, velocity] keys
const path=(t,k)=>{if(t<=k[0][0])return k[0][1];for(let i=1;i<k.length;i++)if(t<=k[i][0]){const[a,p,v]=k[i-1],[b,q,w]=k[i],d=b-a,u=(t-a)/d,u2=u*u,u3=u2*u;return(2*u3-3*u2+1)*p+(u3-2*u2+u)*d*v+(-2*u3+3*u2)*q+(u3-u2)*d*w}return k[k.length-1][1]};
const baseY=t=>path(t,[[1,-60,300],[2.6,262,90],[6.4,425,60],[10.8,GY-23,0]]);

function bodyArt(g){const{grad,line,rgba,hash,poly,rrect,noise}=K;
  // engines under the octaweb
  for(const x of[-13,13,0]){poly(g,[[x-4,-2],[x+4,-2],[x+7,12],[x-7,12]],grad(g,x-7,0,x+7,0,['#8a776e','#3b3133','#0e0d12']));}
  rrect(g,-R-1,-16,R*2+2,16,2,'#24232a');
  g.fillStyle='#e9e6df';g.beginPath();g.moveTo(-R,-14);g.lineTo(-R,-H+4);g.quadraticCurveTo(0,-H-3,R,-H+4);g.lineTo(R,-14);g.fill();
  g.save();g.beginPath();g.rect(-R,-H,R*2,H-14);g.clip();
  // soot: heaviest low down and on the lower tank, with frost-clean bands
  g.fillStyle=grad(g,0,-H,0,0,[[0,'rgba(90,76,70,0)'],[.17,'rgba(90,76,70,.08)'],[.3,'rgba(84,70,66,.42)'],[.44,'rgba(84,70,66,.55)'],[.47,'rgba(84,70,66,.08)'],[.55,'rgba(84,70,66,.12)'],[.6,'rgba(72,58,56,.66)'],[.85,'rgba(52,42,44,.8)'],[1,'rgba(30,24,28,.9)']]);g.fillRect(-R,-H,R*2,H);
  for(let i=0;i<150;i++){const x=(hash(i*3.3)*2-1)*R,y=-hash(i*7.1)*H*.74-10,l=12+hash(i*2)*62;line(g,x,y,x+noise(i)*2,y-l,rgba(i%4?'#2e2628':'#d8cfc6',.1+.14*hash(i*5)),.8+hash(i*9)*2.4)}
  // SPACEX down the tank, flag near the top
  g.save();g.translate(1.5,-318);g.rotate(Math.PI/2);g.fillStyle='rgba(30,34,52,.82)';g.font='bold 17px Arial, sans-serif';g.textAlign='center';g.fillText('S P A C E X',0,0);g.restore();
  g.fillStyle='#cfc9c4';g.fillRect(-9,-389,18,11);g.fillStyle='#9d2f36';for(let i=0;i<4;i++)g.fillRect(-9,-389+i*3,18,1.4);g.fillStyle='#26386a';g.fillRect(-9,-389,8,6);
  for(const y of[-14,-196,-214,-402,-440]){line(g,-R,y,R,y,'rgba(20,20,30,.4)',1.1);line(g,-R,y+1.5,R,y+1.5,'rgba(255,255,255,.2)',.8)}
  line(g,10,-20,10,-400,'rgba(40,36,42,.45)',2.5);
  g.fillStyle=grad(g,-R,0,R,0,[[0,'rgba(120,150,220,.4)'],[.1,'rgba(200,215,255,.1)'],[.35,'rgba(10,14,40,.05)'],[.7,'rgba(8,10,30,.45)'],[.93,'rgba(6,8,24,.66)'],[1,'rgba(255,160,90,.45)']]);g.fillRect(-R,-H,R*2,H);g.restore();
  // open interstage mouth
  K.ellipse(g,0,-H+2.5,R-2,3,'#2a2830');
}
const body=()=>K.sprite('falcon9-body'+K.q,Math.ceil(60*K.q*2),Math.ceil(490*K.q*2),g=>{g.scale(K.q*2,K.q*2);g.translate(30,470);bodyArt(g)});

function gridFin(c,k,wig){const{line,poly,at}=K;
  at(c,k*(R-1),-432,k*wig,[k,1],()=>{line(c,0,0,9,0,'#55565f',6);poly(c,[[8,-15],[36,-12],[36,14],[8,11]],'rgba(70,72,84,.55)','#c3c4cc',2.4);
    c.save();c.beginPath();c.moveTo(8,-15);c.lineTo(36,-12);c.lineTo(36,14);c.lineTo(8,11);c.clip();for(let x=-20;x<60;x+=7){line(c,x,-18,x+32,18,'#a9abb6',1.1);line(c,x+32,-18,x,18,'#8b8d99',1.1)}c.restore()})}
function leg(c,k,d){const{line,poly,grad,ellipse,lerp}=K,th=lerp(.012,1.89,d),hx=k*(R-2),hy=-14,len=118,dx=Math.sin(th)*k,dy=-Math.cos(th),fx=hx+dx*len,fy=hy+dy*len,nx=-dy,ny=dx;
  // telescoping strut
  const mx=hx+dx*len*.72,my=hy+dy*len*.72,ax=k*(R-1),ay=-104;
  if(d>.02){line(c,ax,ay,lerp(ax,mx,.55),lerp(ay,my,.55),'#3a3b46',6);line(c,lerp(ax,mx,.5),lerp(ay,my,.5),mx,my,'#9a9ca8',3.5)}
  const w=22*k;poly(c,[[hx+nx*w,hy+ny*w],[fx+nx*4*k,fy+ny*4*k],[fx-nx*3*k,fy-ny*3*k],[hx-nx*7*k,hy-ny*7*k]],grad(c,hx,hy-20,hx,hy+30,['#5b5b6c','#181820']));
  line(c,hx+nx*w,hy+ny*w,fx+nx*4*k,fy+ny*4*k,k<0?'#8fa4d8':'#c98a68',1.3);
  if(d>.6)ellipse(c,fx,fy+1,9,3.5,'#5c5a64')}
function booster(c,x,y,sc,tilt,d,wig){const{at,poly,line,grad,ellipse}=K;
  at(c,x,y,tilt,sc,()=>{for(const k of[-1,1])leg(c,k,d);
    c.drawImage(body(),-30,-470,60,490);
    for(const k of[-1,1])gridFin(c,k,wig*k);
    // fin facing the camera
    poly(c,[[-10,-445],[10,-445],[11,-421],[-11,-421]],'rgba(66,68,80,.85)','#b9bbc4',1.8);for(let i=-1;i<2;i++){line(c,i*7-6,-445,i*7+6,-421,'#9496a2',.9);line(c,i*7+6,-445,i*7-6,-421,'#777986',.9)}
    // near-side leg, foreshortened as it swings toward us
    const tip=K.lerp(-128,21,d);
    poly(c,[[-10,-14],[10,-14],[3,tip],[-3,tip]],grad(c,-10,0,10,0,['#474856','#15151d']));line(c,-10,-14,-3,tip,'#8fa4d8',1);if(d>.6)ellipse(c,0,tip+2,11,4,'#4b4952');
  })}

// ---------- night at the Cape ----------
function landArt(g){const{line,grad,hash,rgba,circle,ellipse,glow,poly}=K;
  // the sea, a spit of land, towns and launch towers
  g.fillStyle=grad(g,0,640,0,690,['#24294c','#0d1230']);g.fillRect(-100,640,1800,60);
  g.fillStyle='#080b1b';g.beginPath();g.moveTo(-100,668);for(let x=-100;x<=1700;x+=14)g.lineTo(x,(x<760?660:654)+K.noise(x*.03)*4+(hash(x)*3));g.lineTo(1700,960);g.lineTo(-100,960);g.fill();
  for(let i=0;i<170;i++){const x=hash(i*3.7)*1800-100,y=645+hash(i*9)*14+(i%3)*4,col=['#ffc678','#ffe4b8','#ff9a58','#bcd8ff'][i%4];circle(g,x,y,.7+hash(i*2)*1.2,col);if(i%5==0){glow(g,x,y,12,col,.5);line(g,x,y+8,x,y+14+hash(i)*16,rgba(col,.22),1.4)}}
  for(const[x,h]of[[300,92],[520,60],[1390,105],[1560,70]]){line(g,x-9,658,x-3,658-h,'#0a0d20',3);line(g,x+9,658,x+3,658-h,'#0a0d20',3);for(let y=10;y<h;y+=11){const w=9-6*y/h;line(g,x-w,658-y,x+w,658-y-9,'#0a0d20',1.5);line(g,x+w,658-y,x-w,658-y-9,'#0a0d20',1.5)}line(g,x,658-h,x,658-h-16,'#0a0d20',1.5)}
  // scrub
  for(let i=0;i<520;i++){const x=hash(i*5.3)*1800-100,y=668+hash(i*8.1)*190;ellipse(g,x,y,5+hash(i)*18,2+hash(i*3)*6,i%3?'#0d1024':'#141530')}
  g.fillStyle=grad(g,0,770,0,900,['rgba(5,7,18,0)','#05060f']);g.fillRect(-100,770,1800,190);
  // LZ-1: concrete disc, painted ring and cross
  ellipse(g,PX,GY+5,330,58,'#171a30');ellipse(g,PX,GY,306,50,grad(g,0,GY-50,0,GY+50,['#3a3d55','#6a6674']));
  g.save();g.translate(PX,GY);g.scale(1,.163);
  for(const[r,w,col]of[[288,5,'#9a96a0'],[196,17,'#c9c4c6']]){g.beginPath();g.arc(0,0,r,0,K.TAU);g.lineWidth=w;g.strokeStyle=col;g.stroke()}
  for(const k of[-1,1]){line(g,-138*k,-138,138*k,138,'#c9c4c6',30)}g.restore();
  for(let i=0;i<240;i++){const a=hash(i)*K.TAU,r=Math.sqrt(hash(i*3));g.fillStyle=rgba(i%2?'#10101e':'#b0a8b0',.14);g.fillRect(PX+Math.cos(a)*r*295,GY+Math.sin(a)*r*46,3+hash(i*7)*9,1.3)}
  for(let i=0;i<16;i++){const a=i/16*K.TAU,x=PX+Math.cos(a)*318,y=GY+2+Math.sin(a)*54;circle(g,x,y,2,'#ffd79a');glow(g,x,y,16,'#ffb560',.45)}
  // floodlight masts
  for(const x of[640,1475]){line(g,x,752,x,612,'#1a1c34',4);g.fillStyle='#232644';g.fillRect(x-12,604,24,10);circle(g,x-6,609,2.6,'#e8f0ff');circle(g,x+6,609,2.6,'#e8f0ff')}
}
// long-exposure trace of the climb, and the boostback burn
function arcArt(g){const{rgba,glow,hash}=K;g.globalCompositeOperation='lighter';g.lineCap='round';
  const trace=(p,w,col,a0,a1)=>{const B=(i,u)=>(1-u)**3*p[0][i]+3*(1-u)**2*u*p[1][i]+3*(1-u)*u*u*p[2][i]+u**3*p[3][i];
    for(const[m,al]of[[7,.07],[2.6,.2],[1,.85]])for(let j=0;j<60;j++){const u=j/60,v=(j+1)/60;g.strokeStyle=rgba(col,al*K.lerp(a0,a1,u));g.lineWidth=w*m*(1-u*.55);g.lineCap='butt';g.beginPath();g.moveTo(B(0,u),B(1,u));g.lineTo(B(0,v)+.3,B(1,v));g.stroke()}};
  trace([[372,648],[392,330],[540,150],[880,84]],2.6,'#ffbd7a',1,.55);
  trace([[880,84],[960,66],[1030,60],[1100,62]],1.4,'#9fc2ff',.5,0);
  trace([[800,100],[860,30],[960,34],[990,92]],1.2,'#a8c8ff',.05,.55);
  glow(g,880,85,34,'#bcd8ff',.8);glow(g,372,650,90,'#ff9a50',.7);
  for(let i=0;i<40;i++){g.fillStyle=rgba('#dce8ff',.5*hash(i));g.fillRect(875+hash(i*3)*90-20,70+hash(i*7)*40,1.4,1.4)}}

K.scene('falcon9',{loop:16,poster:9.7,draw(c,t,s){
  const{sky,stars,layer,glow,puff,emit,flame,hash,noise,lerp,clamp,prog,step,pulse,mix,grad,rgba,at,circle,ellipse,TAU,out}=K,px=s.px,w=TAU/16;
  sky(c,s,[[0,s.sky[0]],[.45,s.sky[1]],[.72,s.sky[2]]]);
  // faint Milky Way, stars, crescent moon
  for(let i=0;i<24;i++)at(c,740+i*42+px*-4+noise(i)*40,360-i*17+noise(i*3)*40,-.38,[1,.35],()=>puff(c,0,0,90+hash(i)*70,i%3?'#5e6cb0':'#8a70a8',.13));
  twinkle(c,t,16,380,610,.95,12);
  c.globalAlpha=1;layer(c,'falcon9-arc',arcArt,px*-6,0);
  at(c,430+px*-4,170,-.5,1,()=>{glow(c,0,0,80,'#cfdcff',.25);c.beginPath();c.arc(0,0,20,-Math.PI/2,Math.PI/2);c.ellipse(0,0,10,20,0,Math.PI/2,-Math.PI/2,true);c.fillStyle='#f2f0e4';c.fill()});
  layer(c,'falcon9-land',landArt,px*-12,0);
  // water glitter and blinking beacons
  for(let i=0;i<50;i++){const x=hash(i*4.4)*1800-100,y=643+hash(i*2.2)*10;c.fillStyle=rgba(i%2?'#ffbf80':'#a8c4ff',.25+.25*Math.sin(t*w*(4+i%5)+i));c.fillRect(x+px*-12,y,8+hash(i)*22,1.2)}
  for(const[x,y]of[[300,550],[1390,537],[520,582],[1560,572]]){const b=.5+.5*Math.sin(t*w*10+x);glow(c,x+px*-12,y,16,'#ff4038',.8*b);circle(c,x+px*-12,y,1.8,rgba('#ff6a58',.4+.6*b))}

  // ---- the booster ----
  const hx=px*-18,x=PX+hx+115*(1-step(t,1,9.2))+noise(t*2.3)*5*(1-step(t,9.5,10.8)),y=baseY(t),sc=lerp(.5,1,step(t,3,9.4)),
    tilt=-.13*(1-step(t,3,9))+.018*noise(t*3.1)*(1-step(t,9,10.8)),d=out(prog(t,8.6,9.6)),
    here=prog(t,1,1.3)*(1-step(t,14.5,15.7)),
    entry=pulse(t,2,4.1,.2),land=pulse(t,6.4,11.05,.22),burn=Math.max(entry,land),flick=1+.14*noise(t*27)+.08*noise(t*53);
  const near=land*prog(y,460,GY-60);
  // floodlight beams
  c.save();c.globalCompositeOperation='lighter';for(const x0 of[640,1475]){const X=x0+px*-12,tx=PX+hx,g=grad(c,X,608,tx,640,['rgba(170,195,255,.11)','rgba(170,195,255,0)']);K.poly(c,[[X,608],[tx-25,560],[tx+25,700]],g)}c.restore();
  // firelight on the pad and in the air
  if(burn>0){glow(c,x,Math.min(y+60,GY),440*sc,'#ff7a2c',.5*burn*flick);
    at(c,PX+hx,GY,0,[1,.17],()=>glow(c,0,0,520,'#ff9a48',.85*near*flick+.12*burn))}
  if(here>0){
    ellipse(c,x,GY+2,110,13,rgba('#05050e',.55*here*prog(y,350,GY-23)));
    c.globalAlpha=here;
    // hot entry plume streaming up and around the stage
    if(entry>0)emit(t,46,.7,(i,u,n)=>{puff(c,x+(hash(n)-.5)*(30+u*130)*sc,y-u*330*sc+20*sc,(16+u*40)*sc,mix('#ffd9a0','#b0557a',u),.5*(1-u)*entry)},2,4.1);
    booster(c,x,y,sc,tilt,d,.12*noise(t*5)*(1-step(t,9.8,11)));
    if(burn>0){const room=GY-y-4,len=entry>0?230*entry*sc:Math.min(250*land,room+26);
      flame(c,x-Math.sin(tilt)*8,y+8*sc,Math.max(len*flick,1),(entry>0?66:40)*sc*burn,t,Math.PI/2+tilt,'#fff8e4','#ff7322',entry>0?0:3);
      glow(c,x,y+14*sc,(entry>0?150:90)*sc*flick,'#ffd090',burn)}
    // cold gas thrusters keeping it upright
    for(const[a,k]of[[4.4,1],[5.2,-1],[5.9,1],[7.7,-1],[11.6,1]]){const u=prog(t,a,a+.45);if(u>0&&u<1)for(let i=0;i<5;i++)puff(c,x+k*(18+u*90*(.4+i*.17))*sc,y-(424-u*i*6)*sc,(5+u*20+i*2)*sc,'#e4ecff',.6*(1-u))}
    c.globalAlpha=1}
  // dust thrown across the pad
  emit(t,48,2.6,(i,u,n)=>{const dir=n%2?1:-1,v=.3+hash(n*3)*.7,e=out(u),qx=PX+hx+dir*(20+e*430*v),qy=GY+8+hash(n*7)*20-e*e*120*hash(n*11),r=18+e*82*v,
    st=prog(baseY(i/48),520,GY-40);
    if(st>0)puff(c,qx,qy,r,mix('#ffb060','#62607e',clamp(u*1.9+(i/48>11?.6:0))),.88*st*(1-u)*Math.min(1,u*7))},8,11.2);
  // vent and steam after touchdown
  emit(t,11,2.8,(i,u,n)=>{const k=n%2?1:-1;puff(c,x+k*(12+u*70*hash(n*3)),y-4-u*u*80*hash(n)+noise(n)*6,10+u*44,'#b8bcd8',.3*(1-u)*Math.min(1,u*5))},10.9,14);
  emit(t,6,2.2,(i,u,n)=>{puff(c,x-19-u*70,y-300+u*50,5+u*24,'#d8def5',.3*(1-u)*Math.min(1,u*5))},11.2,13.6);
  // three people watching from far off
  for(const[dx,h]of[[0,17],[13,19],[27,16]]){const X=430+dx+px*-14;K.line(c,X,776,X,776-h,'#05060e',5.5);circle(c,X,776-h-4,3.6,'#05060e');K.line(c,X+2,776-h,X+2.5,776-h*.4,rgba('#ffa860',.6*near),1)}
}});
})();
