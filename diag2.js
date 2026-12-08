const puppeteer=require('puppeteer-core');
const B='http://127.0.0.1:4411/studio-portfolio-demo/?v=33';
(async()=>{
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--disable-dev-shm-usage','--hide-scrollbars'],headless:'new'});
const m=await b.newPage();
await m.setViewport({width:390,height:844,deviceScaleFactor:2,isMobile:true,hasTouch:true});
await m.goto(B,{waitUntil:'networkidle2',timeout:60000});
await new Promise(r=>setTimeout(r,2600));
await m.evaluate(()=>{document.querySelectorAll('.cursor-dot,.cursor-ring').forEach(e=>e.remove());document.body.classList.remove('has-cursor');});
const tb=await m.evaluate(()=>({topbar:document.querySelector('.topbar').offsetHeight,varv:getComputedStyle(document.documentElement).getPropertyValue('--topbar-h')}));
await m.tap('.menu-btn');
await new Promise(r=>setTimeout(r,700));
const pv=await m.evaluate(()=>{const p=document.querySelector('.mobile-panel');const r=p.getBoundingClientRect();const cta=p.querySelector('.btn');
  return {top:Math.round(r.top),h:Math.round(r.height),ctaColor:getComputedStyle(cta).color,ctaBg:getComputedStyle(cta).backgroundColor};});
await m.screenshot({path:'/downloads/shots/motion/m-menu-still2.png'});
// scrolled state
await m.tap('.menu-btn'); await new Promise(r=>setTimeout(r,500));
await m.evaluate(()=>window.scrollTo(0,400)); await new Promise(r=>setTimeout(r,500));
await m.tap('.menu-btn'); await new Promise(r=>setTimeout(r,700));
const pv2=await m.evaluate(()=>{const p=document.querySelector('.mobile-panel');const r=p.getBoundingClientRect();return {top:Math.round(r.top),cls:document.querySelector('.nav').className};});
await m.screenshot({path:'/downloads/shots/motion/m-menu-scrolled.png'});
console.log(JSON.stringify({tb,pv,pv2}));
await b.close();
})();
