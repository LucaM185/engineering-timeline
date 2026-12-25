// Voyager: past Jupiter, past Saturn, out to where the Sun is only a star.
K.scene('voyager',{loop:18,poster:4.6,draw(c,t,s){
  const {TAU,lerp,clamp,prog,pulse,hash,noise,rgba,grad,rgrad,at,poly,line,circle,ellipse,glow,sprite,puff,mix}=K;
  const L=s.loop,w=TAU/L;
  K.sky(c,s);
  K.layer(c,'voy-back',g=>{
    for(let i=0;i<150;i++){const u=hash(i*2.1),x=u*1900-150,y=640-x*.28+noise(x*.006)*60+(hash(i*5.3)-.5)*230*(.4+hash(i*9));
      puff(g,x,y,40+hash(i*3)*130,['#6f5aa8','#41509a','#a8698a','#332a6c'][i%4],.14)}
    for(let i=0;i<30;i++){const x=hash(i*8.8)*1900-150,y=645-x*.28+noise(x*.006)*60+(hash(i*4.4)-.5)*60;puff(g,x,y,25+hash(i)*60,'#05040c',.3)}
    for(let i=0;i<1100;i++){const x=hash(i*3.7)*1800-100,y=640-x*.28+(hash(i*1.9)-.5)*(hash(i*6.1))*520;g.fillStyle=rgba('#dcd6ff',.12+.35*hash(i));g.fillRect(x,y,1.2,1.2)}
  },s.px*-5);
  K.stars(c,t,240,900,.9,41);
  c.fillStyle=grad(c,0,330,0,900,[[0,'rgba(5,4,16,0)'],[.55,'rgba(6,5,18,.45)'],[1,'rgba(6,5,18,.72)']]);c.fillRect(-100,330,1800,630);
  // near dust sliding past: one full screen width per loop, so it wraps cleanly
  for(let i=0;i<46;i++){const x=((hash(i*4.3)*1800-t/L*1800)%1800+1800)%1800-100,y=hash(i*9.1)*900,l=5+hash(i)*16;line(c,x,y,x+l,y,rgba('#b9b0e8',.08+.2*hash(i*2)),1.1)}

  // the Sun, falling far behind (last act)
  const sa=pulse(t,12.4,17.9,1.1);
  if(sa>0){const u=prog(t,12.4,17.2),r=lerp(46,2.2,K.out(u)),x=lerp(470,330,K.out(u))+s.px*-6,y=lerp(250,180,K.out(u));
    K.sun(c,x,y,r,'#fff0c4',sa);
    const f=sa*(1-.4*u);for(const[dx,dy]of[[1,0],[0,1]]){const l=60+r*5;c.fillStyle=grad(c,x-dx*l,y-dy*l,x+dx*l,y+dy*l,[[0,rgba('#ffe9b8',0)],[.5,rgba('#ffe9b8',.8*f)],[1,rgba('#ffe9b8',0)]]);c.fillRect(x-(dx?l:.8),y-(dy?l:.8),dx?l*2:1.6,dy?l*2:1.6)}}

  const path=(a,b,x0,x1)=>{const u=prog(t,a,b);return lerp(x0,x1,u+.115*Math.sin(TAU*u))};

  // Jupiter
  if(t<9.2){const x=path(0,9.1,2120,-520)+s.px*-12,y=520,r=335;
    const body=sprite('voy-jup',720,720,g=>{g.translate(360,360);
      const bands=[[-1,'#6d5a55'],[-.82,'#8b7263'],[-.68,'#b59a80'],[-.57,'#8f6a55'],[-.46,'#d9c6a4'],[-.33,'#efe0c0'],[-.24,'#a8663f'],[-.13,'#c98d5e'],[-.07,'#f3e6c8'],[.07,'#e3c79c'],[.15,'#b06c44'],[.26,'#d8ab7c'],[.34,'#f0ddba'],[.46,'#b98a68'],[.56,'#dcc39f'],[.67,'#96735f'],[.8,'#7c665c'],[1.02,'#655350']];
      for(let i=0;i<bands.length;i++){const[v,col]=bands[i];g.beginPath();g.moveTo(-360,360);for(let px=-360;px<=360;px+=6){const q=px/335;g.lineTo(px,v*335+q*q*v*-18+noise(px*.02+i*13)*7+noise(px*.075+i*5)*3.5)}g.lineTo(360,360);g.closePath();g.fillStyle=col;g.fill()}
      for(let i=0;i<620;i++){const v=hash(i*2.2)*2-1,px=(hash(i*5.7)*2-1)*330,y=v*335,len=8+hash(i)*52;
        g.strokeStyle=rgba(i%3==0?'#fff3d8':i%3==1?'#7a4630':'#c9a486',.12+.2*hash(i*3));g.lineWidth=1+hash(i*7)*3.4;g.beginPath();g.moveTo(px,y);g.bezierCurveTo(px+len*.3,y-7*noise(i),px+len*.6,y+7*noise(i*2),px+len,y+3*noise(i*3));g.stroke()}
      for(let i=0;i<9;i++){const px=-260+i*62+hash(i)*25;ellipse(g,px,.4*335+noise(i)*8,8+hash(i*2)*7,6,rgba('#fbf1dc',.75))} // white ovals
    });
    K.planet(c,x,y,r,'#c9a980','#e8c9a0',g=>{
      g.drawImage(body,x-360,y-360);
      // Great Red Spot, turning
      at(g,x-70,y+86,-.04,1,()=>{ellipse(g,0,0,100,58,rgba('#f4e4c4',.85));ellipse(g,3,1,82,46,grad(g,0,-46,0,46,['#d0714a','#a5432f']));
        for(let i=0;i<22;i++){const k=.14+.82*hash(i*3.1),a=hash(i)*TAU+t*w*(k<.5?3:2);g.beginPath();g.ellipse(3,1,82*k,46*k,0,a,a+.7+hash(i*2)*1.7);g.strokeStyle=rgba(i%3?'#f0a878':'#7e2b22',.5);g.lineWidth=1.6+hash(i*5)*2.6;g.stroke()}
        ellipse(g,3,1,17,10,rgba('#8e3426',.8));
        for(let i=0;i<5;i++){g.beginPath();g.moveTo(-95-i*4,-14+i*13);g.bezierCurveTo(-130,-30+i*16,-160,2+i*9,-215,-12+i*12+noise(i+t*w*3)*3);g.strokeStyle=rgba('#fff0d2',.3);g.lineWidth=4;g.stroke()}});
    });
    // Io and its shadow
    circle(c,x-r*.05+40,y-95,9,rgba('#1c1210',.6));circle(c,x-r-50,y-150,15,rgrad(c,x-r-50,y-150,17,['#f8e7a0','#b98a3c','#3a2410'],x-r-56,y-156));
  }

  // Saturn
  if(t>6.9&&t<16.2){const x=path(7,16.1,2300,-620)+s.px*-12,y=420;
    const sat=sprite('voy-sat',1100,640,g=>{g.translate(550,320);const R=200,k=.3;
      const rings=half=>{g.save();g.beginPath();g.rect(-560,half<0?-330:0,1120,330);g.clip();
        for(let i=0;i<150;i++){const rr=248+i*1.62;let a=rr<292?.2:rr<392?.92:rr<408?.04:rr<468?.7:.2;if(rr>447&&rr<451)a=.05;a*=.65+.35*hash(i*4.7);
          g.strokeStyle=rgba(mix(rr<292?'#8d7f86':rr<392?'#f1ddb4':'#cbbba8',hash(i)>.5?'#fff2d8':'#b59a80',hash(i*2)*.45),a);g.lineWidth=2.1;g.beginPath();g.ellipse(0,0,rr,rr*k,0,0,TAU);g.stroke()}
        g.restore()};
      rings(-1);
      // planet's shadow across the far rings
      g.save();g.globalCompositeOperation='source-atop';g.fillStyle=rgba('#05030a',.7);g.beginPath();g.ellipse(72,-44,R*.98,R*.9,0,0,TAU);g.fill();g.restore();
      g.save();g.beginPath();g.ellipse(0,0,R,R*.93,0,0,TAU);g.clip();
      g.fillStyle=grad(g,0,-R,0,R,[[0,'#8d8478'],[.14,'#b9a684'],[.28,'#e6cd98'],[.36,'#cfac77'],[.47,'#f4e2b4'],[.58,'#dbbb83'],[.68,'#efdcae'],[.82,'#b79a72'],[1,'#7c6c62']]);g.fillRect(-R,-R,R*2,R*2);
      for(let i=0;i<60;i++){const v=hash(i*3.3)*2-1;g.strokeStyle=rgba(i%2?'#fff1cc':'#8c6a48',.14);g.lineWidth=1+hash(i)*3;g.beginPath();g.ellipse(0,v*R*.93-26,R*1.1,R*.14,0,.1,Math.PI-.1);g.stroke()}
      // ring shadow on the globe
      for(const[rr,a,lw]of[[258,.25,18],[330,.55,62],[432,.45,48]]){g.strokeStyle=rgba('#1c1014',a);g.lineWidth=lw*.34;g.beginPath();g.ellipse(-20,-46,rr*.86,rr*.86*k,0,0,TAU);g.stroke()}
      g.fillStyle=grad(g,-R*.7,-R*.7,R*.75,R*.6,[[0,'rgba(0,0,10,0)'],[.45,'rgba(0,0,10,.08)'],[.75,'rgba(0,0,12,.72)'],[1,'rgba(0,0,12,.95)']]);g.fillRect(-R,-R,R*2,R*2);
      g.fillStyle=rgrad(g,0,0,R,[[.84,'rgba(255,230,180,0)'],[1,'rgba(255,230,180,.28)']]);g.fillRect(-R,-R,R*2,R*2);g.restore();
      rings(1);});
    glow(c,x,y,430,'#d9b87c',.17);
    at(c,x,y,-.22,1.06,()=>c.drawImage(sat,-550,-320));
    circle(c,x+360,y-230,11,rgrad(c,x+360,y-230,13,['#e9b56a','#8a5a2c','#160c06'],x+355,y-235)); // Titan
  }

  // ---- the spacecraft ----
  const vx=850+10*Math.sin(t*w)+s.px*-30,vy=430+9*Math.sin(t*w*2+1),tilt=-.2+.025*Math.sin(t*w+2);
  // radio signal heading home, out along the dish axis
  at(c,vx,vy,tilt,1.12,()=>{for(let i=0;i<6;i++){const u=((t*w*4/TAU+i/6)%1+1)%1,d=140+u*310;c.beginPath();c.arc(0,-105,d-0,-Math.PI/2-.3,-Math.PI/2+.3);c.strokeStyle=rgba('#9fe8ff',.95*Math.sin(Math.PI*u)*(1-u*.3));c.lineWidth=4-u*2;c.stroke()}
    craft()});

  function truss(x0,y0,x1,y1,w0,w1,n,col,hi){const dx=x1-x0,dy=y1-y0,l=Math.hypot(dx,dy),nx=-dy/l,ny=dx/l;
    const p=(u,k)=>{const wd=lerp(w0,w1,u)/2*k;return[x0+dx*u+nx*wd,y0+dy*u+ny*wd]};
    c.beginPath();for(let i=0;i<n;i++){const a=p(i/n,i%2?1:-1),b=p((i+1)/n,i%2?-1:1);c.moveTo(...a);c.lineTo(...b)}c.strokeStyle=col;c.lineWidth=1.3;c.stroke();
    for(const k of[-1,1])line(c,...p(0,k),...p(1,k),k<0?hi:col,2.4);
    for(let i=0;i<=n;i+=2)line(c,...p(i/n,-1),...p(i/n,1),col,1.2)}
  function craft(){
    const metal=(x0,y0,x1,y1)=>grad(c,x0,y0,x1,y1,['#e8e6f0','#8d8a9e','#35324a']);
    // magnetometer boom: very long and very thin, with two sensors
    truss(62,-18,540,-173,19,13,38,'#8f8aa6','#e6e2f4');
    for(const u of[.62,1]){const x=lerp(62,540,u),y=lerp(-18,-173,u);at(c,x,y,-.314,1,()=>{K.rrect(c,-12,-11,26,22,5,metal(0,-11,0,11));ellipse(c,14,0,4,10,'#2a2638')})}
    // planetary radio and plasma wave antennas
    for(const[x,y]of[[-250,330],[215,345]]){line(c,x<0?-30:30,24,x,y,rgba('#d9d4ee',.75),1.7);circle(c,x,y,2.6,'#f4f0ff')}
    // RTG boom with three generators in line
    truss(-68,4,-222,62,24,14,11,'#77728e','#cfcade');
    at(c,-222,62,Math.PI-.36,1,()=>{for(let i=0;i<3;i++){const x=i*56;
      for(const k of[-1,1])poly(c,[[x+5,k*15],[x+44,k*15],[x+39,k*33],[x+10,k*33]],k>0?'#46425a':'#77728a');
      K.rrect(c,x,-18,50,36,8,grad(c,0,18,0,-18,['#b9b5c8','#56526a','#1f1c2e']));
      for(let j=1;j<6;j++)line(c,x+j*8,-17,x+j*8,17,rgba('#0e0c18',.6),1.6);
      line(c,x+4,13,x+46,13,rgba('#ffd9b0',.5),1.5);K.rrect(c,x+49,-5,8,10,2,'#8d89a0')}});
    // science boom and scan platform
    truss(68,6,292,82,22,15,15,'#8a85a0','#e2deef');
    at(c,235,62,0,1,()=>{line(c,0,0,6,-26,'#a9a4bc',3);circle(c,8,-32,9,metal(0,-40,16,-24))}); // plasma sensor
    at(c,305,90,.12+.1*Math.sin(t*w*2),1,()=>{
      K.rrect(c,-24,-20,48,40,6,metal(0,-20,0,20));
      // narrow and wide angle cameras
      for(const[y,len,h]of[[-30,84,27],[0,54,22]]){K.rrect(c,6,y-h/2,len,h,5,grad(c,0,y-h/2,0,y+h/2,['#f2eef8','#9994aa','#34304a']));ellipse(c,6+len,y,6,h/2,'#0c0a16');ellipse(c,6+len,y,3,h*.3,'#2c4a78');circle(c,7+len,y-3,1.6,'#cfe6ff')}
      // infrared spectrometer: gold drum with its mirror
      K.rrect(c,-8,18,52,36,9,grad(c,0,18,0,54,['#ffe29a','#b9873a','#4a300f']));ellipse(c,44,36,9,18,'#2a1a10');ellipse(c,44,36,5,12,rgrad(c,42,30,14,['#fff2c8','#8a6428','#1a1008']));
      K.rrect(c,-42,-12,20,24,3,metal(-42,-12,-22,12));});
    // bus: ten sides, seen slightly from above
    const R=92,H=62,edge=i=>{const a=(-90+i*36)*Math.PI/180;return[R*Math.sin(a),Math.cos(a)*16]};
    for(let i=0;i<5;i++){const[a,ay]=edge(i),[b,by]=edge(i+1),y0=-34;
      poly(c,[[a,y0+ay],[b,y0+by],[b,y0+H+by],[a,y0+H+ay]],grad(c,0,y0,0,y0+H+16,[['#b9b4c6','#ded8e4','#b7b0c2','#75708a','#48445e'][i],['#4c4860','#6e6880','#57526a','#383450','#201d30'][i]]));
      line(c,a,y0+ay,b,y0+by,'#f2eefa',1.6);line(c,a,y0+ay,a,y0+H+ay,rgba('#14101f',.6),1.5);line(c,a,y0+H+ay,b,y0+H+by,rgba('#ffcf9a',.4),1.4);
      if(i!==2)for(let j=1;j<6;j++){const yy=y0+8+j*8;line(c,lerp(a,b,.15),yy+lerp(ay,by,.15),lerp(a,b,.85),yy+lerp(ay,by,.85),rgba('#100c1c',.35),2)}}
    // the Golden Record in its cover
    {const x=0,y=13;circle(c,x,y,25,'#3b2c14');circle(c,x,y,23,rgrad(c,x,y,28,['#fff4c2','#e9b84e','#8d5f1c'],x-9,y-10));
      for(const r of[19,16,13]){c.beginPath();c.arc(x,y,r,0,TAU);c.strokeStyle=rgba('#7a5014',.45);c.lineWidth=.8;c.stroke()}
      for(const[a,b]of[[-8,-6],[8,-6]]){c.beginPath();c.arc(x+a,y+b,5,0,TAU);c.strokeStyle='#6d460f';c.lineWidth=1;c.stroke()}
      for(let i=0;i<14;i++){const a=i/14*TAU;line(c,x-7,y+8,x-7+Math.cos(a)*(3+hash(i)*7),y+8+Math.sin(a)*(3+hash(i)*7),'#6d460f',.8)} // pulsar map
      const g=Math.pow(Math.max(0,Math.sin(t*w*3)),10);glow(c,x-9,y-10,30,'#ffe9a0',g*.8)}
    // under side: propellant module
    poly(c,[[-48,42],[48,42],[36,62],[-36,62]],grad(c,-48,0,48,0,['#8a86a0','#3c3952','#1b1828']));ellipse(c,0,62,36,7,'#14111f');
    for(const x of[-58,58])poly(c,[[x-5,38],[x+5,38],[x+8,50],[x-8,50]],'#6a6680');
    // dish: convex back, then the white bowl
    poly(c,[[-30,-44],[30,-44],[52,-28],[-52,-28]],'#56526c');
    c.beginPath();c.moveTo(-188,-108);c.bezierCurveTo(-170,-55,-90,-30,0,-30);c.bezierCurveTo(90,-30,170,-55,188,-108);c.closePath();
    c.fillStyle=grad(c,-188,-100,188,-40,['#d9d4e2','#8a85a2','#2e2a46']);c.fill();
    for(let i=-3;i<=3;i++){c.beginPath();c.moveTo(i*58,-62);c.quadraticCurveTo(i*40,-35,i*14,-31);c.strokeStyle=rgba('#1c1830',.35);c.lineWidth=1.5;c.stroke()}
    ellipse(c,0,-108,188,66,grad(c,-150,-170,150,-50,['#8f8ca8','#cfcbdc','#fdfbff','#fff8ee']));
    ellipse(c,6,-105,166,54,rgrad(c,30,-92,200,['#f4f0f8','#d8d3e4','#a9a4c0'],60,-80));
    for(const k of[.36,.68]){c.beginPath();c.ellipse(6*k,-105,166*k,54*k,0,0,TAU);c.strokeStyle=rgba('#6d6888',.3);c.lineWidth=1.2;c.stroke()}
    for(let i=0;i<12;i++){const a=i/12*TAU;line(c,4,-103,6+166*Math.cos(a),-105+54*Math.sin(a),rgba('#6d6888',.22),1)}
    c.beginPath();c.ellipse(0,-108,187,65,0,0,TAU);c.strokeStyle='#fffdf8';c.lineWidth=2.5;c.stroke();
    ellipse(c,4,-101,24,9,rgba('#5d5878',.45));
    // feed horn and subreflector on three struts
    poly(c,[[-9,-104],[13,-104],[8,-138],[-4,-138]],metal(-9,0,13,0));
    for(const[x,y]of[[-128,-82],[132,-84],[-6,-172]])line(c,x,y,2,-222,'#e9e5f4',3);
    ellipse(c,2,-224,34,13,'#e9e5f2');ellipse(c,2,-220,34,11,grad(c,-32,0,36,0,['#b9b4cc','#5a5674']));
    const bl=Math.pow(.5+.5*Math.sin(t*w*12),6);glow(c,2,-228,20,'#9fe8ff',.3+.6*bl);
  }
}});
