const puppeteer = require("puppeteer-core");
const fs = require("fs");
const OUT = "/downloads/shots/live2";
const B = "https://osamaatif33.github.io/studio-portfolio-demo";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
(async () => {
  const b = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", headless: "new",
    args: ["--no-sandbox", "--disable-gpu", "--hide-scrollbars"] });
  const shot = (p, n) => p.screenshot({ path: `${OUT}/${n}.png`, optimizeForSpeed: true, captureBeyondViewport: false });
  const state = (p) => p.evaluate(() => { const s = document.getElementById("splashScreen");
    if (!s) return { gone: true }; const m = new DOMMatrixReadOnly(getComputedStyle(s).transform);
    return { ty: Math.round(m.m42), h: s.getBoundingClientRect().height }; });

  const p = await b.newPage();
  await p.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 });
  await p.goto(`${B}/`, { waitUntil: "domcontentloaded" });
  const t0 = Date.now();
  await sleep(1000);
  await shot(p, "splash-reveal");
  console.log("reveal", JSON.stringify(await state(p)), Date.now() - t0);
  const fr = [];
  for (let i = 0; i < 13; i++) { const st = await state(p); const at = Date.now() - t0;
    await shot(p, `exit-${i}`); fr.push({ i, at, ...st }); await sleep(35); }
  console.log(JSON.stringify(fr));
  await sleep(1200);
  await shot(p, "hero-desktop");
  const y = await p.evaluate(() => Math.round(document.querySelector("#about").getBoundingClientRect().top + window.scrollY));
  await p.evaluate((yy) => window.scrollTo(0, yy - 60), y); await sleep(900);
  await shot(p, "about-desktop");
  await p.evaluate(() => window.scrollTo(0, document.body.scrollHeight)); await sleep(800);
  await shot(p, "footer-desktop");

  const m = await b.newPage();
  await m.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  await m.goto(`${B}/`, { waitUntil: "domcontentloaded" });
  await sleep(1050);
  await shot(m, "splash-mobile");
  await sleep(1800);
  await shot(m, "hero-mobile");
  await b.close();
})().catch((e) => { console.error(e); process.exit(1); });
