const puppeteer=require('puppeteer-core');
const B='http://127.0.0.1:4411/studio-portfolio-demo/?v=60';
(async()=>{
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--hide-scrollbars'],headless:'new'});
for(const w of [390,360,1280]){
  const p=await b.newPage();
  await p.setViewport({width:w,height:844,deviceScaleFactor:2,isMobile:w<768,hasTouch:w<768});
  await p.goto(B,{waitUntil:'networkidle2',timeout:60000});
  await new Promise(r=>setTimeout(r,2200));
  const m=await p.evaluate(()=>{
    const head=document.querySelector('.works-head');
    const h2=head.querySelector('.section-title'); const f=head.querySelector('.filters');
    const R=e=>{const r=e.getBoundingClientRect();return {t:Math.round(r.top),b:Math.round(r.bottom),h:Math.round(r.height),l:Math.round(r.left),w:Math.round(r.width)}};
    const range=document.createRange(); range.selectNodeContents(h2); const gr=range.getBoundingClientRect();
    const chips=[...f.querySelectorAll('.chip')].map(c=>Math.round(c.getBoundingClientRect().top));
    return {h2:R(h2),glyphs:{t:Math.round(gr.top),b:Math.round(gr.bottom)},filters:R(f),
      glyphGap: Math.round(f.getBoundingClientRect().top-gr.bottom),
      rows: new Set(chips).size, scrollW:f.scrollWidth, clientW:f.clientWidth,
      canScroll:f.scrollWidth>f.clientWidth+1, snap:getComputedStyle(f).scrollSnapType,
      mask:getComputedStyle(f).maskImage.slice(0,40)};
  });
  console.log(w, JSON.stringify(m));
  if(w===390){
    await p.evaluate(()=>{const h=document.querySelector('.works-head');window.scrollTo(0,h.getBoundingClientRect().top+window.scrollY-90);});
    await new Promise(r=>setTimeout(r,500));
    await p.screenshot({path:'/downloads/shots/motion/filt-390-a.png'});
    await p.evaluate(()=>{const f=document.querySelector('.filters');f.scrollLeft=140;});
    await new Promise(r=>setTimeout(r,400));
    await p.screenshot({path:'/downloads/shots/motion/filt-390-b.png'});
  }
  await p.close();
}
await b.close();
})();
