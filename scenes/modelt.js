// Ford moving assembly line, Highland Park, 1913. Everything on the line depends only on u (position along it),
// and the line advances exactly one car spacing per loop, so the loop is seamless.
K.scene('modelt',{loop:13,poster:4.4,draw(c,t,s){
  const {TAU,clamp,lerp,prog,io,inn,step,hash,noise,rgba,mix,grad,rgrad,at,poly,line,circle,ellipse,rrect,glow,puff}=K;
  const D=540,FY=640,w=TAU/s.loop;
  const WIN=[150,520,890,1260];
  K.layer(c,'modelt-wall',g=>{
    g.fillStyle=grad(g,0,-60,0,600,[[0,'#2b2624'],[.55,'#4b3729'],[1,'#6a4a31']]);g.fillRect(-100,-60,1800,660);
    for(let r=0;r<34;r++){const y=-60+r*20;for(let i=0;i<34;i++){const x=-100+i*56+(r%2)*28;g.fillStyle=rgba(hash(r*41+i)>.5?'#a46a43':'#1d130f',.09+.08*hash(i*9+r));g.fillRect(x,y,52,17)}}
    for(const x of WIN){
      const top=70,bot=500,wd=230;
      const arch=(p)=>{g.beginPath();g.moveTo(x,bot+p);g.lineTo(x,top+50);g.quadraticCurveTo(x+wd/2,top-22-p,x+wd,top+50);g.lineTo(x+wd,bot+p);g.closePath()};
      g.save();g.translate(0,0);g.fillStyle='#2a1c15';g.beginPath();g.moveTo(x-13,bot+10);g.lineTo(x-13,top+46);g.quadraticCurveTo(x+wd/2,top-42,x+wd+13,top+46);g.lineTo(x+wd+13,bot+10);g.fill();
      arch(0);g.clip();
      g.fillStyle=grad(g,0,top,0,bot,[[0,mix(s.sky[1],'#fff0d0',.45)],[.6,'#ffe6b4'],[1,mix(s.sky[2],'#fff6dc',.4)]]);g.fillRect(x,0,wd,bot);
      // hazy works outside: sawtooth roofs and stacks
      g.fillStyle=rgba('#b08460',.45);g.beginPath();g.moveTo(x,bot);for(let k=0;k<6;k++){g.lineTo(x+k*46,390);g.lineTo(x+k*46+40,420);}g.lineTo(x+wd,bot);g.fill();
      g.fillRect(x+40+hash(x)*90,270,15,160);g.fillRect(x+150,320,11,100);
      g.fillStyle='#3a2a20';for(let k=1;k<5;k++)g.fillRect(x+k*wd/5-2.5,0,5,bot);for(let y=top+50;y<bot;y+=62)g.fillRect(x,y,wd,4);
      g.restore();
      g.fillStyle=grad(g,0,bot,0,bot+22,['#c99a68','#4a3022']);g.fillRect(x-18,bot+4,wd+36,16);
    }
    // iron columns
    for(const x of[60,430,800,1170,1540]){g.fillStyle=grad(g,x-18,0,x+18,0,[[0,'#17100d'],[.55,'#3b2a20'],[.85,'#a5774c'],[1,'#3b2a20']]);g.fillRect(x-17,-60,34,660);
      g.fillStyle='#231812';g.fillRect(x-30,60,60,14);g.fillRect(x-26,580,52,22);for(let y=90;y<580;y+=44)circle(g,x+8,y,2,'#c79461')}
    // roof truss
    g.fillStyle='#1c1412';g.fillRect(-100,-60,1800,80);g.fillRect(-100,58,1800,11);
    for(let x=-100;x<1700;x+=92){line(g,x,20,x+46,60,'#1c1412',7);line(g,x+46,60,x+92,20,'#1c1412',7)}
    line(g,-100,68,1700,68,rgba('#e0aa6c',.35),1.5);
    // floor, window light on it, beams and vignette
    g.fillStyle=grad(g,0,588,0,900,[[0,'#8a6440'],[.16,'#5d412c'],[1,'#1f1611']]);g.fillRect(-100,588,1800,380);
    for(const x of WIN){g.fillStyle=grad(g,0,590,0,830,[rgba('#ffd99a',.3),rgba('#ffd99a',0)]);g.beginPath();g.moveTo(x,590);g.lineTo(x+230,590);g.lineTo(x+90,830);g.lineTo(x-200,830);g.fill()}
    for(let i=0;i<380;i++){const y=595+hash(i)*hash(i)*330,x=hash(i*5)*1800-100;line(g,x,y,x+10+hash(i*3)*50,y,rgba(i%2?'#e0b07a':'#140d09',.14),1.5)}
    g.save();g.globalCompositeOperation='lighter';for(const x of WIN){g.fillStyle=grad(g,x+150,100,x-120,700,[rgba('#ffd590',.14),rgba('#ffd590',.06),rgba('#ffd590',0)]);g.beginPath();g.moveTo(x+10,110);g.lineTo(x+225,110);g.lineTo(x+40,720);g.lineTo(x-300,720);g.fill()}g.restore();
    g.fillStyle=rgrad(g,800,420,1100,[[0,'rgba(0,0,0,0)'],[.55,'rgba(0,0,0,0)'],[1,'rgba(12,6,3,.6)']]);g.fillRect(-100,-60,1800,1020);
  },s.px*-8);

  // line shafting and belts
  const pulley=(x,y,r,n)=>{at(c,x,y,t*w*n,1,()=>{c.lineWidth=r*.18;c.strokeStyle='#1d1512';c.beginPath();c.arc(0,0,r,0,TAU);c.stroke();for(let k=0;k<6;k++)line(c,0,0,r*Math.cos(k*TAU/6),r*Math.sin(k*TAU/6),'#2a1d16',r*.11);circle(c,0,0,r*.2,'#4a3425')});
    c.strokeStyle=rgba('#e7b376',.5);c.lineWidth=2;c.beginPath();c.arc(x,y,r*1.07,-2.6,-.9);c.stroke()};
  const belt=(x0,y0,r0,x1,y1,r1,dir)=>{for(const k of[-1,1]){line(c,x0+k*r0,y0,x1+k*r1,y1,'#241811',6);c.setLineDash([3,37]);c.lineDashOffset=-k*dir*t*400/s.loop*3;line(c,x0+k*r0,y0,x1+k*r1,y1,rgba('#c89765',.6),3);c.setLineDash([])}};
  const sx=s.px*-12;
  c.fillStyle=grad(c,0,96,0,110,['#8a6443','#1e1512']);c.fillRect(-100,97,1800,11);
  for(let i=0;i<7;i++){const x=-20+i*268+sx,bx=x+(i%2?70:-60),by=300+hash(i)*60;
    belt(x,102,30,bx,by,17,i%2?1:-1);pulley(x,102,34,3);pulley(bx,by,20,5);
    rrect(c,bx-26,by+14,52,26,5,'#241913');line(c,bx,by+40,bx,590,'#241913',9);pulley(x+55,102,17,6)}

  // far workers at benches
  const worker=(x,y,sc,col,rim,lean,arm,hat=true)=>at(c,x,y,0,sc,()=>{
    c.lineWidth=13;c.strokeStyle=col;c.beginPath();c.moveTo(-12,0);c.lineTo(-7,-42);c.lineTo(0,-60);c.lineTo(10,-38);c.lineTo(14,0);c.stroke();
    at(c,0,-58,lean,1,()=>{c.fillStyle=col;c.beginPath();c.moveTo(-13,4);c.bezierCurveTo(-20,-28,-18,-52,-4,-56);c.bezierCurveTo(14,-56,18,-30,13,4);c.fill();
      circle(c,3,-68,10,col);if(hat){ellipse(c,6,-75,13,4.5,col);ellipse(c,2,-78,9,6,col)}
      const ex=22+Math.cos(arm)*4,ey=-30+Math.sin(arm)*9,hx=ex+Math.cos(arm*.9)*24,hy=ey+Math.sin(arm)*18;
      c.lineWidth=9;c.strokeStyle=col;c.beginPath();c.moveTo(2,-46);c.lineTo(ex,ey);c.lineTo(hx,hy);c.stroke();line(c,hx-3,hy+2,hx+13,hy-7,'#1b1412',3.5);
      c.strokeStyle=rim;c.lineWidth=2;c.beginPath();c.moveTo(-15,-14);c.bezierCurveTo(-18,-36,-14,-50,-4,-55);c.stroke();c.beginPath();c.arc(3,-68,10,2.6,4.4);c.stroke()})});
  for(let i=0;i<8;i++){const x=40+i*225+hash(i)*50+s.px*-18;c.globalAlpha=.8;worker(x,570,1.15,'#3f2b20',rgba('#f2c188',.7),.2+.08*Math.sin(t*w*(3+i%3)+i),.3+.6*Math.sin(t*w*(8+i%4)+i*2),i%3>0);c.globalAlpha=1;
    rrect(c,x+8,522,100,12,3,'#38261b');line(c,x+22,534,x+22,590,'#2b1d15',8);line(c,x+94,534,x+94,590,'#2b1d15',8)}

  // assembly track
  rrect(c,-100,FY-2,1800,13,2,grad(c,0,FY-2,0,FY+11,['#d8a56d','#2a1c14']));
  c.fillStyle='#1a120e';c.fillRect(-100,FY+11,1800,24);
  const off=(t/s.loop*D)%(D/5);for(let x=-200+off;x<1700;x+=D/5){rrect(c,x,FY+15,34,13,3,'#6b4a31');circle(c,x+62,FY+22,7,'#3b2a1e');circle(c,x+62,FY+22,2.5,'#c39260')}

  const chain=(x0,y0,x1,y1)=>{c.setLineDash([7,5]);line(c,x0,y0,x1,y1,'#1b130f',4.5);c.setLineDash([]);c.setLineDash([2,10]);line(c,x0,y0,x1,y1,rgba('#eab87c',.85),2);c.setLineDash([])};
  const trolley=(x,y)=>{rrect(c,x-30,97,60,18,4,'#15100e');circle(c,x-16,97,7,'#33241a');circle(c,x+16,97,7,'#33241a');chain(x,112,x,y);circle(c,x,y,8,'#2a1d15');circle(c,x-2,y-2,2.5,'#e0ae72')};

  const wheel=(x,y,rot)=>at(c,x,y,0,1,()=>{
    c.lineWidth=11;c.strokeStyle='#9d9588';c.beginPath();c.arc(0,0,41,0,TAU);c.stroke();
    c.lineWidth=3;c.strokeStyle='#d8cfbd';c.beginPath();c.arc(0,0,44,3.3,5.3);c.stroke();c.strokeStyle='#4d463e';c.beginPath();c.arc(0,0,42,.2,2.4);c.stroke();
    c.rotate(rot);for(let k=0;k<12;k++){const a=k*TAU/12;line(c,0,0,34*Math.cos(a),34*Math.sin(a),'#120e0d',5);line(c,2*Math.cos(a+1),2*Math.sin(a+1),33*Math.cos(a),33*Math.sin(a),rgba('#b98a5c',.45),1)}
    c.lineWidth=5;c.strokeStyle='#141010';c.beginPath();c.arc(0,0,34,0,TAU);c.stroke();circle(c,0,0,11,'#181311');circle(c,0,0,6,rgrad(c,0,0,6,['#ffe2a2','#8a6126'],-2,-2))});

  const engine=()=>{ // origin at its base centre
    rrect(c,-42,-18,84,20,8,grad(c,0,-18,0,2,['#6f6962','#24201e']));
    rrect(c,-34,-50,68,34,5,grad(c,0,-50,0,-16,['#8d867d','#3a3532','#211e1c']));
    rrect(c,-36,-60,72,13,5,grad(c,0,-60,0,-47,['#b9b0a3','#4a4440']));
    for(let k=0;k<4;k++){circle(c,-25+k*17,-61,4,'#c99a52');line(c,-25+k*17,-48,-25+k*17,-20,rgba('#100c0a',.6),2)}
    circle(c,40,-20,13,'#2d2826');circle(c,40,-20,5,'#a98a5e')};

  const chassis=()=>{
    const rail=grad(c,0,-78,0,-58,['#55463c','#120e0c']);
    poly(c,[[-196,-76],[-150,-82],[-118,-72],[150,-72],[176,-66],[176,-58],[-120,-58],[-150,-68],[-196,-64]],rail);
    line(c,-118,-72,150,-72,rgba('#ffd39a',.75),2);
    for(const x of[-150,150]){c.strokeStyle='#17110f';c.lineWidth=7;c.beginPath();c.moveTo(x-34,-58);c.quadraticCurveTo(x,-84,x+34,-58);c.stroke();line(c,x,-70,x,-45,'#201813',8)}
    for(let x=-100;x<140;x+=40)circle(c,x,-65,2.2,'#9d7a55');
    line(c,-150,-45,20,-52,'#241c18',9);circle(c,-150,-45,13,'#2a211c')};

  const body=(lit)=>{ // touring body, hood, fenders, radiator
    const paint=grad(c,0,-195,0,-68,[[0,'#57504e'],[.12,'#262122'],[.55,'#0e0c0d'],[.82,'#1d1715'],[1,'#4a3526']]);
    // folded top
    c.fillStyle=grad(c,0,-210,0,-170,['#5a5048','#1a1613']);c.beginPath();c.moveTo(-138,-168);c.bezierCurveTo(-200,-166,-224,-190,-206,-206);c.bezierCurveTo(-180,-218,-150,-196,-116,-184);c.lineTo(-112,-170);c.fill();
    line(c,-200,-200,-130,-181,rgba('#d9b98e',.45),2);line(c,-196,-190,-132,-175,rgba('#d9b98e',.3),2);
    // body tub
    c.fillStyle=paint;c.beginPath();c.moveTo(-178,-76);c.bezierCurveTo(-200,-110,-196,-160,-176,-170);c.bezierCurveTo(-150,-178,-132,-170,-126,-150);
    c.bezierCurveTo(-112,-126,-90,-132,-80,-134);c.bezierCurveTo(-62,-136,-52,-168,-34,-170);c.bezierCurveTo(-18,-170,-16,-140,4,-136);c.lineTo(52,-138);c.lineTo(62,-170);c.lineTo(68,-76);c.closePath();c.fill();
    c.strokeStyle=rgba('#ffd9a8',.8);c.lineWidth=2.2;c.beginPath();c.moveTo(-190,-150);c.bezierCurveTo(-188,-168,-162,-176,-142,-170);c.bezierCurveTo(-128,-164,-130,-134,-88,-134);c.bezierCurveTo(-62,-134,-56,-170,-34,-170);c.bezierCurveTo(-18,-170,-14,-138,8,-136);c.lineTo(52,-138);c.stroke();
    c.strokeStyle=rgba('#c59a70',.45);c.lineWidth=1.3;c.beginPath();c.roundRect(-114,-122,58,42,10);c.stroke();c.beginPath();c.roundRect(-8,-126,50,46,9);c.stroke();
    circle(c,-66,-112,3,'#e4b96a');circle(c,30,-114,3,'#e4b96a');
    // hood with rounded top and louvre seams
    c.fillStyle=grad(c,0,-166,0,-76,[[0,'#8b7a6c'],[.1,'#3a3232'],[.35,'#141112'],[1,'#0c0a0b']]);c.beginPath();c.moveTo(62,-76);c.lineTo(62,-164);c.quadraticCurveTo(105,-163,146,-154);c.lineTo(146,-76);c.fill();
    line(c,66,-150,144,-143,rgba('#ffdcae',.55),1.5);line(c,68,-118,142,-116,rgba('#a98566',.45),1.2);circle(c,104,-108,2.5,'#d6ad6c');
    line(c,62,-165,62,-76,'#c79c62',3.5);
    // brass radiator
    rrect(c,143,-164,22,94,8,grad(c,143,0,165,0,['#7a5520','#ffe6a6','#c9953f','#6d4a1c']));rrect(c,151,-156,7,78,3,'#1b1410');circle(c,154,-169,5,'#e6bd68');
    // steering wheel and windshield
    line(c,62,-138,22,-188,'#221a16',5);ellipse(c,20,-190,8,25,'#1a1412',-.68);ellipse(c,20,-190,3,18,'#4a382a',-.68);
    c.fillStyle=rgba('#dcefe8',.16);c.fillRect(56,-258,9,88);line(c,60,-170,54,-262,'#b9893f',5);line(c,61,-170,55,-260,'#ffe4a4',1.5);line(c,58,-216,74,-168,'#a07634',2.5);line(c,52,-262,66,-262,'#e2b660',4);
    // fenders and running board
    const fender=(pts)=>{c.strokeStyle='#0d0b0b';c.lineWidth=11;c.beginPath();pts(0);c.stroke();c.strokeStyle=rgba('#ffd5a0',.7);c.lineWidth=2;c.beginPath();pts(-5);c.stroke()};
    fender(o=>{c.moveTo(84,-50+o);c.bezierCurveTo(100,-54+o,100,-105+o,150,-103+o);c.bezierCurveTo(186,-103+o,200,-84+o,208,-62+o)});
    fender(o=>{c.moveTo(-86,-50+o);c.bezierCurveTo(-100,-56+o,-100,-105+o,-150,-103+o);c.bezierCurveTo(-190,-102+o,-208,-80+o,-208,-58+o)});
    rrect(c,-94,-55,186,10,3,grad(c,0,-55,0,-45,['#6d5848','#100d0c']));line(c,-90,-55,88,-55,'#d0a472',1.5);
    // lamps
    const lamp=(x,y,r)=>{line(c,x-9,y+10,x-12,y+26,'#8a6529',4);rrect(c,x-11,y-r,19,r*2,7,grad(c,0,y-r,0,y+r,['#ffe9ac','#b9842f','#5e3f16']));ellipse(c,x+9,y,4.5,r,mix('#8c8270','#fffbe6',lit));
      if(lit>0){glow(c,x+12,y,48,'#ffe6a8',.8*lit);c.save();c.globalCompositeOperation='lighter';c.fillStyle=grad(c,x+10,0,x+230,0,[rgba('#ffe2a0',.3*lit),rgba('#ffe2a0',0)]);c.beginPath();c.moveTo(x+11,y-6);c.lineTo(x+230,y-38);c.lineTo(x+230,y+66);c.lineTo(x+11,y+8);c.fill();c.restore()}};
    lamp(176,-134,14);lamp(52,-156,8)};

  const car=(u,i)=>{
    const run=Math.max(u-1270,0),x=u+run*run/230,k=step(u,1180,1260);
    const wk=step(u,120,300),ek=io(prog(u,400,610)),bk=io(prog(u,700,990));
    const shake=k*(1-prog(u,1600,1700))*Math.sin(u*1.9)*1.2;
    at(c,x,FY,0,1.2,()=>{
      ellipse(c,0,3,225,11,rgba('#0e0805',.45));
      if(wk<1){ // dolly under the bare frame
        const a=1-prog(u,270,310);c.globalAlpha=a;for(const dx of[-95,95]){poly(c,[[dx-22,-2],[dx-10,-58],[dx+10,-58],[dx+22,-2]],'#34241a');line(c,dx-10,-58,dx+10,-58,'#d7a771',2)}c.globalAlpha=1}
      c.translate(0,shake);
      const rot=(u/D)*19*TAU/12+run*run/230/44;
      // far wheels
      c.globalAlpha=wk*.75;if(wk>0){wheel(-132-(1-wk)*40,-52,rot);wheel(168-(1-wk)*40,-52,rot)}c.globalAlpha=1;
      chassis();
      // engine lowered from the hoist
      if(u>330){const ey=-66-(1-ek)*(250);c.globalAlpha=prog(u,330,380);at(c,100,ey,0,1,engine);if(ek<1){chain(-0+66,ey-58,100,ey-118);chain(134,ey-58,100,ey-118)}c.globalAlpha=1}
      // body lowered on chains
      if(u>620){const sw=(1-bk)*Math.sin(u*.035)*.05,by=-(1-bk)*170;c.globalAlpha=prog(u,620,690);
        at(c,0,by,sw,1,()=>{if(u<1030){const a=c.globalAlpha;c.globalAlpha=a*(1-prog(u,990,1030));chain(-150,-165,-40,-310);chain(100,-160,-40,-310);c.globalAlpha=a}body(k)});c.globalAlpha=1}
      // near wheels roll in
      if(wk>0){c.globalAlpha=prog(u,120,160);for(const dx of[-150,150])wheel(dx-(1-wk)*120,-45,rot-(1-wk)*120/44);c.globalAlpha=1}
    });
    if(run>0){for(let j=0;j<7;j++){const a=(j/7+u*.012)%1;puff(c,x-215-a*130,FY-28-a*40,10+a*34,'#d8c0a0',.3*(1-a)*prog(u,1270,1340))}}
  };

  // hoists travel with the car below them, then return
  const base=(t/s.loop)*D-400,cars=[];for(let i=-1;i<5;i++)cars.push(base+i*D);
  const hoist=(from,to,low,high,dx)=>{const m=cars.find(u=>u>=from&&u<from+D);if(m==null)return;
    let x,y;if(m<to){x=m+dx;y=high+(low-high)*io(prog(m,from+0,to))}else{const r=io(prog(m,to,from+D));x=lerp(to+dx,from+dx,r);y=low+(high-low)*io(prog(m,to,to+110))}trolley(x,y)};
  hoist(400,610,FY-221,FY-521,120);
  hoist(700,990,FY-372,FY-576,-48);
  cars.forEach(car);

  // near workers, one at each station, stooped over the line
  const near=(x,ph,f,flip)=>at(c,x+s.px*-30,FY+44,0,[flip,1],()=>{ellipse(c,4,2,46,7,rgba('#0d0806',.5));worker(0,0,1.32,'#1d1411',rgba('#ffc47e',.9),.42+.13*Math.sin(t*w*f+ph),.5+.6*Math.sin(t*w*f*2+ph),true)});
  near(275,0,5,1);near(860,2,7,1);near(1175,4,6,-1);near(1545,1,5,-1);

  // foreground crates and spare wheels, out of the caption's way
  at(c,s.px*-40,0,0,1,()=>{
    for(const[x,y,r]of[[1440,810,70],[1540,830,80]]){at(c,x,y,0,[.8*r/44,r/44],()=>wheel(0,0,.3))}
    rrect(c,1330,830,300,130,8,grad(c,0,830,0,900,['#5a3d28','#1b120c']));line(c,1332,832,1628,832,'#d39c62',2.5);
    rrect(c,-90,800,230,160,8,grad(c,0,800,0,900,['#453020','#160f0a']));line(c,-88,802,138,802,rgba('#d39c62',.8),2)});

  for(let i=0;i<110;i++){const x0=hash(i*3)*1700-50,y0=hash(i*7)*620+80,x=x0+28*Math.sin(t*w+i),y=y0+18*Math.sin(t*w*2+i*1.7),tw=.5+.5*Math.sin(t*w*(2+i%4)+i*3);
    const inBeam=WIN.some(wx=>{const d=x-(wx+110-(y-110)*.5);return Math.abs(d)<120});circle(c,x,y,.8+hash(i)*1.6,rgba('#ffe7b8',(inBeam?.75:.16)*tw))}
}});
