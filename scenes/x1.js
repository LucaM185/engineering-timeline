// Bell X-1: dropped from a B-29 over the Mojave, lights four chambers, goes supersonic.
K.scene('x1',{loop:16,poster:11.15,draw(c,t,s){
  const {TAU,clamp,lerp,prog,step,io,out,inn,at,line,poly,circle,ellipse,rgba,mix,grad,rgrad,noise,hash,glow,puff,pulse}=K;
  const L=s.loop,W=TAU/L;
  // ---- sky, sun, high cirrus
  K.sky(c,s,[[0,mix(s.sky[0],'#020a22',.45)],[.24,s.sky[0]],[.56,s.sky[1]],[.76,s.sky[2]]]);
  K.sun(c,1330+s.px*-4,150,24,'#fff4d8',.9);
  // distance travelled: one steady lap plus one extra lap during the dash, so the loop closes
  const lap=t/L+step(t,6.5,13.5);
  const wrap=(x,w)=>((x%w)+w)%w;
  for(let i=0;i<14;i++){const d=hash(i*3.7),y=70+hash(i*9.1)*420,x=wrap(hash(i*5.3)*2400-lap*2400,2400)-400+s.px*-8;
    ellipse(c,x,y,90+hash(i)*190,1.5+d*3,rgba('#eaf4ff',.05+.08*d),-.015)}
  // ---- the Mojave far below: curved horizon, ranges, dry lake
  const hz=640;
  const tile=(key,fn)=>K.sprite('x1-'+key+'@'+K.q,Math.ceil(1800*K.q),Math.ceil(340*K.q),g=>{g.scale(K.q,K.q);fn(g)});
  const strip=(img,speed,y,dx)=>{const x=-wrap(lap*1800*speed,1800)-100+dx;for(let k=0;k<3;k++){const q=x+k*1800;const r=Math.round(q*K.q)/K.q;if(r<1700&&r+1800>-100)c.drawImage(img,r,y,1800,340)}};
  c.fillStyle=grad(c,0,hz,0,900,['#d9ac86','#a86f52','#5f4350']);c.beginPath();c.moveTo(-100,hz+26);c.quadraticCurveTo(800,hz-22,1700,hz+26);c.lineTo(1700,960);c.lineTo(-100,960);c.fill();
  const range=(g,base,amp,seed,col)=>{g.beginPath();g.moveTo(0,340);for(let x=0;x<=1800;x+=6){const a=x/1800*TAU;g.lineTo(x,base-amp*(.55+.3*Math.sin(a*5+seed)+.18*Math.sin(a*13+seed*2)+.1*Math.sin(a*31+seed*3)+.05*Math.sin(a*79)))}g.lineTo(1800,340);g.fillStyle=col;g.fill()};
  strip(tile('far',g=>{range(g,62,30,1,grad(g,0,20,0,90,['#9a7b96','rgba(196,150,130,0)']))}),1,hz-30,s.px*-6);
  strip(tile('mid',g=>{range(g,56,30,4,grad(g,0,20,0,100,['#8a5d68','rgba(170,110,86,0)']));
    // dry lake bed and washes
    for(const[x,y,rx,ry]of[[1180,130,300,20],[330,92,150,9],[640,230,190,16]]){for(const k of[-1800,0,1800]){K.ellipse(g,x+k,y,rx,ry,'rgba(243,218,186,.34)');K.ellipse(g,x+k+30,y+3,rx*.7,ry*.6,'rgba(255,236,204,.22)')}}
    for(let i=0;i<300;i++){const u=hash(i*2.1),y=70+u*u*260,x=hash(i*4.7)*1800,w=(20+hash(i)*90)*(.3+u);for(const k of[-1800,0,1800])K.ellipse(g,x+k,y,w,1+u*4,rgba(i%3?'#6b3f45':'#e8c094',.22),noise(i)*.05)}
    for(let i=0;i<7;i++){g.beginPath();const y=110+i*30;for(let x=0;x<=1800;x+=20)g.lineTo(x,y+14*Math.sin(x/1800*TAU*(3+i%3)+i)+5*Math.sin(x/1800*TAU*17+i));g.strokeStyle=rgba('#f0cfa4',.13);g.lineWidth=1.5;g.stroke()}
  }),1,hz-14,s.px*-12);
  c.fillStyle=grad(c,0,hz-20,0,hz+80,[[0,'rgba(247,215,164,0)'],[.3,'rgba(247,215,164,.42)'],[1,'rgba(247,215,164,0)']]);c.fillRect(-100,hz-20,1800,100);
  // cloud wisps between us and the desert
  for(let i=0;i<7;i++){const x=wrap(hash(i*8.8)*2600-lap*2600,2600)-500+s.px*-24;c.globalAlpha=.3;K.cloud(c,x,690+hash(i*2.2)*170,220+hash(i)*260,i+31,'#fff0da','#9d86a0');c.globalAlpha=1}

  // ---- choreography
  const bob=5*Math.sin(t*W*5)+3*Math.sin(t*W*9);
  const enter=t>12.9?1-out(prog(t,12.9,16)):0;            // next B-29 arrives from the left
  const sep=t>12.9?0:t-3.6;                                 // seconds since release
  const zoom=t>12.9?.5:lerp(.5,1,step(t,3.9,7.2));
  const fall=sep>0?io(clamp(sep/2.6)):0;
  const dash=inn(prog(t,11.3,12.85));
  const mx=900-enter*1900, my=335+bob;
  let xx=lerp(mx,850,step(t,3.8,7.2)), xy=my+fall*55+(sep>0?Math.min(sep,.6)**2*40:0)-20*step(t,5.8,8), pitch=sep>0?.10*pulse(t,3.6,7.6,1.4)-.035*pulse(t,6.4,12,1.6):0;
  if(t>12.9){xx=mx;xy=my;pitch=0}
  if(t<=12.9){xx+=70*step(t,9,11.3)+dash*1500; xy-=dash*120; pitch-=.07*dash}
  const boom=pulse(t,10.2,12.3,.5), shake=(pulse(t,6.4,12,.4)*1.6+boom*2.5);
  xx+=noise(t*31)*shake; xy+=noise(t*37+9)*shake;

  // boom ring left behind in the air
  const rg=prog(t,11.05,13.4);
  if(rg>0&&rg<1){c.save();c.translate(880-rg*260,xy);for(let k=0;k<3;k++){const r=90+out(rg)*520-k*46;if(r<0)continue;c.beginPath();c.ellipse(0,0,r*.42,r,0,0,TAU);c.strokeStyle=rgba('#ffffff',(1-rg)*(.4-k*.11));c.lineWidth=10-k*2;c.stroke()}c.restore()}

  // B-29 carrier. It climbs away once the X-1 is gone.
  if(t<7.4||t>12.9){const away=t>12.9?0:inn(prog(t,3.6,7.4));
    const bx=t>12.9?mx:lerp(mx,850,step(t,3.8,7.2))-away*900, by=my-away*560-(sep>0?Math.min(sep,1.5)*18:0);
    var carrier=()=>at(c,bx,by-135*zoom,0,zoom,()=>b29(c,t));
  }
  // exhaust trail: cold lox vapour and rocket smoke
  const fire=[6.3,7.0,7.7,8.4].map(a=>t<12.9?step(t,a,a+.3):0), power=fire.reduce((a,b)=>a+b,0)/4;
  if(power>0){const tx=xx-370*zoom,ty=xy+370*zoom*Math.sin(-pitch);
    for(let i=0;i<60;i++){const u=i/60,fr=(i/60+t*2.4)%1,d=fr*1700;const x=tx-150*power-d,y=ty+d*.012*(1+dash*3)+noise(i*7+t*3)*fr*16;
      if(t>=6.3&&t<13.6)puff(c,x,y,14+fr*70,'#f6e9e0',.22*power*(1-fr)*(1-prog(t,12.6,13.6)))}}
  if(t>=12.6&&t<15){const a=.5*(1-prog(t,12.6,15));for(let i=0;i<46;i++)puff(c,1800-i*48,xy-(t<12.9?0:0)+noise(i*3)*10+((t>12.9)?(215+(t-12.9)*8):-40*dash*(1-i/46)),34+i*.9+(t-12.6)*14,'#f6e9e0',a*(.35+.3*hash(i))*step(t,12.6,13))}

  // drop vapour
  if(sep>0&&sep<1.6)for(let i=0;i<22;i++){const u=sep/1.6;puff(c,mx-190+hash(i)*330-u*260*hash(i+2),my-20+hash(i*3)*40-u*60,12+u*60*hash(i*5),'#ffffff',.35*(1-u))}

  // shock waves behind the aircraft
  if(boom>0&&t<12.9)at(c,xx,xy,pitch,zoom,()=>{const m=step(t,10.4,11.6);
    for(const[x0,len,a]of[[455,520,.75],[130,420,.45],[-300,380,.55]])for(const k of[-1,1]){const sw=lerp(30,190,m);
      c.beginPath();c.moveTo(x0,k*4);c.bezierCurveTo(x0-50,k*80,x0-sw*.6,k*len*.55,x0-sw,k*len*.82);
      c.strokeStyle=grad(c,x0,0,x0-sw*1.1,k*len*.82,[rgba('#ffffff',a*boom),rgba('#ffffff',0)]);c.lineWidth=4;c.stroke();c.lineWidth=18;c.globalAlpha=.25;c.stroke();c.globalAlpha=1}});
  // rocket flames: four separate chambers, each with its own shock diamonds
  if(power>0&&t<12.9)at(c,xx,xy,pitch,zoom,()=>{const ys=[-36,-12,13,37],on=[6.3,7.0,7.7,8.4];c.save();c.globalCompositeOperation='lighter';
    glow(c,-420,0,150+100*power,'#ff8a3c',.4*power);
    fire.forEach((f,i)=>{if(f<=0)return;const len=(190+80*power+170*dash)*f*(1+.08*noise(t*23+i*5)+.05*noise(t*51+i))*(i%3?1:.88);
      at(c,-378,ys[i]*.62,Math.PI-ys[i]*.0024,1,()=>{
        for(const[k,w,col,a]of[[1,23,'#ff5a1e',.5],[.74,15,'#ffae45',.7],[.42,8,'#fff6dc',.9]]){c.fillStyle=grad(c,0,0,len*k,0,[[0,rgba(col,a)],[.55,rgba(col,a*.55)],[1,rgba(col,0)]]);
          c.beginPath();c.moveTo(0,-w*.4);c.bezierCurveTo(len*k*.25,-w*.75,len*k*.7,-w*.25,len*k,0);c.bezierCurveTo(len*k*.7,w*.25,len*k*.25,w*.75,0,w*.4);c.fill()}
        for(let d=0;d<6;d++){const x=18+d*len*.105,q=1-d/7;K.poly(c,[[x-11*q,0],[x,-6*q],[x+11*q,0],[x,6*q]],rgba('#fffdf0',.9*q))}});
      glow(c,-384,ys[i]*.62,26+80*pulse(t,on[i],on[i]+.7,.15),'#ffd9a0',.55)});c.restore()});
  at(c,xx,xy,pitch,zoom,()=>x1(c,power));
  if(carrier)carrier();

  // vapour cone: a bell of condensation just behind the wing
  const cone=pulse(t,9.9,11.55,.45);
  if(cone>0)at(c,xx,xy,pitch,zoom,()=>{c.save();
    for(const[x0,len,rad,a]of[[55,250,205,1],[-245,170,120,.6]]){
      c.beginPath();c.moveTo(x0,-50);c.bezierCurveTo(x0-len*.25,-rad*.8,x0-len*.6,-rad,x0-len,-rad*1.05);
      c.bezierCurveTo(x0-len*.72,-rad*.4,x0-len*.72,rad*.4,x0-len,rad*1.05);c.bezierCurveTo(x0-len*.6,rad,x0-len*.25,rad*.8,x0,50);
      c.bezierCurveTo(x0-30,20,x0-30,-20,x0,-50);
      c.fillStyle=grad(c,x0,0,x0-len,0,[[0,rgba('#ffffff',.05)],[.45,rgba('#ffffff',.55*a*cone)],[1,rgba('#ffffff',0)]]);c.fill();
      for(let i=0;i<34;i++){const u=hash(i*1.3+x0),v=hash(i*4.7+x0)*2-1,px=x0-len*(.2+.75*u),py=v*rad*(.3+.75*u);puff(c,px+noise(i+t*14)*9,py,18+30*u,'#ffffff',.26*a*cone*(.5+.5*Math.sin(t*31+i*2)))}}
    c.restore()});
  if(boom>0)glow(c,xx+450*zoom,xy,36,'#ffffff',boom*.5);
  const fl=pulse(t,10.95,11.5,.12);if(fl>0){c.fillStyle=rgba('#ffffff',.14*fl);c.fillRect(-100,-60,1800,1020)}
  // rushing air
  const rush=pulse(t,8,13.2,1.5);
  if(rush>0)for(let i=0;i<40;i++){const x=1800-wrap(hash(i*2.9)*2200+t*(1400+hash(i)*1400),2200)-100,y=60+hash(i*7.3)*640;
    line(c,x,y,x+60+hash(i*3)*160,y,rgba('#ffffff',.22*rush*hash(i*5)),1.4)}

  function x1(c,power){ // nose to the right, about 760 long
    const O='#ff9a16',HI='#ffd36a',LO='#a9430b',DK='#6e2a0a';
    const wingG=grad(c,60,0,-40,170,['#ffc24a','#f08a12','#b8520c']);
    // far wing and far tailplane
    poly(c,[[72,-30],[10,-112],[-42,-112],[-74,-30]],grad(c,0,-112,0,-30,['#c9660d','#8a3808']));
    line(c,72,-30,10,-112,rgba(HI,.8),2);
    poly(c,[[-258,-98],[-318,-138],[-350,-138],[-344,-98]],'#a44c0a');
    // fin
    const fin=new Path2D('M-196,-40 C-240,-60 -268,-130 -298,-182 Q-310,-200 -332,-197 Q-356,-195 -358,-172 L-378,-24 L-340,-20 Z');
    c.fillStyle=grad(c,-220,-190,-370,-20,['#ffb63a','#f48b13','#b9520c']);c.fill(fin);
    c.strokeStyle=rgba(HI,.9);c.lineWidth=2.5;c.beginPath();c.moveTo(-196,-40);c.bezierCurveTo(-240,-60,-268,-130,-298,-182);c.quadraticCurveTo(-310,-200,-332,-197);c.stroke();
    line(c,-340,-188,-356,-30,rgba(DK,.55),1.6);line(c,-348,-116,-364,-114,rgba(DK,.5),1.4);
    c.fillStyle='#3a1a08';c.font='bold 17px Arial';c.textAlign='center';c.fillText('6062',-312,-132);
    // nozzles
    for(const y of[-17,13,-3,26]){poly(c,[[-352,y*.8-8],[-378,y*.8-10],[-378,y*.8+10],[-352,y*.8+8]],grad(c,0,y*.8-10,0,y*.8+10,['#9a8f88','#3a302e','#171211']));ellipse(c,-378,y*.8,3.5,10,power>0?'#ffe7b0':'#0d0908')}
    // fuselage: the .50 calibre bullet
    const B=new Path2D('M382,0 C330,-30 230,-62 90,-64 C-20,-66 -130,-55 -240,-42 C-300,-35 -340,-28 -362,-25 L-362,27 C-330,32 -270,44 -190,52 C-90,62 10,66 90,64 C230,60 330,30 382,0 Z');
    c.fillStyle=grad(c,0,-66,0,66,[[0,'#ffbe45'],[.18,HI],[.36,O],[.66,'#e67a0e'],[.86,LO],[1,'#c46a30']]);c.fill(B);
    c.save();c.clip(B);
    c.fillStyle=grad(c,-362,0,382,0,[[0,'rgba(80,20,0,.4)'],[.3,'rgba(80,20,0,0)'],[1,'rgba(255,240,200,.08)']]);c.fillRect(-380,-70,770,140);
    ellipse(c,110,-36,190,8,rgba('#fff3c8',.45));ellipse(c,190,-33,80,3.5,rgba('#ffffff',.6));
    for(const x of[292,205,92,-72,-176,-282]){c.beginPath();c.ellipse(x,0,9,68,0,-1.5708,1.5708);c.strokeStyle=rgba(DK,.3);c.lineWidth=1.3;c.stroke()}
    line(c,-362,14,230,18,rgba(DK,.22),1.2);
    for(let i=0;i<70;i++)circle(c,-340+i*9.4,-22+Math.sin(i*.04)*4,1,rgba(DK,.35));
    c.restore();
    // flush canopy, faired into the nose contour
    const C=new Path2D('M282,-36 C252,-52 214,-61 178,-63 L126,-64 L120,-36 C170,-33 230,-31 282,-36 Z');
    c.fillStyle=grad(c,130,-66,270,-30,['#bfe6ff','#3f6d94','#102038']);c.fill(C);
    c.strokeStyle='#c96a12';c.lineWidth=5;c.stroke(C);for(const[a,b,d,e]of[[232,-55,222,-32],[180,-63,172,-33],[150,-63,146,-35]])line(c,a,b,d,e,'#d9760f',5);
    ellipse(c,188,-46,11,10,'rgba(30,18,14,.75)');line(c,196,-59,262,-42,'rgba(255,255,255,.65)',2);
    // door, lettering, insignia
    c.beginPath();c.roundRect(112,-28,46,48,12);c.strokeStyle=rgba(DK,.5);c.lineWidth=1.5;c.stroke();
    c.fillStyle='#fff4dc';c.font='italic bold 15px Georgia';c.textAlign='center';c.fillText('Glamorous Glennis',236,6);
    at(c,-170,4,0,1,()=>{K.rrect(c,-52,-11,104,22,3,'#1c2f66');K.rrect(c,-48,-7,96,14,1,'#f4efe6');c.fillStyle='#c22a22';c.fillRect(-48,-2.5,96,5);circle(c,0,0,22,'#1c2f66');
      c.beginPath();for(let i=0;i<10;i++){const a=-TAU/4+i*TAU/10,r=i%2?8:21;c.lineTo(Math.cos(a)*r,Math.sin(a)*r)}c.fillStyle='#f4efe6';c.fill()});
    // pitot boom
    line(c,380,0,448,0,'#d8d4cc',3.2);line(c,380,1.5,430,1.5,'#6b625c',1.5);line(c,430,-7,430,7,'#cfc8be',2);circle(c,450,0,2.2,'#eee');
    // near wing: straight and very thin
    poly(c,[[88,14],[30,158],[18,166],[-30,164],[-40,156],[-84,18]],wingG);
    line(c,88,14,30,158,'#ffe59a',3.5);line(c,30,158,-38,163,rgba(HI,.8),2);line(c,-84,18,-40,156,rgba(DK,.6),2);
    line(c,-58,40,-28,148,rgba(DK,.45),1.4);line(c,30,26,0,156,rgba(DK,.25),1.2);
    ellipse(c,4,17,88,7,rgba(DK,.35));
    // near tailplane, part way up the fin
    poly(c,[[-258,-92],[-316,-40],[-350,-38],[-366,-88]],grad(c,-260,-95,-350,-35,['#ffc24a','#c25c0c']));
    line(c,-258,-92,-316,-40,'#ffe59a',2.5);line(c,-362,-84,-346,-42,rgba(DK,.55),1.6);
  }

  function b29(c,t){ // silver carrier in side view, bomb bay at the origin, about 2400 long
    const alu=grad(c,0,-120,0,120,[[0,'#cfdbe6'],[.22,'#f4f4ee'],[.45,'#aab4c2'],[.75,'#6d7488'],[1,'#8a7a80']]);
    // far wing, far tailplane
    poly(c,[[190,10],[-40,110],[-150,112],[-200,30]],'#59627a');
    // tall fin with dorsal fillet
    const fin=new Path2D('M-500,-105 C-700,-130 -850,-160 -930,-240 L-1130,-590 Q-1150,-625 -1195,-622 L-1270,-612 Q-1300,-600 -1300,-560 L-1318,-70 L-900,-60 Z');
    c.fillStyle=grad(c,-800,-600,-1300,-60,['#e9edee','#aeb8c6','#687087']);c.fill(fin);
    line(c,-930,-240,-1130,-590,'#ffffff',4);line(c,-1235,-600,-1262,-90,'rgba(50,60,80,.5)',4);
    for(const y of[-220,-350,-470])line(c,-1020-(y+220)*-.55,y,-1285,y,'rgba(60,70,95,.25)',3);
    c.fillStyle='#1d2436';c.font='bold 62px Arial';c.textAlign='center';c.fillText('45-21800',-1130,-285);
    const F=new Path2D('M1055,8 C1055,-70 990,-117 870,-117 L-300,-117 C-600,-117 -900,-90 -1320,-70 Q-1372,-58 -1360,-34 C-1100,4 -800,100 -420,117 L850,117 C990,117 1055,80 1055,8 Z');
    c.fillStyle=alu;c.fill(F);
    c.save();c.clip(F);
    for(let x=-1250;x<900;x+=118)line(c,x,-125,x,125,'rgba(60,70,95,.22)',3);
    line(c,-1300,-40,1040,-40,'rgba(60,70,95,.25)',3);line(c,-1100,48,1040,48,'rgba(60,70,95,.25)',3);
    ellipse(c,200,-74,800,13,'rgba(255,255,255,.5)');
    // open bomb bay holding the X-1
    K.rrect(c,-440,72,880,60,20,'#242531');
    // greenhouse nose
    c.fillStyle=grad(c,870,-117,1050,100,['#a9d4f0','#36587c','#182640']);c.fillRect(880,-120,200,240);
    for(const x of[882,930,985,1030])line(c,x,-120,x+8,120,'#d5dbe2',7);for(const y of[-62,0,62])line(c,880,y,1060,y,'#d5dbe2',6);
    line(c,900,-95,990,-70,'rgba(255,255,255,.7)',6);
    c.restore();
    for(const x of[640,-700]){c.beginPath();c.ellipse(x,-108,46,24,0,Math.PI,TAU);c.fillStyle='#667089';c.fill()} // gun turrets
    for(const x of[-640,-580,720,780])circle(c,x,-22,17,'#2d3b58');
    // insignia
    at(c,-640,40,0,2.7,()=>{K.rrect(c,-44,-9,88,18,2,'#1c2f66');K.rrect(c,-41,-6,82,12,1,'#eeeae2');c.fillStyle='#b92a24';c.fillRect(-41,-2,82,4);circle(c,0,0,19,'#1c2f66');c.beginPath();for(let i=0;i<10;i++){const a=-TAU/4+i*TAU/10,r=i%2?7:18;c.lineTo(Math.cos(a)*r,Math.sin(a)*r)}c.fillStyle='#eeeae2';c.fill()});
    // tailplane
    poly(c,[[-990,-50],[-1270,120],[-1345,122],[-1300,-48]],grad(c,-990,-50,-1340,120,['#dfe5e8','#77809a']));line(c,-990,-50,-1270,120,'#fff',4);
    // near wing, seen from below so it rises toward us, with two engines
    poly(c,[[190,-30],[-190,-430],[-250,-446],[-300,-440],[-250,-20]],grad(c,100,-30,-300,-440,['#99a3b6','#c3ccd6','#e6ebee']));
    line(c,190,-30,-190,-430,'#ffffff',5);line(c,-250,-20,-300,-440,'rgba(45,55,80,.6)',4);line(c,-170,-50,-270,-410,'rgba(45,55,80,.3)',3);
    for(const[ex,ey]of[[80,-118],[-90,-295]]){
      const N=new Path2D(`M${ex+200},${ey} C${ex+200},${ey-48} ${ex+160},${ey-58} ${ex+90},${ey-56} C${ex-60},${ey-52} ${ex-190},${ey-26} ${ex-250},${ey-6} C${ex-160},${ey+34} ${ex-20},${ey+56} ${ex+90},${ey+56} C${ex+160},${ey+58} ${ex+200},${ey+48} ${ex+200},${ey} Z`);
      c.fillStyle=grad(c,0,ey-58,0,ey+58,['#e8edf0','#a5aebd','#4f566c']);c.fill(N);
      ellipse(c,ex+198,ey,12,47,'#252a3a');line(c,ex+110,ey-55,ex+108,ey+55,'rgba(40,50,75,.5)',5);
      ellipse(c,ex+212,ey,22,18,'#7c8496');K.prop(c,ex+222,ey,178,t*TAU/L*9/23+ex,.14,4,'#30303a');
    }
  }
}});
