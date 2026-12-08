const puppeteer=require('puppeteer-core');
const B='http://127.0.0.1:4411/studio-portfolio-demo/?v=20';
(async()=>{
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--disable-dev-shm-usage','--font-render-hinting=none'],headless:'new'});
const p=await b.newPage();
await p.setViewport({width:1440,height:900,deviceScaleFactor:1});
await p.goto(B,{waitUntil:'networkidle2',timeout:60000});
await new Promise(r=>setTimeout(r,2600));
const top=await p.evaluate(()=>{const h=document.querySelector('.nav');const c=getComputedStyle(h);
  return {cls:h.className,h:c.height,bg:c.backgroundColor,blur:c.backdropFilter,border:c.borderBottom,tr:c.transition,cursorDots:document.querySelectorAll('.cursor-dot').length};});
await p.screenshot({path:'/downloads/shots/motion/desk-top.png'});
await p.mouse.move(700,300);
await new Promise(r=>setTimeout(r,300));
const cur=await p.evaluate(()=>{const d=document.querySelector('.cursor-dot'),r=document.querySelector('.cursor-ring');
  return {dot:d?{op:getComputedStyle(d).opacity,tr:d.style.transform}:null,ring:r?{op:getComputedStyle(r).opacity,tr:r.style.transform}:null,bodyCls:document.body.className};});
await p.evaluate(()=>window.scrollTo(0,400));
await new Promise(r=>setTimeout(r,600));
const scrolled=await p.evaluate(()=>{const h=document.querySelector('.nav');const c=getComputedStyle(h);
  return {cls:h.className,bg:c.backgroundColor,shadow:c.boxShadow,border:c.borderBottom};});
await p.screenshot({path:'/downloads/shots/motion/desk-scrolled.png',clip:{x:0,y:0,width:1440,height:120}});
// hover a nav link + CTA
await p.evaluate(()=>window.scrollTo(0,0));
await new Promise(r=>setTimeout(r,400));
const linkBox=await p.evaluate(()=>{const a=document.querySelector('.nav-links a');const r=a.getBoundingClientRect();return {x:r.x+r.width/2,y:r.y+r.height/2};});
await p.mouse.move(linkBox.x,linkBox.y); await new Promise(r=>setTimeout(r,500));
const under=await p.evaluate(()=>{const a=document.querySelector('.nav-links a');return getComputedStyle(a,'::after').width;});
console.log(JSON.stringify({top,cur,scrolled,underlineOnHover:under},null,1));
// mobile
const m=await b.newPage();
await m.setViewport({width:390,height:844,deviceScaleFactor:2,isMobile:true,hasTouch:true});
await m.goto(B,{waitUntil:'networkidle2',timeout:60000});
await new Promise(r=>setTimeout(r,2600));
const mh=await m.evaluate(()=>{const n=document.querySelector('.nav');const c=getComputedStyle(n);const panel=document.querySelector('.mobile-panel');const pc=getComputedStyle(panel);
  return {navH:c.height,panel:{tr:pc.transform,op:pc.opacity,vis:pc.visibility,transition:pc.transition,top:pc.top}};});
await m.screenshot({path:'/downloads/shots/motion/m-top.png'});
await m.click('.menu-btn');
const samples=[];
const t0=Date.now();
for (const t of [0,60,120,200,350,500]){
  const wait=t-(Date.now()-t0); if(wait>0) await new Promise(r=>setTimeout(r,wait));
  samples.push({t,...await m.evaluate(()=>{const p=document.querySelector('.mobile-panel');const c=getComputedStyle(p);
    return {tr:c.transform,op:(+c.opacity).toFixed(2),vis:c.visibility};})});
}
await m.screenshot({path:'/downloads/shots/motion/m-menu.png'});
console.log(JSON.stringify({mh,samples},null,1));
await b.close();
})();
