// Hubble (as launched, 1990): above the limb, it turns to an empty patch and finds it full.
K.scene('hubble',{loop:16,poster:10.5,draw(c,t,s){
  const {TAU,lerp,clamp,prog,step,pulse,hash,noise,rgba,grad,rgrad,at,poly,line,circle,ellipse,glow,sprite,puff}=K;
  const L=s.loop,w=TAU/L,px=s.px;
  K.sky(c,s,[[0,s.sky[0]],[.55,s.sky[0]],[.85,s.sky[1]],[1,K.mix(s.sky[1],s.sky[2],.3)]]);
  K.layer(c,'hub-back',g=>{for(let i=0;i<90;i++){const u=hash(i*2.9),x=u*1900-150,y=80+u*420+(hash(i*5)-.5)*260;puff(g,x,y,50+hash(i*7)*120,['#27306a','#3b2c66','#1d3f6c'][i%3],.11)}},px*-4);
  K.stars(c,t,230,760,.85,7);

  // ---- the deep field blooming in a patch of black ----
  const FX=1175+px*-10,FY=260,open=step(t,4.2,7.6),fade=1-step(t,13.8,15.6),A=fade*(t>4.2?1:0),R=400*open;
  if(A>0&&R>1){
    c.globalAlpha=A;
    c.fillStyle=rgrad(c,FX,FY,R,[[0,'rgba(1,1,6,.97)'],[.66,'rgba(1,1,8,.93)'],[1,'rgba(1,2,10,0)']]);c.fillRect(FX-R,FY-R,R*2,R*2);
    // nebula glow, late
    const neb=step(t,9.2,12)*A;
    if(neb>0){const n=sprite('hub-neb',760,620,g=>{g.globalCompositeOperation='lighter';
        for(let i=0;i<170;i++){const a=hash(i*3.3)*TAU,d=Math.pow(hash(i*5.7),.7),x=380+Math.cos(a)*d*270+noise(i*.37)*50,y=310+Math.sin(a)*d*150+Math.cos(a)*d*90;
          puff(g,x,y,22+hash(i*2)*78,['#c8406f','#7a3fc0','#2f78c8','#2aa6a0','#e08a50'][Math.floor(clamp(x/760+noise(i)*.15,0,.99)*5)],.085)}
        g.globalCompositeOperation='source-over';for(let i=0;i<46;i++){const x=240+hash(i*9)*300,y=330+noise(i*.3)*70+(hash(i*4)-.5)*70;puff(g,x,y,8+hash(i)*28,'#05030c',.3)}});
      c.save();c.globalCompositeOperation='lighter';c.globalAlpha=neb*.75;const k=.9+.14*prog(t,9,15.6);c.drawImage(n,FX-380*k,FY-310*k,760*k,620*k);c.restore()}
    for(let i=0;i<74;i++){
      const a=i*2.39996,d=Math.sqrt((i+.5)/74)*305,gx=FX+Math.cos(a)*d*1.12+noise(i*7.3)*26,gy=FY+Math.sin(a)*d*.78+noise(i*3.9)*26;
      const born=5.2+d/305*2.6+hash(i*4.4)*1.6,u=K.out(prog(t,born,born+1.3));if(u<=0)continue;
      const big=i%9===2,size=(big?90+hash(i)*52:17+Math.pow(hash(i*1.3),2)*52)*(.6+.4*u)*(1+.05*prog(t,6,15.6)),kind=big?(i%2?0:0):Math.floor(hash(i*8.8)*6);
      c.globalAlpha=A*u;
      at(c,gx,gy,hash(i*6.1)*TAU,1,()=>c.drawImage(galaxy(kind%6,i%5),-size/2,-size/2,size,size));
    }
    for(const[dx,dy,r,col,born]of[[-190,-130,4,'#cfe0ff',5.6],[230,70,5,'#ffe2b8',6.4],[60,190,3,'#ffffff',7.2]]){const u=step(t,born,born+1)*A;if(u>0)star(FX+dx,FY+dy,r,col,u)}
    c.globalAlpha=1;
  }

  // ---- Earth's limb ----
  const EX=800+px*-16,EY=2230,ER=1490;
  const earth=sprite('hub-earth',1800,340,g=>{g.translate(900,-600);const cy=2230-0;
    g.save();g.beginPath();g.arc(0,cy-0,ER,0,TAU);g.clip();g.fillStyle=grad(g,0,740,0,940,['#4d96d4','#1c579c','#0b2a5c','#061634']);g.fillRect(-900,600,1800,400);
    for(let i=0;i<46;i++){const x=hash(i*4.7)*1800-900,y=770+hash(i*2.1)*160;puff(g,x,y,22+hash(i)*50,i%3?'#4f7a52':'#9a8558',.2)}
    for(let i=0;i<520;i++){const sw=Math.floor(i/26),x=hash(sw*3.1)*1900-950+(hash(i*2.7)-.5)*240,y=750+hash(sw*7.3)*180+noise(i*.21)*22+(x*x)/2900*.9,r=5+hash(i*5)*22;
      g.save();g.translate(x,y);g.scale(2.2,.7);puff(g,0,0,r,'#eef6ff',.34);g.restore()}
    g.fillStyle=grad(g,-600,700,900,1000,[[0,'rgba(2,4,20,0)'],[.55,'rgba(2,4,20,.2)'],[1,'rgba(2,3,16,.86)']]);g.fillRect(-900,600,1800,400);
    g.restore();
    for(const[dr,col,lw]of[[2,rgba('#dff4ff',.95),3],[6,rgba('#78c4ff',.65),7],[15,rgba('#4a8fe8',.34),12],[30,rgba('#4a6fae',.16),20]]){g.beginPath();g.arc(0,cy,ER+dr,-Math.PI*.9,-Math.PI*.1);g.strokeStyle=col;g.lineWidth=lw;g.stroke()}
  });
  c.drawImage(earth,EX-900,600);

  // ---- telescope ----
  const slew=step(t,.6,5.4)-step(t,13.2,15.8);
  const hx=690+px*-30+slew*14+7*Math.sin(t*w),hy=430+10*Math.sin(t*w+1.3),ang=lerp(-.22,-.42,slew)+.012*Math.sin(t*w*2),SC=.93;
  const ca=Math.cos(ang),sa=Math.sin(ang),mouth=[hx+ca*292*SC,hy+sa*292*SC];
  // light from the field entering the tube
  const beam=step(t,5.8,7.4)*fade;
  if(beam>0){c.save();c.globalCompositeOperation='lighter';
    const tx=FX-60,ty=FY+20,nx=-sa*66*SC,ny=ca*66*SC,dx=tx-mouth[0],dy=ty-mouth[1],l=Math.hypot(dx,dy),mx=-dy/l,my=dx/l;
    c.fillStyle=grad(c,mouth[0],mouth[1],tx,ty,[[0,rgba('#cfe4ff',.3*beam)],[1,rgba('#8fb4ff',0)]]);
    poly(c,[[mouth[0]+nx,mouth[1]+ny],[mouth[0]-nx,mouth[1]-ny],[tx-mx*150,ty-my*150],[tx+mx*150,ty+my*150]],c.fillStyle);
    for(let i=0;i<44;i++){const u=1-((t*w*5/TAU+hash(i))%1),k=(hash(i*3.7)*2-1),x=mouth[0]+dx*u+mx*k*lerp(62,150,u),y=mouth[1]+dy*u+my*k*lerp(62,150,u);
      c.globalAlpha=beam*Math.sin(Math.PI*u);line(c,x,y,x+dx/l*14,y+dy/l*14,i%4?'#bfe0ff':'#ffe6b8',1.8)}
    c.restore()}
  const body=sprite('hub-body',760,420,g=>{g.translate(380,210);tube(g)});
  at(c,hx,hy,ang,SC,()=>{
    array(-1);antenna(-1);
    c.drawImage(body,-380,-210);
    antenna(1);array(1);
    // glint sliding along the foil
    const u=((t/L*2)%1),gx=lerp(-330,330,u);c.save();c.beginPath();c.rect(-290,-92,560,184);c.clip();c.globalCompositeOperation='lighter';
    c.fillStyle=grad(c,gx-50,0,gx+50,0,[[0,'rgba(255,240,220,0)'],[.5,rgba('#fff0dc',.2*Math.sin(Math.PI*u))],[1,'rgba(255,240,220,0)']]);c.fillRect(gx-50,-92,100,150);c.restore();
    if(beam>0)glow(c,296,0,110,'#bcd8ff',.55*beam*(.85+.15*Math.sin(t*9)));
  });

  function star(x,y,r,col,a){glow(c,x,y,r*9,col,.7*a);circle(c,x,y,r,rgba('#ffffff',a));for(let i=0;i<4;i++)at(c,x,y,i*TAU/4+TAU/8,1,()=>{c.fillStyle=grad(c,0,0,r*13,0,[rgba(col,.9*a),rgba(col,0)]);poly(c,[[0,-r*.35],[r*13,0],[0,r*.35]],c.fillStyle)})}

  function galaxy(kind,hue){return sprite('hub-g'+kind+'-'+hue,160,160,g=>{g.translate(80,80);
    const[core,arm,knot]=[['#ffe9c0','#7fa8ff','#bfe4ff'],['#ffd9a0','#e0a070','#ffb0a0'],['#fff4e0','#a8c0ff','#ff9ac0'],['#ffc890','#d8684a','#ffd0a0'],['#e8f4ff','#5fb8e8','#ffffff']][hue];
    const dot=(x,y,r,col,a)=>{g.fillStyle=rgba(col,a);g.beginPath();g.arc(x,y,r,0,TAU);g.fill()};
    const soft=(x,y,r,col,a,sy=1)=>{g.save();g.translate(x,y);g.scale(1,sy);puff(g,0,0,r,col,a);g.restore()};
    if(kind<=1){g.scale(1,kind?.48:.78);soft(0,0,70,arm,.45);const arms=hue%2?3:2;
      for(let a=0;a<arms;a++)for(let i=0;i<150;i++){const u=i/150,th=a*TAU/arms+u*(kind?5.2:4.3),r=8+u*62,j=(hash(i*3+a*71+hue)-.5)*(5+u*16),k=(hash(i*7+a*13)-.5)*(5+u*16);
        dot(Math.cos(th)*r+j,Math.sin(th)*r+k,.6+hash(i+a)*1.7*(1-u*.5),i%13?arm:knot,(1-u*.75)*.85);if(i%12===0)soft(Math.cos(th)*r,Math.sin(th)*r,13*(1-u*.4),arm,.55*(1-u*.6))}
      soft(0,0,25,core,1);soft(0,0,11,'#ffffff',1)}
    else if(kind===2){soft(0,0,76,core,.55,.62);soft(0,0,42,core,.8,.66);soft(0,0,16,'#ffffff',.9,.75)}
    else if(kind===3){soft(0,0,78,arm,.75,.2);soft(0,0,34,core,.95,.4);soft(0,0,12,'#ffffff',1,.7);g.fillStyle=rgba('#1a0c10',.6);g.beginPath();g.ellipse(0,3,52,2.6,0,0,TAU);g.fill()}
    else if(kind===4){for(let i=0;i<9;i++)soft((hash(i+hue*9)-.5)*70,(hash(i*3+hue)-.5)*55,12+hash(i*5)*22,i%2?arm:knot,.42);for(let i=0;i<60;i++)dot(noise(i*1.3+hue)*48,noise(i*2.9+hue)*40,.7+hash(i),knot,.8)}
    else{soft(0,0,30,core,.9);g.strokeStyle=rgba(arm,.55);g.lineWidth=5;g.beginPath();g.ellipse(0,0,52,30,0,0,TAU);g.stroke();for(let i=0;i<70;i++){const a=hash(i)*TAU;dot(Math.cos(a)*52+noise(i)*5,Math.sin(a)*30+noise(i*2)*5,.8+hash(i*3),knot,.8)}}
  })}

  // cylinder shading across the tube: lit from upper left
  function cyl(g,h){return grad(g,0,-h,0,h,[[0,'#8d8a94'],[.09,'#fffaf0'],[.2,'#d8dbe6'],[.34,'#aeb3c6'],[.46,'#e9e6e4'],[.62,'#777d98'],[.82,'#363a58'],[.93,'#2a3560'],[1,'#5a86c4']])}
  function tube(g){
    const sec=(x0,x1,h,seed)=>{g.fillStyle=cyl(g,h);g.beginPath();g.moveTo(x0,-h);g.lineTo(x1,-h);g.ellipse(x1,0,h*.16,h,0,-Math.PI/2,Math.PI/2);g.lineTo(x0,h);g.ellipse(x0,0,h*.16,h,0,Math.PI/2,-Math.PI/2,true);g.fill();
      g.save();g.clip();for(let i=0;i<70;i++){const x=lerp(x0,x1,hash(i*3+seed)),y=(hash(i*7+seed)*2-1)*h,dx=8+hash(i+seed)*26,dy=(hash(i*5+seed)-.5)*26;
        poly(g,[[x,y],[x+dx,y+dy*.3],[x+dx*.35,y+Math.abs(dy)+4]],i%2?rgba('#ffffff',.13):rgba('#14142c',.14))}g.restore()};
    const band=(x,h,wd,col)=>{g.beginPath();g.ellipse(x,0,h*.16,h,0,-Math.PI/2,Math.PI/2);g.strokeStyle=col||rgba('#23203a',.6);g.lineWidth=wd;g.stroke();g.beginPath();g.ellipse(x+wd,0,h*.16,h,0,-Math.PI/2,Math.PI/2);g.strokeStyle=rgba('#fff6e8',.55);g.lineWidth=1.2;g.stroke()};
    // aft bulkhead
    ellipse(g,-292,0,15,92,grad(g,0,-92,0,92,['#b9b4bc','#55546c','#20203a']));
    sec(-292,-105,92,3);                    // aft shroud
    sec(-105,-30,101,19);                   // equipment bays
    sec(-30,292,74,41);                     // forward shell and light shield
    for(const x of[-262,-188,-105,-30])band(x,x>-106&&x<-29?101:x<-105?92:74,3);
    for(const x of[18,96,184,262])band(x,74,2.5);
    for(let i=0;i<4;i++){const y=-72+i*37;K.rrect(g,-99,y+4,62,28,3,rgba(i<2?'#fff4e4':'#1c1b38',i<2?.22:.28));line(g,-99,y+33,-37,y+33,rgba('#14122a',.5),1.2)}
    for(let i=0;i<3;i++)K.rrect(g,-250+i*46,18,30,46,4,rgba('#201e3c',.3));
    // golden handrails
    for(const[x0,x1,y]of[[-280,-120,-58],[-260,-130,8],[0,270,-48],[10,240,14],[-100,-36,-92]]){line(g,x0,y,x1,y,'#f0c25a',2.4);for(let x=x0;x<=x1;x+=(x1-x0)/4)line(g,x,y,x,y+6,'#a87c2c',2)}
    // open mouth
    ellipse(g,292,0,13,74,'#e8e4ee');ellipse(g,292,0,10.5,68,rgrad(g,296,8,70,['#000004','#0b0a1c','#3b3a58']));
    for(const k of[.76,.52]){g.beginPath();g.ellipse(292-6*(1-k),0,10.5*k,68*k,0,0,TAU);g.strokeStyle=rgba('#8c8ab4',.28);g.lineWidth=1.4;g.stroke()}
    // aperture door, swung open on its hinge at the top
    line(g,286,-76,300,-88,'#8a86a0',7);
    g.save();g.translate(300,-86);g.rotate(-.5);
    ellipse(g,20,-66,21,76,grad(g,0,-142,40,10,['#fffaf0','#b9bccc','#5c6080']));ellipse(g,25,-66,16,69,grad(g,0,-135,0,3,['#56587a','#22223e']));
    g.beginPath();g.ellipse(20,-66,21,76,0,0,TAU);g.strokeStyle=rgba('#fff6e0',.8);g.lineWidth=1.6;g.stroke();
    line(g,25,-132,25,0,rgba('#b0b0d0',.3),1.5);line(g,10,-66,41,-66,rgba('#b0b0d0',.3),1.5);g.restore();
    circle(g,298,-86,6,'#d0ccd8');
  }
  // the first pair of arrays: long, golden framed, roll-out blankets either side of a drum
  function array(side){
    const x=-12,y0=side*(side<0?92:88),y1=side*(side<0?132:146);
    line(c,x,side*60,x,y1,side<0?'#9a96ac':'#e4e0ee',8);
    const near=side>0,len=near?186:172,hw=near?150:136,sk=side*14;
    for(const k of[-1,1]){const yin=y1,yout=y1+side*len,xa=x+k*7,xb=x+k*hw*.72;
      const q=[[xa,yin],[xb,yin],[xb+sk,yout],[xa+sk,yout]];
      poly(c,q,grad(c,xa,yin,xb+sk,yout,near?['#2c3274','#141846','#3c4e98','#10133a']:['#1d2154','#0e1032','#28346e','#0a0c28']));
      for(let i=1;i<12;i++){const u=i/12;line(c,xa+sk*u,lerp(yin,yout,u),xb+sk*u,lerp(yin,yout,u),rgba(i%3?'#8ea4e8':'#e6b866',i%3?.26:.55),1)}
      for(let i=1;i<4;i++){const u=i/4,xx=lerp(xa,xb,u);line(c,xx,yin,xx+sk,yout,rgba('#c89a50',.5),1)}
      const sh=(t/L*2+(near?0:.5))%1;c.save();c.beginPath();q.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.closePath();c.clip();c.globalCompositeOperation='lighter';
      const yy=lerp(yin-side*60,yout+side*60,sh);c.fillStyle=grad(c,x,yy-35,x+30,yy+35,[[0,'rgba(120,160,255,0)'],[.5,'rgba(150,185,255,.28)'],[1,'rgba(120,160,255,0)']]);c.fillRect(x-hw,yy-50,hw*2,100);c.restore();
      line(c,xb,yin,xb+sk,yout,'#e8bc68',3);line(c,xa,yin,xa+sk,yout,'#a87e3c',2)}
    line(c,x,y1,x+sk,y1+side*(len+6),'#d8d2e4',3);
    for(const[yy,xx]of[[y1,x],[y1+side*len,x+sk]]){K.rrect(c,xx-hw*.72-4,yy-6,hw*1.44+8,12,6,grad(c,0,yy-6,0,yy+6,['#fff0c8','#b88a40','#4c340f']))}
  }
  function antenna(side){
    const x=side<0?108:152,y=side*(side<0?168:150),xe=side<0?x+26:x+36;
    line(c,x-16,side*66,xe,y,side<0?'#8d89a0':'#dcd8e8',4);
    at(c,xe,y,side*.3+.08*Math.sin(t*w*2+side),1,()=>{ellipse(c,0,0,35,17,grad(c,-35,-17,35,17,['#fffaf0','#aeb0c4','#484a6c']));ellipse(c,2,side*2,27,12,grad(c,-27,-12,27,12,['#6a6c90','#dddcea']));line(c,2,side*2,4,side*24,'#cfcbe0',2);circle(c,4,side*24,3.4,'#f0c25a')});
  }
}});
