// Space Shuttle STS-1: Columbia launches on the white tank, opens her bay over Earth, glides home to the lakebed.
K.scene('shuttle',{loop:18,poster:2.6,draw(c,t,s){
  const {TAU,clamp,lerp,prog,step,pulse,io,out,inn,at,line,poly,circle,ellipse,rgba,grad,rgrad,noise,hash,glow,puff,mix}=K;
  const px=s.px,L=s.loop;
  // three beats joined by a short dip through deep indigo (no double exposures); the last returns to the pad at t=0
  const beats=[[launch,0],[orbit,6.4],[land,12],[g=>launch(g,t-L),17.1]];
  let i=0;while(i<3&&t>=beats[i+1][1])i++;
  const a=i?prog(t,beats[i][1],beats[i][1]+.9):1,n=a<.5?i-1:i;
  n===3?beats[3][0](c):beats[n][0](c,t);
  if(a<1){c.globalAlpha=io(1-Math.abs(2*a-1));c.fillStyle='#060a1e';c.fillRect(-100,-60,1800,1020);c.globalAlpha=1}

  // lumpy smoke billow, lit from below by the boosters
  function billow(c,x,y,r,warm,a,seed){if(a<=.01)return;const v=seed%3;
    // one rolling mass, not a cluster of balls: soft body, gentle lobes, warm underside. Small on purpose, so scaling softens it
    const sp=K.sprite('shuttle-billow'+warm+v,96,96,g=>{const[hi,mid,lo]=warm?['#fff1cc','#ffbc80','#b56e68']:['#f8ece8','#cdb9c8','#8d7b9c'];
      const lobes=[[48,50,30]];for(let n=0;n<11;n++){const q=n/11*TAU+v,d=20+7*hash(n+v*31);lobes.push([48+Math.cos(q)*d,49+Math.sin(q)*d*.85,11+8*hash(n*3+v)])}
      for(const[bx,by,br]of lobes){g.fillStyle=rgrad(g,bx,by,br*1.2,[[0,mid],[.62,rgba(mid,.85)],[1,rgba(mid,0)]]);circle(g,bx,by,br*1.2,g.fillStyle)}
      g.globalCompositeOperation='source-atop';g.fillStyle=grad(g,30,14,62,86,[[0,rgba(warm?lo:hi,.85)],[.5,rgba(mid,0)],[1,rgba(warm?hi:lo,.9)]]);g.fillRect(0,0,96,96);
      for(const[bx,by,br]of lobes){const dy=warm?br*.3:-br*.3;g.fillStyle=rgrad(g,bx,by+dy,br*.95,[[0,rgba(hi,.32)],[1,rgba(hi,0)]]);circle(g,bx,by+dy,br*.95,g.fillStyle)}});
    const o=c.globalAlpha;c.globalAlpha=o*Math.min(1,a);c.drawImage(sp,x-r,y-r,r*2,r*2);c.globalAlpha=o}

  // ---------- orbiter: side view, nose to +x, belly to +y, about 400 long ----------
  function orbiter(c,o={}){
    const open=o.open||0,gear=o.gear||0;
    // engines
    for(const[y,far]of[[-22,0],[14,1],[3,0]]){poly(c,[[-188,y-6],[-214,y-13],[-214,y+13],[-188,y+6]],grad(c,0,y-13,0,y+13,far?['#6d6672','#27222c']:['#d9cfd2','#6d6270','#2a2430']));ellipse(c,-214,y,3.5,13,'#18121c')}
    poly(c,[[-178,-42],[-200,-48],[-200,-34],[-180,-32]],'#4a4450');
    // far wing
    poly(c,[[20,0],[-140,-4],[-178,-2],[-180,16]],'#8d8ea6');
    // tail fin and rudder
    poly(c,[[-90,-30],[-190,-134],[-222,-136],[-197,-36]],grad(c,-220,-130,-110,-30,['#ffffff','#d5d4e4','#9d9cb8']));
    line(c,-90,-30,-190,-134,'#34303e',5);line(c,-212,-133,-182,-34,rgba('#3a3456',.6),1.3);line(c,-190,-134,-222,-136,'#55506a',2);
    if(open>0){ // far bay door swings up, then the bay itself, gold foil and the arm
      poly(c,[[-112,-28],[82,-28],[72,-28-66*open],[-106,-28-66*open]],grad(c,0,-94,0,-28,['#f4f7ff','#8d9ac0','#e6ecfa']));
      for(let x=-106;x<80;x+=23)line(c,x,-30,x+2,-26-64*open,rgba('#46507a',.45),1);
    }
    const body=()=>{c.beginPath();c.moveTo(190,9);c.bezierCurveTo(188,-6,172,-18,152,-24);c.bezierCurveTo(138,-34,112,-35,92,-32);c.lineTo(84,-28);c.lineTo(-114,-28);
      c.bezierCurveTo(-126,-50,-166,-56,-188,-36);c.lineTo(-191,27);c.lineTo(140,29);c.bezierCurveTo(170,29,189,22,190,9);c.closePath()};
    body();c.fillStyle=grad(c,0,-36,0,30,[[0,'#ffffff'],[.45,'#eceaf4'],[.75,'#bdbbd2'],[1,'#8a879f']]);c.fill();
    c.save();body();c.clip();
    // black thermal tiles underneath and on the nose cap
    c.beginPath();c.moveTo(-200,19);c.lineTo(100,19);c.bezierCurveTo(140,19,166,14,174,0);c.lineTo(200,-8);c.lineTo(200,40);c.lineTo(-200,40);c.fillStyle=grad(c,0,0,0,30,['#4a4652','#141118']);c.fill();
    c.beginPath();c.moveTo(172,-20);c.quadraticCurveTo(170,4,182,18);c.lineTo(200,18);c.lineTo(200,-20);c.fillStyle='#57535f';c.fill();
    for(let x=-190;x<170;x+=11)line(c,x,20,x,30,rgba('#a8a0b8',.2),.8);
    for(let x=-105;x<90;x+=32)line(c,x,-28,x,19,rgba('#5a5478',.2),1);line(c,-114,-10,90,-10,rgba('#5a5478',.2),1);
    c.restore();
    // flight deck windows in their dark surrounds
    poly(c,[[112,-30],[138,-29],[158,-19],[150,-13],[114,-17]],'#24202e');
    for(const[x,w]of[[117,9],[129,9],[141,8]])poly(c,[[x,-26],[x+w-2,-25],[x+w+1,-18],[x+1,-19]],'#5d7bb0');
    line(c,118,-25,124,-25,'#dfeaff',1.2);
    ellipse(c,176,4,3,2,'#201c28');ellipse(c,169,-4,2.4,1.8,'#201c28');
    // OMS pod
    c.beginPath();c.moveTo(-116,-28);c.bezierCurveTo(-130,-52,-172,-54,-188,-36);c.quadraticCurveTo(-160,-24,-116,-28);c.fillStyle=grad(c,0,-50,0,-26,['#fdfcff','#b2b0c8']);c.fill();line(c,-170,-47,-188,-37,'#34303e',4);
    if(open>0){
      poly(c,[[-110,-28],[80,-28],[76,-28+22*open],[-106,-28+22*open]],'#1d1830');
      c.globalAlpha*=open;
      for(let k=0;k<26;k++){const x=-106+k*7;poly(c,[[x,-27],[x+8,-27],[x+5+hash(k)*4,-7],[x-2,-8]],['#8a6428','#c99a46','#5e4420','#a87c34'][k%4])}
      K.rrect(c,-72,-28,74,19,8,grad(c,0,-28,0,-9,['#ffffff','#b9b6cc','#4c4866']));for(const x of[-58,-20,-6])line(c,x,-27,x,-10,'#d9a646',3);
      circle(c,30,-17,8,'#cfd4e8');circle(c,30,-17,3,'#3a3456');K.rrect(c,46,-22,22,12,2,'#4a4866');
      // the robot arm unfolds out of the bay
      const e=step(open,.6,1);c.lineWidth=5;c.beginPath();c.moveTo(70,-24);c.lineTo(lerp(-20,0,e),lerp(-24,-108,e));c.lineTo(lerp(-90,110,e),lerp(-24,-138,e));c.strokeStyle='#e9e4f0';c.stroke();
      circle(c,lerp(-20,0,e),lerp(-24,-108,e),4.5,'#8d87a4');circle(c,lerp(-90,110,e),lerp(-24,-138,e),4,'#ffcf6a');
      c.globalAlpha/=open;
      // near door swings out and down, radiator side showing
      poly(c,[[-110,-6],[76,-6],[68,-6+42*open],[-104,-6+42*open]],grad(c,-60,-6,40,36,[[0,'#8fa0c8'],[.4,'#f6f9ff'],[.6,'#aab6d8'],[1,'#e8eeff']]));
      for(let x=-106;x<72;x+=22)line(c,x,-5,x+2,-7+42*open,rgba('#46507a',.45),1);line(c,-104,-6+42*open,68,-6+42*open,'#ffffff',1.6);
    }
    // main wing: strake into double delta
    const wing=()=>{c.beginPath();c.moveTo(104,16);c.bezierCurveTo(60,21,20,23,-22,27);c.lineTo(-146,54);c.quadraticCurveTo(-160,58,-176,54);c.lineTo(-184,24);c.lineTo(-60,15);c.closePath()};
    wing();c.fillStyle=grad(c,-40,12,-90,58,['#ffffff','#d2d0e2','#8f8caa']);c.fill();
    c.beginPath();c.moveTo(104,16);c.bezierCurveTo(60,21,20,23,-22,27);c.lineTo(-146,54);c.quadraticCurveTo(-160,58,-176,54);c.strokeStyle='#2c2836';c.lineWidth=5;c.stroke();
    line(c,-164,50,-170,24,rgba('#3a3456',.5),1.3);line(c,-148,44,-182,40,rgba('#3a3456',.4),1);
    poly(c,[[-186,20],[-214,27],[-212,33],[-186,30]],'#3a3644'); // body flap
    // markings
    c.fillStyle='#211c33';c.font='bold 11px sans-serif';c.fillText('United States',-12,4);
    if(!open){c.fillStyle='#c8303e';c.fillRect(-58,-6,26,15);c.fillStyle='#fff';for(let k=0;k<3;k++)c.fillRect(-58,-3+k*4.4,26,1.8);c.fillStyle='#283a80';c.fillRect(-58,-6,12,8)}
    c.fillStyle='#211c33';c.font='bold 9px sans-serif';c.fillText('Columbia',70,9);
    line(c,-110,-27,82,-27,'#ffffff',1.4);
    if(gear>0){for(const[x,y]of[[118,27],[-108,36]]){const l=34*gear+(x>0?8*gear:0);line(c,x,y,x-4,y+l,'#cfc8d4',5);line(c,x+16,y,x-3,y+l*.7,'#6d6478',2.5);
        circle(c,x-4,y+l,11*gear,'#15101a');circle(c,x-4,y+l,4.5*gear,'#a59aa8');poly(c,[[x+8,y],[x+34,y],[x+30,y+17*gear],[x+14,y+15*gear]],'#27222e')}}
  }

  // ---------- launch ----------
  function launch(c,t){
    const fall=900*Math.pow(prog(t,1.3,6),2.1)+500*prog(t,4,7.4),space=step(t,3,6.6);
    K.sky(c,s,[[0,mix(s.sky[0],'#02030c',space)],[.5,mix(s.sky[1],'#0a1440',space)],[.82,mix(s.sky[2],'#2a4a90',space)]]);
    c.globalAlpha=space;K.stars(c,t,160,800,space,3);c.globalAlpha=1;
    K.sun(c,330+px*-4,470+fall*.25,30,'#fff0c8',1-space*.6);
    for(let k=0;k<7;k++){const y=90+hash(k*3)*420+fall*(.35+.2*hash(k)),x=hash(k*7+2)*1700-50+noise(k+t*.1)*14+px*-14;
      if(y<1000)K.cloud(c,x,y,230+hash(k)*260,k+2,'#ffe4cc','#7f6a94',.75*(1-space))}
    const shake=pulse(t,.5,4.5,.5),jx=noise(t*31)*2.5*shake,jy=noise(t*37)*2.5*shake;
    // ground, sea and pad scroll away as the camera follows
    if(fall<520){c.save();c.translate(jx*.5,fall);
      K.layer(c,'shuttle-pad',g=>{
        g.fillStyle=grad(g,0,690,0,730,['#8a6c80','#b98c80']);g.fillRect(-100,692,1800,40);
        for(let k=0;k<70;k++)line(g,hash(k)*1800-100,697+hash(k*3)*26,hash(k)*1800-70,697+hash(k*3)*26,rgba('#ffe8cc',.35),1.5);
        K.ridge(g,734,7,.02,8,'#3f4050');g.fillStyle=grad(g,0,740,0,960,['#4a4450','#1c1826']);g.fillRect(-100,745,1800,220);
        for(let k=0;k<300;k++){const x=hash(k*2)*1800-100,y=750+hash(k*5)*180;ellipse(g,x,y,5+hash(k)*14,2+hash(k*3)*4,rgba(k%3?'#22202a':'#7d6a68',.35))}
        // pad mound and flame trench
        poly(g,[[760,790],[860,742],[1260,742],[1390,790]],grad(g,0,742,0,790,['#b9a4a0','#5a4a58']));poly(g,[[1000,742],[1110,742],[1130,790],[975,790]],'#1c1420');
        // service tower
        const red=grad(g,800,0,880,0,['#d9745a','#8a3c48','#4f2638']);
        for(const x of[805,868])line(g,x,742,x,190,red,8);
        for(let y=742;y>200;y-=46){line(g,805,y,868,y-46,red,2.6);line(g,868,y,805,y-46,red,2.6);line(g,800,y,874,y,red,4)}
        for(const y of[245,380,520]){line(g,868,y,955,y,'#8a4a54',7);line(g,868,y+24,940,y,'#8a4a54',2.5);g.fillStyle='#c4bccc';g.fillRect(945,y-6,18,12)}
        line(g,836,190,836,100,'#7a3c48',4);line(g,836,100,836,62,'#d8d0dc',2);line(g,805,190,960,205,red,7);
        // lightning masts, water tower, floodlights
        line(g,560,742,560,590,'#57485e',3);ellipse(g,560,590,20,15,'#8d7488');
        for(const x of[660,1420,1520]){line(g,x,760,x,628,'#3a2f44',3);g.fillStyle='#ffe9c0';g.fillRect(x-9,622,18,7)}
      },px*-12);
      for(const x of[660,1420,1520])glow(c,x+px*-12,625,60,'#ffe0a8',.6);
      glow(c,836,62,16,'#ff4a3c',.5+.5*Math.sin(t*TAU/L*9));
      c.restore()}
    // ascent path
    const lift=io(prog(t,1.2,4.6)),tilt=.34*step(t,2.8,6.6),sep=prog(t,4.9,7.4),k=1.02;
    const X=1070+px*-8+jx+90*step(t,3,7),Y=744-112*lift-40*step(t,4.5,7)+jy;
    const fire=step(t,.5,1.1),boost=fire*(1-step(t,4.7,5));
    // exhaust trail and launch clouds
    const X0=te=>1070+90*step(te,3,7)+14,fallAt=te=>900*Math.pow(prog(te,1.3,6),2.1)+500*prog(te,4,7.4),liftAt=te=>744-112*io(prog(te,1.2,4.6));
    K.emit(t,13,3.4,(n,age,seed)=>{const te=n/13,y=liftAt(te)+fall-fallAt(te)+190+age*230,x=X0(te)+(hash(seed)-.5)*(60+age*360)+age*50;
      if(y<1100)billow(c,x,y,44+age*150,age<.2?1:0,.95*(1-age)*Math.min(1,age*9)*pulse(te,.8,5,.3),seed)},.8,5);
    const pad=(front)=>{if(fall<620)K.emit(t,front?13:19,4,(n,age,seed)=>{const d=seed%2?1:-1,sp=out(age)*(120+hash(seed)*(front?640:760)),r=(front?46:56)+age*(90+90*hash(seed+1));
      const x=1080+d*sp,y=(front?800:752)+fall-hash(seed+5)*(front?80:230)*out(age)*(1-.5*sp/900);
      billow(c,x,y,r,sp<250&&age<.55?1:0,(front?.9:1)*(1-age*age)*Math.min(1,age*8),seed)},.6,4.6)};
    pad(0);
    // cold vapour off the tank before ignition
    if(t<1.6)K.emit(t,7,2,(n,age,seed)=>puff(c,1042+age*-80,300+hash(seed)*240+age*46,9+age*30,'#ffffff',.32*(1-age)*Math.min(1,age*5)*(1-step(t,.8,1.6))));
    at(c,X,Y,tilt,k,()=>{
      const booster=(x,dir,far)=>at(c,x+dir*190*sep*sep,520*sep*sep,dir*.55*sep*sep,1,()=>{
        if(boost>0){c.globalAlpha=boost;
          // solid orange body first, so the plume keeps its shape against a bright sky
          {const l=500+60*noise(t*11+x);c.beginPath();c.moveTo(-17,18);c.bezierCurveTo(-62,l*.3,-34,l*.72,0,l);c.bezierCurveTo(34,l*.72,62,l*.3,17,18);c.closePath();
          c.fillStyle=grad(c,0,18,0,l,[[0,'#fff6c8'],[.22,'#ffc23c'],[.55,rgba('#f4621c',.85)],[1,rgba('#c8381c',0)]]);c.fill()}
          K.flame(c,0,16,470+60*noise(t*13+x),74,t+x,Math.PI/2,'#ffe9a8','#ff5a12',0);K.flame(c,0,16,260+30*noise(t*23+x),34,t*1.7+x,Math.PI/2,'#fffbe8','#ffb030',6);glow(c,0,60,150,'#ff8a20',.45*boost);c.globalAlpha=1}
        const col=grad(c,-19,0,19,0,far?['#d8d0dc','#8d86a4','#4c4664']:[[0,'#ffffff'],[.45,'#e6e2ee'],[1,'#77708e']]);
        poly(c,[[-22,12],[-19,-14],[19,-14],[22,12]],col);
        c.beginPath();c.moveTo(-19,-14);c.lineTo(-19,-412);c.bezierCurveTo(-18,-436,-8,-456,0,-462);c.bezierCurveTo(8,-456,18,-436,19,-412);c.lineTo(19,-14);c.closePath();c.fillStyle=col;c.fill();
        for(const y of[-408,-330,-236,-142,-56,-20])line(c,-19,y,19,y,rgba('#38304e',.5),2);line(c,-11,-20,-11,-405,rgba('#ffffff',.5),2);
        poly(c,[[-7,12],[7,12],[11,24],[-11,24]],'#2c2634')});
      booster(46,1,1);
      // external tank, painted white for STS-1
      c.beginPath();c.moveTo(-42,-30);c.lineTo(-42,-420);c.bezierCurveTo(-41,-460,-16,-494,0,-502);c.bezierCurveTo(16,-494,41,-460,42,-420);c.lineTo(42,-30);c.bezierCurveTo(32,-6,-32,-6,-42,-30);
      c.fillStyle=grad(c,-42,0,42,0,[[0,'#f6e8e2'],[.25,'#ffffff'],[.65,'#d4d0e2'],[1,'#706a8c']]);c.fill();
      for(const y of[-420,-330,-300,-110])line(c,-41,y,41,y,rgba('#4a4466',.3),1.5);line(c,0,-502,0,-520,'#8d86a4',2.5);
      line(c,-42,-40,-42,-418,rgba('#3a3456',.45),1.6);c.fillStyle=rgba('#3a3456',.22);c.fillRect(-18,-418,7,388);
      at(c,-70,-218,-Math.PI/2,1,()=>orbiter(c));
      booster(4,-1,0);
      if(sep>0&&sep<.35)for(let n=0;n<10;n++){const d=n%2?1:-1;puff(c,d*(30+sep*300*hash(n)),-400+hash(n*3)*400,12+sep*90,'#ffe0c0',.8*(1-sep/.35))}
    });
    glow(c,X,Y+60,520,'#ff9a48',.2*fire*(1-.6*space));
    // blue main-engine flames, laid over the orange glow so they stay blue
    if(fire>0)at(c,X,Y,tilt,k,()=>{c.globalAlpha=fire;for(const[x,y]of[[-92,0],[-74,4],[-57,0]]){const l=112+10*noise(t*19+x);
      c.beginPath();c.moveTo(x-9,y);c.quadraticCurveTo(x-11,y+l*.45,x,y+l);c.quadraticCurveTo(x+11,y+l*.45,x+9,y);c.closePath();
      c.fillStyle=grad(c,0,y,0,y+l,[[0,'#eaf6ff'],[.3,'#6fa8ff'],[.7,rgba('#4a62f0',.7)],[1,rgba('#4a62f0',0)]]);c.fill();
      for(let d=0;d<4;d++)ellipse(c,x,y+14+d*18,4.6-d*.8,6,rgba('#ffffff',.85-d*.17))}
      glow(c,-74,24,60,'#5a8cff',.7);c.globalAlpha=1});
    pad(1);
    glow(c,1085,760+fall,520,'#ff8a30',.5*fire*(1-prog(t,2.5,4.8)));
  }

  // ---------- orbit ----------
  function orbit(c,t){
    const u=t-6.4;
    K.sky(c,s,['#01020a','#040a24','#0c1c48']);K.stars(c,t,240,700,1,11);
    K.sun(c,250+px*-4,150,20,'#fff6e0');
    const ex=800+px*-12,ey=1980,er=1430;
    K.planet(c,ex,ey,er,grad(c,0,550,0,900,['#4f9fd8','#1c5a9c','#103468']),'#7cc4ff',g=>{
      g.save();g.translate(ex,ey);g.rotate(-u*.012);g.translate(-ex,-ey);
      const land=(x,y,r,seed,col)=>{const P=[];for(let k=0;k<34;k++){const q=k/34*TAU,m=r*(.7+.35*noise(k*.7+seed)+.22*hash(seed*3+k));P.push([x+Math.cos(q)*m*1.9,y+Math.sin(q)*m*.55])}
        g.beginPath();for(let k=0;k<=34;k++){const p=P[k%34],q=P[(k+1)%34],mx=(p[0]+q[0])/2,my=(p[1]+q[1])/2;k?g.quadraticCurveTo(p[0],p[1],mx,my):g.moveTo(mx,my)}g.fillStyle=col;g.fill();
        for(let k=0;k<12;k++)at(g,x+(hash(seed+k)-.5)*r*2.4,y+(hash(seed+k*3)-.5)*r*.6,0,[1,.35],()=>puff(g,0,0,r*(.2+.3*hash(k+seed)),k%2?'#c9a86c':'#2f5c46',.6))};
      land(470,690,120,4,'#5f8a5c');land(520,680,70,9,'#b39a68');land(1180,760,160,15,'#6c8d58');land(1240,740,80,30,'#c2a56e');land(880,880,100,44,'#527c58');land(150,800,100,50,'#8a9460');
      for(let k=0;k<70;k++){const x=hash(k*3)*1900-150,y=565+hash(k*7)*340;at(g,x,y,noise(k)*.25,[1,.28],()=>puff(g,0,0,30+hash(k)*110,'#ffffff',.62))}
      g.restore()});
    for(const[w,a]of[[26,.12],[10,.3],[3,.8]]){c.beginPath();c.arc(ex,ey,er+w*.3,-Math.PI*.87,-Math.PI*.13);c.strokeStyle=rgba('#a8e0ff',a);c.lineWidth=w;c.stroke()}
    const open=step(t,7.5,10.6),x=lerp(830,930,prog(t,6.4,13))+px*-24,y=348+9*Math.sin(u*1.1);
    at(c,x,y,-.13+.07*prog(t,6.4,13),1.72,()=>{orbiter(c,{open});
      // earthshine along the belly
      line(c,-150,29,140,29,rgba('#6ab8ff',.75),2.2);
      // little bursts from the steering jets
      for(const[tx,ty,dy,t0]of[[176,-10,-1,7],[-178,-44,-1,9.4],[172,18,1,11.2]]){const q=prog(t,t0,t0+.7);if(q>0&&q<1)for(let n=0;n<6;n++)puff(c,tx+(hash(n)-.5)*40*q,ty+dy*q*(30+n*9),4+q*16,'#ffffff',.7*(1-q))}});
  }

  // ---------- landing ----------
  function land(c,t){
    K.sky(c,s);K.sun(c,1330+px*-4,430,30,'#fff0c8');
    K.cloud(c,420-(t-12)*9+px*-12,210,380,6,'#ffe2c6','#8a7098',.7);K.cloud(c,1180-(t-12)*7+px*-12,130,300,12,'#ffe2c6','#8a7098',.6);
    K.layer(c,'shuttle-desert',g=>{
      K.ridge(g,590,42,.006,21,'#8a6a92',.5);K.ridge(g,632,24,.008,5,'#a8747c',.5);
      g.fillStyle=grad(g,0,645,0,900,['#efb98a','#c4875e','#5a3a44']);g.fillRect(-100,648,1800,320);
      poly(g,[[-100,678],[1700,678],[1700,735],[-100,735]],grad(g,0,678,0,735,['#8d6a70','#64495a']));
      line(g,-100,680,1700,680,rgba('#fff0d8',.6),2);line(g,-100,733,1700,733,rgba('#fff0d8',.5),2.5);
      for(let x=-80;x<1700;x+=130)line(g,x,706,x+70,706,rgba('#fff4e4',.75),3.5);
      for(let k=0;k<260;k++){const x=hash(k*3)*1800-100,y=742+hash(k)*170;line(g,x,y,x+14+hash(k*7)*60,y+noise(k)*3,rgba(k%2?'#ffd2a0':'#4a2c38',.25),1.5)}
      for(let k=0;k<45;k++){const x=hash(k*13)*1800-100,y=750+hash(k*11)*140;for(let j=-3;j<4;j++)line(g,x,y,x+j*5,y-14+Math.abs(j)*2,'#6a4a48',1.6)}
    },px*-14);
    // the path: steep glide, flare, mains down, nose down, roll out
    const TD=15.5,a=prog(t,12,TD),roll=prog(t,TD,18.2);
    const x=t<TD?lerp(260,930,a):930+300*out(roll),floor=690-72*1.5;
    const y=t<TD?floor-430*Math.pow(1-a,2.4):floor;
    // canvas angles: negative is nose up. Flare early, hold 10 degrees, mains first, then ease the nose down
    const pitch=t<TD?lerp(.2,-.18,step(t,12.5,14)):lerp(-.18,0,step(t,TD+.35,TD+1.7));
    const gear=step(t,13.2,14.3);
    const h=floor-y;ellipse(c,x,707,270*(1-h/900),10,rgba('#2a1420',.4*(1-h/520)));
    K.emit(t,30,1.6,(n,age,seed)=>{const te=n/30,ex=930+300*out(prog(te,TD,18.2));puff(c,ex-190-age*170+hash(seed)*50,692-age*46*hash(seed+1),14+age*66,'#f0c69c',.6*(1-age)*(1-prog(te,TD,18)*.7))},TD,18);
    // T-38 chase plane
    at(c,x+200-a*40,y-150-30*a+6*Math.sin(t*2),.06,.8,()=>{poly(c,[[70,0],[30,-7],[-20,-7],[-48,-28],[-58,-28],[-46,-4],[-52,4],[30,6]],grad(c,0,-10,0,8,['#ffffff','#8d80a0']));poly(c,[[12,0],[-28,15],[-38,15],[-16,0]],'#9a8cae');ellipse(c,36,-6,11,4,'#32284a')});
    // nose pivots about the main wheels
    at(c,x-112*1.5,y+70*1.5,pitch,1,()=>at(c,112*1.5,-70*1.5,0,1.5,()=>orbiter(c,{gear})));
    // tyre smoke bursting from the main wheels at touchdown
    const hit=t-TD;if(hit>0&&hit<1.8)for(let n=0;n<26;n++){const q=hit/(.8+hash(n)),wx=930+300*out(roll*.5)-168;
      if(q<1)puff(c,wx-out(q)*(60+240*hash(n*3))+30*hash(n*7),700-out(q)*60*hash(n*5),12+q*60,n%3?'#f4ece8':'#c9a9a0',.85*(1-q))}
  }
}});
