// Sputnik 1, 1957. A polished sphere, four swept-back whips, night Earth and an orbital sunrise.
(()=>{
const R=170, EX=800, EY=2560, ER=1930, D=.34;
const norm=v=>{const l=Math.hypot(...v);return v.map(a=>a/l)};
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const A=norm([.8,-.27,.53]), U=norm(cross(A,[0,1,0])), V=cross(A,U); // A: nose of the satellite (x right, y down, z to viewer)
const frame=(a,phi)=>A.map((v,i)=>v*Math.cos(a)+Math.sin(a)*(U[i]*Math.cos(phi)+V[i]*Math.sin(phi)));
// one tile of the night side: cloud veils, coastlines of city light
function tile(){return K.sprite('sputnik-tile',900,380,g=>{const{hash,puff,rgba,TAU}=K;g.translate(450,ER+10);
  const put=(a,d,fn)=>{g.save();g.rotate(a);g.translate(0,-ER+d);fn();g.restore()};
  for(let i=0;i<90;i++){const a=(hash(i*3.7)-.5)*D*1.25,d=20+hash(i*1.9)*330;put(a,d,()=>{g.scale(1,.12+d/1400);puff(g,0,0,30+hash(i)*75,i%3?'#3b5683':'#14233f',.2)})}
  for(let k=0;k<15;k++){const a=(hash(k*11.3)-.5)*D,d=18+Math.pow(hash(k*5.9),1.2)*330,sq=.22+d/700,big=8+hash(k*2.2)*34;
    put(a,d,()=>{g.scale(1,sq);puff(g,0,0,big*2,'#ff9d3c',.32);
      for(let i=0;i<80;i++){const r=Math.pow(hash(k*100+i),1.6)*big*1.8,q=hash(k*200+i)*TAU,z=.6+hash(i*k+3)*1.5;g.fillStyle=rgba(hash(i+k)>.8?'#fff2d0':'#ffb457',.35+.6*hash(i*7+k));g.fillRect(Math.cos(q)*r*1.5,Math.sin(q)*r,z,z/Math.sqrt(sq))}
      const to=(hash(k+40)-.5)*190,ty=(hash(k+50)-.5)*90;for(let i=0;i<34;i++){const u=i/34;g.fillStyle=rgba('#ffa94a',.45*(1-u*.6));g.fillRect(to*u+hash(i+k)*4,ty*u+Math.sin(u*5+k)*7,1.6,1.6/Math.sqrt(sq))}})}
})}
K.scene('sputnik',{loop:16,poster:5,draw(c,t,s){
  const {TAU,hash,noise,rgba,grad,rgrad,glow,circle,ellipse,puff,at,line}=K,w=TAU/s.loop;
  K.sky(c,s,[[0,s.sky[0]],[.45,s.sky[1]],[.85,'#163260']]);
  K.layer(c,'sputnik-milky',g=>{for(let i=0;i<90;i++){const u=hash(i*2.1),x=u*1800-100,y=420-u*430+(hash(i*4.3)-.5)*170;puff(g,x,y,50+hash(i)*110,i%4?'#31497c':'#6a4f7e',.11)}
    for(let i=0;i<650;i++){const u=hash(i*9.1),x=u*1800-100,y=420-u*430+(hash(i*3.3)-.5)*(60+hash(i*8)*200);g.fillStyle=rgba('#cfdcff',.15+.4*hash(i));g.fillRect(x,y,1,1)}},s.px*-5);
  for(let i=0;i<230;i++){const x=hash(i*3.1+5)*1800-100,y=hash(i*7.7+5)*690,m=hash(i*1.7+5);c.globalAlpha=(.25+.75*m*m)*(.7+.3*Math.sin(t*w*(3+i%7)+i));c.fillStyle=m>.9?'#ffe2bd':m<.12?'#bcd4ff':'#fff';const z=m>.96?2.3:.7+m;c.fillRect(x+s.px*-7,y,z,z)}
  c.globalAlpha=1;
  // Earth, night side, turning underneath
  const sunx=1290,suny=EY-Math.sqrt(ER*ER-(sunx-EX)**2), breathe=.5-.5*Math.cos(t*w);
  c.save();c.translate(s.px*-12,0);
  glow(c,sunx,suny-6,230+70*breathe,'#ff8a46',.55);
  c.save();c.beginPath();c.arc(EX,EY,ER,0,TAU);c.clip();
  c.fillStyle=grad(c,0,EY-ER,0,900,[[0,'#10284c'],[.25,'#091a35'],[1,'#030916']]);c.fillRect(-140,560,1900,420);
  const T=tile();for(let k=-2;k<=2;k++){c.save();c.translate(EX,EY);c.rotate((k+t/s.loop)*D);c.drawImage(T,-450,-ER-10);c.restore()}
  c.globalCompositeOperation='lighter';glow(c,sunx,suny,360,'#c2562c',.4+.15*breathe);c.restore();
  // thin atmosphere: several rings, warm near the sun
  const a0=Math.atan2(suny-EY,sunx-EX);
  for(const[off,lw,col,al]of[[14,30,'#2b6fd0',.13],[7,14,'#3f8ee8',.28],[3,6,'#6cc0ff',.6],[.5,2,'#d6f2ff',.9]]){c.beginPath();c.arc(EX,EY,ER+off,-Math.PI*.82,-Math.PI*.18);c.strokeStyle=rgba(col,al);c.lineWidth=lw;c.stroke()}
  c.save();c.globalCompositeOperation='lighter';for(const[off,lw,col,half,al]of[[10,20,'#ff5a2a',420,.5],[4,9,'#ff9444',320,.7],[1,4,'#ffe2a8',210,.9]]){c.beginPath();c.arc(EX,EY,ER+off,a0-half/ER,a0+half/ER);c.strokeStyle=grad(c,sunx-half,suny-half*.33,sunx+half,suny+half*.33,[[0,rgba(col,0)],[.5,rgba(col,al)],[1,rgba(col,0)]]);c.lineWidth=lw;c.stroke()}
  const flare=.65+.35*breathe;glow(c,sunx,suny,150,'#ffd9a0',flare);glow(c,sunx,suny,45,'#ffffff',flare);
  c.translate(sunx,suny);c.rotate(a0+Math.PI/2);c.fillStyle=grad(c,-330,0,330,0,[[0,'rgba(255,190,120,0)'],[.5,rgba('#fff0d0',.8*flare)],[1,'rgba(255,190,120,0)']]);c.fillRect(-330,-1.5,660,3);c.restore();
  c.restore();

  const cx=1075+s.px*-26+7*Math.sin(t*w),cy=330+9*Math.sin(t*w*2+1),roll=t*w+.55;
  // radio: beep, beep
  c.save();c.globalCompositeOperation='lighter';
  K.emit(t,1.25,4,(i,u)=>{const r=R*1.08+u*620,al=Math.pow(1-u,1.7)*Math.min(u*9,1);
    for(const[dr,lw,k]of[[0,7,.07],[0,1.8,.5],[-17,1,.18]]){if(r+dr<R)continue;c.beginPath();c.arc(cx,cy,r+dr,0,TAU);c.strokeStyle=rgba('#8fd4ff',al*k);c.lineWidth=lw;c.stroke()}});
  const beep=Math.max(0,1-((t*1.25)%1)*3.2);glow(c,cx,cy,R*2.3,'#5fb8ff',.1+.14*beep);c.restore();

  // antennas in 3D
  const ants=[0,1,2,3].map(i=>{const phi=roll+i*TAU/4+Math.PI/4,M=frame(.68,phi),E=frame(Math.PI-.54,phi),L=i%2?510:590;
    const pts=[];for(let j=0;j<=22;j++){const u=j/22,fl=Math.sin(t*w*5+i*1.7-u*3)*u*u*3;pts.push([cx+M[0]*R+E[0]*L*u+fl*.3,cy+M[1]*R+E[1]*L*u+fl,M[2]*R+E[2]*L*u])}return{pts,M,E,phi}});
  const rods=front=>{for(const{pts}of ants)for(let j=0;j<22;j++){const p=pts[j],q=pts[j+1];if((p[2]+q[2]>0)!==front)continue;const z=K.clamp((p[2]+400)/800),wd=(8.5-j*.22)*(.75+.5*z);
      line(c,p[0],p[1],q[0],q[1],K.mix('#2a3652','#76849c',z),wd);line(c,p[0],p[1]-wd*.2,q[0],q[1]-wd*.2,K.mix('#8190ad','#f4f8ff',z),wd*.36);
      line(c,p[0],p[1]+wd*.38,q[0],q[1]+wd*.38,rgba('#6fa8e8',.5),1)}
    if(front===false)return;for(const{pts}of ants){const e=pts[22];if(e[2]>0){circle(c,e[0],e[1],3.6,'#dfe8f8')}}};
  rods(false);
  for(const{pts}of ants){const e=pts[22];if(e[2]<=0)circle(c,e[0],e[1],2.6,'#8c9ab5')}

  // the sphere: a mirror
  c.save();c.translate(cx,cy);
  c.save();c.beginPath();c.arc(0,0,R,0,TAU);c.clip();
  c.fillStyle=grad(c,-R*.5,-R,R*.25,R*.5,[[0,'#f4f8ff'],[.2,'#b4c2da'],[.46,'#566684'],[.72,'#1e2a47'],[1,'#34486c']]);c.fillRect(-R,-R,R*2,R*2);
  // reflected starfield and a soft band of the galaxy
  for(let i=0;i<40;i++){const lo=((hash(i*4.4)+t/s.loop)%1)*TAU,la=-hash(i*2.9)*1.2+.1;if(Math.cos(lo)<=0)continue;c.fillStyle=rgba('#ffffff',.6*Math.cos(lo));c.fillRect(R*Math.sin(lo)*Math.cos(la),R*Math.sin(la),1.6,1.6)}
  at(c,-12,-22,-.45+.05*Math.sin(t*w),[1,.16],()=>puff(c,0,0,R*1.15,'#b9ccee',.33));
  // reflected Earth: curved horizon, blue air, city lights sliding across
  const hz=K.lerp(18,30,.5+.5*Math.sin(t*w));
  const cap=o=>{c.beginPath();c.moveTo(-R*1.1,hz+52+o);c.bezierCurveTo(-R*.55,hz-18+o,R*.55,hz-26+o,R*1.1,hz+30+o)};
  cap(0);c.lineTo(R*1.1,R*1.1);c.lineTo(-R*1.1,R*1.1);c.closePath();c.fillStyle=grad(c,0,hz-10,0,R,[[0,'#3f74b6'],[.22,'#173761'],[.7,'#08142b'],[1,'#3c527a']]);c.fill();
  for(let i=0;i<110;i++){const k=i%11,lo=((hash(k*8.2)+t/s.loop+(hash(i*3.3)-.5)*.07)%1)*TAU,v=hash(k*3.1)*.75+(hash(i*5.7)-.5)*.14;if(Math.cos(lo)<=0)continue;
    const x=R*.97*Math.sin(lo)*(1-v*.25),y=hz+18+v*(R-hz-30)+(x/R)**2*42;c.fillStyle=rgba(i%6?'#ffb14e':'#fff0cc',.85*Math.cos(lo));c.fillRect(x,y,2.4*Math.cos(lo)+.6,1.6)}
  for(let i=0;i<9;i++){const lo=((hash(i*6.6)+t/s.loop)%1)*TAU;if(Math.cos(lo)>0)at(c,R*Math.sin(lo),hz+30+hash(i*2)*80,0,[Math.cos(lo),.22],()=>puff(c,0,0,40+hash(i)*30,'#7d9cd0',.3))}
  for(const[o,lw,col,al]of[[0,13,'#4f9ff0',.3],[-1,5,'#8fd0ff',.65],[-2,1.8,'#eaf8ff',.95]]){cap(o);c.strokeStyle=rgba(col,al);c.lineWidth=lw;c.stroke()}
  // sunrise mirrored on the lower right limb
  const sx=R*(.6+.07*Math.sin(t*w)),sy=hz+22+4*Math.cos(t*w);
  at(c,sx,sy,.34,[1,.24],()=>glow(c,0,0,110,'#ff9a50',.9));
  // limb darkening, earthshine rim, broad polished highlight
  c.fillStyle=rgrad(c,0,0,R,[[0,'rgba(5,10,28,0)'],[.7,'rgba(5,10,28,0)'],[.93,'rgba(5,10,28,.4)'],[1,'rgba(5,10,28,.15)']]);c.fillRect(-R,-R,R*2,R*2);
  c.globalCompositeOperation='lighter';
  const hx=-R*.4+9*Math.sin(t*w+1),hy=-R*.46+5*Math.cos(t*w);
  at(c,hx,hy,-.7,[1,.58],()=>{puff(c,0,0,R*.62,'#dce9ff',.55);puff(c,0,0,R*.2,'#ffffff',.95)});
  at(c,R*.28,-R*.7,.35,[1,.2],()=>puff(c,0,0,R*.36,'#cfe0ff',.45));
  c.restore();
  c.beginPath();c.arc(0,0,R-1.2,.02*Math.PI,.92*Math.PI);c.strokeStyle=rgba('#86c4ff',.75);c.lineWidth=2.4;c.stroke();
  c.beginPath();c.arc(0,0,R-1,1.02*Math.PI,1.62*Math.PI);c.strokeStyle=rgba('#f2f7ff',.8);c.lineWidth=1.6;c.stroke();
  // flange seam with its bolts, and two fine hemisphere joints
  const ring=(a,fn,n=120)=>{for(let j=0;j<n;j++){const p=frame(a,roll+j/n*TAU),q=frame(a,roll+(j+1)/n*TAU);if(p[2]+q[2]>0)fn(p,q,j)}};
  const seg=(col,lw,dx=0)=>(p,q)=>line(c,p[0]*R+dx,p[1]*R+dx,q[0]*R+dx,q[1]*R+dx,col,lw);
  ring(1.45,seg(rgba('#0d1730',.55),11));ring(1.45,seg(rgba('#b9c9e4',.62),6.5));ring(1.4,seg(rgba('#f4f8ff',.6),1.2));ring(1.5,seg(rgba('#081024',.5),1.2));
  ring(1.45,p=>{const z=.35+.65*p[2];ellipse(c,p[0]*R+.8,p[1]*R+1,3.1*z+.6,3.1*z+.6,rgba('#0a1228',.75));circle(c,p[0]*R-.4,p[1]*R-.5,2.1*z+.4,p[0]+p[1]<-.2?'#ffffff':'#9fb0ce')},36);
  ring(.34,seg(rgba('#0d1730',.22),1.1));
  c.restore();
  // antenna root fairings
  for(const{M,E}of ants){if(M[2]<.12)continue;const x=cx+M[0]*R,y=cy+M[1]*R,an=Math.atan2(E[1],E[0]),k=.45+.55*Math.max(M[2],0);
    at(c,x,y,an,1,()=>{ellipse(c,0,0,13,13*k+3,rgba('#0b1328',.55));ellipse(c,-1,-1,11,11*k+2,'#8797b6');K.poly(c,[[-3,-9],[34,-4.6],[34,4.6],[-3,9]],grad(c,0,-9,0,9,['#eef4ff','#8696b5','#33415f']));circle(c,34,0,4.8,'#c3d0e6')})}
  rods(true);
  // glints
  const glint=(x,y,r,a)=>{c.save();c.globalCompositeOperation='lighter';c.translate(x,y);glow(c,0,0,r*.5,'#ffffff',a);for(const rot of[0,Math.PI/2]){c.save();c.rotate(rot+.18);c.fillStyle=grad(c,-r,0,r,0,[[0,'rgba(255,255,255,0)'],[.5,rgba('#ffffff',a)],[1,'rgba(255,255,255,0)']]);c.fillRect(-r,-.9,r*2,1.8);c.restore()}c.restore()};
  glint(cx+hx,cy+hy,54,.75+.2*Math.sin(t*w*3));
  glint(cx+sx,cy+sy,82,.6+.4*breathe);
}});
})();
