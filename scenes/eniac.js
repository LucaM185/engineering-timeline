// ENIAC, 1946. A U of black panels in one-point perspective; two programmers replug it.
K.scene('eniac',{loop:14,poster:6.6,draw(c,t,s){
  const {TAU,clamp,lerp,prog,io,step,pulse,hash,noise,rgba,mix,grad,rgrad,at,poly,line,circle,ellipse,rrect,glow,puff}=K;
  const w=TAU/s.loop;
  // panel = [xl, top-left, bottom-left, xr, top-right, bottom-right]
  const panels=[];
  for(let i=0;i<6;i++){const x=430+i*140;panels.push({p:[x,142,590,x+136,142,590],z:1,i:i+3})}
  const side=(x0,x1,i,left)=>{const f=x=>{const u=left?(430-x)/530:(x-1266)/434;return[142-u*200,590+u*190]};const[a,b]=f(x0),[d,e]=f(x1);panels.push({p:[x0,a,b,x1,d,e],z:1+(left?430-x0:x1-1266)/600,i})};
  side(-100,78,0,true);side(84,268,1,true);side(274,426,2,true);
  side(1270,1400,9,false);side(1406,1550,10,false);side(1556,1720,11,false);
  const M=(p,u,v)=>[lerp(p[0],p[3],u),lerp(lerp(p[1],p[4],u),lerp(p[2],p[5],u),v)];
  const quad=(g,p,u0,v0,u1,v1,fill,st)=>poly(g,[M(p,u0,v0),M(p,u1,v0),M(p,u1,v1),M(p,u0,v1)],fill,st,1);
  const kz=(p,u,v)=>(lerp(p[2]-p[1],p[5]-p[4],u))/448;

  const cabinet=(g,P)=>{const p=P.p;
    quad(g,p,0,0,1,1,'#05080a');
    quad(g,p,.025,.012,.975,.985,grad(g,p[0],0,p[3],0,[[0,'#1d292c'],[.12,'#111a1d'],[.8,'#0b1114'],[1,'#18211f']]));
    // neon readout bezel
    quad(g,p,.08,.04,.92,.29,'#04070a',rgba('#c9a06a',.35));
    for(let a=0;a<8;a++)for(let b=0;b<10;b++){const[x,y]=M(p,.14+a*.103,.058+b*.023);circle(g,x,y,2.6*kz(p,.5,0),'#3a2a22')}
    // tube shelves
    for(let r=0;r<3;r++){const v=.33+r*.13;
      quad(g,p,.07,v,.93,v+.105,'#030506');
      for(let k=0;k<7;k++){const u=.13+k*.123,[x,y]=M(p,u,v+.09),z=kz(p,u,0);
        rrect(g,x-6*z,y-34*z,12*z,32*z,6*z,grad(g,x-6*z,0,x+6*z,0,[rgba('#9fc3c0',.4),rgba('#243234',.35),rgba('#ffd6a0',.22)]));
        rrect(g,x-7*z,y-5*z,14*z,9*z,2*z,'#5a4a34');line(g,x-3*z,y-30*z,x-3*z,y-12*z,rgba('#e8fff8',.35),1.2)}
      quad(g,p,.05,v+.105,.95,v+.118,grad(g,0,M(p,0,v+.1)[1],0,M(p,0,v+.12)[1],['#8a7656','#2b251c']));}
    // switches and sockets
    for(let r=0;r<2;r++)for(let k=0;k<5;k++){const[x,y]=M(p,.17+k*.165,.75+r*.062),z=kz(p,.5,0);circle(g,x,y,8*z,'#020303');circle(g,x,y,5.5*z,rgrad(g,x,y,5.5*z,['#7d8580','#171d1e'],x-2,y-2));line(g,x,y,x+5*z*Math.cos(hash(P.i*9+k+r)*6),y+5*z*Math.sin(hash(P.i*9+k+r)*6),'#d9d2bd',1.3)}
    for(let r=0;r<3;r++)for(let k=0;k<9;k++){const[x,y]=M(p,.11+k*.097,.875+r*.028),z=kz(p,.5,0);circle(g,x,y,3.2*z,'#a58a58');circle(g,x,y,1.8*z,'#010101')}
    for(const u of[.045,.955])for(let v=.04;v<1;v+=.09){const[x,y]=M(p,u,v);circle(g,x,y,1.6,'#758380')}
    line(g,...M(p,0,0),...M(p,0,1),rgba('#e6ad6e',.28),1.6);
  };
  const cable=(g,x0,y0,x1,y1,sag,col,wd=5)=>{const d=()=>{g.beginPath();g.moveTo(x0,y0);g.bezierCurveTo(x0,y0+sag,x1,y1+sag,x1,y1)};g.lineCap='round';d();g.strokeStyle='#030404';g.lineWidth=wd+2;g.stroke();d();g.strokeStyle=col;g.lineWidth=wd;g.stroke();g.save();g.translate(-1,-1.5);d();g.strokeStyle=rgba('#ffd9a6',.3);g.lineWidth=1.2;g.stroke();g.restore()};
  const room=g=>{
    g.fillStyle=grad(g,0,-60,0,600,[[0,s.sky[0]],[.6,'#1b2c2e'],[1,s.sky[1]]]);g.fillRect(-100,-60,1800,1020);
    // ceiling, ducts and cable trays
    for(let i=0;i<9;i++){const x=i*225-100;poly(g,[[x,-60],[x+14,-60],[800+(x-800)*.45+6,118],[800+(x-800)*.45,118]],'#070c0e')}
    g.fillStyle=grad(g,0,60,0,128,[[0,'#2d3b3c'],[.3,'#4d5a54'],[1,'#0b1011']]);g.fillRect(400,78,900,44);for(let x=430;x<1300;x+=108){g.fillStyle='#0b1011';g.fillRect(x,76,7,48)}
    panels.forEach(P=>cabinet(g,P));
    // draped patch cables
    for(let i=0;i<22;i++){const P=panels[Math.floor(hash(i+2)*9)],Q=panels.find(q=>q.i===P.i+1)||P;const a=M(P.p,.2+hash(i*3)*.7,.875+hash(i)*.05),b=M(Q.p,.2+hash(i*5)*.7,.875+hash(i*7)*.05);cable(g,...a,...b,20+hash(i*11)*55,['#171b1c','#33211a','#1c2a2b'][i%3],3.4)}
  };
  K.layer(c,'eniac-room',g=>{room(g);
    // glossy floor with mirrored cabinets
    g.save();g.beginPath();g.moveTo(-100,780);g.lineTo(430,590);g.lineTo(1266,590);g.lineTo(1700,780);g.lineTo(1700,960);g.lineTo(-100,960);g.clip();
    g.fillStyle='#10191a';g.fillRect(-100,580,1800,400);
    g.save();g.translate(0,1180);g.scale(1,-1);g.globalAlpha=.34;panels.filter(P=>P.z===1).forEach(P=>cabinet(g,P));g.restore();
    g.fillStyle=grad(g,0,590,0,900,[[0,rgba('#2b3a36',.25)],[.45,rgba('#6a4a2e',.28)],[1,rgba('#070a0a',.9)]]);g.fillRect(-100,590,1800,380);
    for(let i=-9;i<=9;i++)line(g,800+i*95,590,800+i*260,960,rgba('#000000',.35),2);
    for(const y of[608,636,678,742,838])line(g,-100,y,1700,y,rgba('#000000',.3),1.6);
    g.restore();
    g.fillStyle=rgrad(g,930,400,1000,[[0,'rgba(0,0,0,0)'],[.4,'rgba(0,0,0,.05)'],[1,'rgba(0,0,0,.66)']]);g.fillRect(-100,-60,1800,1020);
  },s.px*-6);

  // the computation: a wave runs down the machine, counters ripple, then everything clears
  const run=pulse(t,1.5,12.5,1.2);
  c.save();c.translate(s.px*-6,0);
  panels.forEach(P=>{const p=P.p,z=kz(p,.5,0),lag=P.i*.32,on=pulse(t,1.6+lag,9.4+lag,.5);
    const [mx]=M(p,.5,.5);
    // neon decade counters
    for(let a=0;a<8;a++){const tc=clamp(t-2-lag,0,7.6),rate=1.1+a*a*.22,d=t>11.9?0:Math.floor(tc*rate+(tc>0?hash(P.i*13+a)*3:0))%10;
      const[x,y]=M(p,.14+a*.103,.058+(9-d)*.023);circle(c,x,y,3.1*z,'#ffb066');puff(c,x,y,(9+4*on)*z,'#ff7a2e',.55+.45*on);
      if(P.z===1){circle(c,x,1180-y,2.6,rgba('#ff9a4e',.22))}}
    // tube filaments
    for(let r=0;r<3;r++){const v=.33+r*.13,surge=Math.exp(-Math.pow((t-(2.2+lag+r*.25))%1.9-.2,2)*14)*on;
      const[x0,y0]=M(p,.5,v+.07);puff(c,x0,y0,60*z,'#ff8e2b',.12+.22*surge+.02*noise(t*9+P.i*3+r));
      for(let k=0;k<7;k++){const u=.13+k*.123,[x,y]=M(p,u,v+.09),zz=kz(p,u,0),h=hash(P.i*31+r*7+k),a=.45+.12*Math.sin(t*w*(20+k)+h*9)+.5*surge*(h>.3);
        c.globalAlpha=clamp(a);rrect(c,x-2*zz,y-24*zz,4*zz,15*zz,2*zz,'#ffb45a');c.globalAlpha=1;if(k%2===0||surge>.4)puff(c,x,y-16*zz,11*zz,'#ffa040',.6*a)}}
    // indicator lamp above each cabinet
    const[lx,ly]=M(p,.5,.021);const lit=on>.5&&Math.sin(t*w*34+P.i*2)>-.2;circle(c,lx,ly,3.5*z,lit?'#8dffd8':'#1f3b35');if(lit)puff(c,lx,ly,12*z,'#56e8c0',.7);
  });
  c.restore();

  // hanging lamps
  for(const[x,y,k]of[[560,96,0],[1110,120,1]]){const sway=.008*Math.sin(t*w*2+k*2);at(c,x+s.px*-18,-60,sway,1,()=>{const Y=y+60;line(c,0,0,0,Y,'#080b0c',4);
    c.save();c.globalCompositeOperation='lighter';c.fillStyle=grad(c,0,Y,0,Y+620,[rgba('#ffc477',.2),rgba('#ffc477',0)]);c.beginPath();c.moveTo(-34,Y+14);c.lineTo(34,Y+14);c.lineTo(240,Y+620);c.lineTo(-240,Y+620);c.fill();c.restore();
    c.fillStyle=grad(c,-52,0,52,0,['#10211f','#3f6a60','#0d1a19']);c.beginPath();c.moveTo(-54,Y+16);c.bezierCurveTo(-46,Y-12,-22,Y-20,0,Y-22);c.bezierCurveTo(22,Y-20,46,Y-12,54,Y+16);c.fill();
    ellipse(c,0,Y+16,50,8,'#ffe6b8');glow(c,0,Y+20,110,'#ffcc80',.75)})}

  // two-bone arm reaching a target
  const arm=(sx,sy,hx,hy,l1,l2,bend,sleeve,skin)=>{let dx=hx-sx,dy=hy-sy,d=Math.min(Math.hypot(dx,dy),l1+l2-1);const a=Math.atan2(dy,dx),b=Math.acos(clamp((l1*l1+d*d-l2*l2)/(2*l1*d),-1,1)),ex=sx+Math.cos(a+b*bend)*l1,ey=sy+Math.sin(a+b*bend)*l1,fx=sx+Math.cos(a)*d,fy=sy+Math.sin(a)*d;
    line(c,sx,sy,ex,ey,sleeve,18);line(c,ex,ey,fx,fy,skin,10);line(c,sx,sy,lerp(sx,ex,.7),lerp(sy,ey,.7),sleeve,21);circle(c,fx,fy,7.5,skin);line(c,sx-2,sy-8,ex-2,ey-7,rgba('#ffd5a0',.55),2);line(c,ex,ey-4,fx,fy-4,rgba('#ffdcb0',.6),1.8);return[fx,fy]};
  // woman seen in profile facing +x, feet at origin, about 330 tall
  const woman=(o)=>{const{blouse,bl2,skirt,sk2,hair,lean,head}=o,skin='#c48a68';
    // legs and shoes
    for(const[dx,col]of[[-20,'#7a5240'],[16,'#b98266']]){c.fillStyle=col;c.beginPath();c.moveTo(dx-11,-100);c.quadraticCurveTo(dx-15,-62,dx-5,-14);c.lineTo(dx+5,-14);c.quadraticCurveTo(dx+9,-60,dx+11,-100);c.fill();
      c.fillStyle='#1c100d';c.beginPath();c.moveTo(dx-9,-18);c.quadraticCurveTo(dx+4,-20,dx+22,-8);c.quadraticCurveTo(dx+26,0,dx+16,0);c.lineTo(dx+2,0);c.lineTo(dx-2,-7);c.lineTo(dx-5,0);c.lineTo(dx-10,0);c.fill()}
    // skirt
    c.fillStyle=grad(c,-45,0,45,0,[sk2,skirt,sk2]);c.beginPath();c.moveTo(-24,-184);c.bezierCurveTo(-44,-160,-38,-120,-46,-78);c.quadraticCurveTo(0,-66,42,-80);c.bezierCurveTo(32,-122,34,-160,22,-184);c.fill();
    for(const x of[-24,-4,18])line(c,x*.5,-166,x,-80,rgba('#000000',.25),2.5);line(c,-27,-176,-45,-82,rgba('#ffcf98',.6),2);
    at(c,0,-182,lean,1,()=>{
      // blouse
      c.fillStyle=grad(c,-30,-90,34,0,[blouse,bl2]);c.beginPath();c.moveTo(-23,2);c.bezierCurveTo(-27,-30,-37,-64,-24,-86);c.quadraticCurveTo(-10,-100,10,-96);c.bezierCurveTo(26,-88,38,-62,24,-44);c.bezierCurveTo(18,-30,20,-16,22,2);c.fill();
      line(c,-22,-2,21,-2,'#21140f',7);c.strokeStyle=rgba('#ffd6a2',.75);c.lineWidth=2.2;c.beginPath();c.moveTo(-23,0);c.bezierCurveTo(-27,-30,-37,-64,-24,-86);c.quadraticCurveTo(-18,-94,-8,-96);c.stroke();
      line(c,4,-96,13,-78,'#efe0c4',5);
      // neck, face, rolled hair
      at(c,4,-100,head,1,()=>{rrect(c,-7,-10,14,18,5,'#ad765a');
        c.fillStyle=skin;c.beginPath();c.moveTo(-12,-38);c.bezierCurveTo(4,-50,20,-42,19,-30);c.lineTo(25,-20);c.lineTo(19,-17);c.bezierCurveTo(21,-8,14,-1,5,-3);c.bezierCurveTo(-8,-4,-14,-18,-12,-38);c.fill();
        line(c,11,-27,16,-27,'#2a1710',2);line(c,9,-32,18,-32,'#4a2b1c',1.5);line(c,15,-11,19,-11,'#8d3b30',2.6);
        c.fillStyle=hair;c.beginPath();c.moveTo(18,-36);c.bezierCurveTo(16,-58,-18,-60,-24,-38);c.bezierCurveTo(-30,-22,-28,-4,-16,2);c.bezierCurveTo(-4,4,-4,-12,-3,-20);c.bezierCurveTo(-2,-34,6,-38,18,-36);c.fill();
        circle(c,10,-45,10,hair);circle(c,-20,-6,11,hair);circle(c,-6,-18,3.4,skin);
        c.strokeStyle=rgba('#ffc98a',.75);c.lineWidth=2;c.beginPath();c.arc(10,-45,10,3.4,5.4);c.stroke();c.beginPath();c.moveTo(-23,-40);c.bezierCurveTo(-18,-56,-6,-57,3,-54);c.stroke()});
    });
  };
  // plugging motion: carry a plug from one socket to the next and back over the loop
  const cyc=(a,b,d,e)=>step(t,a,b)*(1-step(t,d,e));

  // programmer A, at a rolling function table on the right
  const ax=1215+s.px*-24,ay=784;
  ellipse(c,ax+40,ay+2,150,14,rgba('#020303',.6));
  // the function table: a cart with rows of dials
  at(c,ax+66,ay,0,1,()=>{rrect(c,0,-262,128,236,8,grad(c,0,0,128,0,['#27363a','#141d20','#0a0f11']));line(c,3,-261,124,-261,'#c99a62',3);line(c,2,-258,2,-30,rgba('#ffcf98',.5),2);
    for(let r=0;r<7;r++)for(let k=0;k<4;k++){const x=20+k*29,y=-236+r*26;circle(c,x,y,9,'#05080a');circle(c,x,y,6,'#4c5856');const a=hash(r*4+k)*6+(r===2&&k===0?cyc(3,3.6,10,10.6)*2.2:0);line(c,x,y,x+6*Math.cos(a),y+6*Math.sin(a),'#f0e2c0',1.6)}
    rrect(c,12,-56,104,18,4,'#060a0b');for(const x of[18,110]){circle(c,x,-14,14,'#050707');circle(c,x,-14,5,'#6a716c')}});
  {const q=cyc(2.4,3.2,10.2,11),q2=step(t,4.4,5.2)*(1-step(t,7.6,8.4)),breathe=Math.sin(t*w*5);
    const hx=ax+lerp(34,86,q),hy=ay+lerp(-168,-184,q)+q2*(-48)+3*Math.sin(t*w*14)*q;
    at(c,ax,ay,0,1.02,()=>woman({blouse:'#e3d3b4',bl2:'#7d6a56',skirt:'#5b2f2c',sk2:'#2b1716',hair:'#3a1f14',lean:.04+.07*q+.006*breathe,head:.08+.1*q-.12*q2}));
    arm(ax+6,ay-265,hx,hy,54,52,1,'#d9c6a4','#c48a68')}

  // programmer B, replugging a long cable into the centre cabinet
  const bx=985+s.px*-30,by=808;
  ellipse(c,bx,by+2,120,14,rgba('#020303',.6));
  {const m=step(t,3.4,5)*(1-step(t,9,10.6)),reach=Math.sin(m*Math.PI);
    const sock0=[898+s.px*-6,550],sock1=[874+s.px*-6,458];
    const hx=lerp(sock0[0]+6,sock1[0]+6,m)+reach*16,hy=lerp(sock0[1],sock1[1],m)+reach*30+2*Math.sin(t*w*18)*(1-reach);
    const hx2=bx-34,hy2=by-196+10*Math.sin(t*w*3);
    c.save();c.translate(bx,by);c.scale(-1.1,1.1);c.translate(-bx,-by);
    at(c,bx,by,0,1,()=>woman({blouse:'#4f7a72',bl2:'#1c332f',skirt:'#3b3a46',sk2:'#191922',hair:'#8a5328',lean:.07+.05*reach,head:-.04-.16*m}));c.restore();
    // cable from the rack, through her other hand, to the plug
    cable(c,1085+s.px*-6,578,hx2,hy2,110,'#8c3a26',7);cable(c,hx2,hy2,hx+6,hy+2,95,'#8c3a26',7);
    arm(bx+2,by-292,hx2,hy2,58,56,-1,'#3f655e','#ad765a');
    const[fx,fy]=arm(bx-6,by-286,hx,hy,62,60,-1,'#53827a','#c48a68');
    rrect(c,fx-19,fy-5,18,10,3,'#c9a25c');line(c,fx-19,fy,fx-27,fy,'#e8d6a4',3.5);
    const spark=pulse(t,5,5.9,.15)+pulse(t,10.6,11.5,.15);if(spark>0){glow(c,fx-28,fy,38,'#9fe8ff',spark);for(let i=0;i<6;i++){const a=i+Math.floor(t*14)*1.7;line(c,fx-28,fy,fx-28+Math.cos(a)*14,fy+Math.sin(a)*14,rgba('#dff8ff',spark),1.3)}}}

  // papers and a stool in the foreground
  at(c,s.px*-38,0,0,1,()=>{rrect(c,1340,800,110,16,6,'#3b2a1d');line(c,1342,801,1448,801,'#d69c5e',2.5);for(const[x,d]of[[1352,-14],[1438,14]])line(c,x,814,x+d,920,'#241a13',11);
    poly(c,[[1356,798],[1420,790],[1434,798],[1368,806]],'#d8c8a4');for(let i=0;i<4;i++)line(c,1370+i*3,795+i*2.4,1416+i*3,790+i*2.4,rgba('#584632',.6),1)});

  // warm dust, and a soft flash when the answer lands
  for(let i=0;i<60;i++){const x=hash(i*3)*1400+100+30*Math.sin(t*w+i),y=hash(i*7)*600+80+20*Math.sin(t*w*2+i*3);circle(c,x,y,.7+hash(i),rgba('#ffd9a0',.12+.2*(.5+.5*Math.sin(t*w*(2+i%3)+i))))}
  const flash=pulse(t,10.9,12.4,.4);if(flash>0)glow(c,850,260,720,'#ffb060',.16*flash);
}});
