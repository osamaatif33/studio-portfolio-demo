const puppeteer = require("puppeteer-core");
const fs = require("fs");
const OUT = process.env.OUT || "/downloads/shots/bio3";
const B = process.env.BASE || "https://osamaatif33.github.io/studio-portfolio-demo";
fs.mkdirSync(OUT, { recursive: true });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36";

(async () => {
  const b = await puppeteer.launch({
    executablePath: "/usr/bin/google-chrome",
    headless: "new",
    args: ["--no-sandbox", "--disable-gpu", "--hide-scrollbars"],
  });
  const p = await b.newPage();
  await p.setUserAgent(UA);
  await p.setViewport({ width: 1440, height: 1100 });
  await p.goto(`${B}/`, { waitUntil: "networkidle2" });
  await sleep(2600);
  await p.screenshot({ path: `${OUT}/desk-hero.png`, optimizeForSpeed: true });
  const ay = await p.evaluate(() => Math.round(document.querySelector("#about").getBoundingClientRect().top + scrollY));
  await p.evaluate((y) => window.scrollTo(0, y - 50), ay);
  await sleep(900);
  await p.screenshot({ path: `${OUT}/desk-about.png`, optimizeForSpeed: true });
  const geo = await p.evaluate(() => {
    const g = (s) => {
      const el = document.querySelector(s);
      if (!el) return null;
      const r = el.getBoundingClientRect();
      return { top: Math.round(r.top + scrollY), h: Math.round(r.height) };
    };
    return { portrait: g(".portrait-wrap"), text: g(".hero-text"), connect: g(".hero-connect"), about: g("#about"), docH: Math.round(document.body.scrollHeight) };
  });
  console.log("desktop", JSON.stringify(geo));

  const m = await b.newPage();
  await m.setUserAgent(UA);
  await m.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  await m.goto(`${B}/`, { waitUntil: "networkidle2" });
  await sleep(2600);
  await m.screenshot({ path: `${OUT}/m-top.png`, optimizeForSpeed: true });
  await m.evaluate(() => window.scrollTo(0, 900));
  await sleep(800);
  await m.screenshot({ path: `${OUT}/m-mid.png`, optimizeForSpeed: true });
  const my = await m.evaluate(() => Math.round(document.querySelector("#about").getBoundingClientRect().top + scrollY));
  await m.evaluate((y) => window.scrollTo(0, y - 20), my);
  await sleep(900);
  await m.screenshot({ path: `${OUT}/m-about.png`, optimizeForSpeed: true });
  console.log("mobile overflow", await m.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth));
  await b.close();
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
