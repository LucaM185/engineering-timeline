// B-2 Spirit: a slow bank over dusk cloud while ground radar slides off it. The wing is a height field over the true planform, in metres.
K.scene('b2',{loop:16,poster:4.7,draw(c,t,s){
  const {TAU,clamp,lerp,prog,at,rgba,mix,hex,grad,rgrad,noise,hash,glow,puff,pulse,line}=K;
  const L=s.loop,W=TAU/L,wrap=(x,w)=>((x%w)+w)%w;
  // ---- dusk sky, moon
  K.layer(c,'b2-sky',g=>{K.sky(g,s,[[0,'#050920'],[.18,s.sky[0]],[.44,s.sky[1]],[.62,s.sky[2]],[.68,'#f0b296'],[1,'#3a3768']]);K.stars(g,0,190,360,.85,3);
    K.glow(g,300,150,240,'#b8c8ff',.3);K.circle(g,300,150,36,'#eef0ff');for(const[x,y,r]of[[-12,-9,9],[10,7,12],[-5,15,6],[15,-14,5]])K.circle(g,300+x,150+y,r,'rgba(150,160,205,.2)')},s.px*-4);
  for(let i=0;i<10;i++)glow(c,hash(i*4.7)*1600,hash(i*8.3)*260,8,'#d8e4ff',.4+.35*Math.sin(t*W*(2+i%4)+i));
  // ---- cloud sea, five depths, sliding past
  // bands that move together share one wrapping tile
  [[0,1],[2,3],[4]].forEach((group,gi)=>{const P2=2600,top=[520,560,690][gi],h=[260,330,270][gi],q=K.q*[1,.5,.4][gi];
    const tile=K.sprite('b2-cl'+gi+'@'+K.q,Math.ceil(P2*q),Math.ceil(h*q),g=>{g.scale(q,q);g.translate(0,-top);
      for(const b of group){const w=[170,260,380,540,760][b],y=[556,590,645,735,870][b],n=[11,9,8,6,5][b],
          light=['#f4bca6','#dea7ae','#ab8cae','#77709e','#54578a'][b],shade=['#8a6690','#665586','#484678','#2e3260','#1c2146'][b];
        g.fillStyle=grad(g,0,y,0,y+150,[rgba(shade,0),rgba(shade,.92)]);g.fillRect(0,y,P2,top+h-y);
        for(let i=0;i<n;i++){const hh=b*19+i*3.7,x=(i+hash(hh)*.7)*P2/n,cw=w*(.75+.5*hash(hh+2));for(const k of[-P2,0,P2])K.cloud(g,x+k,y+hash(hh+1)*26,cw,b*5+i%4+2,light,shade,.95)}}});
    const x=-wrap(t/L*P2*(gi+1),P2)+s.px*-(6+gi*13)-100;
    for(let k=0;k<2;k++){const xx=Math.round((x+k*P2)*K.q)/K.q;if(xx<1700&&xx+P2>-100)c.drawImage(tile,xx,top,P2,h)}});

  // ---- the aircraft: attitude for this instant
  const bank=.03+.14*Math.sin(t*W-.5), yaw=.36+.03*Math.sin(t*W+1), el=.76+.03*Math.cos(t*W), S=20.5, D=170;
  const ax=950+28*Math.sin(t*W+.4)+s.px*16, ay=372+14*Math.sin(t*W*2);
  const cy=Math.cos(yaw),sy=Math.sin(yaw),se=Math.sin(el),ce=Math.cos(el),cr=Math.cos(bank),sr=Math.sin(bank);
  // model: a metres aft of the nose, y spanwise (+ toward the viewer), z up
  const pr=(a,y,z)=>{const x=10.5-a,y1=y*cr-z*sr,z1=y*sr+z*cr,u=x*cy-y1*sy,v=x*sy+y1*cy,k=D/(D-v*ce-z1*se);return[ax+u*S*k,ay+(v*se-z1*ce)*S*k]};

  // radar: rings climb from a ground site, strike the skin and glance away
  const sx=1276+s.px*-30,syy=808,cen=pr(11,0,0),dist=Math.hypot(cen[0]-sx,cen[1]-syy),aim=Math.atan2(cen[1]-syy,cen[0]-sx),period=L/9,speed=300;
  const waves=[];for(let k=-3;k<10;k++){const age=t-k*period;if(age>=0&&age*speed<dist+420)waves.push(age*speed)}
  const ring=(x,y,r,a0,a1,al,w)=>{if(r<=2||al<=0)return;for(const[m,o]of[[6,.14],[2.4,.3],[1,1]]){c.beginPath();c.arc(x,y,r,a0,a1);c.lineWidth=w*m;c.strokeStyle=rgba('#7ff0e0',al*o);c.stroke()}};
  const hit=dist-95;
  c.save();c.globalCompositeOperation='lighter';
  for(const r of waves){const al=.7*clamp(r/90)*(1-clamp((r-hit)/260));if(r<hit)ring(sx,syy,r,aim-.42,aim+.42,al,2.2);else{ring(sx,syy,r,aim-.42,aim-.2,al*.7,1.8);ring(sx,syy,r,aim+.2,aim+.42,al*.7,1.8)}}
  c.restore();

  // contrails, faint, from the two exhausts
  for(const n of[-1,1]){const p=pr(15.5,n*5.2,.5),q=pr(75,n*5.2,.5),dx=q[0]-p[0],dy=q[1]-p[1];
    for(let i=0;i<54;i++){const u=(i+wrap(t*54/L,1))/54;puff(c,p[0]+dx*u+noise(wrap(i-Math.floor(t*54/L),54)*.4+n*9)*u*14,p[1]+dy*u+noise(wrap(i-Math.floor(t*54/L),54)*.3+n*4)*u*12,8+u*42,'#d8d4f4',.085*Math.pow(1-u,1.3)*clamp(u*9))}}

  airframe();

  // reflections leave the upper side of each strike and never come home
  c.save();c.globalCompositeOperation='lighter';
  for(const r of waves){const d=r-hit;if(d<0||d>480)continue;const al=.7*(1-d/480)*clamp(d/40+.4);
    for(const[off,dir,a]of[[[7,13],Math.PI*.9,1],[[2,3],-.12,1],[[8,-13],-Math.PI*.3,.8]]){const p=pr(off[0],off[1],0);ring(p[0],p[1],45+d*.95,dir-.36,dir+.36,al*a,2.4)}
    const q=pr(11,5,0);glow(c,q[0],q[1],80,'#7ff0e0',.45*(1-clamp(d/150)))}
  c.restore();

  // ground: cloud haze, dark ridge, radar site
  for(let i=0;i<7;i++){const x=wrap(hash(i*6.1)*2600-t/L*2600*2,2600)-500;puff(c,x+s.px*-36,860+hash(i*2)*50,150+hash(i*3)*150,'#4c4c80',.17)}
  K.layer(c,'b2-ground',g=>{K.ridge(g,872,22,.0035,6,'#12152e');K.ridge(g,902,12,.006,2,'#0a0c1e');
    g.save();g.translate(1290,848);g.strokeStyle='#161a36';g.lineWidth=7;g.beginPath();g.moveTo(-26,30);g.lineTo(0,-8);g.lineTo(26,30);g.moveTo(0,-8);g.lineTo(0,30);g.stroke();
    g.rotate(-.5);g.fillStyle=grad(g,-40,0,40,0,['#5a639a','#232848']);g.beginPath();g.ellipse(0,-18,44,19,0,0,TAU);g.fill();g.strokeStyle='#9aa4dc';g.lineWidth=2;g.stroke();g.beginPath();g.moveTo(0,-18);g.lineTo(0,-48);g.stroke();g.restore();
    for(let i=0;i<14;i++)K.circle(g,1110+hash(i)*380,868+hash(i*3)*22,1.3,'rgba(255,200,130,.7)')},s.px*-30);
  glow(c,1276+s.px*-30,808,22+14*pulse(t%period,0,.5,.2),'#7ff0e0',.6+.4*pulse(t%period,0,.5,.2));

  function airframe(){
    // trailing edge: (half span, metres aft) for the double-W sawtooth
    const TE=[[0,20.1],[4.5,17.1],[6.7,18.5],[14.7,13.3],[23.3,18.9],[26.2,17]];
    const te=y=>{for(let i=1;i<TE.length;i++)if(y<=TE[i][0]){const[y0,a0]=TE[i-1],[y1,a1]=TE[i];return lerp(a0,a1,(y-y0)/(y1-y0))}return 17};
    const le=y=>y*17/26.2;
    const bump=(d,w)=>d<1&&d>-1?Math.pow(1-d*d,w):0;
    const height=(a,y)=>{const ya=Math.abs(y),f=a-le(ya),chord=Math.max(te(ya)-le(ya),.01),u=clamp(f/chord);
      let z=.55*Math.sin(Math.PI*Math.pow(u,.62))*clamp(chord/8)*(1-ya/40);
      z+=2.05*bump(ya/4.3,1.6)*bump((a-7.2)/7.6,1.25)*clamp(f/2.2);                        // crew hump and beak
      const e=(ya-5.5)/2.3;if(a>6.4&&a<14.5)z+=1.05*bump(e,1)*clamp((a-5.8)/2)*clamp((14.5-a)/5); // buried engine intakes
      return z};
    const YS=[];for(let i=1;i<TE.length;i++){const[y0]=TE[i-1],[y1]=TE[i],n=Math.max(2,Math.round((y1-y0)/1.25));for(let j=0;j<n;j++)YS.push(lerp(y0,y1,j/n))}YS.push(26.2);
    const ys=[...YS.slice(1).reverse().map(v=>-v),...YS], N=17;
    // mesh cached on the function object: it never changes
    const M=K.b2mesh||(K.b2mesh=ys.map(y=>{const ya=Math.abs(y),a0=le(ya),a1=te(ya);return Array.from({length:N+1},(_,j)=>{const u=(1-Math.cos(j/N*Math.PI))*.3+j/N*.4,a=lerp(a0,a1,u);return[a,y,height(a,y)]})}));
    const nrm=K.b2nrm||(K.b2nrm=M.slice(0,-1).map((col,i)=>Array.from({length:N},(_,j)=>{const a=col[j],b=M[i+1][j+1],p=M[i+1][j],q=col[j+1];
      const u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],v=[q[0]-p[0],q[1]-p[1],q[2]-p[2]];let x=u[1]*v[2]-u[2]*v[1],y=u[2]*v[0]-u[0]*v[2],z=u[0]*v[1]-u[1]*v[0];
      if(z<0){x=-x;y=-y;z=-z}const m=Math.hypot(x,y,z)||1;return[-x/m,y/m,z/m]})));   // model x points forward
    const P=M.map(col=>col.map(p=>pr(...p)));
    const view=[0,ce,se], moon=[-.46,-.30,.83], sheen=wrap(t/L*2,1)*70-22;
    // thickness seen along the edges
    const outline=[];for(let i=0;i<ys.length;i++)outline.push(P[i][0]);for(let i=ys.length-1;i>=0;i--)outline.push(P[i][N]);
    K.poly(c,outline.map(p=>[p[0],p[1]+6]),'#090a18');
    // one smooth chordwise gradient per narrow spanwise strip
    const lit=(i,j)=>{const[nx,ny,nz]=nrm[i][j],y1=ny*cr-nz*sr,z1=ny*sr+nz*cr,u=nx*cy-y1*sy,v=nx*sy+y1*cy;
      const lam=Math.max(0,u*moon[0]+v*moon[1]+z1*moon[2]),ndv=v*view[1]+z1*view[2];
      const m=M[i][j],band=Math.exp(-Math.pow((m[0]+m[1]*.7-sheen)/3.6,2));
      const k=Math.pow(lam,3),warm=clamp(v*1.6+u*1.1+(1-ndv)*.6),cool=clamp(-u*1.2-v*.8);
      return[30+k*62+warm*66-cool*9+band*30,34+k*71+warm*30-cool*8+band*38,56+k*100+warm*22-cool*8+band*60]};
    const LIT=nrm.map((col,i)=>col.map((_,j)=>lit(i,j)));c.lineWidth=1.1;
    for(let i=0;i<ys.length-1;i++){
      const a=P[i][0],q=P[i+1][0],d=P[i+1][N],e=P[i][N],x0=(a[0]+q[0])/2,y0=(a[1]+q[1])/2,dx=(d[0]+e[0])/2-x0,dy=(d[1]+e[1])/2-y0,l2=dx*dx+dy*dy||1;
      const g=c.createLinearGradient(x0,y0,x0+dx,y0+dy);
      for(let j=0;j<N;j++){const A=LIT[i][j],B=LIT[Math.max(i-1,0)][j],C=LIT[Math.min(i+1,ys.length-2)][j],col=A.map((v,n)=>clamp((2*v+B[n]+C[n])/4,0,255)|0),
          pos=j===0?0:j===N-1?1:(((P[i][j][0]+P[i+1][j+1][0])/2-x0)*dx+((P[i][j][1]+P[i+1][j+1][1])/2-y0)*dy)/l2;
        g.addColorStop(clamp(pos),`rgb(${col})`)}
      c.beginPath();for(let j=0;j<=N;j++)j?c.lineTo(P[i][j][0],P[i][j][1]):c.moveTo(a[0],a[1]);for(let j=N;j>=0;j--)c.lineTo(P[i+1][j][0],P[i+1][j][1]);c.closePath();c.fillStyle=g;c.fill();c.strokeStyle=g;c.stroke()}
    const Z=(a,y)=>pr(a,y,height(a,y)+.04);
    const seg=(pts,col,w,fill,close)=>{c.beginPath();for(let k=0;k<pts.length-(close?0:1);k++){const[a0,y0]=pts[k],[a1,y1]=pts[(k+1)%pts.length];for(let j=0;j<=6;j++){const p=Z(lerp(a0,a1,j/6),lerp(y0,y1,j/6));(k||j)?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1])}}
      if(fill){c.closePath();c.fillStyle=fill;c.fill()}if(col){c.strokeStyle=col;c.lineWidth=w;c.stroke()}};
    for(const n of[-1,1]){
      // intake mouths with their zigzag lips
      const lip=[[8.1,n*3.6],[7.3,n*4.3],[8.1,n*5],[7.3,n*5.7],[8.1,n*6.4],[7.5,n*7.2]];
      seg([...lip,...lip.slice().reverse().map(([a,y])=>[a+.85,y])],null,0,'#0b0c1a',true);
      seg(lip,'rgba(200,210,250,.9)',1.8);seg(lip.map(([a,y])=>[a+.85,y]),'rgba(150,162,215,.45)',1.1);
      // exhaust troughs cut into the aft deck
      seg([[13.6,n*4.4],[16.4,n*4.1],[16,n*4.9],[16.7,n*5.6],[16,n*6.3],[13.6,n*6.2]],'rgba(130,140,185,.5)',1.2,'rgba(12,11,26,.62)',true);
      seg([[13.6,n*4.4],[13.6,n*6.2]],'#0a0a16',2.5);
      // drag rudders, elevons and access panels
      seg([[17.6,n*22],[13,n*15.2]],'rgba(160,172,215,.3)',1.1);seg([[12.6,n*14.4],[16.6,n*8]],'rgba(160,172,215,.3)',1.1);seg([[16.6,n*8],[17.4,n*7]],'rgba(160,172,215,.3)',1);
      for(const y of[9,11.5,19,21.5])seg([[le(y)+.6,n*y],[te(y)-.5,n*y]],'rgba(150,162,210,.13)',1);
      seg([[le(2)+2,n*2],[le(23.5)+1.1,n*23.5]],'rgba(160,172,215,.22)',1.1);
      seg([[11,n*1],[14.5,n*2.6],[13.2,n*3.4],[9.8,n*1.8]],'rgba(160,172,215,.2)',1,null,true);
    }
    seg([[15,0],[18,1.2],[19.2,0],[18,-1.2]],'rgba(160,172,215,.3)',1,null,true);
    // the four windscreen panes
    for(const n of[-1,1]){seg([[2.7,n*.12],[3.5,n*.1],[3.95,n*1.25],[3.15,n*1.15]],'rgba(200,210,245,.7)',1.3,'#0a1022',true);
      seg([[3.25,n*1.38],[4.1,n*1.45],[5.2,n*2.5],[4.3,n*2.2]],'rgba(200,210,245,.7)',1.3,'#0a1022',true)}
    seg([[2.95,.3],[3.4,.95]],'rgba(255,205,185,.9)',1.6);
    // lit edges: moon on the leading edge, sunset on the sawtooth
    const rim=(idx,col,w,al=1)=>{c.beginPath();idx.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.strokeStyle=col;c.lineWidth=w;c.globalAlpha=al;c.stroke();c.globalAlpha=1};
    rim(P.map(col=>col[0]),'#b9c6f4',2.6,.9);
    rim(P.map(col=>col[N]),'#f0a596',1.8,.75);
    // navigation lights, strobing
    const on=pulse(t%2,0,.22,.08);for(const[y,col]of[[26.2,'#ff4a4a'],[-26.2,'#5cff9a']]){const p=pr(17,y,0);K.circle(c,p[0],p[1],2.4,col);glow(c,p[0],p[1],14+24*on,col,.35+.65*on)}
  }
}});
