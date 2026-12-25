// HMS Dreadnought, 1906: near side profile, bow to the right, steaming at golden hour and firing a rippling broadside.
(()=>{
const OX=330,OY=578,HOR=478,FIRE=[6.0,6.35,6.7,7.05];
// turrets, bow to stern: A, P (port wing), X, Y. x and deck height in ship coordinates, rest bearing (0 = dead ahead)
const TUR=[{x:884,y:-76,rest:0,f:0},{x:566,y:-76,rest:0,f:1},{x:292,y:-58,rest:Math.PI,f:2},{x:132,y:-47,rest:Math.PI,f:3}];
const AIM=.82;

function ship(g){
  const {grad,rgba,line,poly,circle,ellipse,rrect,hash,TAU}=K;
  const steel=(x,w)=>grad(g,x,0,x+w,0,[[0,'#b9b7ac'],[.3,'#96999a'],[.75,'#6c757c'],[1,'#4f5962']]);
  const wire=rgba('#2c2f33',.5);
  // rigging
  for(const[a,b,cx,d]of[[625,-332,1040,-86],[625,-332,394,-258],[394,-258,14,-52],[625,-300,800,-110],[394,-240,190,-50]])line(g,a,b,cx,d,wire,.9);
  // masts: far tripod legs first
  line(g,625,-238,556,-86,'#4b535a',6);line(g,394,-200,344,-60,'#4b535a',4.5);
  // main mast and boat derrick
  line(g,394,-62,394,-206,'#636b72',8);line(g,394,-206,394,-262,'#5a5f62',3);line(g,372,-232,416,-232,'#4c5055',2);
  line(g,394,-104,498,-148,'#565d63',5);line(g,394,-204,498,-148,wire,1);
  rrect(g,378,-212,32,9,3,'#7d8285');
  // superstructure
  const box=(x,y,w,h)=>{g.fillStyle=grad(g,0,y,0,y+h,['#a7a89f','#727b80']);g.fillRect(x,y,w,h);line(g,x,y,x+w,y,'#e8dcc0',1.6);for(let i=x+10;i<x+w-6;i+=17)circle(g,i,y+h*.55,2,'#3d444b')};
  box(420,-72,110,28);box(510,-104,262,30);box(712,-128,70,26);box(728,-146,44,18);
  // conning tower and compass platform
  rrect(g,782,-112,34,38,9,steel(782,34));line(g,786,-101,813,-101,'#2e343a',3);
  line(g,704,-148,790,-148,'#565e64',4);for(let x=708;x<=788;x+=10)line(g,x,-150,x,-162,'#40474d',1.2);line(g,706,-162,790,-162,'#d9d0b8',1.2);
  circle(g,748,-168,5,'#59616a');line(g,748,-168,768,-170,'#59616a',4);
  // funnels
  for(const[x,w,top]of[[660,56,-214],[462,56,-204]]){const base=-72;
    g.fillStyle=grad(g,x,0,x+w,0,[[0,'#d3c7a9'],[.16,'#b3ada0'],[.55,'#7f8486'],[1,'#454e57']]);
    g.beginPath();g.moveTo(x-1,base);g.lineTo(x+1,top);g.quadraticCurveTo(x+w/2,top-7,x+w-1,top);g.lineTo(x+w+1,base);g.fill();
    g.fillStyle=grad(g,x,0,x+w,0,['#4a4440','#17181b']);g.fillRect(x+1,top,w-2,15);ellipse(g,x+w/2,top,w/2-1,5,'#141416');
    for(const y of[top+17,top+52,top+88])line(g,x+1,y,x+w-1,y,rgba('#2c3238',.45),1.6);
    line(g,x+w*.72,top+16,x+w*.72,base,rgba('#2c3238',.5),3);line(g,x+w*.2,top+16,x+w*.2,base,rgba('#fff0cc',.35),1.4);
    line(g,x+6,top+20,x-26,base,wire,.8);line(g,x+w-6,top+20,x+w+24,base,wire,.8);
    rrect(g,x-7,base-16,w+14,16,3,'#6d757b');line(g,x-7,base-16,x+w+7,base-16,'#d8ccad',1.4);}
  // cowl ventilators
  for(const[x,y]of[[446,-72],[532,-104],[645,-104],[727,-128]]){line(g,x,y,x,y-20,'#7d8488',6);line(g,x,y-20,x+7,y-24,'#8d9294',8);circle(g,x+9,y-24,3.4,'#5a2a22')}
  // foremast: the tripod, behind (abaft) the first funnel
  g.fillStyle=grad(g,618,0,632,0,['#b4b2a6','#525b63']);g.fillRect(619,-244,12,142);
  line(g,623,-236,588,-86,'#737b81',7);line(g,621,-236,586,-86,rgba('#efe2c0',.35),1.4);
  line(g,625,-252,625,-336,'#5a5f62',3.5);line(g,594,-304,656,-304,'#4c5055',2.5);line(g,608,-279,642,-279,'#4c5055',2);
  poly(g,[[598,-254],[652,-254],[646,-232],[606,-232]],grad(g,598,0,652,0,['#bcb8aa','#596169']));
  line(g,595,-255,655,-255,'#e8dcc0',2);for(let x=609;x<645;x+=9)rrect(g,x,-249,5,5,1,'#30363c');
  rrect(g,610,-270,30,12,4,'#7f868b');line(g,612,-270,638,-270,'#e3d6b8',1.2);
  // ship's boats on the skids
  for(const[x,y,w]of[[522,-118,76],[604,-117,54],[430,-83,62]]){g.fillStyle=grad(g,0,y-12,0,y+8,['#e6dcc3','#7d735f']);g.beginPath();g.moveTo(x,y-7);g.lineTo(x+w,y-9);g.quadraticCurveTo(x+w-8,y+9,x+w*.6,y+9);g.lineTo(x+12,y+8);g.quadraticCurveTo(x+2,y+4,x,y-7);g.fill();line(g,x,y-7,x+w,y-9,'#5c432c',2.5)}
  // hull
  const hull=()=>{g.beginPath();g.moveTo(26,14);g.bezierCurveTo(12,-6,2,-26,6,-47);g.lineTo(508,-47);g.lineTo(518,-75);g.bezierCurveTo(720,-75,900,-78,1042,-86);
    g.bezierCurveTo(1037,-60,1033,-34,1036,-20);g.bezierCurveTo(1040,-9,1052,-4,1060,4);g.quadraticCurveTo(1052,14,1030,16);g.closePath()};
  hull();g.fillStyle=grad(g,0,-86,0,14,[[0,'#a4a69e'],[.35,'#858d91'],[.75,'#636e77'],[1,'#3d474f']]);g.fill();
  g.save();hull();g.clip();
  g.fillStyle=grad(g,0,0,1060,0,[[0,rgba('#ffd89a',.3)],[.25,rgba('#ffd89a',.05)],[.7,rgba('#10202c',0)],[1,rgba('#10202c',.22)]]);g.fillRect(0,-90,1070,110);
  g.fillStyle='#22282e';g.fillRect(0,-4,1070,24);
  for(let x=60;x<1020;x+=58)line(g,x,-86,x+2,-4,rgba('#2b343c',.22),1.2);
  for(let i=0;i<70;i++){const x=hash(i)*1000+20,y=-40+hash(i+3)*14;line(g,x,y,x+hash(i+7)*3,y+8+hash(i+9)*20,rgba(i%3?'#4a3a30':'#d8d2c0',.14),1.5)}
  g.restore();
  line(g,6,-48,508,-48,'#f4e2b8',2);line(g,508,-48,518,-76,'#cfc4a8',2);g.beginPath();g.moveTo(518,-76);g.bezierCurveTo(720,-76,900,-79,1042,-87);g.strokeStyle='#f4e2b8';g.lineWidth=2;g.stroke();
  for(let x=40;x<1000;x+=23){const hi=x>520;circle(g,x,hi?-59:-35,2.1,'#2a3138');if(hi&&x<940&&x%2)circle(g,x+11,-41,1.8,'#2a3138')}
  // torpedo net shelf, rolled net and the booms stowed against the side
  line(g,58,-27,962,-31,'#3b4249',2);g.setLineDash([5,2]);line(g,58,-31,962,-35,'#5d5d57',4.5);g.setLineDash([]);
  line(g,58,-35,962,-39,rgba('#e9dcb8',.4),1);
  for(let x=108;x<980;x+=58){line(g,x,-29,x-44,-10,'#454d54',3);line(g,x,-30,x-44,-11,rgba('#e9dcb8',.35),1);circle(g,x,-29,2.6,'#333a40')}
  // anchor in its hawse
  line(g,996,-66,1010,-44,'#242a30',5);line(g,1000,-40,1019,-50,'#242a30',5);circle(g,994,-69,5,'#242a30');
  // barbettes
  for(const q of TUR)rrect(g,q.x-30,q.y-9,60,12,3,grad(g,q.x-30,0,q.x+30,0,['#a9a79c','#4d565e']));
  // rails, jackstaff, ensign staff
  for(const[a,b,y]of[[14,100,-47],[176,252,-47],[932,1038,-80]]){line(g,a,y-10,b,y-11,rgba('#e5dac0',.7),.9);for(let x=a;x<=b;x+=14)line(g,x,y,x,y-10,rgba('#2c343b',.8),1)}
  line(g,1040,-86,1046,-126,'#43484d',2);line(g,14,-48,0,-124,'#43484d',2.5);
  // picket boat on the quarterdeck
  rrect(g,196,-60,46,11,5,'#8c8a7e');line(g,218,-60,218,-72,'#40474d',5);
}

K.scene('dreadnought',{loop:16,poster:7.25,draw(c,t,s){
  const {lerp,clamp,prog,step,pulse,at,line,poly,circle,ellipse,rrect,rgba,mix,grad,rgrad,hash,noise,glow,puff,TAU}=K;
  const L=s.loop,cyc=n=>t*TAU*n/L,mod=(a,m)=>((a%m)+m)%m;
  // periodic emitter: particle seeds repeat every loop
  const emit=(rate,life,fn)=>{const N=Math.round(rate*L);for(let i=Math.ceil((t-life)*rate);i<=Math.floor(t*rate);i++)fn(mod(i,N),(t-i/rate)/life,i/rate)};
  K.sky(c,s,[[0,s.sky[0]],[.3,s.sky[1]],[.53,s.sky[2]]]);
  K.sun(c,250+s.px*-4,392,32,'#ffe7b4',.95);
  for(let i=0;i<7;i++){const x=mod(hash(i+2)*2100+t/L*2100*(i<3?1:0),2100)-250;K.cloud(c,x+s.px*-8,90+hash(i*5)*250,240+hash(i*9)*300,i+3,'#ffe9bd','#8d847e',.55)}
  // consorts hull-down on the horizon
  for(const[x,k,o]of[[120,.8,0],[545,.52,2],[1545,.66,4]])at(c,x+s.px*-6+8*Math.sin(cyc(1)+o),HOR,0,k,()=>{const col=rgba('#566571',.75);
    for(let j=0;j<22;j++){const u=((j+t*22/L)%22)/22;puff(c,14-u*150,-34-u*30+noise(j)*3,7+u*22,'#746a66',.3*(1-u)*clamp(u*9))}
    poly(c,[[-78,0],[-74,-9],[10,-11],[14,-15],[86,-16],[82,0]],col);c.fillStyle=col;c.fillRect(-22,-34,11,24);c.fillRect(12,-36,11,24);c.fillRect(32,-24,18,10);line(c,0,-12,0,-60,col,3);line(c,-48,-9,-48,-40,col,2);c.fillRect(-7,-48,14,5)});
  // sea
  c.fillStyle=grad(c,0,HOR,0,900,[[0,'#c9bc94'],[.08,'#8f9a8c'],[.35,'#4f6a70'],[1,'#1c3844']]);c.fillRect(-100,HOR,1800,480);
  for(let i=0;i<230;i++){const d=hash(i*2.3),y=HOR+3+400*d*d,k=.15+d,x=mod(hash(i*5.1)*1900-(d>.3?t*1900/L:0),1900)-150,near=Math.exp(-Math.pow((x-250)/(110+300*d),2)),w=(14+80*hash(i*3.3))*k;
    c.globalAlpha=(.1+.7*near)*(.55+.45*Math.sin(cyc(3+i%4)+i*2));c.fillStyle=i%4||near>.3?'#ffe2a4':'#14303c';c.fillRect(x-w/2,y,w,1+2.6*k)}
  c.globalAlpha=1;
  // shell splashes, far off
  for(let i=0;i<8;i++){const t0=8.5+FIRE[i>>1]-6+(i%2)*.16,u=prog(t,t0,t0+2.6);if(u<=0||u>=1)continue;
    const x=1150+i*60+hash(i)*44+s.px*-6,h=(100+hash(i*3)*80)*Math.sin(Math.PI*Math.pow(u,.55)),a=1-u*u;
    c.globalAlpha=a;c.fillStyle=grad(c,0,HOR-h,0,HOR+4,[rgba('#fff6e0',.2),rgba('#fff6e0',.95)]);c.beginPath();c.moveTo(x-10,HOR+5);c.quadraticCurveTo(x-3,HOR-h*.5,x-5,HOR-h);c.quadraticCurveTo(x,HOR-h-9,x+6,HOR-h);c.quadraticCurveTo(x+3,HOR-h*.5,x+12,HOR+5);c.fill();
    for(let j=0;j<4;j++)puff(c,x+noise(i*7+j)*12,HOR-h*(.45+j*.18),8+u*16,'#f6ead0',.6*a);ellipse(c,x,HOR+4,18+u*30,3+u*3,rgba('#fff6e0',.6));c.globalAlpha=1}

  const heave=2.5*Math.sin(cyc(3)),roll=.0035*Math.sin(cyc(3)+1.3)-FIRE.reduce((a,f)=>a+(t>f?.0022*Math.exp(-(t-f)*2.2)*Math.sin((t-f)*7):0),0);
  const sx=s.px*-18,X=OX+sx,Y=OY+heave;
  const q=K.q,spr=K.sprite('dreadnought-ship@'+q,Math.ceil(1100*q),Math.ceil(380*q),g=>{g.scale(q,q);g.translate(20,350);ship(g)});
  // reflection, broken by the swell
  for(let i=0;i<14;i++){const h=7,sy=350-(i+.3)*h*1.7,y=OY+9+i*h;c.globalAlpha=.34*(1-i/15);
    c.save();c.translate(X-20+Math.sin(cyc(9)+i*1.1)*(1+i*.45),y);c.scale(1,-1);c.drawImage(spr,0,sy*q,spr.width,h*1.7*q,0,-h,1100,h+1);c.restore()}
  c.globalAlpha=1;
  // coal smoke, streaming aft
  for(const[fx,fy,off]of[[490,-210,37],[688,-220,0]]){emit(9,7,(k,u,born)=>{const h=hash(k+off),h2=hash(k*3+off);
    const x=X+fx-u*(560+h*220)-u*u*240+noise(u*7+h*40)*20*u,y=Y+fy-8-Math.sqrt(u)*(72+h2*50)+noise(u*6+h*9)*24*u;
    puff(c,x,y,19+u*(92+h*40),mix('#2c2624','#77695e',Math.round(u*6)/6),.78*Math.pow(1-u,1.25)*clamp(u*14+.35));
    if(u<.5&&k%3===0)puff(c,x+8,y-10-u*30,12+u*42,'#c7a57c',.28*(1-u*2)*clamp(u*10))})}

  at(c,X+520,Y,roll,1,()=>{c.translate(-520,0);
    c.drawImage(spr,-20,-350,1100,380);
    // flags, stiff in the wind of her passage
    const flag=(x,y,w,h,ph,white)=>{const n=8;for(let i=0;i<n;i++){const u=i/n,dy=Math.sin(cyc(20)-u*5+ph)*u*4,xx=x-w*u-w/n;c.fillStyle='#efe7d2';c.fillRect(xx,y+dy,w/n+.7,h);
      c.fillStyle='#a8332b';c.fillRect(xx,y+dy+h*.42,w/n+.7,h*.16);if(white&&i===3)c.fillRect(xx+w/n*.3,y+dy,w/n*.5,h);if(white&&i<3){c.fillStyle='#27406e';c.fillRect(xx,y+dy,w/n+.7,h*.42);c.fillStyle='#a8332b';c.fillRect(xx,y+dy+h*.17,w/n+.7,h*.09);if(i===1)c.fillRect(xx,y+dy,w/n*.5,h*.42)}
      c.fillStyle=rgba('#1a1e2a',.18*(.5+.5*Math.cos(cyc(20)-u*5+ph)));c.fillRect(xx,y+dy,w/n+.7,h)}};
    flag(2,-122,46,28,0,true);flag(625,-334,40,14,2,false);
    // turrets
    TUR.forEach((u,i)=>{const fi=FIRE[u.f],tr=step(t,2+i*.2,5.2+i*.2)*(1-step(t,10.2+i*.2,13.8+i*.2)),b=lerp(u.rest,AIM,tr),cs=Math.cos(b),sn=Math.sin(b);
      const el=.02+.2*step(t,4.6,5.8)*(1-step(t,8.6,10)),rec=t>fi?Math.exp(-(t-fi)*3)*clamp((t-fi)*30):0;
      const w=Math.abs(cs)*76+sn*60,x=u.x,y=u.y-8,len=92-rec*24;
      for(const[dy,dx,col]of[[-18,-7*sn,'#5b646c'],[-12,3*sn,'#868d91']]){const x0=x+cs*w*.3+dx,y0=y+dy,x1=x0+cs*(len*Math.cos(el)+w*.18),y1=y0-Math.sin(el)*len-sn*9;
        const nx=(x1-x0),ny=(y1-y0);line(c,x0,y0,x0+nx*.55,y0+ny*.55,col,8);line(c,x0+nx*.5,y0+ny*.5,x1,y1,col,6);line(c,x0,y0-2.5,x1,y1-2,rgba('#f8e6bc',.55),1.2);circle(c,x1,y1,3.2,'#2b3137')}
      const f=cs*w*.08;
      c.fillStyle=grad(c,x-w/2,0,x+w/2,0,[[0,'#bdb9aa'],[.4,'#939799'],[1,'#566069']]);c.beginPath();c.moveTo(x-w/2,y+2);c.lineTo(x-w/2+3-Math.min(f,0),y-23);c.quadraticCurveTo(x,y-29,x+w/2-4-Math.max(f,0)*2,y-23);c.lineTo(x+w/2,y-8);c.lineTo(x+w/2-2,y+2);c.closePath();c.fill();
      line(c,x-w/2+4,y-23,x+w/2-6-Math.max(f,0)*2,y-24,'#f0dfb6',1.8);line(c,x-w/2+1,y-3,x+w/2-2,y-3,rgba('#2c343b',.5),1.4);
      rrect(c,x-w*.22,y-31,11,6,2,'#69727a');for(const k of[-.3,.12]){line(c,x+w*k,y-27,x+w*k,y-33,'#444c54',4);line(c,x+w*k,y-33,x+w*k+(cs>=0?19:-19),y-35,'#3d454d',2.2)}
    });
  });
  // water closing over the waterline, bow wave and wake
  const wl=x=>OY+3+2.2*Math.sin(x*.035+cyc(16))+1.6*Math.sin(x*.012+cyc(7));
  c.beginPath();c.moveTo(X-60,wl(X-60));for(let x=X-60;x<=X+1090;x+=10)c.lineTo(x,wl(x));c.lineTo(X+1090,OY+22);c.lineTo(X-60,OY+22);c.closePath();c.fillStyle=grad(c,0,OY,0,OY+22,[rgba('#38545c',.95),rgba('#33505a',0)]);c.fill();
  // wake: long foam streaks running aft
  for(let i=0;i<120;i++){const u=mod(hash(i*4.7)+t*(1+(i%2))/L,1),x=X+120-u*640+hash(i)*60,y=OY+3+hash(i*9)*(5+u*34)+Math.sin(cyc(8)+i)*1.5,w=10+u*55*hash(i*2);
    c.globalAlpha=.6*Math.sin(Math.PI*clamp(u*.96+.02))*(1-u*.6);ellipse(c,x-w/2,y,w/2,1.2+2*(1-u),'#fff0cf')}
  for(let i=0;i<110;i++){const u=mod(hash(i*8.3)+t*5/L,1),x=X+1052-u*930+hash(i)*30,y=OY+4+hash(i*5)*6+u*14*hash(i+2);c.globalAlpha=.55*(1-u*.8)*clamp(u*20);ellipse(c,x,y,7+16*hash(i*6),1.6,'#fdf3da')}
  c.globalAlpha=1;
  // bow wave curling off the ram
  const bw=Math.sin(cyc(12))*2;c.fillStyle=grad(c,0,OY-34,0,OY+14,['#fff8e6',rgba('#b9d0cc',.75)]);
  c.beginPath();c.moveTo(X+1062,OY+9);c.bezierCurveTo(X+1052,OY-18,X+1036,OY-32-bw,X+1010,OY-22-bw);c.bezierCurveTo(X+985,OY-10,X+950,OY-2+bw,X+880,OY+5);c.bezierCurveTo(X+930,OY+9,X+1000,OY+16,X+1062,OY+9);c.fill();
  emit(56,.9,(k,u)=>{const h=hash(k),h2=hash(k*7);const x=X+1040-u*(40+h*110)+h2*22,y=OY-10-(h*60+10)*u+100*u*u;if(y<OY+10)circle(c,x,y,1+2.4*h2*(1-u),rgba('#fff8e8',.85*(1-u)))});
  for(let i=0;i<9;i++)puff(c,X+1040-i*17,OY-12+i*2+Math.sin(cyc(15)+i*2)*3,20-i,'#fff6e2',.55);
  // gunfire: flash, blast on the water, then the cordite cloud rolling aft
  TUR.forEach((u,i)=>{const d=t-FIRE[u.f];if(d<0||d>7)return;const cs=Math.cos(AIM),mx=X+u.x+cs*135,my=Y+u.y-42;
    for(let j=0;j<11;j++){const h=hash(i*31+j),h2=hash(i*17+j*3),gr=K.out(clamp(d/1.1)),x=mx+gr*(20+h*130)-d*d*5-d*14*h2,y=my+(h2-.6)*70*gr-d*(3+h*7);
      puff(c,x,y,18+gr*(30+h*36)+d*8,j%3?'#9a7c5c':'#dbc296',.68*Math.pow(clamp(1-d/(5+h*2)),1.4)*clamp(d*10))}
    if(d<.6){const k=1-d/.6,k2=k*k;glow(c,mx+30,my,190*(.6+d),'#ff9b3a',.75*k2);
      K.flame(c,mx,my,190*Math.min(1,d*14+.3)*k,66*k,t+i,-.24,'#fffbe6','#ff8a26');K.flame(c,mx,my,90*k,30*k,t+i*3,-.95,'#fff2c8','#ff7a20');K.flame(c,mx,my,75*k,26*k,t+i*5,.45,'#fff2c8','#ff7a20');
      glow(c,mx+12,my-3,54,'#fffbe0',k);for(let j=0;j<14;j++){const a=-.3+(hash(j+i*9)-.5)*1.5,r=30+d*420*(.4+hash(j*5));circle(c,mx+Math.cos(a)*r,my+Math.sin(a)*r+d*d*140,1.8*k,rgba('#ffd27a',k))}
      glow(c,mx-20,OY+34,120,'#ffa04a',.55*k2);ellipse(c,mx,OY+26,150*(.3+d*1.6),9,rgba('#ffdca0',.35*k2))}
  });
  // foreground swell, and a few gulls
  for(let j=0;j<2;j++){const y=812+j*46,dx=s.px*-(24+j*14);c.beginPath();c.moveTo(-100,960);for(let x=-100;x<=1700;x+=20)c.lineTo(x,y+9*Math.sin((x-dx)*TAU/(380+j*90)+cyc(4+j*2))+4*Math.sin((x-dx)*.043+cyc(9)));c.lineTo(1700,960);c.closePath();c.fillStyle=grad(c,0,y-12,0,y+90,[j?'#24424c':'#335560','#10262f']);c.fill()}
  for(let i=0;i<5;i++){const x=1330+i*46+40*Math.sin(cyc(1)+i*2),y=250+hash(i)*90+16*Math.sin(cyc(2)+i),f=Math.sin(cyc(24+i))*5;c.beginPath();c.moveTo(x-9,y-f);c.quadraticCurveTo(x-4,y-3,x,y+1);c.quadraticCurveTo(x+4,y-3,x+9,y-f);c.strokeStyle=rgba('#3a3f46',.8);c.lineWidth=1.8;c.stroke()}
}});
})();
