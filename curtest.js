const puppeteer=require('puppeteer-core');
(async()=>{
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--disable-dev-shm-usage'],headless:'new'});
const p=await b.newPage();
await p.setViewport({width:1440,height:900});
await p.goto('http://127.0.0.1:4411/studio-portfolio-demo/?v=21',{waitUntil:'networkidle2',timeout:60000});
await new Promise(r=>setTimeout(r,2200));
console.log(JSON.stringify(await p.evaluate(()=>({
  hoverHover:matchMedia('(hover: hover)').matches,
  pointerFine:matchMedia('(pointer: fine)').matches,
  pointerCoarse:matchMedia('(pointer: coarse)').matches,
  maxTouch:navigator.maxTouchPoints,
  dots:document.querySelectorAll('.cursor-dot').length,
  rings:document.querySelectorAll('.cursor-ring').length
}))));
await p.mouse.move(600,400); await new Promise(r=>setTimeout(r,400));
console.log(JSON.stringify(await p.evaluate(()=>({cls:document.body.className,
  dotOp:document.querySelector('.cursor-dot')?getComputedStyle(document.querySelector('.cursor-dot')).opacity:null,
  dotTr:document.querySelector('.cursor-dot')?document.querySelector('.cursor-dot').style.transform:null}))));
await b.close();
})();
