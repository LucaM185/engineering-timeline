// Reference scene: Wright Flyer, Kitty Hawk.
K.scene('wright',{loop:16,poster:7.5,draw(c,t,s){
  const {lerp,prog,step,at,line,poly,circle,ellipse,rgba,grad,noise,hash,TAU}=K;
  c.translate(1600,0);c.scale(-1,1); // mirrored so the take-off happens clear of the caption, bottom left
  // sky, low sun, slow clouds. Clouds wrap over the loop so the last frame meets the first.
  K.sky(c,s); K.sun(c,1180,430,34,'#fff0c8');
  for(let i=0;i<6;i++){const w=300+hash(i)*260,x=((hash(i+4)*2100+t/s.loop*2100*(i%2?1:0)*1+0)%2100)-250;
    K.cloud(c,x+s.px*-20,130+hash(i+9)*210,w,i+1,'#fff1d6','#b49a92',.75)}
  // sea on the horizon, far dunes, then sand
  K.sea(c,t,560,640,'#8fa0a0','#c9ad86','#fff3d0',1180,.5);
  K.layer(c,'wr-dunes',g=>{
    K.ridge(g,628,20,.004,3,'#c79f70'); K.ridge(g,668,22,.0028,11,'#b58754');
    g.fillStyle=grad(g,0,690,0,900,['#d3a469','#8d6238']);g.fillRect(-100,712,1800,250);
    K.ridge(g,718,9,.003,5,grad(g,0,700,0,900,['#dcb077','#80572f']));
    for(let i=0;i<260;i++){const y=735+hash(i)*170,x=hash(i*3)*1800-100;line(g,x,y,x+30+hash(i*2)*70,y+noise(i)*2,rgba(i%2?'#f1cd96':'#6d4826',.16),1.4)}
    // launch rail
    line(g,160,742,820,742,'#4c3520',7);line(g,160,739,820,739,'#a57b4c',2);
    for(let x=180;x<820;x+=52)line(g,x,746,x,754,'#3c2918',5);
  },s.px*-14);
  // beach grass bending in the wind
  for(let i=0;i<90;i++){const x=hash(i*7)*1800-100,y=770+hash(i*3)*120,h=20+hash(i)*30,b=9+7*Math.sin(t*TAU/s.loop*12+x*.01);
    c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+b*.3,y-h*.6,x+b*1.6,y-h);c.strokeStyle=i%3?'#8a7440':'#5f5230';c.lineWidth=2;c.stroke()}
  // flight path: roll along the rail, lift off, undulate, fly out right. Hidden at both loop ends.
  const roll=step(t,1.2,4.4),fly=prog(t,4.2,14.6),x=lerp(330,760,roll*roll)+fly*fly*1350+fly*160;
  const lift=K.out(prog(t,4.2,9)),bob=lift*(16*Math.sin(t*1.7)+8*noise(t*1.3));
  const y=680-lift*265+bob,pitch=-.07*K.pulse(t,4,8,1.2)-.02*lift+lift*.03*Math.cos(t*1.7);
  const a=K.pulse(t,0,15.6,.7),spin=t<1?t*.4:t;
  c.globalAlpha=a;
  ellipse(c,x+20,748,190-lift*50,9,rgba('#3a2414',.38*(1-lift*.6)));
  K.emit(t,16,1.6,(i,u)=>{const ex=lerp(330,760,Math.pow(step(i/16,1.2,4.4),2));K.puff(c,ex-90-u*130,742-u*34,14+u*52,'#e9c592',.4*(1-u)*a)},1.6,4.9);
  // Wilbur, running alongside and then stopping
  const wx=lerp(420,900,step(t,1.6,6)),run=t>1.6&&t<5.6?t*9:0;c.globalAlpha=K.pulse(t,0,16,.7);
  at(c,wx,738,.06*(run?1:0),1.15,()=>{const l=run?Math.sin(run)*13:4;c.lineWidth=7;
    for(const k of[1,-1]){c.beginPath();c.moveTo(0,-30);c.lineTo(l*k*.6,-14);c.lineTo(l*k,0);c.strokeStyle='#2b2320';c.stroke()}
    line(c,0,-32,2,-56,'#32282a',13);line(c,1,-54,run?14:8,-38+l*.3,'#2b2320',5);circle(c,4,-68,7,'#c08e68');ellipse(c,4,-73,10,4,'#231c1a')});
  c.globalAlpha=a;
  at(c,x,y,pitch,1.5,()=>flyer(c,spin));
  c.globalAlpha=1;

  function flyer(c,t){ // three-quarter side view, nose to the right, light from upper left
    const cloth=grad(c,0,-60,0,40,['#fff5dc','#d9bd8f']),wood='#7a5230',dark='#3f2a1a',wire=rgba('#3a2a20',.55);
    const wing=(y,sh)=>{poly(c,[[-128,y-14],[92,y-14],[128,y+13],[-92,y+13]],sh);line(c,-92,y+13,128,y+13,'#9a7548',2.5);line(c,-128,y-14,92,y-14,'#fffaf0',1.5);
      for(let i=1;i<11;i++){const u=i/11;line(c,lerp(-128,-92,0)+u*220,y-14,-92+u*220,y+13,rgba('#8a6a40',.32),1)}};
    for(const o of[-1,1]){line(c,-70,-6+o*5,-196,-14+o*24,wood,2.2);line(c,60,20+o*3,190,4+o*9,wood,2.4)}   // booms
    for(const k of[0,13])poly(c,[[-212+k,-50],[-190+k,-50],[-186+k,16],[-208+k,16]],grad(c,0,-50,0,16,['#fbecca','#c5a673']),dark,1); // twin rudders
    wing(34,grad(c,0,20,0,48,['#e9d0a2','#b48f5e']));
    K.rrect(c,-14,8,40,20,3,dark);for(let i=0;i<4;i++)K.rrect(c,-10+i*9,2,6,9,1,'#6d6a66');   // engine
    line(c,42,24,84,26,'#2c2726',9);circle(c,90,21,7,'#c08e68');ellipse(c,90,16,8,4,'#201a18');            // Orville, prone
    for(let i=0;i<6;i++){const u=i/5,xb=-122+u*212,xf=-90+u*212;line(c,xb,-60,xb,22,wood,2.4);line(c,xf,-36,xf,44,wood,3);
      if(i<5){line(c,xf,-36,xf+42,44,wire,.9);line(c,xf+42,-36,xf,44,wire,.9)}}
    wing(-50,cloth);
    for(const k of[-60,30])K.prop(c,k-26,-8,45,t+k,.34,2,'#8a5a30');
    poly(c,[[168,-10],[214,-10],[224,2],[178,2]],cloth,dark,1);poly(c,[[168,12],[214,12],[224,23],[178,23]],'#dcc08f',dark,1);line(c,196,-4,198,18,wood,2); // elevator
    line(c,-70,58,140,58,dark,3.5);line(c,140,58,166,40,dark,3);line(c,-50,46,-46,58,dark,3);line(c,80,46,84,58,dark,3);              // skids
  }
}});
