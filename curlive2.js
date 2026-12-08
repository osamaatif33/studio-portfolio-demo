const puppeteer=require('puppeteer-core');
const B='https://osamaatif33.github.io/studio-portfolio-demo/?v=43';
(async()=>{
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--disable-dev-shm-usage','--hide-scrollbars'],headless:'new'});
const p=await b.newPage();
await p.setViewport({width:1280,height:800,deviceScaleFactor:2});
await p.goto(B,{waitUntil:'networkidle2',timeout:60000});
await new Promise(r=>setTimeout(r,2800));
await p.evaluate(()=>window.scrollTo(0,500));
await new Promise(r=>setTimeout(r,800));
await p.screenshot({path:'/downloads/shots/motion/scrolled-full.png'});
console.log(JSON.stringify(await p.evaluate(()=>({y:window.scrollY,cls:document.querySelector('.nav').className,top:Math.round(document.querySelector('.nav').getBoundingClientRect().top)}))));
await b.close();
})();
