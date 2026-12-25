// LNER A4 No. 4468 Mallard, 1938, at full speed through English countryside.
K.scene('mallard',{loop:12,poster:4.2,draw(c,t,s){
  const {TAU,hash,rgba,grad,rgrad,at,poly,line,circle,ellipse,rrect,puff,emit,glow}=K;
  const L=s.loop,M=46,F=1392,R=590;
  const X=d=>F-d*M,Y=h=>R-h*M;
  const wob=(n,a,p=0)=>a*Math.sin(TAU*n*t/L+p);
  // ---- sky
  K.sky(c,s); K.sun(c,1330+s.px*-4,150,30,'#fff6d8',.95);
  for(let i=0;i<7;i++){const w=260+hash(i)*300,x=-60+i*270+hash(i+3)*90+wob(1,26,i);
    K.cloud(c,x+s.px*-8,62+hash(i+9)*130,w,i+2,'#fffaec','#9fb6c8',.85)}
  // scrolling periodic layer: content repeats every P, moves n periods a loop
  const scroll=(key,P,n,y0,y1,fn,px)=>{const off=(t/L*n*P)%P;const draw=g=>{for(let x=-P*2;x<=P*3;x+=P)if(x<1800&&x+P>-200){g.save();g.translate(x,0);fn(g);g.restore()}};
    const q=K.q,h=y1-y0,im=K.sprite(key+q,Math.ceil(1800*q),Math.ceil(h*q),g=>{g.scale(q,q);g.translate(100,-y0);draw(g)});
    for(const k of[0,1800]){const x=-off+px+k-100;if(x<1700&&x+1800>-100)c.drawImage(im,x,y0,1800,h)}};
  const wave=(x,P,a,b,d)=>a*Math.sin(TAU*x/P*1+d)+b*Math.sin(TAU*x/P*3+d*2.3)+b*.45*Math.sin(TAU*x/P*7+d*4);
  const hill=(g,P,y,a,b,d,fill)=>{g.beginPath();g.moveTo(-2,960);for(let x=-2;x<=P+2;x+=6)g.lineTo(x,y+wave(x,P,a,b,d));g.lineTo(P+2,960);g.closePath();g.fillStyle=fill;g.fill()};
  const tree=(g,x,y,r,dk,lt)=>{line(g,x,y,x,y-r*.8,'#4a3d2c',r*.18);for(let i=0;i<9;i++){const bx=x+(hash(x+i)-.5)*r*1.5,by=y-r*1.15+(hash(x*2+i)-.5)*r*.9,br=r*(.42+.25*hash(i+x*3));circle(g,bx,by,br,rgrad(g,bx+br*.35,by-br*.45,br*1.5,[[0,lt],[1,dk]]))}};
  // far blue downs
  scroll('mal-far',900,1,370,620,g=>{hill(g,900,416,26,9,1,grad(g,0,385,0,520,['#88a9b4','#c3cfb4']));hill(g,900,455,18,8,4,grad(g,0,435,0,540,['#779a92','#aebf93']))},s.px*-5);
  // patchwork fields, hedgerows, church
  scroll('mal-mid',1800,1,340,620,g=>{const P=1800,top=x=>478+wave(x,P,22,10,2);
    hill(g,P,478,22,10,2,grad(g,0,450,0,600,['#a9b665','#6f8a45']));
    g.save();g.beginPath();g.moveTo(0,960);for(let x=0;x<=P;x+=6)g.lineTo(x,top(x));g.lineTo(P,960);g.clip();
    const cols=['#c9bd6a','#8fa752','#d8b968','#7d9a4c','#b2b45c','#99a84e'];
    for(let i=0;i<20;i++){const x=i*90;poly(g,[[x,430],[x+90,430],[x+90-70,600],[x-70,600]],rgba(cols[i%6],.85));if(i%3==0)for(let k=1;k<9;k++)line(g,x+k*10,440,x+k*10-66,600,rgba('#8c7a3a',.22),1.5);
      for(let k=0;k<22;k++){const u=k/22;circle(g,x-70*u+(hash(i*30+k)-.5)*5,430+170*u,3+3*hash(i+k*7),'#4c6136')}}
    g.restore();
    for(let i=0;i<34;i++){const x=40+hash(i*5.3)*1720;tree(g,x,top(x)+6+hash(i)*46,8+hash(i*2)*10,'#3d5a34','#8ba64f')}
    // village church
    const cx=1180,cy=top(1180)+16;
    for(const[dx,w,h]of[[-80,34,18],[44,30,16],[82,40,20]]){rrect(g,cx+dx,cy-h,w,h,1,'#d9c9a4');poly(g,[[cx+dx-4,cy-h],[cx+dx+w/2,cy-h-15],[cx+dx+w+4,cy-h]],'#a0573f')}
    rrect(g,cx-34,cy-26,48,26,1,'#cbbb98');poly(g,[[cx-38,cy-26],[cx-10,cy-44],[cx+18,cy-26]],'#6d5a55');
    rrect(g,cx+8,cy-56,20,56,1,grad(g,cx+8,0,cx+28,0,['#b7a686','#e6d8b4']));poly(g,[[cx+8,cy-56],[cx+18,cy-108],[cx+28,cy-56]],'#7c7470');line(g,cx+18,cy-108,cx+18,cy-116,'#4a4440',1.5);rrect(g,cx+15,cy-46,6,9,3,'#4a3c38');
    for(const x of[-58,-8,108])tree(g,cx+x,cy+5,13,'#34502f','#7f9c48')},s.px*-9);
  // near meadow with hedge and sheep
  scroll('mal-near',1800,2,460,620,g=>{const P=1800;hill(g,P,540,10,5,5,grad(g,0,525,0,640,['#96ab52','#5d7a38']));
    for(let i=0;i<150;i++){const x=hash(i*2.7)*P,y=556+wave(x,P,10,5,5)+hash(i)*4;circle(g,x,y,5+6*hash(i*4),i%3?'#4a6331':'#5b753a')}
    for(let i=0;i<9;i++){const x=80+hash(i*9)*1640,y=548+wave(x,P,10,5,5)+hash(i*3)*6,d=i%2?1:-1;line(g,x-5,y,x-5,y+7,'#3a3128',2);line(g,x+5,y,x+5,y+7,'#3a3128',2);ellipse(g,x,y-2,10,7,'#f1ead6');circle(g,x+d*10,y-4,3.8,'#3a3128')}
    for(const x of[180,720,790,1500])tree(g,x,566+wave(x,P,10,5,5),34,'#2f4a2a','#84a246')},s.px*-14);
  // telegraph poles and wires, whipping past behind the train
  {const gap=900,v=gap*16/L,off=(t*v)%gap;
    for(let k=0;k<4;k++){const y=258+k*17;c.beginPath();for(let x=-off-gap;x<1800;x+=gap){c.moveTo(x,y);c.quadraticCurveTo(x+gap/2,y+34,x+gap,y)}c.strokeStyle=rgba('#2e3a42',.55);c.lineWidth=1.3;c.stroke()}
    for(let x=-off-gap;x<2600;x+=gap){const px=x+gap; if(px>1760||px<-160)continue;
      for(const[dx,a]of[[64,.1],[40,.16],[18,.26]]){c.fillStyle=rgba('#4a3b2c',a);c.fillRect(px+dx-6,246,12,380)}
      c.fillStyle=grad(c,px-7,0,px+7,0,['#5a4632','#a58660']);c.fillRect(px-7,242,14,390);
      for(let k=0;k<4;k++){const y=258+k*17;line(c,px-30,y+4,px+30,y+4,'#4d3c2b',5);for(const d of[-26,-12,12,26])circle(c,px+d,y,2.8,'#dfe9e4')}}}
  // ---- embankment and track
  c.fillStyle=grad(c,0,R-6,0,900,[[0,'#8b7a62'],[.07,'#6e604c'],[.12,'#687f3a'],[.45,'#4d642e'],[1,'#2e3f20']]);c.fillRect(-100,R-4,1800,380);
  {const off=(t*2700)%30;for(let x=-100-off;x<1700;x+=30)rrect(c,x,R+5,15,9,2,'#463a2d')}
  for(let i=0;i<120;i++){const x=((hash(i*3)*1800-t*(1800*12/L))%1800+1800)%1800-100,y=R+18+hash(i)*14;c.fillStyle=rgba(i%2?'#cbbb98':'#3c3226',.6);c.fillRect(x,y,8+hash(i*5)*18,2)}
  line(c,-100,R+3,1700,R+3,'#57504a',7);line(c,-100,R+.5,1700,R+.5,'#e6e2d2',1.6);
  // shadow under the train
  c.fillStyle=grad(c,0,R,0,R+16,[rgba('#141008',.55),rgba('#141008',0)]);c.fillRect(-100,R+3,F+100,14);

  // ---- wheels
  const spin=n=>TAU*n*t/L;
  function wheel(d,r,revs,spokes,bal){const x=X(d),y=Y(r),rr=r*M,a=spin(revs);
    circle(c,x,y,rr,'#1d1a1b');circle(c,x,y,rr-2,grad(c,x,y-rr,x,y+rr,['#f2efe6','#8d8a88','#4c494a']));circle(c,x,y,rr-5,'#4a1210');
    at(c,x,y,a,1,()=>{for(let i=0;i<spokes;i++){const q=i*TAU/spokes;line(c,0,0,Math.cos(q)*(rr-7),Math.sin(q)*(rr-7),'#c42a22',Math.max(2.2,rr*.075))}
      if(bal){c.beginPath();c.arc(0,0,rr-7,Math.PI*.65,Math.PI*1.35);c.closePath();c.fillStyle='#a31e1a';c.fill()}
      c.beginPath();c.arc(0,0,rr-7,0,TAU);c.strokeStyle='#cf342a';c.lineWidth=4;c.stroke();circle(c,0,0,rr*.24,'#b9261f');circle(c,0,0,rr*.1,'#d9d4c8')});
    c.beginPath();c.arc(x,y,rr-3,-2.6,-.9);c.strokeStyle=rgba('#ffffff',.55);c.lineWidth=1.6;c.stroke()}
  const bob=wob(36,.9)+wob(17,.6);

  // ---- coaches and tender
  function bogie(d){rrect(c,X(d+1.5),Y(.95),3*M,.35*M,4,'#201c1b');for(const k of[-.95,.95])wheel(d+k,.5,60,8);rrect(c,X(d+.55),Y(.72),1.1*M,.24*M,4,'#35302e')}
  function coach(d0,d1,top,mid,low,trim){c.save();c.translate(0,bob*.7);
    const x0=X(d1),w=(d1-d0)*M;
    rrect(c,x0,Y(3.95),w,.6*M,14,grad(c,0,Y(3.95),0,Y(3.4),['#e3e6e4','#7d858a']));
    rrect(c,x0,Y(3.6),w,2.45*M,6,grad(c,0,Y(3.6),0,Y(1.15),[top,mid,low]));
    for(let x=x0+26;x<x0+w-50;x+=62){rrect(c,x,Y(3.2),46,34,7,trim);rrect(c,x+3,Y(3.2)+3,40,28,5,grad(c,x,Y(3.2),x+40,Y(2.4),['#dcebea','#6d8795','#31414f']));line(c,x+7,Y(3.2)+12,x+40,Y(3.2)+12,rgba('#1c2630',.45),2)}
    for(const h of[3.34,2.28,1.3])line(c,x0+3,Y(h),x0+w-3,Y(h),rgba(trim,.9),1.6);
    rrect(c,x0+10,Y(1.2),w-20,.25*M,3,'#26221f');c.restore();
    bogie(d0+2.2);bogie(d1-2.2)}
  coach(29.95,46,'#86b4d8','#4c7fb0','#24517f','#dfe6e8');
  coach(22.75,29.7,'#c98d4e','#9a5c2c','#633618','#f0d49a');
  for(const[a,b]of[[22.3,22.8],[29.7,29.98]])rrect(c,X(b),Y(3.55),(b-a)*M+1,2.3*M,3,'#1c1a1c');

  // tender
  c.save();c.translate(0,bob*.8);
  const blueG=grad(c,0,Y(3.95),0,Y(1.2),[[0,'#bfe0f2'],[.07,'#5c9fd4'],[.2,'#2367a8'],[.55,'#144b8c'],[.85,'#0d3568'],[1,'#0a2850']]);
  // coal
  c.beginPath();c.moveTo(X(19.6),Y(3.6));for(let i=0;i<=22;i++){const d=19.6-i*.2;c.lineTo(X(d),Y(3.72+Math.sin(i/22*Math.PI)*.22+hash(i*3)*.14))}c.lineTo(X(15.2),Y(3.6));c.fillStyle='#17161a';c.fill();
  c.beginPath();c.moveTo(X(22.25),Y(1.25));c.lineTo(X(22.25),Y(3.62));c.quadraticCurveTo(X(22.2),Y(3.82),X(21.8),Y(3.82));c.lineTo(X(20.2),Y(3.82));c.bezierCurveTo(X(19.5),Y(3.82),X(19.3),Y(3.64),X(18.6),Y(3.64));c.lineTo(X(15.9),Y(3.64));c.bezierCurveTo(X(15.4),Y(3.66),X(15.3),Y(3.92),X(14.7),Y(3.9));c.lineTo(X(14.65),Y(1.25));c.closePath();c.fillStyle=blueG;c.fill();
  c.strokeStyle=rgba('#d8efff',.55);c.lineWidth=1.4;c.stroke();
  line(c,X(22.15),Y(1.42),X(14.75),Y(1.42),'#0a0f1c',7);line(c,X(22.15),Y(1.54),X(14.75),Y(1.54),'#eef2f0',1.6);line(c,X(22.15),Y(1.6),X(14.75),Y(1.6),'#b8362c',1.2);
  circle(c,X(21.6),Y(3.05),11,'#c9ced2');circle(c,X(21.6),Y(3.05),8,'#1d3346');circle(c,X(21.6)+2,Y(3.05)-2,3,'#8fb8d0');
  c.font='600 34px "Gill Sans","Gill Sans MT",sans-serif';c.textAlign='center';c.textBaseline='middle';
  [...'LNER'].forEach((ch,i)=>{const x=X(20.1)+i*52;c.fillStyle='#061228';c.fillText(ch,x+1.5,Y(2.45)+1.5);c.fillStyle='#e8edf0';c.fillText(ch,x,Y(2.45))});
  rrect(c,X(22.1),Y(1.28),7.3*M,.3*M,3,'#1d1a1c');
  c.restore();
  for(const d of[15.75,17.4,19.05,20.7]){wheel(d,.635,48,10);rrect(c,X(d)-15,Y(.82),30,20,5,'#262223');line(c,X(d)-28,Y(.98),X(d)+28,Y(.98),'#3a3435',4)}

  // ---- engine: frames and small wheels
  rrect(c,X(13.9),Y(1.9),9.6*M,1.15*M,6,'#151216');
  for(const d of[2.05,3.95]){wheel(d,.48,63,10)}
  rrect(c,X(4.2),Y(.68),2.4*M,.22*M,4,'#2a2526');
  wheel(13.05,.56,54,12);
  const drivers=[5.75,7.95,10.15];for(const d of drivers)wheel(d,1.015,30,20,true);

  // ---- casing
  c.save();c.translate(0,bob);
  const P=(d,h)=>[X(d),Y(h)];
  const body=()=>{c.beginPath();c.moveTo(...P(.5,1.5));c.bezierCurveTo(...P(.75,2.35),...P(2.1,3.82),...P(4.5,3.93));
    c.lineTo(...P(14.1,3.95));c.quadraticCurveTo(...P(14.5,3.93),...P(14.5,3.55));c.lineTo(...P(14.5,1.22));c.lineTo(...P(12.5,1.22));
    c.bezierCurveTo(...P(11.8,1.25),...P(11.8,1.68),...P(10.7,1.68));c.lineTo(...P(6.2,1.68));c.bezierCurveTo(...P(4.6,1.68),...P(3.6,1.14),...P(1.8,1.16));c.quadraticCurveTo(...P(.75,1.17),...P(.5,1.5));c.closePath()};
  body();c.fillStyle=blueG;c.fill();
  c.save();body();c.clip();
    // long boiler highlight and reflected ground light
    c.fillStyle=grad(c,0,Y(3.75),0,Y(2.9),[rgba('#cdeaff',0),rgba('#cdeaff',.42),rgba('#cdeaff',0)]);c.fillRect(X(14.5),Y(3.75),14*M,.85*M);
    c.fillStyle=grad(c,0,Y(2.1),0,Y(1.6),[rgba('#9fbf78',0),rgba('#b9c98a',.3)]);c.fillRect(X(14.5),Y(2.1),14*M,.9*M);
    c.fillStyle=rgrad(c,X(2.2),Y(2.9),120,[rgba('#e6f6ff',.55),rgba('#e6f6ff',0)]);c.fillRect(X(5),Y(4),5*M,3*M);
  c.restore();
  body();c.strokeStyle=rgba('#d8efff',.6);c.lineWidth=1.3;c.stroke();
  // valance edge: black with white and red lining
  const edge=(o,col,w)=>{c.beginPath();c.moveTo(...P(14.45,1.22+o));c.lineTo(...P(12.5,1.22+o));c.bezierCurveTo(...P(11.8,1.25+o),...P(11.8,1.68+o),...P(10.7,1.68+o));c.lineTo(...P(6.2,1.68+o));c.bezierCurveTo(...P(4.6,1.68+o),...P(3.6,1.14+o),...P(1.8,1.16+o));c.quadraticCurveTo(...P(.85,1.17+o),...P(.62,1.5+o));c.strokeStyle=col;c.lineWidth=w;c.stroke()};
  edge(.07,'#090d18',7);edge(.18,'#f2f3ee',1.7);edge(.23,'#c23a2e',1.3);
  // panel joints
  for(const d of[4.6,6.7,8.8,10.9])line(c,...P(d,3.88),...P(d,1.95),rgba('#061a36',.35),1.2);
  // chimney (double) sunk into the nose, whistle, safety valves
  c.beginPath();c.moveTo(...P(2.55,3.62));c.bezierCurveTo(...P(2.65,4.05),...P(2.9,4.1),...P(3.2,4.1));c.lineTo(...P(3.85,4.1));c.lineTo(...P(3.95,3.9));c.closePath();c.fillStyle=grad(c,0,Y(4.1),0,Y(3.65),['#5d6f86','#0d1420']);c.fill();
  line(c,...P(2.85,4.1),...P(3.85,4.1),'#aebdce',2);
  line(c,...P(4.55,3.92),...P(4.55,4.18),'#d6b25a',5);circle(c,...P(4.55,4.2),3.6,'#f0d27a');
  rrect(c,X(9.6),Y(4.04),.55*M,.12*M,3,'#aeb6bc');
  // streamlined cab windows
  const win=pts=>{poly(c,pts.map(p=>P(...p)),grad(c,X(13.6),Y(3.6),X(13),Y(2.7),['#e3f3f6','#54788e','#16242f']),'#d9dee2',2.4)};
  win([[12.15,3.5],[12.75,3.52],[12.75,2.82],[11.75,2.82]]);win([[12.92,3.52],[13.6,3.52],[13.6,2.82],[12.92,2.82]]);win([[13.75,3.52],[14.25,3.5],[14.25,2.82],[13.75,2.82]]);
  circle(c,...P(13.25,3.05),6,'#c9946d');ellipse(c,X(13.25),Y(3.18),8,4,'#1b2130');
  line(c,...P(14.38,2.75),...P(14.38,1.4),'#c9ced2',2.5);
  // number and nameplate
  c.font='600 25px "Gill Sans","Gill Sans MT",sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillStyle='#061228';c.fillText('4468',X(13.05)+1.5,Y(2.15)+1.5);c.fillStyle='#eef2f2';c.fillText('4468',X(13.05),Y(2.15));
  rrect(c,X(7.95)-62,Y(2.66)-10,124,20,4,'#c9ced0');rrect(c,X(7.95)-59,Y(2.66)-7.5,118,15,2,'#101a2c');c.font='600 14px "Gill Sans","Gill Sans MT",sans-serif';c.fillStyle='#f2efe2';c.fillText('M A L L A R D',X(7.95),Y(2.66)+1);
  // buffer beam, buffers, lamp
  poly(c,[P(.45,1.42),P(1.5,1.42),P(1.5,.92),P(.5,.92)],grad(c,0,Y(1.42),0,Y(.92),['#d8382c','#8a1c18']));
  line(c,...P(.5,1.15),...P(.14,1.15),'#8c9096',8);rrect(c,X(.14)-3,Y(1.15)-17,8,34,4,grad(c,0,Y(1.5),0,Y(.8),['#f1f1ea','#55585e']));
  poly(c,[P(1.45,.92),P(.75,.92),P(.55,.35),P(.95,.35)],'#201c1e');
  glow(c,...P(.55,1.72),26,'#ffe7b0',.6);rrect(c,X(.62)-5,Y(1.85),12,14,3,'#e9e4d0');
  c.restore();

  // ---- motion: coupling rod, connecting rod, crosshead, valve gear
  {const a=spin(30),rc=.34*M,pin=drivers.map(d=>[X(d)+rc*Math.cos(a),Y(1.015)+rc*Math.sin(a)]);
    const rod=(x0,y0,x1,y1,w)=>{line(c,x0,y0,x1,y1,'#201d22',w+3);line(c,x0,y0,x1,y1,'#b9bdc2',w);line(c,x0,y0-w*.22,x1,y1-w*.22,'#f4f6f4',w*.25)};
    const hy=Y(1.02),len=3.05*M,dy=pin[1][1]-hy,hx=pin[1][0]+Math.sqrt(len*len-dy*dy);
    // cylinder and slide bars
    line(c,X(5.45),hy-10,X(4.4),hy-10,'#9ea3aa',4);line(c,X(5.45),hy+10,X(4.4),hy+10,'#9ea3aa',4);
    line(c,hx,hy,X(4.4),hy,'#e1e4e4',5);
    rrect(c,X(4.45),Y(1.45),1.15*M,.8*M,9,grad(c,0,Y(1.45),0,Y(.65),['#5d6674','#171a22']));line(c,X(4.4),Y(1.45)+5,X(3.4),Y(1.45)+5,rgba('#e8eef2',.6),2);
    rod(pin[0][0],pin[0][1],pin[2][0],pin[2][1],8);
    // eccentric, expansion link, radius rod
    const ex=pin[1][0]+13*Math.cos(a-1.7),ey=pin[1][1]+13*Math.sin(a-1.7),lx=X(6.45)+7*Math.cos(a-1.7),ly=Y(1.55);
    rod(pin[1][0],pin[1][1],ex,ey,5);rod(ex,ey,lx,ly+12,4);rod(X(6.45)-2,Y(1.85),lx,ly+12,5);rod(X(6.45),ly,hx+4,Y(1.62),3.5);rod(hx+4,Y(1.64),hx,hy+14,3.5);
    rod(pin[1][0],pin[1][1],hx,hy,9);
    rrect(c,hx-9,hy-12,18,24,4,'#c6cace');circle(c,hx,hy,4,'#4a4d55');
    for(const p of pin){circle(c,p[0],p[1],8,'#d7dadb');circle(c,p[0],p[1],3.5,'#55505a')}}

  // ---- steam, streaming back over the boiler
  {const rate=75,life=1.6,N=rate*L,cx=X(3.25),cy=Y(4.12)+bob;
    for(const pass of[0,1])emit(t,rate,life,(i,u)=>{const k=((i%N)+N)%N,h=hash(k*1.37),h2=hash(k*7.9);
      const x=cx-u*u*330-u*820+(h-.5)*26*u,y=cy-8-K.out(Math.min(1,u*2.6))*(34+40*h2)-u*70+Math.sin(u*11+k*.7)*13*u;
      const r=15+u*(58+40*h),al=Math.min(1,.55+u*14)*Math.pow(1-u,1.1);
      if(pass==0)puff(c,x-4,y+r*.3,r,'#8d9bb0',al*.75);else puff(c,x+3,y-r*.14,r*.82,'#fffaf0',al*.92)});
    emit(t,18,.55,(i,u)=>{const k=((i%(18*L))+18*L)%(18*L);puff(c,X(3.9)-u*330+hash(k)*20,Y(.6)+u*14-hash(k*3)*14,8+u*28,'#f4efe4',.55*(1-u))})}
  // speed lines
  for(let i=0;i<24;i++){const v=1800*(14+i%5)/L,x=((hash(i)*1800-t*v)%1800+1800)%1800-100,y=Y(.3+hash(i*3)*4.2);line(c,x,y,x+40+hash(i*5)*90,y,rgba('#fffdf0',.12+.16*hash(i*9)),1.5)}
  // post-and-rail fence whipping past
  {const gap=225,off=(t*(1800*12/L))%gap;for(const[y,w]of[[742,5],[764,5]])line(c,-100,y,1700,y,'#4a3b28',w),line(c,-100,y-2,1700,y-2,rgba('#c9ad7c',.45),1.4);
    for(let x=-100-off;x<1800;x+=gap){const px=x+s.px*-22;rrect(c,px-7,724,14,70,3,grad(c,px-7,0,px+7,0,['#4a3b28','#9a815a']));for(const g of[1,2,3]){c.fillStyle=rgba('#4a3b28',.12);c.fillRect(px+7+g*14,728,10,62)}}}
  // foreground: lineside grass and flowers, smeared by speed
  {const P=[new Path2D,new Path2D],fl=[];
    for(let i=0;i<150;i++){const n=10+(i%3)*2,x=((hash(i*3.7)*1800-t*(1800*n/L))%1800+1800)%1800-100+s.px*-30,y=812+hash(i*1.9)*100,h=18+hash(i)*38,p=P[i%3?0:1];
      p.moveTo(x,y);p.quadraticCurveTo(x-10,y-h*.7,x-36-hash(i)*24,y-h);if(i%11==0)fl.push([x,y-h,i])}
    c.lineWidth=2.4;c.strokeStyle=rgba('#2f4420',.75);c.stroke(P[0]);c.strokeStyle=rgba('#647c2e',.75);c.stroke(P[1]);
    for(const[x,y,i]of fl)line(c,x-30,y,x-48,y,i%2?'#f3e27a':'#e8553c',4)}
}});
