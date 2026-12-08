const puppeteer=require('puppeteer-core');
const B='https://osamaatif33.github.io/studio-portfolio-demo/?v=42';
(async()=>{
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--disable-dev-shm-usage','--hide-scrollbars'],headless:'new'});
const p=await b.newPage();
await p.setViewport({width:1280,height:800,deviceScaleFactor:2});
await p.goto(B,{waitUntil:'networkidle2',timeout:60000});
await new Promise(r=>setTimeout(r,2800));
await p.mouse.move(400,400);
await new Promise(r=>setTimeout(r,500));
console.log('cursor',JSON.stringify(await p.evaluate(()=>{
  const d=document.querySelector('.cursor-dot'),r=document.querySelector('.cursor-ring');
  return {dots:document.querySelectorAll('.cursor-dot').length,body:document.body.className,
   dot:d?{op:getComputedStyle(d).opacity,tr:d.style.transform,z:getComputedStyle(d).zIndex}:null,
   ring:r?{op:getComputedStyle(r).opacity,tr:r.style.transform,w:getComputedStyle(r).width}:null};})));
await p.evaluate(()=>window.scrollTo(0,500));
await new Promise(r=>setTimeout(r,700));
await p.screenshot({path:'/downloads/shots/motion/nav-scrolled2.png',clip:{x:0,y:0,width:1280,height:110},captureBeyondViewport:false});
await b.close();
})();
