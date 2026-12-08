const puppeteer = require("puppeteer-core");
const fs = require("fs");
const OUT = process.env.OUT || "/downloads/shots/hero2";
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
  const shot = (p, n) => p.screenshot({ path: `${OUT}/${n}.png`, optimizeForSpeed: true });

  const p = await b.newPage();
  await p.setUserAgent(UA);
  await p.setViewport({ width: 1440, height: 980 });
  await p.goto(`${B}/`, { waitUntil: "networkidle2" });
  await sleep(2600);
  await shot(p, "hero");
  const m = await p.evaluate(() => {
    const q = (s) => {
      const el = document.querySelector(s);
      if (!el) return null;
      const r = el.getBoundingClientRect();
      return { top: Math.round(r.top + scrollY), bottom: Math.round(r.bottom + scrollY), h: Math.round(r.height) };
    };
    return {
      portrait: q(".portrait-wrap"),
      text: q(".hero-text"),
      connect: q(".hero-connect"),
      services: [...document.querySelectorAll(".service-num")].map((n) => n.textContent),
      serviceTitles: [...document.querySelectorAll(".service-body h3")].map((n) => n.textContent),
    };
  });
  console.log(JSON.stringify(m));

  const sy = await p.evaluate(() => Math.round(document.querySelector("#services").getBoundingClientRect().top + scrollY));
  await p.evaluate((y) => window.scrollTo(0, y - 40), sy);
  await sleep(900);
  await shot(p, "services");

  const mo = await b.newPage();
  await mo.setUserAgent(UA);
  await mo.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  await mo.goto(`${B}/`, { waitUntil: "networkidle2" });
  await sleep(2600);
  await shot(mo, "hero-mobile");
  const my = await mo.evaluate(() => Math.round(document.querySelector("#services").getBoundingClientRect().top + scrollY));
  await mo.evaluate((y) => window.scrollTo(0, y - 20), my);
  await sleep(900);
  await shot(mo, "services-mobile");
  const ov = await mo.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  console.log("overflow", ov);
  await b.close();
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
