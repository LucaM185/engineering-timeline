// Golden Gate Bridge, true perspective: it rises, spins its cables, hangs its deck, then the fog rolls in.
K.scene('goldengate',{loop:17,poster:11.5,draw(c,t,s){
  const {TAU,lerp,clamp,prog,step,out,hash,noise,rgba,mix,grad,poly,line,circle,ellipse,glow,puff,at}=K;
  const L=s.loop,F=2420,HZ=438,CAM=105,SPAN=1280;let px=s.px*-10;
  // s along the bridge from the near tower, h height, w across
  const P=(s_,h,w=0)=>{const a=122.9-.302*s_+.954*w,D=901+.954*s_+.302*w;return[800+F*a/D+px,HZ-F*(h-CAM)/D,F/D]};
  const quad=(pts,fill)=>poly(c,pts.map(p=>P(...p)),fill);
  const seg=(a,b,col,w)=>{const p=P(...a),q=P(...b);line(c,p[0],p[1],q[0],q[1],col,w)};

  K.sky(c,s);K.sun(c,285+s.px*-4,352,30,'#fff1c8');
  // long thin evening clouds
  for(let i=0;i<9;i++){const x=((hash(i+2)*2300+t/L*2300*(i%2+1))%2300)-350,y=70+hash(i*3)*240,w=180+hash(i*7)*300;
    at(c,x,y,0,[1,.11],()=>{puff(c,0,0,w,'#ffd9b0',.55);puff(c,w*.3,-w*.4,w*.55,'#fff0d6',.45);puff(c,-w*.35,w*.35,w*.6,'#d98a86',.4)})}

  // Marin headlands, the far shore and the bay
  K.layer(c,'gg-hills',g=>{
    const hill=(pts,cols,rim)=>{g.beginPath();g.moveTo(pts[0][0],pts[0][1]);for(let i=1;i<pts.length-1;i++){const m=[(pts[i][0]+pts[i+1][0])/2,(pts[i][1]+pts[i+1][1])/2];g.quadraticCurveTo(pts[i][0],pts[i][1],m[0],m[1])}
      const l=pts[pts.length-1];g.lineTo(l[0],l[1]);g.lineTo(l[0],442);g.lineTo(pts[0][0],442);g.closePath();g.fillStyle=grad(g,0,270,0,442,cols);g.fill();g.strokeStyle=rim;g.lineWidth=1.5;g.stroke()};
    hill([[-100,330],[0,318],[90,352],[170,345],[260,388],[380,402],[470,425],[560,440]],['#8f6478','#b0807c'],rgba('#ffd0a0',.6));
    hill([[760,442],[900,418],[1020,424],[1160,396],[1290,408],[1420,372],[1560,388],[1700,360]],['#8b6a86','#c29188'],rgba('#ffd6b0',.35));
    hill([[-100,388],[-20,372],[60,394],[140,420],[230,416],[330,442]],['#5d3f56','#77525c'],rgba('#ffc890',.6));
    hill([[300,442],[380,420],[450,398],[520,408],[600,436],[660,442]],['#70506a','#93686c'],rgba('#ffd0a0',.55));
    for(let i=0;i<90;i++){const x=1050+hash(i)*640,h=3+hash(i*3)*12;g.fillStyle=rgba('#6a5074',.55);g.fillRect(x,437-h*hash(i*9),4+hash(i*5)*6,h)}
  },px*.3);
  K.sea(c,t,438,960,'#c99690','#12305a','#ffe2ae',285,.45);
  c.fillStyle=grad(c,0,438,0,900,[[0,'rgba(40,80,130,0)'],[.3,'rgba(40,80,130,.34)'],[1,'rgba(14,44,82,.4)']]);c.fillRect(-100,438,1800,522);
  for(let i=0;i<70;i++){const d=hash(i*4.7),y=446+d*d*470,ph=(hash(i*1.3)+t/L*(1+i%3))%1,x=hash(i*8.1)*1800-100+Math.sin(ph*TAU)*10;
    line(c,x,y,x+12+d*70,y,rgba(i%3?'#122746':'#e8a58c',(.12+.22*d)*Math.sin(ph*Math.PI)),1+d*2.5)}

  const fogX=(i,k,spread=2300)=>((hash(i*3.7)*spread+t/L*spread*k)%spread)-350;
  const fade=1-step(t,15.6,16.7);   // the bridge dissolves into a fog bank before it is built again
  // far fog behind everything
  for(let i=0;i<22;i++){const x=fogX(i,1),y=444+hash(i)*30;at(c,x,y,0,[1,.3],()=>puff(c,0,0,90+hash(i*5)*120,'#ffe0cf',.4))}

  let grow=out(prog(t,.3,3)),spin=step(t,2.9,5),hang=prog(t,4.6,7.6);

  const towerAt=(s0,g)=>{
    const far=s0>0,haze=far?.24:0,tone=h=>mix(h,'#e0a294',haze);
    // pier and fender
    const pier=(ds,dw,h0,h1,a,b,d)=>{const x0=s0-ds,x1=s0+ds;
      quad([[x0,h0,-dw],[x0,h0,dw],[x0,h1,dw],[x0,h1,-dw]],tone(a));quad([[x0,h0,-dw],[x1,h0,-dw],[x1,h1,-dw],[x0,h1,-dw]],tone(b));quad([[x0,h1,-dw],[x0,h1,dw],[x1,h1,dw],[x1,h1,-dw]],tone(d))};
    pier(26,30,0,10,'#6d5560','#a98078','#c9a08c');pier(14,21,10,19,'#7c6068','#bd9084','#dbb49a');
    const q0=P(s0,0,-30),q1=P(s0,0,30);for(let k=0;k<3;k++)line(c,q0[0]-14+k*6,q0[1]+2+k*3,q1[0]+14-k*6,q1[1]+2+k*3,rgba('#ffe6d0',.5-k*.13),1.5);
    const top=lerp(19,227,g);if(g<=0)return;
    const tiers=[[19,62,5.6,8],[62,112,4.8,7],[112,156,4.1,6],[156,194,3.5,5.2],[194,227,3,4.5]];
    const leg=(wc,h0,h1,hw,ds)=>{const w0=wc-hw,w1=wc+hw,x0=s0-ds,x1=s0+ds;
      // side lit by the low sun, then the portal face
      quad([[x0,h0,w0],[x1,h0,w0],[x1,h1,w0],[x0,h1,w0]],tone('#f26c3c'));
      const a=P(x0,h0,w0),b=P(x0,h0,w1);
      quad([[x0,h0,w0],[x0,h0,w1],[x0,h1,w1],[x0,h1,w0]],grad(c,a[0],0,b[0],0,[tone('#d9472d'),tone('#b9362a'),tone('#992a2a')]));
      for(const k of[-.4,.12,.6])seg([x0,h0,wc+hw*k],[x0,h1-1,wc+hw*k],rgba('#64161f',.45),far?.6:1);
      seg([x0,h0,w0],[x0,h1,w0],rgba('#ffb47c',.95),far?1:1.8);
      quad([[x0,h1-2.2,w0-.5],[x0,h1-2.2,w1+.5],[x0,h1,w1+.5],[x0,h1,w0-.5]],tone('#ee6440'))};
    for(const wc of[13.5,-13.5]){
      // X bracing under the deck
      if(wc<0){for(const[a,b]of[[21,40],[40,61]]){if(top<b)continue;seg([s0,a,-13.5],[s0,b,13.5],tone('#a52e2a'),far?1.8:4);seg([s0,b,-13.5],[s0,a,13.5],tone('#a52e2a'),far?1.8:4);seg([s0,b,-13.5],[s0,b,13.5],tone('#bd3a2c'),far?2.5:5.5)}}
      for(const[h0,h1,hw,ds]of tiers)if(top>h0)leg(wc,h0,Math.min(h1,top),hw,ds)}
    // the four stepped art deco portals
    for(const[h,th,hw]of[[108,9,4.8],[152,8.5,4.1],[190,8,3.5],[218,11,3]]){if(top<h+th)continue;const w=13.5-hw+.2,x=s0-3;
      const face=grad(c,0,P(x,h+th,0)[1],0,P(x,h,0)[1],[tone('#e45536'),tone('#ab302a')]);
      quad([[x,h,-w],[x,h,w],[x,h+th,w],[x,h+th,-w]],face);
      for(const d of[-1,1]){quad([[x,h,d*w],[x,h,d*(w-4)],[x,h-2.2,d*(w-4)],[x,h-2.2,d*(w-2)],[x,h-5,d*(w-2)],[x,h-5,d*w]],tone('#b8352a'))}
      for(let k=-3;k<=3;k++)seg([x,h+1.8,k*w/3.7],[x,h+th-1.8,k*w/3.7],rgba('#64161f',.5),far?.8:1.6);
      seg([x,h+th,-w],[x,h+th,w],rgba('#ffc08a',.9),far?1:1.8)}
    if(g<1){ // creeper derrick riding the steel as it goes up
      for(const w of[-13.5,13.5]){seg([s0,top,w],[s0,top+9,w],'#4a3440',2);seg([s0,top+9,w],[s0,top+5,w*.2],'#4a3440',1.5);seg([s0,top+5,w*.2],[s0,top-16,w*.2],rgba('#2a1c28',.6),.8)}
      const p=P(s0,top,0);glow(c,p[0],p[1],22*p[2]/2,'#ffd27a',.7*(.6+.4*noise(t*14+s0)))}
    
  };

  const beacons=s0=>{const b=.5+.5*Math.sin(t*TAU/L*9+s0);for(const w of[-13.5,13.5]){const r=P(s0,231,w);circle(c,r[0],r[1],2,'#ff4a3a');glow(c,r[0],r[1],14,'#ff5a40',.7*b)}};
  // once finished, the steelwork is painted from a cache
  const built=grow>.999&&spin>=1&&hang>=1;
  const paint=(key,fn)=>{if(!built){fn();return}K.layer(c,key,g=>{const oc=c,op=px;c=g;px=0;fn();c=oc;px=op},px)};
  // cable heights
  const mainH=u=>227-154*4*u*(1-u),sideH=q=>lerp(227,66,q)-4*q*(1-q)*13;
  const cablePts=[];for(let i=0;i<=24;i++){const q=1-i/24;cablePts.push([-343*q,sideH(q)])}
  for(let i=1;i<=80;i++)cablePts.push([SPAN*i/80,mainH(i/80)]);
  for(let i=1;i<=24;i++)cablePts.push([SPAN+343*i/24,sideH(i/24)]);
  const cable=(w,col,wk)=>{ if(spin<=0)return;const end=lerp(-343,SPAN+343,spin);
    for(let i=1;i<cablePts.length;i++){const a=cablePts[i-1];let b=cablePts[i];if(a[0]>=end)break;if(b[0]>end){const k=(end-a[0])/(b[0]-a[0]);b=[end,lerp(a[1],b[1],k)]}
      const p=P(a[0],a[1],w),q=P(b[0],b[1],w);line(c,p[0],p[1],q[0],q[1],col,Math.max(1,.95*p[2]*wk))}
    if(spin<1){const i=cablePts.findIndex(p=>p[0]>=end),a=cablePts[Math.max(0,i-1)],b=cablePts[Math.max(1,i)],h=lerp(a[1],b[1],clamp((end-a[0])/(b[0]-a[0]||1))),p=P(end,h,w);
      glow(c,p[0],p[1],34,'#fff0c0',.9);c.strokeStyle='#fff6da';c.lineWidth=1.5;c.beginPath();c.arc(p[0],p[1],6,t*9,t*9+5);c.stroke()}};
  // how much of the deck is up: cantilevered out both ways from each tower
  const up=s_=>{const d=Math.min(Math.abs(s_),Math.abs(s_-SPAN));return clamp((hang*690-d)/70)};
  const hangers=(w,col,wk)=>{ if(spin<=0)return;for(let i=-22;i<=106;i++){const s_=i*15.24;if(s_>SPAN+343||(Math.abs(s_)<9)||(Math.abs(s_-SPAN)<9))continue;const u=up(s_);if(u<=0)continue;
      const h=s_<0?sideH(-s_/343):s_>SPAN?sideH((s_-SPAN)/343):mainH(s_/SPAN),p=P(s_,h,w),q=P(s_,lerp(h,67,u),w);if(p[0]<-120||p[0]>1720)continue;line(c,p[0],p[1],q[0],q[1],col,Math.max(.6,.3*p[2]*wk))}};
  const deck=(s0,s1)=>{for(let s_=s1-15.24;s_>=s0-1;s_-=15.24){const u=up(s_+7.6);if(u<=0)continue;const drop=(1-u)*(1-u)*34,a=s_,b=s_+15.5,H=67-drop,haze=clamp(s_/2600)*.45;
      const tone=h=>mix(h,'#e0a294',haze);
      quad([[a,H,-13.7],[b,H,-13.7],[b,H,13.7],[a,H,13.7]],tone('#4d3a4c'));
      quad([[a,H-7.6,-13.7],[b,H-7.6,-13.7],[b,H,-13.7],[a,H,-13.7]],tone('#7d2229'));
      const w=Math.max(.7,.55*F/(901+.954*a));
      seg([a,H-7.6,-13.7],[a,H,-13.7],tone('#e2523a'),w);seg([a,H-7.6,-13.7],[b,H,-13.7],tone('#c94030'),w);
      seg([a,H,-13.7],[b,H,-13.7],tone('#ff8a58'),w*2);seg([a,H-7.6,-13.7],[b,H-7.6,-13.7],tone('#d0432f'),w*1.4);
      if(a<700){seg([a,H+2.4,-13.7],[b,H+2.4,-13.7],tone('#f0704a'),w*.7);seg([a,H,-13.7],[a,H+2.4,-13.7],tone('#d9553c'),w*.6);
      seg([a,H+.2,0],[a+8,H+.2,0],tone('#e8c49a'),w*.6)}
      if(Math.round(s_/15.24)%3==0){seg([a,H,-12.5],[a,H+10,-12.5],tone('#a5352e'),w);const p=P(a,H+10,-12.5);puff(c,p[0],p[1],4.5*p[2],'#ffcc7a',.8);circle(c,p[0],p[1],.5*p[2],'#fff0c8')}}};


  if(fade<1)towerAt(SPAN,0);
  if(fade>0){
    c.save();c.globalAlpha=fade;
    // far to near
    paint('gg-far',()=>{cable(13.5,'#94303a',.9);hangers(13.5,rgba('#8e2c34',.65),.9);deck(SPAN,SPAN+343);towerAt(SPAN,grow);deck(-15.24*23,SPAN);cable(-13.5,'#d9472f',1.15);hangers(-13.5,rgba('#c9402e',.9),1)});
    cars();
    if(grow>.999)beacons(SPAN);
    c.restore();
  }
  // the fog rolling through beneath the deck, behind the near tower
  const roll=Math.max(step(t,6.8,10)*(1-.4*step(t,15,17)),.6*(1-step(t,0,1.6)));
  const bank=(n,seed,y0,y1,r0,r1,a,col,k)=>{for(let i=0;i<n;i++){const x=fogX(i+seed,k),y=lerp(y0,y1,hash(i*1.9+seed))+Math.sin(t*TAU/L*2+i)*5;at(c,x,y,0,[1,.42],()=>puff(c,0,0,lerp(r0,r1,hash(i*7+seed)),col,a))}};
  bank(19,100,505,552,70,135,.85*roll,'#fff0e2',1);
  ship();
  if(fade<1)towerAt(0,0);
  c.save();c.globalAlpha=fade;if(fade>0){paint('gg-tower',()=>{towerAt(0,grow);deckNear()});if(grow>.999)beacons(0)}c.restore();
  bank(11,200,622,668,60,120,.55*roll,'#f6dcd8',1);
  // fort point headland and rocks in the near corner
  K.layer(c,'gg-fg',g=>{
    g.beginPath();g.moveTo(1700,960);g.lineTo(1700,724);g.bezierCurveTo(1620,714,1590,760,1520,768);g.bezierCurveTo(1450,780,1420,836,1340,850);g.bezierCurveTo(1270,864,1250,900,1220,960);g.closePath();g.fillStyle=grad(g,0,720,0,900,['#5a3442','#221528']);g.fill();g.strokeStyle=rgba('#ffb487',.55);g.lineWidth=2.5;g.stroke();
    g.beginPath();g.moveTo(-100,960);g.lineTo(-100,826);g.bezierCurveTo(0,810,60,850,130,850);g.bezierCurveTo(200,860,250,900,300,960);g.closePath();g.fillStyle='#2a1b30';g.fill();
    for(let i=0;i<260;i++){const r=i%3,x=r?1320+hash(i)*380:-100+hash(i)*300,y=r?Math.max(735,905-(x-1300)*.45)+hash(i*3)*60:850+hash(i*3)*50;ellipse(g,x,y,5+hash(i*7)*13,3+hash(i*5)*7,rgba(i%4?'#1c1426':'#7a4a4c',.6))}
  },s.px*-24);
  for(let i=0;i<20;i++){const ph=(hash(i*5.3)+t/L*(5+i%3))%1;puff(c,1235+hash(i)*130+s.px*-24,900-hash(i)*40-ph*22-hash(i*2)*20,8+ph*24,'#ffe9e0',.5*Math.sin(ph*Math.PI))}

  // gulls wheeling
  for(let i=0;i<6;i++){const a=t/L*TAU*(i%3?1:-1)+i*2.1,x=[1350,1290,1395,330,375,880][i]+Math.cos(a)*(60+i*8),y=[250,320,345,190,225,150][i]+Math.sin(a*2)*20,f=Math.sin(t/L*TAU*(20+i*2)+i)*.8,z=i<3?1.3+hash(i)*.4:.75;
    at(c,x,y,.12*Math.cos(a),z,()=>{c.beginPath();c.moveTo(-17,-7*f);c.quadraticCurveTo(-8,-6-3*f,0,0);c.quadraticCurveTo(8,-6-3*f,17,-7*f);c.quadraticCurveTo(8,-2-3*f,0,4);c.quadraticCurveTo(-8,-2-3*f,-17,-7*f);c.fillStyle='#fff0e6';c.fill();ellipse(c,0,2,4,2.4,'#fffaf2');circle(c,4,1,1.8,'#e8c9b8')})}
  // the fog bank that swallows the bridge at the turn of the loop
  const swallow=Math.max(step(t,15,16.4),1-step(t,.1,1.8));
  if(swallow>0){for(let i=0;i<24;i++){const x=fogX(i+300,1,2100),y=230+hash(i*2.9)*420;at(c,x,y,0,[1,.55],()=>puff(c,0,0,170+hash(i)*160,'#f6dccd',.5*swallow))}}

  function deckNear(){
    if(fade<=0)return;
    // the near side span passes in front of the near tower's base
    cable(13.5,'#a3343a',.9);hangers(13.5,rgba('#96303a',.7),.9);deck(-15.24*23,-6);
    cable2();
  }
  function cable2(){ // near cable over the approach side
    const end=lerp(-343,SPAN+343,spin);if(spin<=0)return;
    for(let i=1;i<=24;i++){const a=cablePts[i-1];let b=cablePts[i];if(a[0]>=end)break;if(b[0]>end)b=[end,lerp(a[1],b[1],(end-a[0])/(b[0]-a[0]))];const p=P(a[0],a[1],-13.5),q=P(b[0],b[1],-13.5);line(c,p[0],p[1],q[0],q[1],'#e0512f',1.1*p[2])}
    for(let i=-22;i<0;i++){const s_=i*15.24,u=up(s_);if(u<=0)continue;const h=sideH(-s_/343),p=P(s_,h,-13.5),q=P(s_,lerp(h,67,u),-13.5);line(c,p[0],p[1],q[0],q[1],'#c9402e',Math.max(.8,.3*p[2]))}
  }
  function cars(){
    const on=step(t,7.4,8.6);if(on<=0)return;
    for(let i=0;i<18;i++){const dir=i%2?1:-1,ph=((hash(i*9.1)+dir*t/L*1)%1+1)%1,s_=lerp(-330,1600,ph),w=dir>0?-6:6,p=P(s_,69,w),k=p[2];
      c.globalAlpha=fade*on;at(c,p[0],p[1],0,k*1.6,()=>{K.rrect(c,-3.2,-1.6,6.4,2.2,.8,['#2b2034','#6d2a2c','#2d4460','#d8c4a0'][i%4]);K.rrect(c,-1.8,-3,3.4,1.8,.8,'#2b2034');circle(c,-2,.6,.9,'#140e18');circle(c,2,.6,.9,'#140e18')});
      glow(c,p[0]+dir*3*k,p[1]-k*.5,7*k,dir>0?'#ff5a40':'#fff2c0',.9);circle(c,p[0]+dir*3*k,p[1]-k*.5,Math.max(1,.6*k),dir>0?'#ff6a50':'#fffbe6')}
    c.globalAlpha=fade;
  }
  function ship(){ // a 1930s liner steaming out under the main span
    const ph=(t/L+.04)%1,w=lerp(-540,540,ph),s0=300,a=122.9-.302*s0+.954*w,D=901+.954*s0+.302*w,x=800+F*a/D+px,y=HZ+F*CAM/D,k=F/D*1.05;
    for(let i=0;i<34;i++){const u=i/34,m=(hash(i*3)+t*1.3)%1;line(c,x-(48+u*190+m*8)*k,y+(hash(i)-.5)*u*13*k+1,x-(48+u*190+m*8+9)*k,y+(hash(i)-.5)*u*13*k+1,rgba('#fff0e0',.6*(1-u)),1+k*.7)}
    K.emit(t,7,3.4,(i,u)=>puff(c,x-(2+u*75)*k,y-(27+u*17)*k,(3+u*13)*k,'#5a4256',.55*(1-u)));
    at(c,x,y+Math.sin(t*TAU/L*7),0,k,()=>{
      for(const[mx,h]of[[-30,30],[27,33]]){line(c,mx,-8,mx,-h,'#3a2636',.7);line(c,mx,-h,mx+(mx<0?-16:16),-9,rgba('#3a2636',.6),.35)}
      for(const fx of[-9,6]){poly(c,[[fx-3.5,-13],[fx-4.5,-28],[fx+1.5,-28],[fx+3.5,-13]],grad(c,fx-4,0,fx+4,0,['#f08050','#a83430']));c.fillStyle='#211826';c.fillRect(fx-4.7,-28.5,6.4,4)}
      K.rrect(c,-26,-15,47,8,1.5,'#f7e4cc');K.rrect(c,-18,-18,30,4,1,'#e4cbb8');for(let i=-23;i<19;i+=3.6){c.fillStyle='#ffc26a';c.fillRect(i,-12.5,1.6,2)}
      c.beginPath();c.moveTo(-48,-9);c.lineTo(50,-10);c.quadraticCurveTo(46,-3,40,1);c.lineTo(-42,1);c.quadraticCurveTo(-50,-2,-48,-9);c.fillStyle=grad(c,0,-10,0,1,['#43304a','#1d1428']);c.fill();
      line(c,-48,-8.6,50,-9.6,'#ffd2a8',.8);line(c,-44,-.5,41,-.5,'#a8342e',2);for(let i=-40;i<40;i+=5){c.fillStyle=rgba('#ffd58a',.8);c.fillRect(i,-5.5,1,1)}});
    for(let i=0;i<6;i++)puff(c,x+(48+i*2)*k,y+hash(i)*3,(3+2*noise(t*5+i))*k,'#fff5ea',.6);
  }
}});
