const puppeteer=require('puppeteer-core');
const B='https://osamaatif33.github.io/studio-portfolio-demo/?v=32';
(async()=>{
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--disable-dev-shm-usage','--hide-scrollbars'],headless:'new'});
// mobile open menu still
const m=await b.newPage();
await m.setViewport({width:390,height:844,deviceScaleFactor:2,isMobile:true,hasTouch:true});
await m.goto(B,{waitUntil:'networkidle2',timeout:60000});
await new Promise(r=>setTimeout(r,2600));
await m.evaluate(()=>{document.querySelectorAll('.cursor-dot,.cursor-ring').forEach(e=>e.remove());document.body.classList.remove('has-cursor');});
await m.tap('.menu-btn');
await new Promise(r=>setTimeout(r,700));
const pv=await m.evaluate(()=>{const p=document.querySelector('.mobile-panel');const c=getComputedStyle(p);const r=p.getBoundingClientRect();
  return {bg:c.backgroundColor,op:c.opacity,rect:{t:r.top,h:r.height,w:r.width},z:c.zIndex,cls:p.className,btnBg:getComputedStyle(document.querySelector('.menu-btn')).backgroundColor};});
console.log('panel',JSON.stringify(pv));
await m.screenshot({path:'/downloads/shots/motion/m-menu-still.png'});
// desktop: check the empty band near work section
const d=await b.newPage();
await d.setViewport({width:1280,height:800});
await d.goto(B,{waitUntil:'networkidle2',timeout:60000});
await new Promise(r=>setTimeout(r,2600));
await d.evaluate(async()=>{for(let y=0;y<2000;y+=200){window.scrollTo(0,y);await new Promise(r=>setTimeout(r,120));}});
await d.evaluate(()=>window.scrollTo(0,560));
await new Promise(r=>setTimeout(r,1500));
const band=await d.evaluate(()=>{
  const els=[...document.querySelectorAll('.reveal')];
  const hidden=els.filter(e=>!e.classList.contains('in')).map(e=>e.className+' | '+e.getBoundingClientRect().top);
  const svc=document.querySelector('#services')||document.querySelector('.services-list');
  const r=svc?svc.getBoundingClientRect():null;
  return {revealTotal:els.length,notIn:hidden.slice(0,8),svcRect:r?{t:Math.round(r.top),h:Math.round(r.height)}:null};
});
console.log('band',JSON.stringify(band));
await d.screenshot({path:'/downloads/shots/motion/d-band.png'});
await b.close();
})();
