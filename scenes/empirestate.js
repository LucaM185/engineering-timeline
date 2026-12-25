// Empire State Building going up above 1930s Manhattan.
(()=>{
const CX=965,G=815,FH=7.25,fy=f=>G-f*FH;
// massing: [floor from, floor to, half width]
const M=[[0,5,160],[5,20,122],[20,25,106],[25,30,94],[30,72,80],[72,81,66],[81,86,52]];
const TOP=fy(86);
// cached piece covering only the box x0,y0,w,h (cheaper than a full-frame layer)
const box=(c,key,x0,y0,w,h,fn,dx=0)=>{const q=K.q,v=K.sprite(key+'@'+q,Math.ceil(w*q),Math.ceil(h*q),g=>{g.scale(q,q);g.translate(-x0,-y0);fn(g)});c.drawImage(v,x0+dx,y0,w,h)};
const band=(c,key,y0,fn,dx)=>box(c,key,-100,y0,1800,960-y0,fn,dx);
const tower=(c,key,fn)=>box(c,key,CX-180,50,360,780,fn);

function cladding(g){const{grad,rgba,line,poly,hash}=K;
  const block=(x0,x1,y0,y1)=>{ // limestone block, sunlit from the left
    g.fillStyle=grad(g,x0,0,x1,0,[[0,'#f6d9b4'],[.3,'#e2c2a2'],[.7,'#b89a8a'],[1,'#8a7178']]);g.fillRect(x0,y0,x1-x0,y1-y0);
    const n=Math.max(2,Math.round((x1-x0)/11));
    for(let i=0;i<n;i++){const x=x0+(i+.5)*(x1-x0)/n;g.fillStyle=rgba('#4b4560',.8);g.fillRect(x-2.6,y0+5,5.2,y1-y0-5);
      for(let y=y1-FH;y>y0+3;y-=FH){g.fillStyle='#8d919c';g.fillRect(x-2.6,y+4.6,5.2,2.4)}
      line(g,x-3.6,y0+4,x-3.6,y1,rgba('#fff0d8',.55),1);line(g,x+3.8,y0+4,x+3.8,y1,rgba('#5a3f50',.35),1)}
    g.fillStyle='#ffe9c9';g.fillRect(x0-2,y0-1,x1-x0+4,2.5);g.fillStyle=rgba('#4a3448',.3);g.fillRect(x0,y0+1.5,x1-x0,3)};
  for(const[a,b,w]of M){
    if(a===30){ // shaft: two wings and a recessed centre bay
      block(CX-w,CX+w,fy(b),fy(a));
      g.fillStyle=rgba('#3c2c48',.28);g.fillRect(CX-30,fy(b),60,fy(a)-fy(b));
      for(let x=-24;x<=24;x+=12){line(g,CX+x+6,fy(b)-6,CX+x+6,fy(a),'#e9d3bc',2.2)}
      g.fillStyle=rgba('#fff2da',.35);g.fillRect(CX+30,fy(b),3,fy(a)-fy(b));g.fillStyle=rgba('#2c1c38',.3);g.fillRect(CX-33,fy(b),3,fy(a)-fy(b));
    } else block(CX-w,CX+w,fy(b),fy(a));
    for(const k of[-1,1]){ // little deco finials on the setbacks
      poly(g,[[CX+k*w,fy(b)],[CX+k*(w-4),fy(b)-8],[CX+k*(w-9),fy(b)]],k<0?'#f4d6b0':'#a08478')}
  }
  // entrance
  g.fillStyle='#4a3844';g.fillRect(CX-22,fy(4),44,fy(0)-fy(4));for(let x=-16;x<=16;x+=8)line(g,CX+x,fy(4)+3,CX+x,G,'#d9b36c',2);
  g.fillStyle='#e8cda8';g.fillRect(CX-30,fy(4)-5,60,5);
  for(const[a,b,w]of M){line(g,CX-w+1,fy(a),CX-w+1,fy(b),'#ffe4b8',2.6);line(g,CX+w,fy(a),CX+w,fy(b),rgba('#3a2448',.55),2)}
  crown(g)}

function crown(g){const{grad,line,poly,rgba}=K;
  const metal=grad(g,CX-34,0,CX+34,0,[[0,'#f4eee0'],[.35,'#c8ccd4'],[.6,'#8c93a6'],[.8,'#b9bfcc'],[1,'#545a72']]);
  g.fillStyle=metal;g.fillRect(CX-38,TOP-9,76,9);for(let x=-34;x<=34;x+=6)line(g,CX+x,TOP-7,CX+x,TOP-1,rgba('#353a52',.6),2);
  // winged buttresses of the mooring mast
  for(const k of[-1,1]){poly(g,[[CX+k*33,TOP-9],[CX+k*30,TOP-26],[CX+k*23,TOP-32],[CX+k*21,TOP-50],[CX+k*16,TOP-56],[CX+k*13,TOP-66],[CX+k*8,TOP-9]],k<0?'#e8e2d8':'#6e748c');
    line(g,CX+k*21,TOP-30,CX+k*21,TOP-10,rgba('#2e3350',.45),1.5)}
  g.fillStyle=metal;g.fillRect(CX-14,TOP-84,28,75);
  for(const x of[-7,0,7]){g.fillStyle='#3b4262';g.fillRect(CX+x-1.8,TOP-80,3.6,66)}
  for(const[w,y,h]of[[17,-88,5],[12,-96,8],[9,-103,7]]){g.fillStyle=metal;g.fillRect(CX-w,TOP+y,w*2,h);g.fillStyle=rgba('#fff8e6',.8);g.fillRect(CX-w,TOP+y,w*2,1.3)}
  g.beginPath();g.moveTo(CX-9,TOP-103);g.bezierCurveTo(CX-8,TOP-116,CX-3,TOP-116,CX-2,TOP-122);g.lineTo(CX+2,TOP-122);g.bezierCurveTo(CX+3,TOP-116,CX+8,TOP-116,CX+9,TOP-103);g.fillStyle=metal;g.fill();
  line(g,CX,TOP-121,CX,TOP-146,'#d8dbe4',2.4)}

function frame(g){const{line,rgba}=K;
  const bay=(w,a,b)=>{const n=Math.max(2,Math.round(w*2/20));for(let i=0;i<=n;i++){const x=CX-w+i*w*2/n;line(g,x,fy(a),x,fy(b),'#8a3f33',2.6);line(g,x-1,fy(a),x-1,fy(b),rgba('#ffb488',.6),.8)}
    for(let f=a;f<=b;f++){line(g,CX-w,fy(f),CX+w,fy(f),'#a2503c',2);line(g,CX-w,fy(f)-1,CX+w,fy(f)-1,rgba('#ffc9a0',.45),.7)}
    for(let f=a;f<b;f+=2)for(let i=0;i<n;i+=3){const x=CX-w+i*w*2/n;line(g,x,fy(f),x+w*2/n,fy(f+1),rgba('#8a3f33',.8),1.2)}};
  for(const[a,b,w]of M)bay(w-3,a,b);
  bay(32,86,91);bay(14,91,100);bay(7,100,104)}

function lights(g,half){const{hash,rgba}=K;
  for(let f=1;f<86;f++){const m=M.find(m=>f>=m[0]&&f<m[1]),w=m[2],n=Math.max(2,Math.round(w*2/11));
    for(let i=0;i<n;i++){const k=f*31+i;if(hash(k)>.42||(hash(k*1.3)>.5)!==half)continue;const x=CX-w+(i+.5)*w*2/n;
      g.fillStyle=hash(k*2.1)>.8?'#fff3d0':'#ffc565';g.fillRect(x-2.3,fy(f+1)+1,4.6,4.6);g.fillStyle=rgba('#ffa640',.16);g.fillRect(x-4.5,fy(f+1)-1,9,9)}}}

function tank(g,x,y,s,col,rim){const{poly,line}=K;for(const k of[-1,0,1]){line(g,x+k*9*s,y,x+k*7*s,y-16*s,col,2*s)}line(g,x-9*s,y-2,x+7*s,y-14*s,col,1*s);
  g.fillStyle=col;g.fillRect(x-11*s,y-38*s,22*s,23*s);poly(g,[[x-13*s,y-37*s],[x,y-50*s],[x+13*s,y-37*s]],col);line(g,x-11*s,y-37*s,x-11*s,y-17*s,rim,1.5*s);line(g,x-11*s,y-31*s,x+11*s,y-31*s,rim,.7);line(g,x-11*s,y-23*s,x+11*s,y-23*s,rim,.7)}

// a rank of 1930s buildings with setbacks. lit=true draws only the windows
function city(g,seed,base,hmin,hmax,wmin,col,rim,lit,tanks){const{hash,rgba,poly,line,grad}=K;
  for(let x=-100,i=0;x<1700;i++){const h0=k=>hash(seed*17+i*3.7+k),w=wmin+h0(1)*wmin*.9;let h=hmin+h0(2)*h0(2)*(hmax-hmin);
    if(x>760&&x<1170&&seed>1)h*=.5;
    const tiers=[[w,h*.7],[w*.72,h*.88],[w*.45,h]];let top=base,tw=w;
    for(const[ww,hh]of tiers){const xx=x+(w-ww)/2;if(!lit){g.fillStyle=grad(g,xx,0,xx+ww,0,[col,K.mix(col,'#161430',.35)]);g.fillRect(xx,base-hh,ww,hh+160);g.fillStyle=rgba(rim,.7);g.fillRect(xx,base-hh,1.5,hh*.5);g.fillRect(xx,base-hh,ww,1.3)}}
    for(let y=base-h+8;y<base+130;y+=9){const ww=y<base-h*.88?w*.45:y<base-h*.7?w*.72:w,xx=x+(w-ww)/2;
      for(let px=xx+5;px<xx+ww-5;px+=8){const r=hash(px*3.3+y*1.7+seed);if(lit){if(r<.17){g.fillStyle=r<.03?'#fff0c8':'#ffb454';g.fillRect(px,y,3,4)}}else{g.fillStyle=rgba('#2a2442',.32);g.fillRect(px,y,3,4.5)}}}
    if(!lit&&tanks&&h0(5)>.55)tank(g,x+w*.2,base-h*.7,.55+h0(6)*.4,K.mix(col,'#140f22',.3),rgba(rim,.6));
    x+=w+2+h0(3)*8}}

function chrysler(g,x,base,col,rim,lit){const{poly,line,rgba}=K;
  if(!lit){g.fillStyle=col;g.fillRect(x-24,base-250,48,400);g.fillRect(x-34,base-150,68,300);g.fillRect(x-17,base-285,34,40);line(g,x-24,base-250,x-24,base-150,rim,1.5)}
  let y=base-285,w=17;for(let i=0;i<5;i++){const h=20-i*2;
    if(!lit){g.fillStyle=K.mix(col,'#e8e4ee',.3);g.beginPath();g.moveTo(x-w,y);g.bezierCurveTo(x-w,y-h*1.3,x+w,y-h*1.3,x+w,y);g.fill();g.strokeStyle=rim;g.lineWidth=1.2;g.stroke()}
    else for(let k=-2;k<=2;k++)poly(g,[[x+k*w*.32-2,y-3],[x+k*w*.38,y-h*.75+Math.abs(k)*3],[x+k*w*.32+2,y-3]],'#ffe2a0');
    y-=h*.62;w*=.76}
  if(!lit)line(g,x,y+4,x,y-52,K.mix(col,'#fff',.4),2)}

K.scene('empirestate',{loop:16,poster:12.6,draw(c,t,s){
  const{lerp,prog,step,pulse,at,line,poly,circle,ellipse,rgba,grad,glow,noise,hash,puff,TAU,out}=K,L=s.loop;
  const back=step(t,14.4,16),night=step(t,7.2,10.8)*(1-back);
  const skyc=(base,day,da,dk,ka)=>K.mix(K.mix(base,day,da*(1-night)),dk,ka*night);
  K.sky(c,s,[[0,skyc(s.sky[0],'#8fc4e8',.35,'#070a2a',.7)],[.5,skyc(s.sky[1],'#c0d6e8',.25,'#2a1850',.5)],[.82,skyc(s.sky[2],'#ffe8c8',.15,'#803048',.12)]]);
  c.globalAlpha=night;K.stars(c,t*TAU/L*0+t,140,330,.9,5);c.globalAlpha=1;
  K.sun(c,430,lerp(330,640,step(t,0,11)*(1-back)),30,'#ffd9a0',1-night*.75);
  for(let i=0;i<6;i++){const x=((hash(i+2)*2200+t/L*2200)%2200)-300;K.cloud(c,x,90+hash(i+7)*230,240+hash(i)*220,i+11,K.mix('#fff0da','#7a6090',night),K.mix('#c9929a','#2c2650',night),.55)}
  // airship far behind the towers, one full crossing per loop
  const ax=-380+t/L*2400,ay=178+7*Math.sin(t*TAU/L*3);
  at(c,ax+s.px*-6,ay,-.015,.82,()=>{
    for(const k of[-1,1])poly(c,[[-118,k*8],[-160,k*46],[-138,k*44],[-84,k*19]],k<0?'#d6cfd4':'#6b6585');
    c.beginPath();c.moveTo(150,0);c.bezierCurveTo(140,-38,40,-42,-40,-31);c.bezierCurveTo(-90,-23,-140,-5,-164,0);c.bezierCurveTo(-140,5,-90,23,-40,31);c.bezierCurveTo(40,42,140,38,150,0);
    c.fillStyle=grad(c,0,-36,0,36,[[0,'#fff0e0'],[.35,'#cfc6d0'],[.75,'#77708f'],[1,'#a57a80']]);c.fill();
    for(const k of[-.66,-.28,.12,.52,.82]){c.beginPath();c.moveTo(146,0);c.quadraticCurveTo(10,k*66,-160,0);c.strokeStyle=rgba('#403a60',.28);c.lineWidth=1;c.stroke()}
    line(c,-160,0,-100,0,'#8d86a0',5);K.rrect(c,20,35,48,11,5,'#4a4360');for(let i=0;i<5;i++){c.fillStyle='#ffd58a';c.fillRect(27+i*8,38,4,3)}});
  // far skyline
  band(c,'es-far',330,g=>{chrysler(g,520,650,'#8b7699','#e8bcae',false);city(g,1,660,40,190,34,'#8f7896','#e3b4a4',false,false)},s.px*-8);
  c.globalAlpha=night;band(c,'es-farL',330,g=>{city(g,1,660,40,190,34,'#000','#000',true);chrysler(g,520,650,'#000','#000',true)},s.px*-8);c.globalAlpha=1;
  c.fillStyle=grad(c,0,470,0,860,[rgba('#ffc9a0',0),rgba(K.mix('#ffc9a0','#6a3c70',night),.55),rgba(K.mix('#ffc9a0','#6a3c70',night),0)]);c.fillRect(-100,470,1800,390);
  band(c,'es-mid',500,g=>{g.fillStyle=K.grad(g,0,718,0,790,[K.rgba('#584870',0),'#544470']);g.fillRect(-100,718,1800,250);city(g,2,752,35,175,48,'#675477','#e0a692',false,true)},s.px*-14);
  c.globalAlpha=night;band(c,'es-midL',500,g=>city(g,2,752,35,175,48,'#000','#000',true),s.px*-14);c.globalAlpha=1;
  c.fillStyle=grad(c,0,580,0,900,[rgba('#e8a590',0),rgba(K.mix('#e8a590','#402a60',night),.4),rgba(K.mix('#e8a590','#402a60',night),0)]);c.fillRect(-100,580,1800,320);

  // ---- the tower ----
  const fs=lerp(12,104,K.io(prog(t,.2,6.6))), fc=lerp(5,108,prog(t,.7,8.2)); // floors of frame and of stone
  c.save();c.translate(s.px*-18,0);
  if(night>0)glow(c,CX,TOP-40,330,'#ffcf8a',.3*night);
  const build=(fs,fc,a,nt)=>{
    c.globalAlpha=a;
    if(fs>fc){c.save();c.beginPath();c.rect(CX-200,fy(Math.min(fs,110)),400,fy(fc)-fy(Math.min(fs,110)));c.clip();tower(c,'es-frame',frame);c.restore()}
    c.save();c.beginPath();c.rect(CX-200,fc>=106?0:fy(fc),400,1000);c.clip();tower(c,'es-clad',cladding);
    if(nt>0){c.fillStyle='#000';
      const shade=grad(c,0,TOP,0,G,[rgba('#1a1446',.25*nt),rgba('#141038',.55*nt)]);
      c.save();c.beginPath();for(const[m0,m1,w]of M)c.rect(CX-w,fy(m1),w*2,fy(m0)-fy(m1));c.rect(CX-14,TOP-103,28,103);c.clip();c.fillStyle=shade;c.fillRect(CX-200,0,400,G);c.restore();
      c.globalAlpha=a*step(t,8,9.6);tower(c,'es-l1',g=>lights(g,true));c.globalAlpha=a*step(t,9.4,11.6);tower(c,'es-l2',g=>lights(g,false));c.globalAlpha=a}
    c.restore()};
  build(fs,fc,1-back,night);
  // night art deco crown
  const lit=step(t,8.4,10)*(1-back);
  if(lit>0){c.save();c.globalCompositeOperation='lighter';c.globalAlpha=lit;
    for(const k of[-1,1]){poly(c,[[CX+k*30,TOP-10],[CX+k*21,TOP-48],[CX+k*13,TOP-64],[CX+k*10,TOP-10]],grad(c,0,TOP,0,TOP-66,[rgba('#ffc870',.75),rgba('#ffc870',.1)]))}
    for(const x of[-7,0,7]){c.fillStyle='#ffe7ac';c.fillRect(CX+x-1.6,TOP-80,3.2,66)}
    for(let i=0;i<13;i++){const x=CX-72+i*12;poly(c,[[x-3,fy(72)],[x,fy(72)-30],[x+3,fy(72)]],rgba('#ffcf80',.45))}
    c.restore();
    glow(c,CX,TOP-60,90,'#ffd58c',.75*lit);glow(c,CX,TOP-146,30,'#ffffff',lit*(.7+.3*Math.sin(t*TAU/L*16)));
    for(const k of[-1,1]){const a=k*(.55+.25*Math.sin(t*TAU/L*3+k));at(c,CX,TOP-112,a,1,()=>{c.globalCompositeOperation='lighter';c.fillStyle=grad(c,0,0,0,-320,[rgba('#cfe0ff',.2*lit),rgba('#cfe0ff',0)]);poly(c,[[-3,0],[3,0],[28,-320],[-28,-320]],c.fillStyle)})}}
  // derricks on the working floor
  const working=pulse(t,.1,7,.5);
  if(working>0){c.globalAlpha=working;const m=M.find(m=>fs>=m[0]&&fs<m[1]),w=m?m[2]:fs<91?32:14,y=fy(fs);
    for(const k of[-1,1]){const bx=CX+k*w*.55,sw=Math.sin(t*1.5+k*1.7),ang=-Math.PI/2+k*(.75+.3*sw),Lb=62,tx=bx+Math.cos(ang)*Lb,ty=y+Math.sin(ang)*Lb;
      line(c,bx,y,bx,y-34,'#3a2430',3);line(c,bx,y,tx,ty,'#4a2c30',3.5);line(c,bx,y-34,tx,ty,rgba('#2a1c2a',.8),1);
      const drop=34+20*Math.sin(t*2.1+k),sx=tx+4*Math.sin(t*3+k);line(c,tx,ty,sx,ty+drop,rgba('#2a1c2a',.8),1);
      line(c,sx,ty+drop,sx-13,ty+drop+9,'#2a1c2a',.8);line(c,sx,ty+drop,sx+13,ty+drop+9,'#2a1c2a',.8);line(c,sx-17,ty+drop+10,sx+17,ty+drop+8,'#b5533a',4)}
    // riveter sparks
    for(let i=0;i<14;i++){const u=(t*2.3+hash(i))%1,k=Math.floor(t*2.3+hash(i)),x=CX+(hash(k*3+i%3)*2-1)*w*.9+(hash(i)-.5)*30*u;
      c.fillStyle=rgba('#ffe19a',1-u);c.fillRect(x,y+u*u*34,2,2)}}
  // next building: dissolve back to the start state
  if(back>0){c.globalAlpha=1;c.save();build(12,5,back,0);c.restore()}
  c.globalAlpha=1;c.restore();

  // street level city in front
  band(c,'es-near',680,g=>{city(g,3,868,25,92,62,'#43365a','#c88a86',false,true);g.fillStyle='#2e2446';g.fillRect(-100,890,1800,80)},s.px*-24);
  c.globalAlpha=night;band(c,'es-nearL',680,g=>city(g,3,868,25,92,62,'#000','#000',true),s.px*-24);c.globalAlpha=1;
  // chimney steam
  for(const[x,y]of[[330,775],[760,760],[1290,752],[90,745]])K.emit(t*1,5,3,(i,u)=>{const k=((i%(16*5))+80)%80;puff(c,x+s.px*-24+u*50+8*hash(k)*u,y-u*75,7+u*26,K.mix('#ffe6d8','#8a78b0',night),.3*(1-u)*Math.min(1,u*5))});
  // biplane
  {const u=prog(t,1.5,9.5);if(u>0&&u<1)at(c,lerp(1820,-220,u)+s.px*-10,330+22*Math.sin(u*5),.03*Math.cos(u*5),.55,()=>{
    c.beginPath();c.moveTo(-42,0);c.quadraticCurveTo(-30,-12,0,-10);c.lineTo(64,-3);c.lineTo(64,3);c.quadraticCurveTo(10,14,-42,8);c.fillStyle=grad(c,0,-12,0,12,['#e8c9a4','#5a3a52']);c.fill();
    for(const y of[-25,13]){K.rrect(c,-30,y,38,5,2.5,'#c9584a')}line(c,-22,-21,-18,13,'#3a2436',2);line(c,0,-21,2,13,'#3a2436',2);
    poly(c,[[50,-3],[68,-24],[72,0]],'#c9584a');K.prop(c,-44,2,20,t,.2)})}

  // foreground: the girder and the lunch crew
  const sway=Math.sin(t*TAU/L*3)*.022,px=s.px*-38;
  at(c,1345+px,-520,sway,1,()=>{const gy=1085;
    line(c,-135,gy,0,140,'#1c1424',3);line(c,150,gy,0,140,'#1c1424',3);line(c,0,-60,0,140,'#1c1424',5);
    const sunc=K.mix('#ffb37a','#ffcf8a',night);
    c.fillStyle=grad(c,0,gy,0,gy+34,['#5a2c32','#2a1524']);c.fillRect(-215,gy,430,34);
    c.fillStyle='#8a4038';c.fillRect(-219,gy-3,438,8);c.fillRect(-219,gy+28,438,8);line(c,-219,gy-3,219,gy-3,sunc,2);line(c,-219,gy+28,219,gy+28,rgba(sunc,.5),1.2);
    for(let x=-204;x<215;x+=17){circle(c,x,gy+1,1.8,'#c4705a');circle(c,x,gy+32,1.8,'#b0604e')}
    // five workers sitting, legs dangling
    [[-170,'#3a2c44',0],[-92,'#54404a',1],[-14,'#2f3350',2],[70,'#4a3038',3],[152,'#33283e',4]].forEach(([x,col,i])=>{
      const w=Math.sin(t*TAU/L*(5+i%3)+i*2),lean=Math.sin(t*TAU/L*(3+i%2)+i)*.06,dark=K.mix(col,'#0e0a18',.35);
      for(const k of[0,1]){const kx=x+10+k*13,ky=gy+5,a=Math.PI/2+(w*(k?1:-1))*.16+.04;
        line(c,x-4+k*8,gy-7,kx,ky,k?col:dark,13);const ex=kx+Math.cos(a)*44,ey=ky+Math.sin(a)*44;line(c,kx,ky,ex,ey,k?col:dark,10);line(c,ex,ey+1,ex+10,ey+3,'#1a1018',9);line(c,kx+4,ky+2,ex+4,ey-4,rgba(sunc,.35),1.4)}
      at(c,x,gy-8,lean+(i===4?-.1:0),1,()=>{
        c.beginPath();c.moveTo(-13,3);c.bezierCurveTo(-17,-22,-14,-42,0,-44);c.bezierCurveTo(14,-42,15,-22,12,3);c.fillStyle=grad(c,-15,0,15,0,[K.mix(col,sunc,.4),col,dark]);c.fill();
        line(c,0,-40,1,-22,'#d8c2b0',3);
        const eat=i%2?(.5+.5*Math.sin(t*TAU/L*(4+i)+i)):0,hx=lerp(17,8,eat),hy=lerp(-6,-44,eat);
        line(c,-6,-34,-12,-17,dark,8);line(c,-12,-17,4,-9,dark,7);
        line(c,6,-35,19,-19,col,8);line(c,19,-19,hx,hy,col,7);circle(c,hx+1,hy,3.6,'#d99a74');
        if(i%2){c.fillStyle='#e8d5a8';c.fillRect(hx-2,hy-6,10,6)}
        if(i===2){line(c,12,-10,26,-12,'#e9dfc8',11)}
        circle(c,2,-53,9,'#c4825f');circle(c,4,-52,7,'#dca07a');
        ellipse(c,1,-60,11,6.5,dark);line(c,0,-58,15,-57,dark,3.5);line(c,-6,-64,5,-65,rgba(sunc,.7),1.5);
        line(c,-13,-6,-10,-37,rgba(sunc,.55),2)});
    });
    K.rrect(c,-58,gy-16,24,16,3,'#2a1c28');line(c,-52,gy-16,-40,gy-16,sunc,1.5);
  });
  // near rooftop water tower, lower right
  at(c,s.px*-40,0,0,1,()=>{c.fillStyle='#231a38';c.fillRect(1320,850,420,120);tank(c,1500,852,2.5,'#2a1e3c',rgba('#e8948a',.6));tank(c,150,900,1.8,'#2a1e3c',rgba('#e8948a',.4));c.fillStyle='#231a38';c.fillRect(-100,898,500,70)});
}});
})();
