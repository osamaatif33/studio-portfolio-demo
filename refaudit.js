const puppeteer=require('puppeteer-core');
const UA='Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36';
(async()=>{
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--disable-dev-shm-usage','--font-render-hinting=none','--disable-blink-features=AutomationControlled'],headless:'new'});
const p=await b.newPage();
await p.setUserAgent(UA);
await p.setViewport({width:1440,height:900,deviceScaleFactor:1});
await p.goto('https://mennaabdelkhalek.com/',{waitUntil:'networkidle2',timeout:90000});
await new Promise(r=>setTimeout(r,2600));
const out={};
out.title=await p.title();
out.splash=await p.evaluate(()=>{const s=document.getElementById('splashScreen');return s?{present:true,cls:s.className}:{present:false};});
out.headerBefore=await p.evaluate(()=>{
  const h=document.getElementById('siteHeader')||document.querySelector('.site-header');
  if(!h) return null;
  const cs=getComputedStyle(h);
  return {cls:h.className,pos:cs.position,top:cs.top,height:cs.height,background:cs.backgroundColor,backdrop:cs.backdropFilter,border:cs.borderBottom,shadow:cs.boxShadow,transition:cs.transition,zIndex:cs.zIndex};
});
await p.evaluate(()=>window.scrollTo(0,300));
await new Promise(r=>setTimeout(r,600));
out.headerAfter=await p.evaluate(()=>{
  const h=document.getElementById('siteHeader')||document.querySelector('.site-header');
  const cs=getComputedStyle(h);
  return {cls:h.className,background:cs.backgroundColor,shadow:cs.boxShadow,border:cs.borderBottom,height:cs.height};
});
await p.evaluate(()=>window.scrollTo(0,0));
await new Promise(r=>setTimeout(r,400));
out.nav=await p.evaluate(()=>{
  const it=document.querySelector('.nav-item');
  const cta=document.querySelector('.nav-cta');
  const g=e=>{if(!e)return null;const c=getComputedStyle(e);const a=getComputedStyle(e,'::after');
    return {fs:c.fontSize,fw:c.fontWeight,ls:c.letterSpacing,tt:c.textTransform,color:c.color,padding:c.padding,transition:c.transition,
      after:{w:a.width,h:a.height,bg:a.backgroundColor,transition:a.transition}};};
  const c=cta?getComputedStyle(cta):null;
  return {item:g(it),cta:cta?{fs:c.fontSize,fw:c.fontWeight,padding:c.padding,radius:c.borderRadius,bg:c.backgroundColor,border:c.border,color:c.color,transition:c.transition,gap:c.gap}:null};
});
// inventory of animated elements
out.animated=await p.evaluate(()=>{
  const res=[];
  document.querySelectorAll('*').forEach(el=>{
    const c=getComputedStyle(el);
    if((c.transitionDuration&&c.transitionDuration!=='0s')||(c.animationName&&c.animationName!=='none')){
      const key=el.tagName.toLowerCase()+'.'+(el.className&&typeof el.className==='string'?el.className.split(' ').slice(0,2).join('.'):'');
      if(res.length<60) res.push({key,td:c.transitionDuration,tp:c.transitionProperty,tf:c.transitionTimingFunction,tdelay:c.transitionDelay,an:c.animationName,ad:c.animationDuration,ae:c.animationTimingFunction});
    }
  });
  return res;
});
// reveal probe: pick sections and sample opacity/transform before entering viewport
out.revealProbe=await p.evaluate(()=>{
  const sels=['#about','#services','#work','#clients','.project-card','.service-item','.section-header','h2','.pill-badge'];
  const out=[];
  sels.forEach(s=>{const el=document.querySelector(s); if(!el)return; const c=getComputedStyle(el);
    out.push({s,opacity:c.opacity,transform:c.transform,transition:c.transition,animation:c.animationName});});
  return out;
});
// scroll down and see if anything changes
const before=await p.evaluate(()=>{const el=document.querySelector('#about .section-header')||document.querySelector('#about');
  return el?{op:getComputedStyle(el).opacity,tr:getComputedStyle(el).transform}:null;});
await p.evaluate(async()=>{for(let y=0;y<3000;y+=300){window.scrollTo(0,y);await new Promise(r=>setTimeout(r,120));}});
const after=await p.evaluate(()=>{const el=document.querySelector('#about .section-header')||document.querySelector('#about');
  return el?{op:getComputedStyle(el).opacity,tr:getComputedStyle(el).transform}:null;});
out.revealChange={before,after};
// marquee
out.marquee=await p.evaluate(()=>{
  const t=document.querySelector('.marquee-track');
  if(!t) return null;
  const c=getComputedStyle(t);
  return {name:c.animationName,dur:c.animationDuration,timing:c.animationTimingFunction,iter:c.animationIterationCount,dir:c.animationDirection,translate:c.transform};
});
// hero elements animation
out.heroAnim=await p.evaluate(()=>{
  const out=[];
  ['h1','.hero-bio','.portrait-wrap','.pill-badge','.stat-item','.section-title'].forEach(s=>{
    const el=document.querySelector(s); if(!el)return; const c=getComputedStyle(el);
    out.push({s,op:c.opacity,tr:c.transform,trans:c.transition,anim:c.animationName+' '+c.animationDuration});});
  return out;
});
out.docH=await p.evaluate(()=>document.body.scrollHeight);
// mobile
const m=await b.newPage();
await m.setUserAgent(UA);
await m.setViewport({width:390,height:844,deviceScaleFactor:2,isMobile:true,hasTouch:true});
await m.goto('https://mennaabdelkhalek.com/',{waitUntil:'networkidle2',timeout:90000});
await new Promise(r=>setTimeout(r,2600));
out.mobile=await m.evaluate(()=>{
  const h=document.getElementById('siteHeader')||document.querySelector('.site-header');
  const btn=document.getElementById('mobileMenuBtn')||document.querySelector('.mobile-menu-btn');
  const nav=document.getElementById('navLinks')||document.querySelector('.nav-links');
  const g=e=>{if(!e)return null;const c=getComputedStyle(e);return{display:c.display,pos:c.position,top:c.top,h:c.height,bg:c.backgroundColor,backdrop:c.backdropFilter,transform:c.transform,opacity:c.opacity,visibility:c.visibility,transition:c.transition,padding:c.padding,gap:c.gap};};
  const bar=document.querySelector('.hamburger-bar');const bc=bar?getComputedStyle(bar):null;
  return {header:g(h),btn:g(btn),nav:g(nav),bar:bc?{w:bc.width,h:bc.height,gap:getComputedStyle(bar.parentElement).gap,transition:bc.transition}:null};
});
// open menu and sample
await m.click('#mobileMenuBtn, .mobile-menu-btn').catch(()=>{});
const samples=[];
for(const t of [0,80,160,240,400,600]){
  if(t) await new Promise(r=>setTimeout(r,t-(samples.length?samples[samples.length-1].t:0)));
  samples.push({t,...await m.evaluate(()=>{const nav=document.getElementById('navLinks')||document.querySelector('.nav-links');const c=getComputedStyle(nav);
    return {cls:nav.className,tr:c.transform,op:c.opacity,vis:c.visibility};})});
}
out.mobileOpen=samples;
await m.screenshot({path:'/downloads/shots/ref/m-menu-open.png'});
await b.close();
console.log(JSON.stringify(out,null,1));
})();
