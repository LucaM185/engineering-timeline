// Webb: unfolds pallets, sunshield, secondary mirror and wings in front of the Cosmic Cliffs.
K.scene('webb',{loop:18,poster:14.4,draw(c,t,s){
  const {TAU,lerp,clamp,prog,step,pulse,hash,noise,rgba,mix,grad,rgrad,at,poly,line,circle,ellipse,glow,sprite,puff}=K;
  const L=s.loop,w=TAU/L,px=s.px;
  K.sky(c,s);
  // the Carina-like nebula
  K.layer(c,'web-neb',g=>{
    for(let i=0;i<120;i++){const x=hash(i*3.1)*1900-150,y=40+hash(i*5.7)*520+noise(x*.004)*90;puff(g,x,y,60+hash(i*2)*150,['#1f4f86','#3a2a72','#2c7a94','#5a2e68'][i%4],.11)}
    K.stars(g,0,420,900,.7,23);
  },px*-4);
  K.layer(c,'web-cliff',g=>{
    const top=x=>700-175*Math.exp(-Math.pow((x-1450)/230,2))-120*Math.exp(-Math.pow((x-90)/200,2))-70*Math.exp(-Math.pow((x-1120)/70,2))-55*Math.exp(-Math.pow((x-420)/120,2))+noise(x*.012)*34+noise(x*.045)*13+noise(x*.13)*5;
    for(let x=-100;x<1700;x+=14){const y=top(x);puff(g,x,y-8,34+hash(x)*34,'#9fd4e8',.17);puff(g,x+5,y-34,60,'#4a90c0',.07)}
    g.beginPath();g.moveTo(-100,960);for(let x=-100;x<=1700;x+=5)g.lineTo(x,top(x));g.lineTo(1700,960);g.closePath();
    g.fillStyle=grad(g,0,520,0,900,[[0,'#c9825a'],[.22,'#8a4a4e'],[.55,'#452438'],[1,'#150c1e']]);g.fill();
    g.save();g.clip();
    for(let i=0;i<520;i++){const x=hash(i*4.1)*1800-100,d=Math.pow(hash(i*2.7),1.3)*260,y=top(x)+d;puff(g,x,y,8+hash(i*9)*46,i%3===0?'#180a1c':i%3===1?'#d9936a':'#5c2a40',.28*(1-d/330))}
    for(let k=0;k<3;k++){g.beginPath();g.moveTo(-100,960);for(let x=-100;x<=1700;x+=8)g.lineTo(x,top(x+k*190)*.55+355+k*62+noise(x*.02+k*9)*18);g.lineTo(1700,960);g.closePath();g.fillStyle=rgba(['#3c1c30','#241226','#100a18'][k],.62);g.fill()}
    g.restore();
    for(let x=-100;x<1700;x+=5){const a=top(x),b=top(x+5);line(g,x,a,x+5,b,rgba('#ffd9a8',.55+.3*noise(x*.05)),2)}
    for(let i=0;i<60;i++){const x=hash(i*8.3)*1800-100;puff(g,x,top(x)+4,10+hash(i)*16,'#ffc48a',.22)}
  },px*-9);
  // field stars, and bright ones with Webb's eight spikes
  K.stars(c,t,70,560,.8,5);
  const spikes=sprite('web-spike',240,240,g=>{g.translate(120,120);
    const ray=(a,l,wd,al)=>{g.save();g.rotate(a);g.fillStyle=grad(g,0,0,l,0,[[0,rgba('#ffffff',al)],[.4,rgba('#ffd9c0',al*.5)],[1,'rgba(255,200,180,0)']]);poly(g,[[0,-wd],[l,0],[0,wd]],g.fillStyle);g.restore()};
    for(let i=0;i<6;i++)ray(i*TAU/6+TAU/4,116,2.6,1);ray(0,56,1.6,.8);ray(Math.PI,56,1.6,.8);
    glow(g,0,0,34,'#ffd8c4',1);circle(g,0,0,4.5,'#fff')});
  [[250,150,1.1],[1420,120,.95],[520,90,.45],[1330,470,.5],[120,430,.55],[1560,330,.4],[430,330,.3]].forEach(([x,y,k],i)=>{const tw=1+.07*Math.sin(t*w*(2+i%3)+i*2),r=240*k*tw;c.drawImage(spikes,x+px*-7-r/2,y-r/2,r,r)});

  // ---- observatory ----
  const alive=pulse(t,0,18,.9);if(alive<=0)return;
  c.globalAlpha=alive;
  const cx=885+px*-28+8*Math.sin(t*w),cy=8*Math.sin(t*w+1.6);
  const pal=step(t,.9,3.4),spread=step(t,3.2,5.4),sep=step(t,5,7.6),sm=step(t,6.8,8.8),wing=[step(t,8.4,10.4),step(t,9,11)];
  const SY=565+cy,MY=312+cy,R=50,Q=Math.sqrt(3);
  glow(c,cx,MY,420,'#c98a5a',.13*step(t,9,12));

  // spacecraft bus, below the shield
  at(c,cx,SY+105,0,1,()=>{
    line(c,0,-60,0,0,'#5a5474',14);
    poly(c,[[-74,-18],[62,-18],[78,30],[-60,30]],grad(c,-74,-18,70,40,['#d9b778','#8a6238','#2e1c22']));
    for(let i=1;i<5;i++)line(c,-74+i*27,-18,-60+i*27,30,rgba('#2a1420',.45),1.5);line(c,-74,-18,62,-18,'#ffe4b0',2);
    const d=step(t,1.4,3.2);line(c,60,20,60+d*70,20+d*20,'#8d88a8',4);
    at(c,62+d*108,22+d*30,.26,[d,1],()=>{K.rrect(c,-40,-15,80,30,2,grad(c,0,-15,0,15,['#3a4a8c','#141c48']));for(let i=-3;i<4;i++)line(c,i*11,-15,i*11,15,rgba('#8aa4e8',.4),1)});
    line(c,-40,28,-62,52,'#8d88a8',3);ellipse(c,-64,54,17,7,'#d8d2e4',.5);
  });

  // sunshield: kite, five layers. Pallets (the long ends) lower, then mid booms pull the sides out.
  const ang=(1-pal)*1.36,len=505*Math.cos(ang*.93),rise=505*Math.sin(ang*.93)*.8;
  for(let i=4;i>=0;i--){ // bottom (sun side) first
    const k=4-i,y=SY+(i-2)*(3+17*sep),shrink=1-.028*(4-i===0?0:(4-i))*0-(4-i)*.022,l=len*(1-(4-i)*.026),r=rise*(1-(4-i)*.02);
    const wd=18+spread*(1-(4-i)*.03)*96,ex=spread;
    const P=[[-l,y-r-6],[-l*.93,y-r+8+ex*4],[-l*.34,y+wd*.62-r*.15],[0,y+wd],[l*.34,y+wd*.62-r*.15],[l*.93,y-r+8+ex*4],[l,y-r-6],[l*.34,y-wd*.62-r*.15],[0,y-wd*.86],[-l*.34,y-wd*.62-r*.15]].map(([x,yy])=>[cx+x,yy]);
    const top=i===0;
    const cols=top?['#f4efff','#c3b7e2','#8d7bb8','#d9c4e4']:[mix('#d9b4ee','#8a4a80',i/5),mix('#a878c8','#5c2e60',i/5),mix('#f0b0c4','#a85a6a',i/5),mix('#8a5aa8','#3c1c48',i/5)];
    poly(c,P,grad(c,cx-l,y-wd,cx+l*.6,y+wd*1.4,cols));
    c.lineWidth=1.8;c.strokeStyle=rgba(top?'#ffffff':'#ffd0e4',top?.85:.7);c.stroke();
    if(top){c.save();c.clip();
      for(const[a,b]of[[0,5],[1,6],[9,4],[7,2],[8,3]])line(c,...P[a],...P[b],rgba('#5a4a86',.35),1.3);
      for(let j=1;j<9;j++){const u=j/9;line(c,cx-l+2*l*u,y-wd-r,cx-l+2*l*u-40*spread,y+wd+10,rgba('#6a58a0',.12),1)}
      const sh=cx-700+1400*((t/L*2)%1);c.fillStyle=grad(c,sh-110,y-60,sh+110,y+60,[[0,'rgba(255,255,255,0)'],[.5,'rgba(255,244,255,.45)'],[1,'rgba(255,255,255,0)']]);c.fillRect(sh-200,y-150,400,300);
      // wrinkles smoothing out as it tensions
      for(let j=0;j<30;j++){const x=cx+(hash(j*3)*2-1)*l,yy=y+(hash(j*5)*2-1)*wd;line(c,x,yy,x+34,yy+noise(j)*16,rgba(j%2?'#ffffff':'#4a3a78',.4*(1-sep)),2)}
      c.restore()}
  }
  // pallet booms
  for(const k of[-1,1]){const ex=cx+k*len,ey=SY-rise-6;line(c,cx+k*60,SY-6,ex,ey,rgba('#e8ddf8',.9*(1-spread*.75)),5);line(c,ex,ey-5,ex+k*14,ey-12,'#cfc4e4',3);circle(c,ex,ey,4,'#fff2ff')}

  // mirror support tower
  const tower=step(t,2.6,4.4),my=lerp(MY+55,MY,tower);
  poly(c,[[cx-34,my+160],[cx+34,my+160],[cx+54,SY-8],[cx-54,SY-8]],grad(c,cx-54,0,cx+54,0,['#6a6488','#38324e','#1c1830']));
  for(let i=0;i<3;i++){const y=lerp(my+170,SY-20,i/3);line(c,cx-44,y,cx+44,y+22,'#8a84a8',2);line(c,cx+44,y,cx-44,y+22,'#57516e',2)}

  // ---- primary mirror: flat-topped hexagons in columns 3,4,5(centre empty),4,3 ----
  const hexPath=(x,y,r)=>{c.beginPath();for(let i=0;i<6;i++){const a=i*TAU/6;i?c.lineTo(x+r*Math.cos(a),y+r*Math.sin(a)):c.moveTo(x+r,y)}c.closePath()};
  const cols=[[-2,3],[-1,4],[0,5],[1,4],[2,3]];
  const hx=R*1.5,hinge=hx*1.5,sweep=prog(t,11,13.6),sweep2=prog(t,14.8,16.8);
  const column=(ci,n,fold)=>{const side=Math.sign(ci),wingCol=Math.abs(ci)===2,cf=wingCol?Math.cos(fold):1;
    for(let j=0;j<n;j++){const ox=ci*hx;if(ci===0&&j===2)continue;
      const x=wingCol?side*(hinge+(Math.abs(ox)-hinge)*cf):ox,y=(j-(n-1)/2)*Q*R;
      c.save();c.translate(cx+x,my+y);if(wingCol)c.transform(Math.abs(cf)<.04?.04:cf,side*Math.sin(fold)*.2,0,1,0,0);
      const back=cf<0;
      hexPath(0,0,R-1);c.fillStyle='#241626';c.fill();
      hexPath(0,0,R-3.2);
      if(back){c.fillStyle=grad(c,-R,-R,R,R,['#5a5066','#2a2238']);c.fill();line(c,-R*.5,-R*.4,R*.5,R*.4,'#76688a',3);line(c,R*.5,-R*.4,-R*.5,R*.4,'#76688a',3)}
      else{const h=hash(ci*7+j*3+4),sh=clamp((-x*.0022-y*.0024)+.5);
        c.fillStyle=grad(c,-R*.8-y*.1,-R,R*.7,R*.9,[[0,mix('#e0a640','#fff0b0',sh+h*.2)],[.45,mix('#b9741f','#ffcc55',sh+(h-.5)*.4)],[.72,mix('#8a4a18','#eaa838',sh)],[1,mix('#5c2a18','#c98028',sh)]]);c.fill();
        c.strokeStyle=rgba('#fff2c0',.8);c.lineWidth=1.3;c.beginPath();for(let i=2;i<=5;i++){const a=i*TAU/6;const p=[(R-4)*Math.cos(a),(R-4)*Math.sin(a)];i>2?c.lineTo(...p):c.moveTo(...p)}c.stroke();
        hexPath(0,0,R*.62);c.strokeStyle=rgba('#fff0b8',.14);c.lineWidth=1;c.stroke();
        // light catching segment by segment
        const pos=(x+y*.45+300)/600,f=Math.max(Math.exp(-Math.pow((pos-lerp(-.3,1.3,sweep))/.13,2))*(sweep>0&&sweep<1),Math.exp(-Math.pow((pos-lerp(-.3,1.3,sweep2))/.13,2))*(sweep2>0&&sweep2<1));
        if(f>.02){hexPath(0,0,R-3.2);c.fillStyle=rgba('#fff8d8',f*.7);c.fill()}}
      c.restore()}};
  const fa=(1-wing[0])*2.75,fb=(1-wing[1])*2.75;
  // folded wings sit behind the centre section
  if(Math.cos(fa)<0)column(-2,3,fa);if(Math.cos(fb)<0)column(2,3,fb);
  column(-1,4,0);column(0,5,0);column(1,4,0);
  if(Math.cos(fa)>=0)column(-2,3,fa);if(Math.cos(fb)>=0)column(2,3,fb);
  // central aft optics snout
  poly(c,[[cx-23,my+26],[cx+23,my+26],[cx+14,my-30],[cx-14,my-30]],grad(c,cx-23,0,cx+23,0,['#5a5268','#231c30','#0e0a18']));
  ellipse(c,cx,my-30,14,6,'#07040c');line(c,cx-14,my-30,cx-23,my+26,'#c9a86a',1.5);

  // secondary mirror on its three legs: one up, two down. Swings out from stowed, flat against the top.
  const sy=lerp(my-225,my-4,sm),k=lerp(.15,1,sm);
  const legs=[[cx,lerp(my-235,my-Q*R*2.5-6,sm)],[cx-lerp(30,hx*.95,sm),lerp(my-200,my+Q*R*1.98,sm)],[cx+lerp(30,hx*.95,sm),lerp(my-200,my+Q*R*1.98,sm)]];
  for(const[x,y]of legs){line(c,x,y,cx,sy,'#1c1426',6);line(c,x-1.5,y,cx-1.5,sy,'#c7b6c8',1.6)}
  circle(c,cx,sy,26*k+4,'#1a1224');circle(c,cx,sy,23*k+3,rgrad(c,cx,sy,28*k+4,['#fff2c4','#b98a3c','#3a2416'],cx-8,sy-9));
  const g1=pulse(t,11.8,13.4,.7),g2=pulse(t,13.6,16.4,1);
  for(const[x,y,g,sz]of[[cx-hx*1.0,my-Q*R*1.1,g1,190],[cx+hx*1.75,my-Q*R*.6,g2,150]])if(g>0){c.save();c.globalCompositeOperation='lighter';c.globalAlpha=alive*g;const r=sz*(.6+.4*g);c.drawImage(spikes,x-r/2,y-r/2,r,r);c.restore()}
  c.globalAlpha=1;
}});
