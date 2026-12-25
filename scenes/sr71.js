// SR-71 Blackbird at the edge of space. The airframe is a small 3D model (metres) projected once into a sprite.
K.scene('sr71',{loop:14,poster:6.5,draw(c,t,s){
  const {TAU,clamp,lerp,pulse,at,rgba,mix,grad,rgrad,noise,hash,glow,puff,ellipse,line}=K;
  const L=s.loop,W=TAU/L,wrap=(x,w)=>((x%w)+w)%w;
  // ---- view: seen from above and a little ahead, nose to the right
  const PS=33,yaw=.23,el=.98,roll=.05,D=130;
  const cy=Math.cos(yaw),sy=Math.sin(yaw),se=Math.sin(el),ce=Math.cos(el),cr=Math.cos(roll),sr=Math.sin(roll);
  // model: x forward (nose 0, tail -32.7), y toward the near side, z up
  const rot=(x,y,z)=>{const y1=y*cr-z*sr,z1=y*sr+z*cr,X=x+16;return[X*cy-y1*sy,X*sy+y1*cy,z1]};
  const pr=(x,y,z)=>{const[u,v,w]=rot(x,y,z),k=D/(D-v*ce-w*se);return[u*PS*k,(v*se-w*ce)*PS*k]};

  // ---- space, atmosphere and the curved Earth
  const R=3300,hx=800,hy=655+R;
  K.layer(c,'sr71-back',g=>{
    g.fillStyle=grad(g,0,0,0,900,[[0,'#01030b'],[.2,s.sky[0]],[.45,mix(s.sky[0],s.sky[1],.6)],[.64,s.sky[1]],[.76,s.sky[2]],[1,s.sky[2]]]);g.fillRect(-100,-60,1800,1020);
    const atm=g.createRadialGradient(hx,hy,R,hx,hy,R+170);[[0,'#ffe0c4',.8],[.06,'#ffc9ae',.5],[.14,'#a8d4ff',.42],[.32,'#5e92e4',.24],[.65,'#3a66c8',.09],[1,'#2a50b0',0]].forEach(([p,col,al])=>atm.addColorStop(p,rgba(col,al)));
    g.beginPath();g.arc(hx,hy,R+170,0,TAU);g.arc(hx,hy,R,0,TAU,true);g.fillStyle=atm;g.fill();
    g.save();g.beginPath();g.arc(hx,hy,R,0,TAU);g.clip();
    g.fillStyle=grad(g,0,655,0,900,[[0,'#d9a196'],[.07,'#8d7ba6'],[.22,'#3f4c82'],[.6,'#182650'],[1,'#0b1330']]);g.fillRect(-100,600,1800,400);
    // land and sea far below
    for(let i=0;i<150;i++){const d=hash(i*2.7),y=680+d*d*260,x=hash(i*5.9)*1800-100;K.ellipse(g,x,y,(40+hash(i)*150)*(.4+d),(2+hash(i*3)*12)*(.3+d),rgba(i%3?'#0a1234':'#6a5578',.3),noise(i)*.12)}
    for(let i=0;i<4;i++){g.beginPath();for(let x=-100;x<=1700;x+=20)g.lineTo(x,720+i*46+noise(x*.008+i*7)*26+noise(x*.04+i)*6);g.strokeStyle='rgba(210,160,170,.16)';g.lineWidth=1.5;g.stroke()}
    g.restore();
    g.beginPath();g.arc(hx,hy,R,Math.PI*1.3,Math.PI*1.7);g.lineWidth=2.5;g.strokeStyle='rgba(255,232,214,.75)';g.stroke();
    K.glow(g,1420,668,330,'#ff9a6a',.32);
  },s.px*-8);
  K.stars(c,0,240,450,.95,7);for(let i=0;i<14;i++)glow(c,hash(i*5.7)*1600,hash(i*9.3)*380,9,'#cfe0ff',.45+.4*Math.sin(t*W*(2+i%5)+i*2));
  c.save();c.translate(s.px*-8,0);
  c.save();c.beginPath();c.arc(hx,hy,R-2,0,TAU);c.clip();
  // cloud decks streaming past, three depths
  for(let band=0;band<3;band++){const n=[16,11,7][band];for(let i=0;i<n;i++){const h=i*7.3+band*31,w=[120,240,420][band]*(.6+hash(h)),x=wrap(hash(h+1)*2400-t/L*2400*(band+1),2400)-400,y=[668,715,800][band]+hash(h+2)*[30,60,90][band];
    c.save();c.translate(x,y);c.scale(1,[.28,.34,.42][band]);K.cloud(c,0,0,w,band*3+i%3+1,['#ffd9c8','#f2c6c8','#c9b0d2'][band],['#9a78a0','#625a90','#333c70'][band],[.8,.75,.7][band]);c.restore()}}
  c.restore();
  c.restore();

  // ---- the aircraft
  const surge=pulse(t,3.5,10.5,2.6),heat=.62+.2*surge+.08*Math.sin(t*W*3)+.06*Math.sin(t*W*11);
  const ax=845+surge*55+9*Math.sin(t*W*2)+s.px*14, ay=335+10*Math.sin(t*W)+3*Math.sin(t*W*3), tilt=-.075+.012*Math.sin(t*W*2+1);

  const NY=4.7, NZ=-.15;
  // thin high-altitude streaks rushing by
  for(let i=0;i<34;i++){const d=hash(i*1.9),x=1900-wrap(hash(i*8.1)*2200+t/L*2200*(3+(i%4)),2200)-200,y=50+hash(i*3.3)*580;line(c,x,y+(x-800)*-.07,x+60+d*170,y+(x+60+d*170-800)*-.07,rgba('#cfe0ff',.05+.13*d),1.2)}

  at(c,ax,ay,tilt,1,()=>{
    // exhaust drawn first, behind the airframe
    for(const n of[-1,1]){const a=pr(-29.7,n*NY,NZ),b=pr(-37,n*NY,NZ),ang=Math.atan2(b[1]-a[1],b[0]-a[0]);
      K.flame(c,a[0],a[1],340+150*surge,46,t*(n>0?1:1.13),ang,'#fff1dc','#ff7a3c',0);
      at(c,a[0],a[1],ang,1,()=>{c.save();c.globalCompositeOperation='lighter';const len=340+150*surge;
        for(let i=0;i<7;i++){const x=22+i*len*.088+3*noise(t*19+i),q=1-i/8.5,h=17*q*(1+.1*noise(t*27+i*3));
          c.fillStyle=rgba('#ff9a50',.45*q);K.ellipse(c,x,0,26*q,h*.9,c.fillStyle);K.poly(c,[[x-19*q,0],[x,-h*.62],[x+19*q,0],[x,h*.62]],rgba('#fff4e2',.95*q))}c.restore()});
      glow(c,a[0],a[1],72,'#ffd0a0',.8)}
    const spr=K.sprite('sr71-body@'+K.q,Math.ceil(1400*K.q),Math.ceil(800*K.q),g=>{g.scale(K.q,K.q);g.translate(700,400);body(g)});
    c.drawImage(spr,-700,-400,1400,800);
    // kinetic heating: leading edges glow dull red
    c.save();c.globalCompositeOperation='lighter';
    const edge=(pts,w,a)=>{c.beginPath();pts.forEach((p,i)=>{const q=pr(...p);i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1])});for(const[k,al]of[[w*4,.07],[w*2,.15],[w*.7,.5]]){c.lineWidth=k;c.strokeStyle=rgba('#ff3a1a',al*a*heat);c.stroke()}};
    for(const n of[-1,1]){edge([[0,0,0],[-3,n*.95,0],[-8,n*1.45,0],[-12,n*1.75,0],[-15,n*2.3,0],[-17.6,n*3.6,0]],4,n>0?1:.6);
      edge([[-22.3,n*5.7,0],[-25,n*7.3,0],[-27.2,n*8.45,0]],4,n>0?1:.7);
      c.beginPath();for(let i=0;i<=20;i++){const a=i/20*TAU,q=pr(-17,n*NY+1.02*Math.cos(a),NZ+1.02*Math.sin(a));i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1])}c.lineWidth=4;c.strokeStyle=rgba('#ff4a22',.45*heat);c.stroke();
      const tip=pr(-14.4,n*NY,NZ-.1);glow(c,tip[0],tip[1],26,'#ff5a2a',.7*heat)}
    const nose=pr(0,0,0);glow(c,nose[0],nose[1],44,'#ff5a2a',.8*heat);c.restore();
    // beacon
    const b=pr(-19,0,1.15),on=pulse(t%2,0,.25,.1);circle(b[0],b[1],2.5,'#7a1a14');glow(c,b[0],b[1],30,'#ff3020',on);
    function circle(x,y,r,f){K.circle(c,x,y,r,f)}
  });
  // wisps crossing in the foreground
  for(let i=0;i<9;i++){const x=1900-wrap(hash(i*4.2)*2200+t/L*2200*2,2200)-200;puff(c,x+s.px*30,870+hash(i)*60,120+hash(i*2)*130,'#8a7ab0',.14)}

  function body(g){
    const Lt=(()=>{const v=[.42,.38,.82],m=Math.hypot(...v);return v.map(a=>a/m)})();      // sky light from the front and above
    const vd=[0,ce,se];
    const shade=(nx,ny,nz,bx)=>{ // model-space normal -> colour
      const n=rot(bx-16+nx,ny,nz),o=rot(bx-16,0,0);let[a,b,d]=[n[0]-o[0],n[1]-o[1],n[2]-o[2]];const m=Math.hypot(a,b,d)||1;a/=m;b/=m;d/=m;
      const lam=Math.max(0,a*Lt[0]+b*Lt[1]+d*Lt[2]),ndv=a*vd[0]+b*vd[1]+d*vd[2];
      const rz=2*ndv*d-vd[2],rx=2*ndv*a,spec=Math.pow(Math.max(0,(2*ndv*a)*Lt[0]+(2*ndv*b-vd[1])*Lt[1]+rz*Lt[2]),14);
      let col=mix('#07080e','#2c3247',Math.pow(lam,1.6));
      col=mix(col,'#a9bde6',spec*.55);
      col=mix(col,'#e8907a',clamp(-d*.9+.15)*.55*(1-Math.abs(ndv)*.4));     // warm bounce off the horizon
      col=mix(col,'#6f8ad0',Math.pow(1-Math.abs(ndv),3)*.6);
      return col};
    const face=(pts,col,w=1)=>{g.beginPath();pts.forEach((p,i)=>{const q=pr(...p);i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1])});g.closePath();g.fillStyle=col;g.fill();if(w){g.strokeStyle=col;g.lineWidth=w;g.stroke()}};
    const seg=(pts,col,w)=>{g.beginPath();pts.forEach((p,i)=>{const q=pr(...p);i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1])});g.strokeStyle=col;g.lineWidth=w;g.stroke()};
    // body of revolution along x. sections: [x, ry, rz]; yc, zc fixed
    const tube=(sec,yc,zc,tone)=>{const N=32,fs=[];for(let i=0;i<sec.length-1;i++){const[x0,a0,b0]=sec[i],[x1,a1,b1]=sec[i+1];
      for(let j=0;j<N;j++){const p=j/N*TAU,q=(j+1)/N*TAU,m=(p+q)/2,am=(a0+a1)/2||1e-3,bm=(b0+b1)/2||1e-3;
        const nx=-((a1+b1)-(a0+b0))/2/(x1-x0),ny=Math.cos(m),nz=Math.sin(m)*am/bm;
        const o=rot(x0,0,0),n=rot(x0+nx,ny,nz);if((n[1]-o[1])*ce+(n[2]-o[2])*se<-.06)continue;
        const depth=rot((x0+x1)/2,yc+am*Math.cos(m),zc+bm*Math.sin(m));fs.push([depth[1]*ce+depth[2]*se,[[x0,yc+a0*Math.cos(p),zc+b0*Math.sin(p)],[x0,yc+a0*Math.cos(q),zc+b0*Math.sin(q)],[x1,yc+a1*Math.cos(q),zc+b1*Math.sin(q)],[x1,yc+a1*Math.cos(p),zc+b1*Math.sin(p)]],tone||shade(nx,ny,nz,(x0+x1)/2)])}}
      fs.sort((a,b)=>a[0]-b[0]);for(const f of fs)face(f[1],f[2])};
    // flat wing panels, gently cambered toward the leading edge
    const panel=(pts,col)=>face(pts.map(p=>[p[0],p[1],p[2]||0]),col,1.5);
    const wing=n=>{
      const top=shade(0,n*.05,1,-24);
      panel([[-15,n*1.2,0],[-17.6,n*3.6,0],[-19.4,n*4.3,0],[-28.9,n*4.3,0],[-28.3,n*.7,0]],top);
      panel([[-21.5,n*5,0],[-22.3,n*5.7,0],[-27.2,n*8.45,0],[-28.2,n*8.4,0],[-28.9,n*7.9,0],[-29.2,n*5,0]],shade(0,n*.12,1,-25));
      // conical camber along the outer leading edge
      panel([[-22.3,n*5.7,0],[-27.2,n*8.45,0],[-28.2,n*8.4,0],[-24.2,n*5.7,.05]],shade(.08,n*.22,1,-25));
      // elevons, ribs, panel lines
      seg([[-27.4,n*1,0],[-27.9,n*3.7,0]],'rgba(140,160,205,.28)',1.2);seg([[-28,n*5.7,0],[-28.3,n*8,0]],'rgba(140,160,205,.28)',1.2);
      for(let i=0;i<9;i++){const x=-19.5-i;seg([[x,n*.9,0],[x-.4,n*Math.min(3.6,1.6+i*.5),0]],'rgba(130,145,190,.14)',1)}
      for(let i=0;i<5;i++)seg([[-24.4-i,n*5.7,0],[-24.4-i-.3,n*Math.max(5.9,8-i*.6),0]],'rgba(130,145,190,.14)',1);
      // red walkway outline
      seg([[-19.5,n*1.5,.02],[-21,n*3.4,.02],[-27,n*3.4,.02],[-27,n*1.3,.02]],'rgba(190,60,56,.55)',1.3);
      // rim light on the leading edges
      seg([[-15,n*2.3,0],[-17.6,n*3.6,0],[-19.4,n*4.3,0]],'rgba(170,192,240,.6)',1.6);seg([[-22.3,n*5.7,0],[-27.2,n*8.45,0],[-28.2,n*8.4,0]],'rgba(190,208,250,.75)',1.8);
      seg([[-29.2,n*5.7,0],[-28.9,n*7.9,0],[-28.2,n*8.4,0]],'rgba(255,170,140,.5)',1.4);
    };
    const nacelle=n=>{
      tube([[-14.2,0,0],[-15.2,.22,.22],[-16.6,.5,.5],[-17.6,.6,.6]],n*NY,NZ);              // spike
      face(Array.from({length:24},(_,i)=>[-17.1,n*NY+.94*Math.cos(i/24*TAU),NZ+.94*Math.sin(i/24*TAU)]),'#020206');
      tube([[-14.2,0,0],[-15.2,.22,.22],[-16.6,.5,.5],[-17.1,.55,.55]],n*NY,NZ);
      tube([[-17,.95,.95],[-18.5,1.05,1.05],[-20,1.07,1.07],[-21.5,1.12,1.12],[-23,1.18,1.18],[-25,1.2,1.2],[-26.5,1.16,1.16],[-28,1.05,1.05],[-28.8,1,1]],n*NY,NZ);
      tube([[-28.8,1,1],[-29.3,.93,.93],[-29.8,.82,.82]],n*NY,NZ,'#25222c');
      for(const x of[-17,-19.2,-22,-25.5,-28.8]){const r=x>-18?.96:x>-21?1.07:x>-27?1.2:1.01,p=[];for(let i=0;i<=14;i++){const a=.15+i/14*2.85;p.push([x,n*NY+r*Math.cos(a),NZ+r*Math.sin(a)])}seg(p,x===-17?'rgba(190,205,245,.8)':'rgba(130,145,190,.28)',x===-17?2:1.1)}
      face(Array.from({length:20},(_,i)=>[-29.8,n*NY+.7*Math.cos(i/20*TAU),NZ+.7*Math.sin(i/20*TAU)]),'#ffb477');
      seg([[-17,n*NY,NZ+.96],[-20,n*NY,NZ+1.08],[-25,n*NY,NZ+1.21],[-28.6,n*NY,NZ+1.01]],'rgba(175,195,240,.35)',1.5);
    };
    const fin=n=>{ // all-moving rudder, canted inward
      const b=NZ+1.05,y0=n*NY,y1=n*(NY-.8);
      const pts=[[-23.4,y0,b],[-27.3,y1,b+3.1],[-28.9,y1,b+3.1],[-29.5,y0,b]];
      face([pts[0],pts[3],[-29.3,y0,b-.3],[-24,y0,b-.3]],'#10131f');
      face(pts,n>0?shade(.05,1,.28,-26):shade(.05,1,-.1,-26),1.5);
      seg([pts[0],pts[1],pts[2]],'rgba(200,214,255,.85)',2);seg([pts[2],pts[3]],'rgba(255,170,140,.6)',1.6);
      seg([[-25.4,n*(NY-.1),b+.45],[-28,n*(NY-.72),b+2.8]],'rgba(130,145,190,.3)',1.1);
      seg([[-24.7,y0,b+.25],[-29.2,y0,b+.25]],'rgba(130,145,190,.35)',1.1);
      if(n>0){const q=pr(-27.4,n*(NY-.4),b+1.5);g.fillStyle='rgba(200,60,54,.9)';g.font='bold 15px Arial';g.textAlign='center';g.fillText('17972',q[0],q[1])}
    };
    // fuselage half-width of the chine at x
    const CH=[[0,.03],[-1.5,.62],[-3,.95],[-6,1.25],[-9,1.5],[-12,1.75],[-14,2.05],[-15.5,2.45],[-17,2.2],[-20,1.6],[-24,1.15],[-28,.85],[-30,.45],[-32.7,.05]];
    const chine=n=>{for(let i=0;i<CH.length-1;i++){const[x0,w0]=CH[i],[x1,w1]=CH[i+1];
      face([[x0,0,.12],[x0,n*w0,0],[x1,n*w1,0],[x1,0,.12]],shade(.02,n*.28,1,(x0+x1)/2),1.2)}
      seg(CH.slice(0,11).map(([x,w])=>[x,n*w,0]),n>0?'rgba(176,196,245,.7)':'rgba(176,196,245,.4)',1.6)};
    // far side first
    wing(-1);nacelle(-1);fin(-1);
    chine(-1);chine(1);
    wing(1);
    tube([[0,.02,.02],[-1.5,.3,.27],[-3.5,.55,.5],[-6,.72,.72],[-8,.82,.95],[-10,.84,1.02],[-13,.86,.92],[-17,.95,.82],[-22,.95,.75],[-27,.75,.6],[-30,.42,.36],[-32.7,.03,.03]],0,.1);
    // twin cockpits
    const glass=(pts)=>{face(pts,'#0a1426',1);seg([...pts,pts[0]],'rgba(150,175,225,.6)',1.2)};
    glass([[-5.6,.05,.83],[-6.9,.08,1.13],[-7,.62,.8],[-6,.45,.72]]);glass([[-7.2,.1,1.16],[-8.2,.12,1.22],[-8.25,.66,.88],[-7.25,.64,.84]]);glass([[-9.3,.14,1.2],[-10.1,.14,1.18],[-10.15,.66,.86],[-9.35,.66,.88]]);
    seg([[-5.8,.1,.9],[-6.8,.15,1.13]],'#ffd9c8',1.8);
    for(const x of[-4,-12,-15,-18.5,-22.5,-26]){const r=x>-5?.56:x>-20?.9:.85,p=[];for(let i=0;i<=12;i++){const a=i/12*Math.PI;p.push([x,r*Math.cos(a),.1+(x>-5?.5:x>-14?.96:x>-23?.8:.64)*Math.sin(a)])}seg(p,'rgba(130,145,190,.18)',1)}
    seg([[-3,0,.56],[-5.5,0,.83]],'rgba(200,214,255,.45)',1.5);seg([[-11,0,1.1],[-17,0,.93],[-22,0,.86],[-29,0,.55]],'rgba(200,214,255,.4)',1.6);
    nacelle(1);fin(1);
    // national insignia on the near wing, and lettering on the chine
    const star=(x,y,r)=>{face(Array.from({length:18},(_,i)=>[x+r*Math.cos(i/18*TAU),y+r*Math.sin(i/18*TAU),.03]),'#28356b',0);face(Array.from({length:10},(_,i)=>{const a=i*TAU/10,k=i%2?r*.38:r*.92;return[x+k*Math.cos(a),y+k*Math.sin(a),.04]}),'#cfd3e0',0)};
    star(-26.6,6.9,.55);star(-24.6,-2.3,.6);
    const a=pr(-16.5,1.02,.55),b=pr(-21.5,1,.55);g.save();g.translate(a[0],a[1]);g.rotate(Math.atan2(a[1]-b[1],a[0]-b[0]));g.fillStyle='rgba(214,80,70,.85)';g.font='bold 14px Arial';g.textAlign='right';g.fillText('U.S. AIR FORCE',0,0);g.restore();
  }
}});
