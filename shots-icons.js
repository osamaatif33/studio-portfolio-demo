const puppeteer = require("puppeteer-core");
const fs = require("fs");
const OUT = process.env.OUT || "/downloads/shots/icons";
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
  await p.setViewport({ width: 1440, height: 900 });
  await p.goto(`${B}/`, { waitUntil: "networkidle2" });
  await sleep(2600);
  const cy = await p.evaluate(() => Math.round(document.querySelector(".connect-row").getBoundingClientRect().top + window.scrollY));
  await p.evaluate((yy) => window.scrollTo(0, yy - 300), cy);
  await sleep(800);
  await shot(p, "hero-connect");
  const info = await p.evaluate(() => {
    const a = document.querySelector(".connect-row a");
    const svg = a.querySelector("svg");
    const r = svg.getBoundingClientRect();
    return {
      pillH: Math.round(a.getBoundingClientRect().height),
      iconW: Math.round(r.width),
      iconH: Math.round(r.height),
      color: getComputedStyle(svg).color,
      count: document.querySelectorAll(".connect-row svg").length,
    };
  });
  console.log("hero", JSON.stringify(info));

  const y = await p.evaluate(() => Math.round(document.querySelector("#contact").getBoundingClientRect().top + window.scrollY));
  await p.evaluate((yy) => window.scrollTo(0, yy - 60), y);
  await sleep(1000);
  await shot(p, "contact");
  await p.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await sleep(900);
  await shot(p, "footer");

  const m = await b.newPage();
  await m.setUserAgent(UA);
  await m.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  await m.goto(`${B}/`, { waitUntil: "networkidle2" });
  await sleep(2600);
  const my = await m.evaluate(() => Math.round(document.querySelector("#contact").getBoundingClientRect().top + window.scrollY));
  await m.evaluate((yy) => window.scrollTo(0, yy - 20), my);
  await sleep(1000);
  await shot(m, "contact-mobile");
  const mInfo = await m.evaluate(() => {
    const as = [...document.querySelectorAll(".socials a")];
    return {
      heights: as.map((a) => Math.round(a.getBoundingClientRect().height)),
      widths: as.map((a) => Math.round(a.getBoundingClientRect().width)),
      rows: new Set(as.map((a) => Math.round(a.getBoundingClientRect().top))).size,
      labelHidden: getComputedStyle(as[0].querySelector("span")).display,
    };
  });
  console.log("mobile", JSON.stringify(mInfo));
  await m.evaluate(() => window.scrollTo(0, 260));
  await sleep(600);
  await shot(m, "hero-mobile");
  await b.close();
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
