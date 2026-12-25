// Concorde: climbs out nose drooped on four reheats, raises nose and visor, goes supersonic as the sun rises in the west.
K.scene('concorde',{loop:16,poster:11,draw(c,t,s){
  const {TAU,clamp,lerp,prog,step,pulse,at,line,poly,circle,ellipse,rgba,grad,rgrad,noise,hash,glow,puff,mix}=K;
  const L=s.loop,px=s.px;
  const hi=step(t,3,9.5)*(1-step(t,13.8,16));         // altitude: 0 among the clouds, 1 at the edge of space
  const dawn=step(t,7.5,13)*(1-step(t,13.8,16));
  // one sky fill: the drifting page colours, darkening towards space as we climb
  K.sky(c,s,[[0,mix(s.sky[0],'#02061c',hi*.85)],[.25,mix(mix(s.sky[0],s.sky[1],.5),'#0a1446',hi*.55)],[.5,mix(s.sky[1],'#1c2066',hi*.3)],[.82,s.sky[2]]]);
  c.globalAlpha=.25+.6*hi;K.stars(c,t*TAU/L*2.5,150,420,c.globalAlpha,5);c.globalAlpha=1;
  // the horizon bends as we climb
  const hz=640+40*hi,bend=18+105*hi,hy=x=>hz+bend*Math.pow((x-800)/900,2);
  // sun climbing back over the western horizon (ahead of the nose)
  const sx=1290+px*-4,sy=hy(sx)+52-118*dawn;
  const halo=K.sprite('concorde-halo',256,256,g=>{g.fillStyle=rgrad(g,128,128,128,[[0,rgba('#ff8a5a',1)],[.3,rgba('#ff8a5a',.45)],[.65,rgba('#ff8a5a',.1)],[1,rgba('#ff8a5a',0)]]);g.fillRect(0,0,256,256)});
  c.globalAlpha=.16+.3*dawn;c.drawImage(halo,sx-600,hy(sx)-420,1200,840);c.globalAlpha=1;
  if(dawn>.01){K.sun(c,sx,sy,26+8*dawn,'#ffe9b8',.3+.7*dawn);
    for(let i=0;i<9;i++){const a=-Math.PI*(.05+.9*i/8),w=.018+.014*hash(i);c.fillStyle=rgrad(c,sx,sy,520,[[0,rgba('#ffd0a0',.2*dawn)],[1,rgba('#ffd0a0',0)]]);
      c.beginPath();c.moveTo(sx,sy);c.arc(sx,sy,520,a-w,a+w);c.fill()}}
  // cloud deck: base, then rows of cloud tops receding to the horizon
  const planet=()=>{c.beginPath();c.moveTo(-100,960);for(let x=-100;x<=1700;x+=40)c.lineTo(x,hy(x));c.lineTo(1700,960);c.closePath()};
  planet();c.fillStyle=grad(c,0,hz,0,900,['#d98f98','#7a5c9a','#35265c','#1d1640']);c.fill();
  c.save();planet();c.clip();
  const rows=[[5,190,2,.6,'#ffc4a8','#8a679c'],[24,280,3,.75,'#ffb9a6','#755694'],[62,420,4,.85,'#e9a3ae','#554084'],[130,620,6,.9,'#c58cb4','#35285f'],[235,820,8,.85,'#9a74ac','#241a4a']];
  // each row is baked once into one soft, wrapping strip and drawn in a single piece; the planet clip gives the curve
  rows.forEach(([dy,w,v,a,li,sh],r)=>{const span=2300,H=w*.8,k=Math.max(.25,Math.round(K.q*10)/20);
    const strip=K.sprite('concorde-row'+r+'@'+k,Math.ceil((span+1840)*k),Math.ceil(H*k),g=>{g.scale(k,k);const n=Math.ceil(span/(w*.5));
      for(let i=0;i<n;i++){const x=i/n*span+hash(r*31+i)*w*.3;
        for(const o of[-span,0,span])K.cloud(g,x+o,H*.36+hash(i*3+r)*dy*.25+6,w*(.8+.5*hash(i+r*7)),r*5+(i%3)+1,li,sh,a)}});
    const off=(t/L*span*(r<2?1:r<4?2:3)+px*v*4+span*2)%span,y=hz+dy*(1-.15*hi)-H*.36+(r>1?bend*.3:0);
    c.drawImage(strip,off*k,0,1800*k,strip.height,-100,y,1800,H)});
  c.fillStyle=grad(c,0,hz,0,hz+120,[rgba('#ffb0a0',.35),rgba('#ffb0a0',0)]);c.fillRect(-100,hz-10,1800,160);
  c.globalAlpha=.4*dawn;c.drawImage(halo,sx-360,hz-90,720,240);c.globalAlpha=1;
  c.restore();
  // atmosphere limb
  for(const[w,a,col]of[[34,.07,'#7a8cff'],[16,.14,'#a9a4ff'],[6,.3,'#ffc2b0'],[2,.85,'#fff0e0']]){c.beginPath();for(let x=-100;x<=1700;x+=40)c.lineTo(x,hy(x)-w*.35);c.strokeStyle=rgba(col,a*(.4+.6*hi));c.lineWidth=w;c.stroke()}

  // flight path
  const u=t/L,d=u-.5,X=800+240*d+172000*Math.pow(d,7);
  const Y=lerp(560,350,K.out(prog(t,.5,7)))-40*step(t,9,13)-200*Math.pow(prog(t,12.5,16),2)+7*Math.sin(t*TAU/L*5)+3*noise(t*2.3);
  const pitch=-.17*(1-step(t,4,9.5))-.035-.1*step(t,12.8,15.5);
  const droop=1-step(t,4.6,7.2),visor=step(t,6.2,7.8);
  const burn=1-.35*step(t,11,12.5),mach=pulse(t,8.4,12.6,.9);
  // clouds torn past in front while low
  const wisps=(front)=>{for(let i=0;i<7;i++){const x=2000-((t/L*(front?2:3)*2400+hash(i*9+(front?3:0))*2400)%2400)-300,y=(front?760:200)+hash(i*5)*(front?120:460);
    c.fillStyle=rgrad(c,0,0,1,[[0,rgba('#f3c4d0',front?.3:.14)],[1,rgba('#f3c4d0',0)]]);at(c,x,y+px*-6,0,[150+hash(i)*200,7+hash(i+2)*14],()=>{circle(c,0,0,1,c.fillStyle)})}};
  wisps(false);
  at(c,X+px*-10,Y,pitch,.93,()=>{
    // thin exhaust haze
    for(let i=0;i<14;i++){const a=(t*1.9+i/14)%1;puff(c,-620-a*520,86+a*14+noise(i*7+t*5)*8*a,12+a*50,'#e8c4d4',.16*(1-a)*Math.min(1,a*5))}
    plane();
    // brief soft vapour cone as she punches through
    const vap=pulse(t,8.3,10,.55);if(vap>0){const nx=190-200*prog(t,8.3,10);
      for(let n=0;n<4;n++){const len=190+n*45,h=135+n*26;c.beginPath();c.moveTo(nx,8);c.quadraticCurveTo(nx-len*.3,8-h*.75,nx-len,8-h);c.quadraticCurveTo(nx-len*.72,20,nx-len,20+h*.8);c.quadraticCurveTo(nx-len*.3,8+h*.6,nx,8);
        c.fillStyle=grad(c,nx,0,nx-len,0,[[0,rgba('#ffffff',0)],[.45,rgba('#f2eeff',.12*vap)],[.8,rgba('#e6dcff',.09*vap)],[1,rgba('#e6dcff',0)]]);c.fill()}
      for(let n=0;n<30;n++){const q=hash(n*3)*2-1;puff(c,nx-150-70*hash(n)+18*noise(n+t*7),8+q*130,24+30*hash(n*7),'#f4f0ff',.22*vap*(1-q*q*.5))}}
    // shock cone wrapping the airframe
    if(mach>0){c.save();c.globalCompositeOperation='lighter';
      for(let k=0;k<3;k++){const nx=505-k*285,h=(k?175:240)*(1+.04*Math.sin(t*19+k*2)),len=230+k*30,a=mach*(.55-k*.11);
        for(const sg of[-1,1]){c.beginPath();c.moveTo(nx,8);c.quadraticCurveTo(nx-len*.45,8+sg*h*.55,nx-len,8+sg*h);
          c.strokeStyle=grad(c,nx,0,nx-len,0,[rgba('#ffffff',a),rgba('#a8c8ff',a*.4),rgba('#a8c8ff',0)]);c.lineWidth=3;c.stroke();c.lineWidth=16;c.globalAlpha=.3;c.stroke();c.globalAlpha=1}
        c.beginPath();c.ellipse(nx-150,8,20,h*.54,0,-1.45,1.45);c.strokeStyle=rgba('#cfe0ff',a*.35);c.lineWidth=7;c.stroke()}
      c.restore()}
  });
  wisps(true);

  function plane(){
    const white=grad(c,0,-28,0,28,[[0,'#ffffff'],[.4,'#f3eef8'],[.72,'#b9aed2'],[1,mix('#7a6a9e','#ff9a78',.25+.5*dawn)]]);
    // a reheat jet: long, slim, violet-edged, with a chain of shock diamonds
    const jet=(x,y,seed)=>{const l=(250+14*noise(t*17+seed))*burn;
      for(const[w,k,cols]of[[10,1,['#ffe0c0','#ff8a5a','#b060e0']],[4.5,.72,['#ffffff','#ffd9a0','#ff8a6a']]]){
        c.beginPath();c.moveTo(x,y-w*.7);c.bezierCurveTo(x-l*k*.25,y-w*1.1,x-l*k*.6,y-w*.4,x-l*k,y);c.bezierCurveTo(x-l*k*.6,y+w*.4,x-l*k*.25,y+w*1.1,x,y+w*.7);
        c.fillStyle=grad(c,x,0,x-l*k,0,[[0,rgba(cols[0],.95)],[.45,rgba(cols[1],.75)],[1,rgba(cols[2],0)]]);c.fill()}
      for(let n=0;n<7;n++){const dx=x-14-n*l*.095,f=1-n/8;poly(c,[[dx+9*f,y],[dx,y-5*f],[dx-9*f,y],[dx,y+5*f]],rgba('#f4f8ff',.95*f))}
      glow(c,x-6,y,24,'#ffb0a0',.6)};
    // one paired nacelle: square intake lip forward, two nozzles aft
    const nac=(x,y,far)=>at(c,x,y,0,far?.8:1,()=>{
      for(const ny of[-8,10]){poly(c,[[-96,ny-7],[-122,ny-6],[-122,ny+6],[-96,ny+7]],grad(c,0,ny-7,0,ny+7,['#e0c4c0','#43304c']));ellipse(c,-122,ny,2.5,6,'#ffd7a0')}
      poly(c,[[150,-17],[126,20],[-100,22],[-104,-17]],grad(c,0,-18,0,22,far?['#8d80ac','#4a3e70']:[[0,'#f2ecfa'],[.3,'#c6bbda'],[.75,'#776a98'],[1,'#c08890']]));
      poly(c,[[150,-17],[137,-17],[113,19],[126,20]],'#1c1434');line(c,150,-17,126,20,'#fffaf4',2);
      line(c,139,-16,-102,-16,rgba('#ffffff',.7),1.6);line(c,130,2,-100,3,rgba('#3a2a5a',.55),1.5);for(const q of[60,0,-55])line(c,q,-16,q-3,20,rgba('#3a2a5a',.35),1.1)});
    // far wing and fin
    poly(c,[[120,-6],[-260,-40],[-330,-40],[-300,-4]],grad(c,0,-40,0,0,['#b7acd0','#62548a']));
    nac(-290,36,1);
    const fin=()=>{c.beginPath();c.moveTo(-205,-20);c.bezierCurveTo(-290,-40,-350,-100,-408,-156);c.lineTo(-452,-156);c.lineTo(-442,-16);c.closePath()};
    fin();c.fillStyle=grad(c,-450,-150,-260,-20,['#ffffff','#ddd4ec','#a497c0']);c.fill();
    c.save();fin();c.clip();poly(c,[[-470,-134],[-360,-134],[-346,-120],[-470,-120]],'#23338c');poly(c,[[-470,-115],[-341,-115],[-330,-103],[-470,-103]],'#cf2f44');c.restore();
    line(c,-430,-152,-418,-24,rgba('#4a3a70',.45),1.5);line(c,-434,-92,-422,-90,rgba('#4a3a70',.5),1.2);
    c.beginPath();c.moveTo(-205,-20);c.bezierCurveTo(-290,-40,-350,-100,-408,-156);c.strokeStyle='#fffdf8';c.lineWidth=2.4;c.stroke();
    // fuselage
    const body=()=>{c.beginPath();c.moveTo(372,-21);c.bezierCurveTo(300,-26,200,-26,100,-25);c.lineTo(-290,-23);c.bezierCurveTo(-370,-20,-440,-14,-500,-9);c.lineTo(-500,-5);c.bezierCurveTo(-420,4,-340,22,-250,26);c.lineTo(300,27);c.bezierCurveTo(330,27,355,25,372,23);c.closePath()};
    body();c.fillStyle=white;c.fill();
    c.save();body();c.clip();line(c,-480,-7,372,3,'#2b3a90',3.5);
    for(let x=-262;x<290;x+=13)K.rrect(c,x,-11,4,6,2,'#332a5c');
    for(const x of[-280,30,300]){c.strokeStyle=rgba('#4a3a70',.5);c.lineWidth=1.2;c.strokeRect(x,-17,11,28)}
    const gx=lerp(460,-500,prog(t,9.6,13.4));c.fillStyle=grad(c,gx-100,0,gx+100,0,[[0,rgba('#ffd9a0',0)],[.5,rgba('#ffd9a0',.7*pulse(t,9.6,13.4,1))],[1,rgba('#ffd9a0',0)]]);c.fillRect(gx-100,-30,200,60);
    c.restore();
    line(c,-290,-23,368,-22,'#ffffff',2);
    // drooping nose and sliding visor
    at(c,372,1,droop*.215,1,()=>{
      // windscreen revealed under the lowered visor
      if(visor<1){poly(c,[[-2,-21],[14,-30],[34,-14],[30,-11]],'#241c48');line(c,6,-23,16,-28,'#ffd9b0',1.3);line(c,12,-25,24,-15,'#b9aed2',1.6)}
      c.beginPath();c.moveTo(0,-22);
      c.bezierCurveTo(14,lerp(-19,-28,visor),24,lerp(-16,-23,visor),36,-15);
      c.bezierCurveTo(78,-6,120,4,152,11);c.quadraticCurveTo(120,17,80,18);c.bezierCurveTo(50,21,24,22,0,22);c.closePath();
      c.fillStyle=white;c.fill();
      line(c,36,-15,150,10,'#fffdfa',1.8);line(c,0,3,148,11,'#2b3a90',2.5);
      if(visor>.3){c.globalAlpha=(visor-.3)/.7;poly(c,[[2,-19],[14,-22],[30,-14],[10,-13]],'#2b2350');c.globalAlpha=1}
      line(c,150,11,172,14,'#6a5a80',1.6); // pitot probe
      line(c,0,-22,0,22,rgba('#4a3a70',.35),1);
    });
    // near wing: the whole ogival delta, seen from a little below
    const edge=()=>{c.moveTo(264,8);c.bezierCurveTo(140,20,50,34,-40,78);c.bezierCurveTo(-120,122,-180,172,-274,184);c.quadraticCurveTo(-312,188,-330,178)};
    const wing=()=>{c.beginPath();edge();c.lineTo(-354,20);c.closePath()};
    wing();c.fillStyle=grad(c,30,0,-170,180,[[0,'#f4eefc'],[.3,'#b4a6d0'],[.72,'#8272a8'],[1,mix('#a88ab4','#e89a90',dawn)]]);c.fill();
    c.save();wing();c.clip();
    c.fillStyle=grad(c,0,10,-25,62,[[0,rgba('#3a2a60',.35)],[1,rgba('#3a2a60',0)]]);c.fillRect(-370,0,660,200);
    for(const[a,b,d,e]of[[120,20,-348,62],[30,45,-345,106],[-80,100,-340,148]])line(c,a,b,d,e,rgba('#3a2a60',.25),1.2);
    c.restore();
    c.beginPath();edge();c.strokeStyle=mix('#ffffff','#ffd2a0',dawn);c.lineWidth=3.4;c.stroke();
    line(c,-330,178,-354,20,'#e9def4',2);for(const q of[.3,.62])line(c,-354+24*q+12,20+158*q,-354+24*q+15,20+158*(q+.28),rgba('#3a2a60',.55),1.6); // elevons
    // the two paired nacelles under the wing, four reheats
    for(const[x,y]of[[-262,62],[-276,126]]){jet(x-122,y-8,y);jet(x-122,y+10,y+3);nac(x,y,0)}
  }
}});
