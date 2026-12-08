const puppeteer=require('puppeteer-core');
const fs=require('fs');
const path=require('path');
const BASE=process.env.BASE||'https://osamaatif33.github.io/studio-portfolio-demo/?v=30';
const OUT=process.env.OUT||'/tmp/vid';

function smoothScroll(p,to,ms){return p.evaluate((to,ms)=>new Promise(res=>{const s=window.scrollY,t0=performance.now();
  function step(t){const k=Math.min(1,(t-t0)/ms);const e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;window.scrollTo(0,s+(to-s)*e);if(k<1)requestAnimationFrame(step);else res();}
  requestAnimationFrame(step);}),to,ms);}

async function record(page,name){
  const dir=path.join(OUT,name); fs.mkdirSync(dir,{recursive:true});
  const client=await page.createCDPSession();
  const frames=[];
  client.on('Page.screencastFrame',async(f)=>{frames.push({data:f.data,ts:f.metadata.timestamp});
    try{await client.send('Page.screencastFrameAck',{sessionId:f.sessionId});}catch(e){}});
  await client.send('Page.startScreencast',{format:'jpeg',quality:88,everyNthFrame:1});
  await page.__script();
  await client.send('Page.stopScreencast');
  await new Promise(r=>setTimeout(r,300));
  frames.forEach((f,i)=>fs.writeFileSync(path.join(dir,`f${String(i).padStart(4,'0')}.jpg`),Buffer.from(f.data,'base64')));
  const dur=frames.length>1?frames[frames.length-1].ts-frames[0].ts:1;
  fs.writeFileSync(path.join(dir,'meta.json'),JSON.stringify({count:frames.length,dur,fps:frames.length/dur}));
  return {count:frames.length,dur,fps:frames.length/dur};
}

(async()=>{
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--disable-dev-shm-usage','--font-render-hinting=none','--hide-scrollbars'],headless:'new'});

// ---------- desktop ----------
const p=await b.newPage();
await p.setViewport({width:1280,height:800,deviceScaleFactor:1});
await p.goto(BASE,{waitUntil:'domcontentloaded',timeout:90000});
p.__script=async()=>{
  await new Promise(r=>setTimeout(r,3000));            // splash: pop, rise, exit
  await smoothScroll(p,420,700);                        // header -> scrolled state
  await new Promise(r=>setTimeout(r,700));
  await p.mouse.move(760,60);                           // hover nav link (underline)
  await new Promise(r=>setTimeout(r,600));
  await p.mouse.move(1170,60);                          // hover CTA
  await new Promise(r=>setTimeout(r,700));
  await smoothScroll(p,0,500);
  await new Promise(r=>setTimeout(r,500));
  const work=await p.evaluate(()=>{const e=document.querySelector('.work-card');if(!e)return null;const r=e.getBoundingClientRect();return {x:r.x+r.width/2,y:r.y+r.height/2+window.scrollY};});
  if(work){await smoothScroll(p,Math.max(0,work.y-500),700);await new Promise(r=>setTimeout(r,400));
    await p.mouse.move(work.x,work.y-300);await new Promise(r=>setTimeout(r,900));}
  const svc=await p.evaluate(()=>{const e=document.querySelector('.service-row');if(!e)return null;const r=e.getBoundingClientRect();return {x:r.x+r.width/2,y:r.y+r.height/2+window.scrollY};});
  if(svc){await smoothScroll(p,Math.max(0,svc.y-360),700);await new Promise(r=>setTimeout(r,400));
    await p.mouse.move(svc.x,svc.y-260);await new Promise(r=>setTimeout(r,800));}
  const clients=await p.evaluate(()=>{const e=document.querySelector('.clients-section');return e?e.getBoundingClientRect().top+window.scrollY:null;});
  if(clients){await smoothScroll(p,clients-120,700);await new Promise(r=>setTimeout(r,1600));}  // marquee running
};
const d=await record(p,'desktop');
console.log('desktop',JSON.stringify(d));
await p.screenshot({path:'/downloads/shots/motion/live-desk-top.png'});

// ---------- mobile ----------
const m=await b.newPage();
await m.setViewport({width:390,height:844,deviceScaleFactor:2,isMobile:true,hasTouch:true});
await m.goto(BASE,{waitUntil:'domcontentloaded',timeout:90000});
await new Promise(r=>setTimeout(r,600));
await m.evaluate(()=>{document.querySelectorAll('.cursor-dot,.cursor-ring').forEach(e=>e.remove());document.body.classList.remove('has-cursor');});
m.__script=async()=>{
  await new Promise(r=>setTimeout(r,3000));
  await smoothScroll(m,320,600);
  await new Promise(r=>setTimeout(r,500));
  await m.tap('.menu-btn');                              // panel slides in
  await new Promise(r=>setTimeout(r,900));
  await m.tap('.menu-btn');                              // slides out
  await new Promise(r=>setTimeout(r,700));
  await smoothScroll(m,0,400);
  await new Promise(r=>setTimeout(r,600));
};
const mo=await record(m,'mobile');
console.log('mobile',JSON.stringify(mo));
await b.close();
})();
