// National Ignition Facility: 192 beams, one gold can the size of a pencil eraser, and for an instant a star.
K.scene('nif',{loop:16,poster:11.9,draw(c,t,s){
  const {TAU,clamp,lerp,prog,step,out,inn,io,pulse,at,line,poly,circle,ellipse,rrect,rgba,mix,grad,rgrad,noise,hash,glow,puff}=K;
  const CX=990,CY=392,R=290,px=s.px;
  const wave=(n,p=0)=>.5+.5*Math.sin(t*TAU/s.loop*n+p);
  const zoom=step(t,4.6,6.8)*(1-step(t,13.8,15.6));   // 0 the whole chamber, 1 inside the hohlraum
  const uv=step(t,6.7,8);                              // infrared turned to ultraviolet
  const beamCol=mix('#ff2a3c','#5a6cff',uv), beamCore=mix('#ffd0c0','#e6e0ff',uv);
  const ign=step(t,10.9,11.4)*(1-step(t,12.7,14));     // the star
  const flash=step(t,10.9,11.35)*(1-out(prog(t,11.35,12.9)));

  K.sky(c,s,[[0,s.sky[0]],[.6,s.sky[1]],[.95,mix(s.sky[1],s.sky[2],.4)]]);
  if(zoom<1){const k=1+zoom*zoom*6;c.save();c.translate(CX-px*16,CY);c.scale(k,k);c.translate(-CX,-CY);c.globalAlpha=1-step(zoom,.35,.85);hall();chamber();c.restore();c.globalAlpha=1}
  if(zoom>0){const k=lerp(.14,1,out(zoom));c.save();c.translate(CX-px*16,CY);c.scale(k,k);c.translate(-CX,-CY);c.globalAlpha=step(zoom,.3,.8);closeup(step(zoom,.3,.8));c.restore();c.globalAlpha=1}

  function hall(){
    K.layer(c,'nif-hall',g=>{
      // concrete target bay: curved floors, columns, beam tubes running away
      for(let x=-80;x<1700;x+=150){g.fillStyle=grad(g,x,0,x+44,0,['#222a5a','#0d1030']);g.fillRect(x,-60,44,900);line(g,x+2,-60,x+2,840,rgba('#8aa6ff',.18),1.5)}
      for(const y of[80,250,590,752]){rrect(g,-100,y,1800,14,2,'#1b2250');line(g,-100,y,1700,y,rgba('#9ab4ff',.4),1.5);line(g,-100,y-28,1700,y-28,rgba('#e0b050',.4),2);for(let x=-90;x<1700;x+=34)line(g,x,y-28,x,y,rgba('#e0b050',.24),1.4)}
      for(let i=0;i<34;i++){const x=hash(i*5)*1800-100,y=[66,236,576][i%3];glow(g,x,y-40,24,'#cfe0ff',.45);circle(g,x,y-40,2,'#fff')}
      // silver beam tubes arriving from the laser bays
      for(let i=0;i<14;i++){const side=i%2?1:-1,x0=CX+side*(560+hash(i)*300),y0=i<7?-60:840,a=Math.atan2(y0-CY,x0-CX),x1=CX+Math.cos(a)*R*1.14,y1=CY+Math.sin(a)*R*1.14;
        line(g,x0,y0,x1,y1,'#2a3466',20);line(g,x0,y0-3,x1,y1-3,'#6c7cb8',6);line(g,x0,y0-6,x1,y1-6,rgba('#dfe8ff',.55),1.5);
        for(let k=.15;k<1;k+=.2){const x=lerp(x0,x1,k),y=lerp(y0,y1,k);at(g,x,y,a,1,()=>rrect(g,-5,-14,10,28,2,'#46528a'))}}
      g.fillStyle=grad(g,0,766,0,900,['#1e2654','#080a1e']);g.fillRect(-100,766,1800,200);
      for(let i=-10;i<=10;i++)line(g,CX+i*90,768,CX+i*230,950,rgba('#8ea8e8',.12),1.5);
      ellipse(g,CX,776,330,22,'rgba(2,3,12,.65)');
    });
  }

  // point on the sphere: lat from the north pole, lon around; small forward tilt
  function sp(lat,lon,r=1){const x=Math.sin(lat)*Math.sin(lon),y=-Math.cos(lat),z=Math.sin(lat)*Math.cos(lon),a=.2,cy=y*Math.cos(a)+z*Math.sin(a),cz=z*Math.cos(a)-y*Math.sin(a);return[CX+x*R*r,CY+cy*R*r,cz]}
  function ports(){const L=[];const rings=[[.41,4,.4],[.52,4,1.18],[.78,8,.2],[.87,8,.59]];
    for(const h of[0,1])for(const[lat,n,off]of rings)for(let i=0;i<n;i++)L.push([h?Math.PI-lat:lat,off+i*TAU/n+h*.3]);return L} // 48 quads of four = 192 beams
  function port(g,lat,lon,inside){const[x,y,z]=sp(lat,lon);if(inside?z>-.15:z<.12)return;const[nx,ny]=[(x-CX)/R,(y-CY)/R],az=Math.abs(z);
    at(g,x,y,Math.atan2(ny,nx),[.35+.65*az,1],()=>{const w=inside?26:34;rrect(g,-w/2,-w/2,w,w,4,inside?'#1a2250':grad(g,-w/2,-w/2,w/2,w/2,['#eef3ff','#8a9ac8','#3a4880']));rrect(g,-w/2+6,-w/2+6,w-12,w-12,2,'#090d26');
      if(!inside)for(const[a,b]of[[-1,-1],[1,-1],[-1,1],[1,1]])circle(g,a*(w/2-3),b*(w/2-3),1.6,'#2a3466')})}

  function chamber(){
    const a0=c.globalAlpha, fire=step(t,1.4,3.4)*(1-step(t,13.6,14.4)), P=ports();
    // support pedestal
    K.layer(c,'nif-ball',g=>{
      for(const k of[-1,1]){poly(g,[[CX+k*120,CY+225],[CX+k*185,CY+190],[CX+k*235,768],[CX+k*175,768]],grad(g,CX-200,0,CX+200,0,['#5a6896','#252e58']));line(g,CX+k*150,CY+260,CX+k*40,760,'#2a3462',10)}
      rrect(g,CX-48,CY+270,96,110,4,grad(g,CX-48,0,CX+48,0,['#6474a8','#1e2650']));
      glow(g,CX,CY,R*1.45,'#3c74ff',.35);
      circle(g,CX,CY,R,rgrad(g,CX,CY,R*1.25,[[0,'#8cc4ff'],[.35,'#3a7ae0'],[.72,'#1a3c98'],[1,'#0a1650']],CX-R*.45,CY-R*.55));
      // welded plate seams
      g.strokeStyle=rgba('#bcd8ff',.22);g.lineWidth=1.4;
      for(const lat of[.6,1.05,1.57,2.1,2.55]){g.beginPath();let on=false;for(let i=0;i<=90;i++){const[x,y,z]=sp(lat,i/90*TAU);if(z>0){on?g.lineTo(x,y):g.moveTo(x,y);on=true}else on=false}g.stroke()}
      for(let k=0;k<12;k++){g.beginPath();let on=false;for(let i=0;i<=60;i++){const[x,y,z]=sp(i/60*Math.PI,k*TAU/12);if(z>0){on?g.lineTo(x,y):g.moveTo(x,y);on=true}else on=false}g.stroke()}
      for(let i=0;i<420;i++){const[x,y,z]=sp(Math.acos(hash(i)*2-1),hash(i*3)*TAU);if(z>.1)circle(g,x,y,1.3,rgba('#dceaff',.4*z))}
      for(const[lat,lon]of P)if(Math.hypot(sp(lat,lon)[0]-CX,sp(lat,lon)[1]-CY)>R*.66)port(g,lat,lon,false);
      // the cutaway window into the chamber
      const W=R*.66;circle(g,CX,CY,W+12,grad(g,CX-W,CY-W,CX+W,CY+W,['#0c1440','#5a86e0','#d6e6ff']));circle(g,CX,CY,W+2,'#070a20');
      circle(g,CX,CY,W,rgrad(g,CX,CY,W*1.15,[[0,'#2c3a78'],[.6,'#161f50'],[1,'#080b26']],CX+40,CY+60));
      g.save();g.beginPath();g.arc(CX,CY,W,0,TAU);g.clip();
      for(const r of[.3,.55,.78,.95]){g.beginPath();g.ellipse(CX,CY,W*r,W*r,0,0,TAU);g.strokeStyle=rgba('#7c98e0',.16);g.lineWidth=1.5;g.stroke()}
      for(let k=0;k<16;k++)line(g,CX,CY,CX+Math.cos(k*TAU/16)*W,CY+Math.sin(k*TAU/16)*W,rgba('#7c98e0',.1),1.5);
      for(const[lat,lon]of P)port(g,lat,lon,true);
      // target positioner reaching in from the left
      poly(g,[[CX-W,CY+26],[CX-34,CY+4],[CX-34,CY+13],[CX-W,CY+72]],grad(g,0,CY,0,CY+60,['#c4d0ee','#3c487a']));line(g,CX-34,CY+8,CX-6,CY+3,'#aab8e0',2.5);
      g.restore();
      for(let i=0;i<36;i++){const a=i*TAU/36;circle(g,CX+Math.cos(a)*(W+7),CY+Math.sin(a)*(W+7),2,'#12204e')}
      // equatorial walkway in front of the lower hemisphere
      const ry=CY+R*.74;for(const[y,col,w]of[[ry,'#3a4678',14],[ry-7,'#aab8e8',2],[ry-32,'#e0b050',2.5]]){g.beginPath();g.ellipse(CX,y,R*.86,30,0,0,Math.PI);g.strokeStyle=col;g.lineWidth=w;g.stroke()}
      for(let i=1;i<20;i++){const a=i/20*Math.PI,x=CX+Math.cos(a)*R*.86,y=ry+Math.sin(a)*30;line(g,x,y-32,x,y-6,rgba('#e0b050',.8),1.6)}
    });
    // hohlraum at the centre, tiny
    glow(c,CX,CY,34,'#ffcf6a',.6);rrect(c,CX-6,CY-10,12,20,2,grad(c,CX-6,0,CX+6,0,['#fff0b0','#d89a30','#7a4a10']));
    // the beams: each quad swept in from outside, through its port, to the centre
    if(fire>0){c.save();c.globalCompositeOperation='lighter';
      P.forEach(([lat,lon],i)=>{const[x,y,z]=sp(lat,lon),head=clamp(fire*1.35-hash(i)*.35),far=sp(lat,lon,1.75),front=z>.12,covered=Math.hypot(x-CX,y-CY)>R*.66&&front;
        const dx=x-CX,dy=y-CY,d=Math.hypot(dx,dy)||1,ox=-dy/d,oy=dx/d,fl=.85+.15*Math.sin(t*TAU*3+i*1.7);
        const run=(ax,ay,bx,by,u0,u1,al)=>{const k=clamp((head-u0)/(u1-u0));if(k<=0)return;c.beginPath();for(let q=-1.5;q<=1.5;q++){const w0=q*5,w1=covered||u1<.6?q*3.4:q*.6;c.moveTo(ax+ox*w0,ay+oy*w0);c.lineTo(lerp(ax+ox*w0,bx+ox*w1,k),lerp(ay+oy*w0,by+oy*w1,k))}c.strokeStyle=rgba(beamCol,al*fl);c.lineWidth=1.3;c.stroke()};
        run(far[0],far[1],x,y,0,.5,z<-.15?.25:.8);
        run(x,y,CX,CY,.5,1,.55);
        if(head>.5)glow(c,x,y,22,beamCol,z<-.15?.25:.65)});
      c.restore();c.globalAlpha=a0;
      glow(c,CX,CY,40+step(t,3,4.8)*110,beamCol,.95*fire);glow(c,CX,CY,30,'#ffffff',step(t,3,4.6)*fire)}
    // technicians and floor
    const man=(x,y,h,col)=>at(c,x,y,0,h/46,()=>{line(c,0,-20,-4,0,'#0a0e26',5);line(c,0,-20,4,0,'#0a0e26',5);rrect(c,-6,-39,12,21,3,col);circle(c,0,-44,5,'#d8a882');c.beginPath();c.arc(0,-46,6,Math.PI,TAU);c.fillStyle='#eef4ff';c.fill()});
    man(CX+285,792,46,'#e8eeff');man(CX+312,796,44,'#9fc4ff');man(CX-250,790,46,'#e8eeff');man(CX+70*Math.sin(t*TAU/s.loop),CY+R*.74+26,36,'#d9e63a');
  }

  function closeup(a){
    const CW=112,TOP=CY-232,BOT=CY+232;           // the hohlraum: a gold can, cut open
    const laser=step(t,6,7)*(1-step(t,9.7,10.5)), xray=step(t,7.8,9)*(1-step(t,10.7,11.2));
    glow(c,CX,CY,620,mix('#2a3a9a','#6a5aff',xray),.35+.3*xray);
    // faint chamber port rings far behind
    for(let i=0;i<10;i++){const an=i*TAU/10+.3,x=CX+Math.cos(an)*520,y=CY+Math.sin(an)*360;at(c,x,y,an,[.6,1],()=>{rrect(c,-42,-42,84,84,12,rgba('#1c2660',.7));rrect(c,-28,-28,56,56,8,rgba('#070a22',.8))})}
    // cooling arms and silicon fingers holding the target
    for(const d of[-1,1]){for(const y of[CY-150,CY+150]){poly(c,[[CX+d*CW,y-9],[CX+d*(CW+70),y-20],[CX+d*(CW+470),y-34],[CX+d*(CW+470),y+34],[CX+d*(CW+70),y+20],[CX+d*CW,y+9]],grad(c,0,y-34,0,y+34,['#8c9ac4','#414c7c','#1a2048']));line(c,CX+d*CW,y-9,CX+d*(CW+70),y-20,'#dbe4ff',2);
          for(let k=0;k<6;k++)circle(c,CX+d*(CW+100+k*62),y,6,'#141a3e')}}
    const gold=(x0,x1)=>grad(c,x0,0,x1,0,[[0,'#4a2c08'],[.2,'#c8892a'],[.38,'#ffe9a0'],[.55,'#e0a63a'],[1,'#5a360c']]);
    // inner back wall
    c.fillStyle=grad(c,CX-CW,0,CX+CW,0,[[0,'#6a400e'],[.3,'#3a2208'],[.65,'#8a5a18'],[1,'#c08a30']]);c.fillRect(CX-CW,TOP,CW*2,BOT-TOP);
    for(let y=TOP+36;y<BOT;y+=36){line(c,CX-CW,y,CX+CW,y,rgba('#ffcf70',.1),1.5)}
    // end caps with laser entrance holes
    for(const[y,d]of[[TOP,-1],[BOT,1]]){ellipse(c,CX,y,CW,28,d<0?gold(CX-CW,CX+CW):'#5a360c');ellipse(c,CX,y,58,14,'#10102e');c.beginPath();c.ellipse(CX,y,58,14,0,0,TAU);c.strokeStyle='#ffe9a0';c.lineWidth=2.5;c.stroke()}
    // where the beams strike the wall
    const spots=[];for(const[yy,xx]of[[-128,1],[-62,1],[62,1],[128,1]])for(const d of[-1,1])spots.push([CX+d*(CW-4),CY+yy,d,yy<0?-1:1]);
    if(laser>0){c.save();c.globalCompositeOperation='lighter';
      for(const[sx,sy,d,v]of spots){const hy=v<0?TOP:BOT;
        for(let q=0;q<6;q++){const f=(q-2.5)/2.5,hx=CX-d*(16+f*14),ex=sx+d*0,ey=sy+f*11, sl=(ex-hx)/(ey-hy), ax=hx-sl*260*1, ay=hy+v*260;
          const gr=grad(c,ax,ay,ex,ey,[[0,rgba(beamCol,0)],[.3,rgba(beamCol,.5*laser)],[1,rgba(beamCol,.9*laser)]]);
          line(c,ax,ay,hx,hy,gr,3);line(c,hx,hy,ex,ey,rgba(beamCol,.5*laser),3);line(c,hx,hy,ex,ey,rgba(beamCore,.45*laser),1)}
        // pulses of light running down the beams
        for(let q=0;q<2;q++){const u=(t*1.5+q/2+hash(sy))%1,hx=CX-d*16;glow(c,lerp(hx,sx,u),lerp(hy,sy,u),12,beamCore,.8*laser)}}
      c.restore();c.globalAlpha=a}
    const hot=step(t,6.4,8)*(1-step(t,12.4,14));
    for(const[sx,sy,d]of spots){glow(c,sx,sy,74+8*noise(t*9+sy),mix('#ff8a40','#b9a8ff',uv),.8*hot);ellipse(c,sx-d*2,sy,7,22,rgba('#fff4ff',hot))}
    // x-rays pouring from the walls onto the capsule
    const comp=io(prog(t,8.6,10.9)), rc=lerp(52,9,comp*comp*.4+comp*.6);
    if(xray>0){c.save();c.globalCompositeOperation='lighter';
      spots.forEach(([sx,sy],i)=>{for(let q=0;q<4;q++){const u=(t*1.6+q/4+hash(i))%1,dx=CX-sx,dy=CY-sy,d=Math.hypot(dx,dy),e=1-(rc+8)/d,k=u*e,x=sx+dx*k,y=sy+dy*k,nx=-dy/d,ny=dx/d;
        c.beginPath();for(let m=0;m<=12;m++){const l=m*2.6,w=Math.sin(m*1.55)*5,X=x+dx/d*l+nx*w,Y=y+dy/d*l+ny*w;m?c.lineTo(X,Y):c.moveTo(X,Y)}c.strokeStyle=rgba(q%2?'#c8a8ff':'#8fe8ff',.75*xray*Math.sin(u*Math.PI));c.lineWidth=2;c.stroke()}});
      c.restore();c.globalAlpha=a;glow(c,CX,CY,rc*3+30,'#b9a0ff',.6*xray)}
    // the fuel capsule on its hair-thin fill tube
    const cap=1-step(t,11,11.3)+step(t,13.4,14);
    if(cap>0){c.globalAlpha=a*clamp(cap);const r=t>13?52:rc;
      line(c,CX-CW,CY+40,CX-r*.8,CY+r*.35,'#b8c4e8',2);
      for(const y of[CY-r-1,CY+r+1])line(c,CX-CW,y,CX+CW,y,rgba('#dfe8ff',.14),1);
      circle(c,CX,CY,r,rgrad(c,CX,CY,r*1.2,[[0,'#f4fbff'],[.35,'#9fd0f0'],[.75,'#4a6ab0'],[1,'#1e2660']],CX-r*.35,CY-r*.4));
      circle(c,CX,CY,r*.62,rgrad(c,CX,CY,r*.62,[[0,rgba('#ffffff',.9)],[1,rgba('#8ad8ff',.15+.6*comp*(1-step(t,13,13.2)))]]));
      if(comp>0&&t<11.2){c.beginPath();c.arc(CX,CY,r+4+3*noise(t*25),0,TAU);c.strokeStyle=rgba('#e0d0ff',.9*comp);c.lineWidth=3+3*comp;c.stroke()}
      c.globalAlpha=a}
    // the near edges of the cut wall, with its thickness and bands
    for(const d of[-1,1]){const x=CX+d*CW;c.fillStyle=gold(Math.min(x,x+d*24),Math.max(x,x+d*24));c.fillRect(Math.min(x,x+d*24),TOP-6,24,BOT-TOP+12);line(c,x,TOP-6,x,BOT+6,'#fff0b8',2);
      for(const y of[TOP-10,CY-159,CY+141,BOT-8]){rrect(c,Math.min(x,x+d*32),y,32,18,4,grad(c,0,y,0,y+18,['#ffe59a','#b47a22','#5a360c']))}}
    c.beginPath();c.ellipse(CX,TOP,CW+24,32,0,0,Math.PI);c.strokeStyle=gold(CX-CW,CX+CW);c.lineWidth=12;c.stroke();
    c.beginPath();c.ellipse(CX,BOT,CW+24,32,0,0,Math.PI);c.stroke();
    // ignition
    if(ign>0){const g=out(prog(t,10.9,12.6)),r=14+g*66+4*noise(t*13);
      c.save();c.globalCompositeOperation='lighter';
      for(let i=0;i<28;i++){const an=i*TAU/28+hash(i)*.2+t*.08,len=r*(2+3.4*hash(i*3))*(.85+.15*noise(t*7+i));line(c,CX+Math.cos(an)*r*.6,CY+Math.sin(an)*r*.6,CX+Math.cos(an)*len,CY+Math.sin(an)*len,rgba(i%3?'#ffd89a':'#b8d0ff',.4*ign),i%4?2:5)}
      c.restore();c.globalAlpha=a;
      glow(c,CX,CY,r*6,'#ff9a50',.75*ign);glow(c,CX,CY,r*2.8,'#ffe0a0',ign);
      circle(c,CX,CY,r,rgrad(c,CX,CY,r*1.1,[[0,rgba('#ffffff',ign)],[.6,rgba('#fff2c0',ign)],[.85,rgba('#ffb050',.9*ign)],[1,rgba('#ff6040',0)]]));
      for(let i=0;i<30;i++){const an=hash(i*2)*TAU+t*(hash(i)-.5),d=r*Math.sqrt(hash(i*5))*.8;puff(c,CX+Math.cos(an)*d,CY+Math.sin(an)*d,r*.2,i%2?'#ffffff':'#ffb850',.6*ign)}
      const sw=prog(t,11.1,12.8);if(sw>0&&sw<1){c.beginPath();c.arc(CX,CY,30+out(sw)*520,0,TAU);c.strokeStyle=rgba('#d8e4ff',.6*(1-sw));c.lineWidth=2+10*(1-sw);c.stroke()}}
    if(flash>0){glow(c,CX,CY,900,'#fff0d0',.85*flash);glow(c,CX,CY,320,'#ffffff',flash)}
  }
}});
