// Large Hadron Collider: the CMS detector face on, in its cavern at Point 5. Two bunches meet at its heart.
K.scene('lhc',{loop:14,poster:6.6,draw(c,t,s){
  const {TAU,clamp,lerp,prog,step,out,inn,pulse,at,line,poly,circle,ellipse,rrect,rgba,mix,grad,rgrad,noise,hash,glow,puff}=K;
  const CX=1010,CY=400,R=345,HIT=4,px=s.px;
  const wave=(n,p=0)=>.5+.5*Math.sin(t*TAU/s.loop*n+p);
  const hit=step(t,HIT,HIT+.4)*(1-out(prog(t,HIT+.4,HIT+2.2)));
  const show=1-step(t,10.2,12.8);                  // the recorded event fades away

  K.sky(c,s,[[0,s.sky[0]],[.55,s.sky[1]],[.85,mix(s.sky[1],s.sky[2],.45)]]);
  K.layer(c,'lhc-cav',g=>{
    // vaulted rock cavern: receding arches, service galleries, floor
    for(let i=0;i<4;i++){const rx=1060-i*150,ry=850-i*130;g.beginPath();g.ellipse(CX,620,rx,ry,0,Math.PI,TAU);g.lineTo(CX+rx,800);g.lineTo(CX-rx,800);g.closePath();g.fillStyle=rgba(['#090d24','#101738','#172352','#20316a'][i],.72);g.fill();g.strokeStyle=rgba('#6b8fe0',.2);g.lineWidth=3;g.stroke();
      for(let k=1;k<12;k++){const a=Math.PI+k*Math.PI/12,x=CX+Math.cos(a)*rx,y=620+Math.sin(a)*ry;glow(g,x,y,26-i*3,'#bcd8ff',.55-i*.07);circle(g,x,y,2.4,'#eaf4ff')}}
    // galleries and stairs on both walls
    for(const[x0,x1]of[[-100,560],[1420,1700]])for(const y of[190,310,520,640]){rrect(g,x0,y,x1-x0,9,2,'#1d2a55');line(g,x0,y-1,x1,y-1,rgba('#8fb0f0',.5),1.5);line(g,x0,y-26,x1,y-26,rgba('#d8a84a',.55),2);for(let x=x0+10;x<x1;x+=28)line(g,x,y-26,x,y,rgba('#d8a84a',.35),1.4)}
    for(let x=-60;x<1700;x+=190){if(x>560&&x<1420)continue;line(g,x,150,x,760,'#131c42',12);line(g,x-5,150,x-5,760,rgba('#7a98d8',.25),1.5);for(let y=190;y<640;y+=120){line(g,x,y+9,x+90,y+120,rgba('#31447e',.8),3)}}
    for(let i=0;i<60;i++){const x=hash(i*4)*1800-100,y=200+hash(i*9)*500;if(x>620&&x<1400)continue;rrect(g,x,y,14+hash(i)*30,18+hash(i*2)*24,2,'#111a3c');circle(g,x+6,y+6,1.8,i%3?'#7dffc8':'#ffb35a')}
    g.fillStyle=grad(g,0,752,0,900,['#27335c','#0a0e22']);g.fillRect(-100,752,1800,220);line(g,-100,753,1700,753,rgba('#a8c4ff',.55),2);
    for(let i=-12;i<=12;i++)line(g,CX+i*75,755,CX+i*190,940,rgba('#8ea8e8',.12),1.5);
    for(const y of[775,805,850])line(g,-100,y,1700,y,rgba('#8ea8e8',.1),1.5);
    ellipse(g,CX,762,400,24,'rgba(3,5,14,.6)');
    // crane beam
    rrect(g,-100,10,1800,18,3,'#a8772c');line(g,-100,11,1700,11,'#ffd98a',2);for(let x=-80;x<1700;x+=40)line(g,x,28,x+20,12,'#5c3d16',3);
  },px*-10);

  // crane trolley drifting
  const tx=420+90*Math.sin(t*TAU/s.loop)-px*10;rrect(c,tx-30,26,60,20,4,'#c28d35');line(c,tx,46,tx,128,rgba('#cfd8f0',.6),1.5);c.beginPath();c.arc(tx,135,7,-1.6,2.6);c.strokeStyle='#d8dff0';c.lineWidth=3;c.stroke();

  const cx=CX-px*20;
  // the blue dipole magnets of the machine, feeding in from both sides
  K.layer(c,'lhc-pipe',g=>{
    for(const dir of[-1,1]){const x0=CX+dir*(R-12),x1=dir<0?-100:1700,a=Math.min(x0,x1),b=Math.max(x0,x1);
      for(let x=dir<0?x0-110:x0+90;dir<0?x>-100:x<1700;x+=dir*210){poly(g,[[x-16,420],[x+16,420],[x+26,755],[x-26,755]],grad(g,x-26,0,x+26,0,['#4a5474','#1b2038']));rrect(g,x-34,746,68,11,3,'#39415e')}
      g.fillStyle=grad(g,0,CY-34,0,CY+34,[[0,'#123a9a'],[.28,'#6fa8ff'],[.45,'#2a68e0'],[1,'#0a1c58']]);g.fillRect(a,CY-33,b-a,66);
      for(let x=dir<0?x0-40:x0+20;dir<0?x>-100:x<1700;x+=dir*210){g.fillStyle=grad(g,0,CY-40,0,CY+40,['#7c8cab','#e6edfa','#8592b0','#2c344f']);g.fillRect(x,CY-39,22,78);for(let k=-28;k<=28;k+=14)circle(g,x+11,CY+k,2,'#3a425e')}
      line(g,a,CY-44,b,CY-44,'#c9a04e',3);line(g,a,CY+44,b,CY+44,'#8a93ad',5);
      for(let x=a+30;x<b;x+=105){line(g,x,CY-44,x,CY-33,'#8a93ad',3)}
    }
  },px*-20);

  detector(cx,CY);

  // the beam, a thin line of light threading the machine
  const beam=.3+.12*wave(9)+.5*pulse(t,.6,HIT+.3,.8);
  c.save();c.globalCompositeOperation='lighter';line(c,-100,CY,1700,CY,rgba('#3f8cff',beam*.35),12);line(c,-100,CY,1700,CY,rgba('#bfe4ff',beam*.75),2);c.restore();
  // idle bunches circulating, always
  for(let i=0;i<6;i++){const u=((t*4/s.loop+i/6)%1),x=-160+u*1920,xx=i%2?x:1600-x;if(Math.abs(xx-cx)>R*.9)glow(c,xx,CY,22,'#8fc8ff',.55*(1-pulse(t,.6,HIT+1,.6)))}
  // the two bunches that collide
  if(t>.6&&t<HIT+.05){const u=prog(t,.6,HIT),e=u*.45+u*u*.55;
    for(const dir of[-1,1]){const x=cx+dir*(1-e)*(dir<0?cx+200:1900-cx);const len=60+e*220;
      c.save();c.globalCompositeOperation='lighter';c.fillStyle=grad(c,x,0,x+dir*len,0,[rgba('#bfe8ff',.95),rgba('#2f7bff',0)]);c.beginPath();c.moveTo(x,CY-8);c.lineTo(x+dir*len,CY);c.lineTo(x,CY+8);c.fill();c.restore();
      glow(c,x,CY,70,'#6fb8ff',.9);ellipse(c,x,CY,16,5,'#ffffff')}}

  if(t>HIT&&show>0)event(cx,CY,t-HIT,show);
  if(hit>0){glow(c,cx,CY,560,'#9fd0ff',.55*hit);glow(c,cx,CY,190,'#ffffff',.95*hit);const r=out(prog(t,HIT,HIT+1.8))*R*1.5;c.beginPath();c.arc(cx,CY,r,0,TAU);c.strokeStyle=rgba('#cfeaff',.5*(1-prog(t,HIT,HIT+1.8)));c.lineWidth=3;c.stroke()}

  people(px);

  function ngon(g,r,n=12,rot=Math.PI/12){g.beginPath();for(let i=0;i<=n;i++){const a=rot+i*TAU/n;i?g.lineTo(Math.cos(a)*r,Math.sin(a)*r):g.moveTo(Math.cos(a)*r,Math.sin(a)*r)}g.closePath()}
  // annular wedge between radii r0<r1 over angles a..b
  function wedge(g,r0,r1,a,b,fill){g.beginPath();g.arc(0,0,r1,a,b);g.arc(0,0,r0,b,a,true);g.closePath();g.fillStyle=fill;g.fill()}
  function detector(x,y){
    const spr=K.sprite('lhc-det@'+K.q,Math.ceil(760*K.q),Math.ceil(800*K.q),g=>{g.scale(K.q,K.q);g.translate(380,380);
      const lit=(hi,mid,lo,r)=>grad(g,-r*.7,-r*.7,r*.7,r*.7,[hi,mid,lo]);
      // cradle feet
      for(const k of[-1,1]){poly(g,[[k*120,280],[k*215,250],[k*265,370],[k*150,370]],grad(g,0,250,0,370,['#d9a23e','#6a4614']));line(g,k*135,300,k*235,350,'#4a300c',6);rrect(g,k*208-60,362,120,16,3,'#8a93ad')}
      ngon(g,R+14);g.fillStyle='#0b1026';g.fill();
      // iron return yoke: three red dodecagonal layers with silver muon chambers between
      const ring=(r0,r1,hi,mid,lo)=>{for(let i=0;i<12;i++){const a=Math.PI/12+i*TAU/12,b=a+TAU/12,am=(a+b)/2,l=.5+.5*Math.cos(am+2.3);
        const P=(r,an)=>[Math.cos(an)*r,Math.sin(an)*r];
        poly(g,[P(r1,a+.008),P(r1,b-.008),P(r0,b-.008),P(r0,a+.008)],mix(mix(lo,mid,clamp(l*2)),hi,clamp(l*2-1)));
        const e0=P(r1-2,a+.02),e1=P(r1-2,b-.02);line(g,e0[0],e0[1],e1[0],e1[1],rgba('#ffffff',.12+.4*l),1.6);
        for(const f of[.18,.5,.82]){const p=P((r0+r1)/2,lerp(a,b,f));circle(g,p[0],p[1],2.2,rgba('#1a0508',.6));circle(g,p[0]-.6,p[1]-.6,1,rgba('#ffd0c0',.6*l))}}};
      const chambers=(r0,r1)=>{for(let i=0;i<12;i++){g.save();g.rotate(i*TAU/12+Math.PI/6);const h=r0*Math.tan(Math.PI/12)-6,d=r0*Math.cos(Math.PI/12)+1,w=(r1-r0)*.82,l=.5+.5*Math.cos(i*TAU/12+Math.PI/6+2.3);
        rrect(g,d,-h,w,h*2,3,mix('#4a5578','#dfe8f8',l));for(let k=-h+7;k<h-3;k+=9)line(g,d+2,k,d+w-2,k,rgba('#1b2444',.45),1.2);g.restore()}};
      ring(308,345,'#ff7a62','#d0342f','#5e1020');chambers(292,308);
      ring(259,292,'#ff7058','#c22c2c','#540d1e');chambers(243,259);
      ring(213,243,'#f8684e','#b02428','#4a0a1c');
      // spokes of the yoke
      for(let i=0;i<12;i++){const a=Math.PI/12+i*TAU/12;line(g,Math.cos(a)*213,Math.sin(a)*213,Math.cos(a)*345,Math.sin(a)*345,'#1a0d18',4)}
      // superconducting solenoid
      circle(g,0,0,213,'#0d1230');circle(g,0,0,207,lit('#f4f8ff','#98a8c8','#343d60',207));circle(g,0,0,190,lit('#3a4468','#8d9cc0','#dfe8fa',190));circle(g,0,0,181,'#10142e');
      for(let i=0;i<48;i++){const a=i*TAU/48;circle(g,Math.cos(a)*198.5,Math.sin(a)*198.5,2.2,'#4a5478')}
      // hadron calorimeter: brass wedges
      for(let i=0;i<36;i++){const a=i*TAU/36;wedge(g,121,177,a+.012,a+TAU/36-.012,lit('#ffe29a',i%2?'#d29a3a':'#bd8830','#6a4316',177))}
      for(const r of[135,150,164]){g.beginPath();g.arc(0,0,r,0,TAU);g.strokeStyle=rgba('#4a2c0a',.6);g.lineWidth=1.5;g.stroke()}
      // electromagnetic calorimeter: lead tungstate crystals
      circle(g,0,0,117,'#06262c');for(let i=0;i<90;i++){const a=i*TAU/90;wedge(g,92,115,a+.008,a+TAU/90-.008,mix('#0f7f7a','#8affd8',.5+.45*Math.cos(a+2.3)+(hash(i)-.5)*.35))}
      // silicon tracker
      circle(g,0,0,88,rgrad(g,0,0,88,[[0,'#241a66'],[.7,'#161650'],[1,'#0a0c30']]));
      for(const[r,n]of[[80,44],[66,36],[52,28],[38,20],[25,14],[14,9]])for(let i=0;i<n;i++){const a=i*TAU/n+r;g.save();g.rotate(a);rrect(g,r-2,-TAU*r/n*.4,3.5,TAU*r/n*.8,1,mix('#4a5ae0','#c59cff',hash(i+r)));g.restore()}
      circle(g,0,0,6,'#c9d6f0');circle(g,0,0,3,'#10142e');
      // soft top light
      g.globalCompositeOperation='source-atop';g.fillStyle=rgrad(g,-190,-230,520,[[0,'rgba(190,215,255,.2)'],[.5,'rgba(120,150,255,0)'],[1,'rgba(3,4,20,.4)']]);g.fillRect(-380,-380,760,760);g.globalCompositeOperation='source-over';
    });
    glow(c,x,y,R*1.5,'#3a6cff',.22+.3*hit);
    c.drawImage(spr,x-380,y-380,760,800);
    // status lights chasing round the yoke
    for(let i=0;i<12;i++){const a=i*TAU/12,k=Math.pow(wave(5,-i*TAU/12),6);const lx=x+Math.cos(a)*301,ly=y+Math.sin(a)*301;glow(c,lx,ly,13,i%3?'#6dffd0':'#ffb45a',.25+.7*k)}
    glow(c,x,y,70,'#8a7cff',.25+.15*wave(7));
  }

  function event(x,y,u,a){
    c.save();c.translate(x,y);c.globalCompositeOperation='lighter';c.globalAlpha=a;
    // two back to back jets plus soft debris
    const jets=[-.62,2.45,1.35];
    const cols=['#ffe25a','#7dffb0','#ff8ad8','#7fd8ff','#ff9a4a'];
    const grow=out(prog(u,0,1.5));
    for(let i=0;i<64;i++){const jet=i<44,a0=jet?jets[i%3]+(hash(i*3)-.5)*.5:hash(i*7)*TAU,curv=(hash(i*5)-.5)*(jet?.006:.02),len=(jet?110+hash(i)*95:60+hash(i)*110)*grow;
      c.beginPath();c.moveTo(0,0);let an=a0,qx=0,qy=0;for(let k=1;k<=14;k++){an+=curv*len/14;qx+=Math.cos(an)*len/14;qy+=Math.sin(an)*len/14;c.lineTo(qx,qy)}
      const col=cols[(jet?i%3:i)%5];c.strokeStyle=rgba(col,.22);c.lineWidth=5;c.stroke();c.strokeStyle=rgba(col,.95);c.lineWidth=1.5;c.stroke();if(u<1.8)circle(c,qx,qy,2.2,rgba('#ffffff',.9*(1-u/1.8)))}
    // two muons punch out through everything, bending back the other way in the iron
    for(const[a0,d,col]of[[-2.25,1,'#ff4fd8'],[.42,-1,'#ff4fd8'],[-1.25,1,'#fff27a'],[2.05,-1,'#fff27a']]){
      const g2=out(prog(u,.1,1.8));let an=a0,qx=0,qy=0;const pts=[[0,0]];for(let k=1;k<=46;k++){const r=k*9;if(k>46*g2)break;an+=(r<195?.011:-.009)*d;qx+=Math.cos(an)*9;qy+=Math.sin(an)*9;pts.push([qx,qy])}
      c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.strokeStyle=rgba(col,.25);c.lineWidth=9;c.stroke();c.strokeStyle=rgba('#ffffff',.9);c.lineWidth=2.2;c.stroke();
      for(const hitR of[232,268,318]){const p=pts.find(p=>Math.hypot(p[0],p[1])>=hitR);if(p){const an2=Math.atan2(p[1],p[0]);c.save();c.translate(p[0],p[1]);c.rotate(an2);c.fillStyle=rgba(col,.95);c.fillRect(-4,-12,8,24);c.restore();glow(c,p[0],p[1],30,col,.8*a)}}}
    // calorimeter towers: energy stacked outward where the jets struck
    const tower=(an,r0,h,w,col)=>{if(h<2)return;c.save();c.rotate(an);c.fillStyle=grad(c,r0,0,r0+h,0,[rgba(col,.95),rgba(col,.45)]);c.fillRect(r0,-w/2,h,w);c.fillStyle=rgba('#ffffff',.85);c.fillRect(r0+h-3,-w/2,3,w);c.restore()};
    const up=out(prog(u,.45,1.5));
    jets.forEach((j,n)=>{for(let i=0;i<9;i++){const d=(i-4)/4,e=Math.exp(-d*d*3)*(.6+.4*hash(n*11+i))*(n===2?.6:1);tower(j+d*.2,116,e*70*up,6,'#4dffc0');tower(j+d*.23,180,e*120*up*(.5+.5*hash(i*5+n)),8,'#ffa63a')}glow(c,Math.cos(j)*150,Math.sin(j)*150,90,'#ffb060',.4*up*a)});
    // vertex sparks
    for(let i=0;i<60;i++){const age=prog(u,hash(i)*.3,1+hash(i*2)*1.6);if(age<=0||age>=1)continue;const an=hash(i*3)*TAU,r=out(age)*(100+hash(i*4)*330);circle(c,Math.cos(an)*r,Math.sin(an)*r,2.4*(1-age),rgba(cols[i%5],1-age))}
    glow(c,0,0,46+8*Math.sin(u*9),'#ffffff',.9*a);
    c.restore();
  }

  function people(px){
    const man=(x,y,h,vest,walk)=>{const k=h/46;at(c,x,y,0,k,()=>{const l=walk?Math.sin(walk)*6:3;line(c,0,-20,-l,0,'#10152c',5);line(c,0,-20,l,0,'#10152c',5);rrect(c,-6,-39,12,20,3,vest);line(c,-6,-27,6,-27,'#e8f4ff',1.5);line(c,0,-34,-7,-22,'#1c2444',3.5);line(c,0,-34,7,-22,'#1c2444',3.5);circle(c,0,-44,5,'#d8a882');c.beginPath();c.arc(0,-46,6,Math.PI,TAU);c.fillStyle='#ffe066';c.fill();line(c,-6,-31,6,-31,'#e8f4ff',1.5)})};
    const X=-px*26;
    man(690+X,772,54,'#ff7a2a');man(716+X,776,50,'#d9e63a');
    man(1350+X,778,56,'#ff7a2a');
    const w=Math.sin(t*TAU/s.loop);man(1120+110*w+X,790,56,'#d9e63a',t*TAU/s.loop*16);
    // scissor lift with a physicist working on the yoke
    const lx=1330+X,ly=600+8*Math.sin(t*TAU/s.loop*2);
    for(let i=0;i<4;i++){const y0=765-(765-ly)*i/4,y1=765-(765-ly)*(i+1)/4;line(c,lx-22,y0,lx+22,y1,'#c88a28',3.5);line(c,lx+22,y0,lx-22,y1,'#c88a28',3.5)}
    rrect(c,lx-36,762,72,14,4,'#d8a038');rrect(c,lx-30,ly,60,7,2,'#e8b44a');line(c,lx-30,ly-22,lx+30,ly-22,'#e8b44a',2);line(c,lx-30,ly-22,lx-30,ly,'#e8b44a',2);line(c,lx+30,ly-22,lx+30,ly,'#e8b44a',2);man(lx-6,ly,42,'#ff7a2a');
    if(wave(23)>.6)glow(c,lx-18,ly-26,14,'#bfe4ff',.8);
  }
}});
