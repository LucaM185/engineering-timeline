// usage: node tools/nav.mjs : walks the real page in real time with Next, a hash link, End, wheel; prints failures and frame rate
import {spawn} from 'node:child_process';import {readdirSync,mkdtempSync} from 'node:fs';import {homedir,tmpdir} from 'node:os';
const root=homedir()+'/Library/Caches/ms-playwright/',d=readdirSync(root).find(x=>x.startsWith('chromium_headless_shell')),a=readdirSync(root+d).find(x=>x.startsWith('chrome-mac'));
const p=spawn(`${root}${d}/${a}/headless_shell`,['--headless','--remote-debugging-port=0','--allow-file-access-from-files','--window-size=1280,720','--user-data-dir='+mkdtempSync(tmpdir()+'/nav-'),'file://'+process.cwd()+'/index.html']);
const port=await new Promise(r=>p.stderr.on('data',b=>{const m=/127\.0\.0\.1:(\d+)/.exec(b);if(m)r(m[1])}));
const wait=n=>new Promise(r=>setTimeout(r,n));await wait(1000);
const pg=(await(await fetch(`http://127.0.0.1:${port}/json`)).json()).find(x=>x.type==='page'),ws=new WebSocket(pg.webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);
let n=0;const cb={},errs=[];ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id)cb[m.id](m.result);else if(m.method==='Runtime.exceptionThrown'||(m.method==='Runtime.consoleAPICalled'&&m.params.type==='error'))errs.push(JSON.stringify(m.params).slice(0,300))};
const send=(method,params={})=>new Promise(r=>{cb[++n]=r;ws.send(JSON.stringify({id:n,method,params}))}),ev=async x=>(await send('Runtime.evaluate',{expression:x,awaitPromise:true,returnByValue:true})).result?.value;
await send('Runtime.enable');
await ev(`window.F=0;(function k(){F++;requestAnimationFrame(k)})()`);
const on=()=>ev(`document.querySelector('section.on').id.slice(2)`),ids=JSON.parse(await ev('JSON.stringify(SCENES.map(s=>s.id))'));
let bad=[],fps=[];for(let i=0;i<40;i++){const o=await on();if(o!==ids[i])bad.push(ids[i]+'!='+o);const f=await ev('F');await wait(450);fps.push([Math.round((await ev('F')-f)/.45),ids[i]]);if(i<39){await ev(`document.getElementById('next').click()`);for(let k=0;k<30;k++){await wait(50);if(await on()===ids[i+1])break}await wait(250)}}
console.log('walk',bad.length?bad.join():'all 40 ok','| canvases',await ev(`document.querySelectorAll('canvas').length`));
console.log('slowest fps',fps.sort((a,b)=>a[0]-b[0]).slice(0,8).join(' '),'median',fps[20][0]);
await ev(`location.hash='mallard'`);await wait(300);console.log('hash',await on());
await ev(`dispatchEvent(new KeyboardEvent('keydown',{key:'Home'}))`);await wait(200);await send('Input.dispatchMouseEvent',{type:'mouseWheel',x:600,y:300,deltaX:0,deltaY:1500});await wait(1500);console.log('wheel from start to',await on());
console.log('errors',errs.length?errs:'none');p.kill();process.exit()
