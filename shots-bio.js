const puppeteer = require("puppeteer-core");
const fs = require("fs");
const OUT = process.env.OUT || "/downloads/shots/bio2";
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
  const m = await b.newPage();
  await m.setUserAgent(UA);
  await m.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  await m.goto(`${B}/`, { waitUntil: "networkidle2" });
  await sleep(2600);
  for (const y of [820, 1560]) {
    await m.evaluate((yy) => window.scrollTo(0, yy), y);
    await sleep(800);
    await m.screenshot({ path: `${OUT}/m-${y}.png`, optimizeForSpeed: true });
  }
  const geo = await m.evaluate(() => {
    const g = (s) => {
      const el = document.querySelector(s);
      if (!el) return null;
      const r = el.getBoundingClientRect();
      return { top: Math.round(r.top + scrollY), h: Math.round(r.height) };
    };
    const cols = getComputedStyle(document.querySelector(".stats")).gridTemplateColumns;
    return { lead: g(".hero .lead"), stats: g(".stats"), connect: g(".hero-connect"), cols, docH: Math.round(document.body.scrollHeight) };
  });
  console.log(JSON.stringify(geo));

  const p = await b.newPage();
  await p.setUserAgent(UA);
  await p.setViewport({ width: 1440, height: 1000 });
  await p.goto(`${B}/`, { waitUntil: "networkidle2" });
  await sleep(2600);
  await p.screenshot({ path: `${OUT}/desk-hero.png`, optimizeForSpeed: true });
  await b.close();
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
