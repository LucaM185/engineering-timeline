// Trinity test, 16 July 1945, seen from far across the Jornada del Muerto before dawn.
K.scene('trinity',{loop:16,poster:10,draw(c,t,s){
  const {TAU,clamp,lerp,prog,step,out,at,line,poly,circle,ellipse,rrect,rgba,mix,grad,rgrad,noise,hash,glow,puff,sprite}=K;
  const GX=900,GY=668,T0=3.5;                       // ground zero, moment of detonation
  const flash=step(t,T0,T0+.45)*(1-out(prog(t,T0+.6,T0+2.6)));
  const light=step(t,T0,T0+.45)*(1-.55*prog(t,T0+.8,8))*(1-step(t,10.5,15));   // how lit the land is
  const gone=1-step(t,14,15.3);                     // the cloud fades into the night before the loop closes
  const u=t-T0, px=s.px;
  // additive light from a cached sprite (much cheaper than a fresh gradient over half the frame)
  const lamp2=(x,y,r,col,a)=>{if(a<=.005)return;const g=sprite('tr-g'+col,256,256,q=>{q.fillStyle=rgrad(q,128,128,128,[[0,rgba(col,1)],[.25,rgba(col,.45)],[.6,rgba(col,.1)],[1,rgba(col,0)]]);q.fillRect(0,0,256,256)});c.save();c.globalCompositeOperation='lighter';c.globalAlpha*=clamp(a);c.drawImage(g,x-r,y-r,r*2,r*2);c.restore()};

  K.sky(c,s,[[0,s.sky[0]],[.42,mix(s.sky[0],s.sky[1],.55)],[.64,s.sky[1]],[.75,mix(s.sky[1],s.sky[2],.6)]]);
  for(let i=0;i<260;i++){const m=hash(i*1.7+7),al=(1-clamp(light*1.6))*(.3+.7*m*m)*(.75+.25*Math.sin(t*TAU/16*(3+i%9)+i));if(al<=.01)continue;c.fillStyle=rgba(m>.9?'#ffe2bd':m<.2?'#bcd4ff':'#ffffff',al);const z=m>.95?2.6:1+m*.9;c.fillRect(hash(i*3.1)*1800-100,hash(i*7.9)*540,z,z)}
  if(light>0){c.fillStyle=grad(c,0,0,0,700,[rgba('#5a2a68',.55*light),rgba('#c9603a',.6*light),rgba('#ffd08a',.75*light)]);c.fillRect(-100,-60,1800,1020);lamp2(GX,520,950,'#ff9a50',.45*light)}

  // mountains: a dark painting and a lit one cross-faded by the blast
  const range=(g,y,amp,f,seed,peak)=>{g.beginPath();g.moveTo(-100,960);for(let x=-100;x<=1700;x+=6){const n=Math.abs(noise(x*f+seed))*amp+noise(x*f*4+seed)*amp*.22+noise(x*f*17)*amp*.05+(peak?peak*Math.exp(-Math.pow((x-320)/190,2)):0);g.lineTo(x,y-n)}g.lineTo(1700,960);g.closePath()};
  const land=(lit)=>g=>{
    const M=[[628,85,.0062,3,80,lit?['#e0906a','#8a4458']:['#3d2038','#4a2436']],[650,55,.009,9,0,lit?['#c46a4c','#6a3040']:['#291529','#331a2c']],[668,22,.013,21,0,lit?['#d98a55','#9a5036']:['#1d0f1f','#24121f']]];
    M.forEach(([y,a,f,sd,pk,col],i)=>{range(g,y,a,f,sd,pk);g.fillStyle=grad(g,0,y-a-pk,0,y+15,col);g.fill();
      if(lit&&i<2){g.save();g.clip();for(let k=0;k<90;k++){const x=hash(k*3+i)*1800-100,yy=y-hash(k+i*5)*(a+pk);line(g,x,yy,x+(x<GX?-1:1)*(8+hash(k)*18),yy+16+hash(k*2)*20,rgba(k%2?'#ffc590':'#4a1c38',.07),3+hash(k*7)*5)}g.restore()}});
    g.fillStyle=grad(g,0,668,0,920,lit?[[0,'#d99060'],[.25,'#a8603e'],[1,'#3a1c22']]:[[0,'#211121'],[.3,'#170c19'],[1,'#0a0610']]);g.fillRect(-100,668,1800,300);
    for(let i=0;i<320;i++){const d=hash(i*2.2),y=672+d*d*230,x=hash(i*5.3)*1800-100,w=(8+hash(i)*60)*(.3+d);line(g,x,y,x+w,y+noise(i),rgba(i%2?(lit?'#ffd2a0':'#54304a'):'#12070e',lit?.22:.3),1+d*2)}
    for(let i=0;i<130;i++){const d=hash(i*9.1),y=680+d*210,x=hash(i*4.7)*1800-100,r=(3+hash(i*2)*9)*(.35+d);for(let k=0;k<7;k++){const a=-Math.PI*(.12+k*.126);line(g,x,y,x+Math.cos(a)*r*1.4,y+Math.sin(a)*r*(1+hash(i+k)),lit?'#3a1a20':'#0d0710',1.3)}if(lit)line(g,x,y+1,x+(x-GX)*.06,y+2+d*4,rgba('#2a0c18',.6),2+d*3)}
  };
  K.layer(c,'tr-dark',land(false),px*-10);
  if(light>.005){c.globalAlpha=clamp(light);K.layer(c,'tr-lit',land(true),px*-10);c.globalAlpha=1}

  const gx=GX-px*10;
  // the tower: waiting, with one small lamp
  const tw=t<T0+.2?1:step(t,14.4,15.6);
  if(tw>0){c.globalAlpha=tw;const top=GY-104,col='#0c0710';
    for(const k of[-1,1]){line(c,gx+k*17,GY,gx+k*7,top,col,2.6);line(c,gx+k*7,GY,gx+k*3,top,col,1)}
    for(let i=0;i<6;i++){const a=i/6,b=(i+1)/6,w0=lerp(17,7,a),w1=lerp(17,7,b),y0=GY-104*a,y1=GY-104*b;line(c,gx-w0,y0,gx+w1,y1,col,1);line(c,gx+w0,y0,gx-w1,y1,col,1);line(c,gx-w1,y1,gx+w1,y1,col,1.2)}
    rrect(c,gx-10,top-15,20,15,1,col);poly(c,[[gx-13,top-15],[gx,top-22],[gx+13,top-15]],col);line(c,gx,top-22,gx,top-32,col,1);
    const lamp=.75+.25*Math.sin(t*TAU/16*11);circle(c,gx,top-7,2.4,rgba('#ffd9a0',lamp));glow(c,gx,top-7,34,'#ffb060',.6*lamp);c.globalAlpha=1}

  if(u>0&&gone>0){
    // shock ring and the dust it lifts, racing across the desert floor
    const sr=prog(u,.5,5.5);
    if(sr>0&&sr<1){const R=40+out(sr)*1050,a=Math.pow(1-sr,1.3);
      c.save();c.beginPath();c.rect(-100,650,1800,320);c.clip();
      for(const[w,al,col]of[[34,.14,'#ffb080'],[14,.3,'#ffd8b0'],[3,.8,'#fff2dc']]){c.beginPath();c.ellipse(gx,GY+4,R,R*.17,0,0,TAU);c.strokeStyle=rgba(col,al*a);c.lineWidth=w;c.stroke()}
      for(let i=0;i<70;i++){const an=i/70*TAU+hash(i)*.08,x=gx+Math.cos(an)*R*.97,y=GY+4+Math.sin(an)*R*.165;if(y>655)puff(c,x,y-5,14+hash(i*3)*30*(.4+sr),'#c98a66',.55*a)}
      c.restore()}
    cloud(gx,u,gone);
  }

  // flash: one ramp up, one long decay
  if(flash>0){c.globalCompositeOperation='lighter';c.fillStyle=rgrad(c,gx,GY-40,1400,[[0,rgba('#fffdf2',flash*.9)],[.25,rgba('#fff0c8',.7*flash)],[.65,rgba('#ffc27a',.55*flash)],[1,rgba('#c070b0',.35*flash)]]);c.fillRect(-100,-60,1800,1020);c.globalCompositeOperation='source-over';glow(c,gx,GY-30,430,'#ffffff',flash*.85)}

  bunker(c,1230-px*30,800);

  function cloud(x,u,a){
    const rise=out(prog(u,.3,8.5)), grow=out(prog(u,0,2.4)), cool=prog(u,1.2,7.5), dim=step(t,10,14.6);
    const capY=GY-20-rise*400-prog(u,8,12)*22, R=grow*92+rise*130+prog(u,7,11)*20, formed=step(u,.8,3.6);
    c.save();c.globalAlpha=a;
    // violet ionisation halo
    const v=step(u,.5,2.2)*(1-.75*step(t,9.5,14));
    lamp2(x,capY,R*2.4,'#8a4cff',.5*v);lamp2(x,capY-R*.2,R*1.7,'#b06aff',.35*v);
    lamp2(x,capY,R*2,'#ff7a30',.6*(1-cool*.7)*(1-dim));
    // lumpy billows: four shapes, each painted as smoke, as underside glow and as fire
    const ball=(kind,v)=>sprite('tr-'+kind+v,160,160,g=>{const lumps=[[80,80,48]];for(let i=0;i<22;i++){const an=hash(v*31+i)*TAU,d=Math.sqrt(hash(v*17+i*3))*52;lumps.push([80+Math.cos(an)*d,80+Math.sin(an)*d*.9,15+hash(v*7+i*5)*18])}
      lumps.forEach(([x,y,r],i)=>{const h=hash(v*13+i*11);let st;
        if(kind==='smoke'){const top=mix('#3a2040','#80505e',h*.8);st=[[0,rgba(top,.75)],[.55,rgba(mix(top,'#2a1430',.4),.6)],[1,rgba('#2a1430',0)]]}
        else if(kind==='fire'){st=h>.72?[[0,'rgba(255,244,196,.95)'],[.45,'rgba(255,170,60,.7)'],[1,'rgba(220,70,30,0)']]:h>.3?[[0,'rgba(255,150,50,.9)'],[.6,'rgba(200,62,34,.68)'],[1,'rgba(140,30,40,0)']]:[[0,'rgba(120,34,40,.85)'],[.65,'rgba(84,24,44,.6)'],[1,'rgba(70,20,44,0)']]}
        else st=[[0,'rgba(255,160,90,0)'],[.5,'rgba(255,135,75,.08)'],[.82,'rgba(255,150,85,.55)'],[1,'rgba(255,150,90,0)']];
        g.fillStyle=kind==='rim'?rgrad(g,x,y-r*.3,r*1.25,st):rgrad(g,x,y,r,st,x-r*.15,y-r*.25);g.fillRect(x-r*1.6,y-r*1.6,r*3.2,r*3.2)});
      if(kind==='rim'){g.globalCompositeOperation='destination-in';g.fillStyle=grad(g,0,40,0,150,['rgba(0,0,0,0)','#000']);g.fillRect(0,0,160,160)}});
    const blob=(bx,by,r,heat,under,v=0)=>{v=((v%4)+4)%4;const d=r*2.5,x0=bx-d/2,y0=by-d/2;c.globalAlpha=a;c.drawImage(ball('smoke',v),x0,y0,d,d);if(under*(1-dim)>.08){c.globalAlpha=a*clamp(under*(1-dim*.8));c.drawImage(ball('rim',v),x0,y0,d,d)}if(heat>.07){c.globalAlpha=a*clamp(heat);c.drawImage(ball('fire',v),x0,y0,d,d)}};
    // the billows are soft, so they are painted on a half-size buffer and scaled up
    const main=c, k=K.q*.55, bw=960, bh=760, bx0=x-bw/2, by0=GY+50-bh;
    const buf=sprite('tr-buf@'+K.q,Math.ceil(bw*k),Math.ceil(bh*k),()=>{});
    c=buf.getContext('2d');c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.clearRect(0,0,buf.width,buf.height);c.setTransform(k,0,0,k,-bx0*k,-by0*k);
    // stem, drawn upward with billows streaming into the cap
    if(formed>0){const h=GY-capY;
      for(let i=0;i<38;i++){const f=((i/38)+u*.11)%1,y=GY-f*h*.97,w=lerp(78,30,Math.sin(Math.min(f*1.25,1)*Math.PI*.5))+Math.pow(f,5)*55,ph=hash(i*3.3)*TAU+u*.7;
        blob(x+Math.sin(ph)*w*.55*formed+noise(f*5+2)*14,y,(16+w*.42+hash(i)*10)*(.4+.6*formed),(1-cool)*.9*(.5+.5*hash(i*7))+(1-dim)*.14*hash(i*5)*(1-Math.abs(Math.sin(ph))*.5),(.2+.5*(1-f))*formed,i)}
      // skirt ring under the cap
      const sk=step(u,3,6);if(sk>0)for(let i=0;i<26;i++){const an=i/26*TAU+u*.12,y=capY+R*.95+Math.sin(an)*R*.14;c.globalAlpha=a*.8*sk;puff(c,x+Math.cos(an)*R*.62,y,22+hash(i)*14,'#8d5a74',.55*sk)}
    }
    // cap: a rolling torus of billows, far side first
    const N=80,list=[];
    for(let i=0;i<N;i++){const an=hash(i*1.31)*TAU+u*.05*(hash(i)>.5?1:-1),ph=hash(i*2.77)*TAU+u*(.75+.25*hash(i*9)),tube=R*(.34+.2*hash(i*4.4)),maj=R*(.62+.12*noise(i))*(.3+.7*formed);
      const rad=maj+Math.cos(ph)*tube, z=Math.sin(an)*rad, bx=x+Math.cos(an)*rad, by=capY-Math.sin(ph)*tube*.95+z*.2+(1-formed)*Math.sin(ph)*-10;
      list.push([z+Math.sin(ph)*tube*.4,bx,by,R*(.2+.14*hash(i*6.1))*(1.1-.1*Math.cos(ph)),ph,i])}
    list.sort((p,q)=>p[0]-q[0]);
    // solid heart of the fireball
    blob(x,capY,R*(1.05-.25*formed),(1-cool)*.95+.1*(1-dim),.4,1);
    for(const[z,bx,by,r,ph,i]of list){const low=clamp((by-capY)/R+.5),crack=Math.max(0,noise(i*3.7+u*.9));
      blob(bx,by,r*(1+.05*noise(u*2+i)),Math.pow(1-cool,1.4)*(.55+.45*hash(i*8))+(crack*.75+low*.25)*(1-dim)*(1-cool*.45)*(u>1?1:u),.1+.75*low,i)}
    // broad light and shadow to bind the billows into one mass
    c.globalAlpha=a*formed;
    puff(c,x-R*.15,capY-R*.55,R*1.05,'#2c1234',.6*cool+.15);puff(c,x+R*.45,capY-R*.1,R*.8,'#2c1234',.45*cool+.1);
    lamp2(x,capY+R*.5,R*1.25,'#ff6a28',.4*formed*(1-dim)*a);lamp2(x-R*.3,capY+R*.1,R*.6,'#ffc060',.35*formed*(1-cool)*a);
    c.globalAlpha=a;
    c=main;c.globalAlpha=1;c.drawImage(buf,bx0,by0,buf.width/k,buf.height/k);c.globalAlpha=a;
    // young fireball: a hard bright dome on the desert floor
    const dome=(1-prog(u,.9,2.6));
    if(dome>0){const r=25+out(prog(u,0,1.6))*150,cy=lerp(GY,capY,prog(u,.5,2.4));c.save();c.beginPath();c.rect(-100,-60,1800,GY+64);c.clip();glow(c,x,cy,r*2.4,'#ffb45a',dome);c.globalAlpha=a*dome;c.fillStyle=rgrad(c,x,cy,r,[[0,'#ffffff'],[.45,'#fff3c4'],[.75,'#ffb440'],[.93,'rgba(238,80,30,.9)'],[1,'rgba(190,40,60,0)']]);c.fillRect(x-r,cy-r,r*2,r*2);
      for(let i=0;i<30;i++){const an=hash(i)*TAU,d=Math.sqrt(hash(i*3))*r*.85;puff(c,x+Math.cos(an)*d,cy+Math.sin(an)*d,r*.18,i%2?'#fff8dc':'#e8641e',.5*prog(u,.4,1.6))}c.restore()}
    c.globalAlpha=a;
    // ground surge around the base
    const base=step(u,.6,4);
    for(let i=0;i<46;i++){const f=hash(i*5.7)*2-1,bx=x+f*(60+base*290)+noise(u*.6+i)*8,r=(14+34*(1-Math.abs(f))+hash(i)*14)*base;if(r>2){blob(bx,GY+4-r*.25+hash(i*2)*6,r*.8,(1-cool)*.35*(1-Math.abs(f)),.35*(1-Math.abs(f)*.5),i)}}
    lamp2(x,GY,260,'#ff8a40',.45*(1-dim));
    c.restore();
  }

  function bunker(c,x,y){
    const L=clamp(light+flash),rimc=mix('#4a2848','#ffd0a0',L);
    c.save();
    // earth berm and timber shelter
    c.beginPath();c.moveTo(x-260,960);c.bezierCurveTo(x-190,y+40,x-130,y+22,x-70,y+18);c.lineTo(x+250,y+12);c.bezierCurveTo(x+330,y+20,x+400,y+70,x+490,960);c.closePath();c.fillStyle=grad(c,0,y,0,y+110,[mix('#1c0f1c','#5a2a2a',L*.6),'#09050c']);c.fill();
    c.strokeStyle=rgba(rimc,.55);c.lineWidth=2;c.stroke();
    rrect(c,x+105,y-62,190,82,4,'#10090f');poly(c,[[x+90,y-62],[x+312,y-68],[x+306,y-52],[x+96,y-47]],'#190e16');line(c,x+90,y-62,x+312,y-68,rgba(rimc,.8),2.5);
    for(let i=0;i<6;i++)line(c,x+112+i*35,y-48,x+112+i*35,y+14,rgba(rimc,.16),2);
    rrect(c,x+128,y-36,140,13,2,mix('#3a2018','#ffcf8a',L*.9));
    for(let i=0;i<13;i++)ellipse(c,x+96+i*17+(i%2)*3,y+17+(i%2)*4,13,7,i%2?'#170d17':'#1e111d');
    // observers, backs to us, one shielding his eyes
    const man=(mx,h,pose)=>{const top=y+22-h,body='#08040a';
      const fig=(dx,dy,col)=>{c.fillStyle=col;c.beginPath();c.moveTo(mx-15+dx,y+24+dy);c.bezierCurveTo(mx-17+dx,top+34+dy,mx-12+dx,top+22+dy,mx+dx,top+21+dy);c.bezierCurveTo(mx+13+dx,top+22+dy,mx+17+dx,top+36+dy,mx+14+dx,y+24+dy);c.fill();circle(c,mx+dx,top+12+dy,9,col);ellipse(c,mx+dx,top+6+dy,14,3.5,col);ellipse(c,mx+dx,top+3+dy,8,5,col)};
      fig(mx>GX?-2:2,-1.5,rgba(rimc,.35+.65*L));fig(0,0,body);
      const lift=pose?step(t,T0+.05,T0+.6)*(1-step(t,9,11)):0;
      if(pose){const hx=lerp(mx-17,mx-13,lift),hy=lerp(y+2,top+8,lift);line(c,mx-9,top+30,lerp(mx-16,mx-27,lift),lerp(top+52,top+28,lift),body,7);line(c,lerp(mx-16,mx-27,lift),lerp(top+52,top+28,lift),hx,hy,body,6)}};
    man(x-40,86,true);man(x+2,94,false);man(x+48,80,false);
    // binoculars on a tripod
    for(const k of[-14,0,14])line(c,x-92,y-30,x-92+k,y+24,'#08040a',3);rrect(c,x-108,y-40,30,11,4,'#08040a');line(c,x-108,y-40,x-80,y-40,rgba(rimc,.8),1.5);
    c.restore();
  }
}});
