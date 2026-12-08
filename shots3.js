const puppeteer = require("puppeteer-core");
const fs = require("fs");
const OUT = "/downloads/shots/v2";
fs.mkdirSync(OUT, { recursive: true });
const B = "http://127.0.0.1:4400/studio-portfolio-demo";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

(async () => {
  const b = await puppeteer.launch({
    executablePath: "/usr/bin/google-chrome",
    headless: "new",
    args: ["--no-sandbox", "--disable-gpu", "--hide-scrollbars"],
  });
  const log = {};

  // ---------- desktop ----------
  const p = await b.newPage();
  await p.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 });
  const t0 = Date.now();
  await p.goto(`${B}/`, { waitUntil: "domcontentloaded" });
  await sleep(1200);
  await p.screenshot({ path: `${OUT}/splash-reveal.png` });
  log.splashRevealAt = Date.now() - t0;
  await sleep(620);
  await p.screenshot({ path: `${OUT}/splash-exit.png` });
  log.splashExitAt = Date.now() - t0;
  await sleep(1400);
  log.splashGone = await p.evaluate(() => !document.getElementById("splashScreen"));
  await p.screenshot({ path: `${OUT}/hero-desktop.png` });

  // repeat visit in same tab: reload, splash must not paint
  await p.reload({ waitUntil: "domcontentloaded" });
  await sleep(250);
  log.repeatVisitHidden = await p.evaluate(() => {
    const el = document.getElementById("splashScreen");
    if (!el) return "removed";
    const cs = getComputedStyle(el);
    return cs.display === "none" ? "display:none" : "VISIBLE";
  });

  // gold / logo measurements
  log.measure = await p.evaluate(() => {
    const g = (sel, props) => {
      const el = document.querySelector(sel);
      if (!el) return null;
      const cs = getComputedStyle(el);
      const r = el.getBoundingClientRect();
      const o = { w: Math.round(r.width), h: Math.round(r.height) };
      props.forEach((p) => (o[p] = cs[p]));
      return o;
    };
    return {
      brandLogo: g(".brand-logo", ["height"]),
      brandName: g(".brand-name", ["color", "fontSize"]),
      heroAccent: g(".display .accent", ["color"]),
      sectionAccent: g(".section-title .accent", ["color"]),
      statValue: g(".stat-value", ["color", "fontSize"]),
      activeChip: g(".chip.on", ["backgroundColor", "color"]),
      ghostBtn: g(".btn-ghost", ["borderTopColor", "backgroundColor"]),
      portraitFrame: g(".portrait-frame", ["borderTopColor"]),
      h1: g(".display", ["fontSize", "fontWeight", "lineHeight"]),
      docH: Math.round(document.body.scrollHeight),
    };
  });

  // sections for gold review
  const shotSection = async (sel, name, pad = 0) => {
    const box = await p.evaluate((s) => {
      const el = document.querySelector(s);
      if (!el) return null;
      const r = el.getBoundingClientRect();
      return { y: Math.round(r.top + window.scrollY), h: Math.round(r.height) };
    }, sel);
    if (!box) return;
    await p.evaluate((y) => window.scrollTo(0, y - 40), box.y);
    await sleep(900);
    await p.screenshot({ path: `${OUT}/${name}.png` });
  };
  await shotSection("#services", "services-desktop");
  await shotSection("#work", "works-desktop");
  await shotSection("#contact", "contact-desktop");
  await p.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await sleep(900);
  await p.screenshot({ path: `${OUT}/footer-desktop.png` });

  // ---------- mobile ----------
  const m = await b.newPage();
  await m.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  await m.goto(`${B}/`, { waitUntil: "domcontentloaded" });
  await sleep(1200);
  await m.screenshot({ path: `${OUT}/splash-reveal-mobile.png` });
  await sleep(1900);
  log.splashGoneMobile = await m.evaluate(() => !document.getElementById("splashScreen"));
  await m.screenshot({ path: `${OUT}/hero-mobile.png` });

  console.log(JSON.stringify(log, null, 2));
  await b.close();
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
