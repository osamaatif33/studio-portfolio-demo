const puppeteer=require('puppeteer-core');
const B=process.env.B||'https://osamaatif33.github.io/studio-portfolio-demo/?v=50';
(async()=>{
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--disable-dev-shm-usage','--hide-scrollbars'],headless:'new'});
for(const w of [390,360]){
  const p=await b.newPage();
  await p.setViewport({width:w,height:844,deviceScaleFactor:2,isMobile:true,hasTouch:true});
  await p.goto(B,{waitUntil:'networkidle2',timeout:60000});
  await new Promise(r=>setTimeout(r,2500));
  const m=await p.evaluate(()=>{
    const head=document.querySelector('.works-head');
    const h2=head.querySelector('.section-title');
    const f=head.querySelector('.filters');
    const R=e=>{const r=e.getBoundingClientRect();return {t:Math.round(r.top),b:Math.round(r.bottom),h:Math.round(r.height),w:Math.round(r.width)}};
    const c=getComputedStyle(h2);
    // measure real glyph box of the h2 text
    const range=document.createRange(); range.selectNodeContents(h2); const gr=range.getBoundingClientRect();
    return {head:R(head),h2:R(h2),glyphs:{t:Math.round(gr.top),b:Math.round(gr.bottom)},filters:R(f),
      fs:c.fontSize,lh:c.lineHeight,ff:c.fontFamily,
      filtersPos:getComputedStyle(f).position, filtersMarginTop:getComputedStyle(f).marginTop,
      headGap:getComputedStyle(head).gap, headDir:getComputedStyle(head).flexDirection};
  });
  console.log(w, JSON.stringify(m));
  await p.screenshot({path:`/downloads/shots/motion/ov-${w}.png`});
  await p.close();
}
await b.close();
})();
