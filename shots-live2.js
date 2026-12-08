const puppeteer = require("puppeteer-core");
const OUT = "/downloads/shots/live3";
const B = "https://osamaatif33.github.io/studio-portfolio-demo";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
(async () => {
  const b = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", headless: "new",
    args: ["--no-sandbox", "--disable-gpu", "--hide-scrollbars"] });
  const p = await b.newPage();
  await p.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 });
  await p.goto(`${B}/`, { waitUntil: "domcontentloaded" });
  await sleep(2600);
  await p.evaluate(() => window.scrollTo(0, 210));
  await sleep(600);
  await p.screenshot({ path: `${OUT}/hero-connect.png`, optimizeForSpeed: true });
  const to = async (sel, name) => {
    const y = await p.evaluate((s) => Math.round(document.querySelector(s).getBoundingClientRect().top + window.scrollY), sel);
    await p.evaluate((yy) => window.scrollTo(0, yy - 60), y);
    await sleep(900);
    await p.screenshot({ path: `${OUT}/${name}.png`, optimizeForSpeed: true });
  };
  await to("#contact", "contact");
  await p.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await sleep(800);
  await p.screenshot({ path: `${OUT}/footer.png`, optimizeForSpeed: true });
  const links = await p.evaluate(() => [...document.querySelectorAll("a[href^='https://']")].map((a) => a.href));
  console.log(JSON.stringify([...new Set(links)]));

  const m = await b.newPage();
  await m.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  await m.goto(`${B}/`, { waitUntil: "domcontentloaded" });
  await sleep(2600);
  await m.evaluate(() => window.scrollTo(0, 300));
  await sleep(600);
  await m.screenshot({ path: `${OUT}/hero-connect-mobile.png`, optimizeForSpeed: true });
  const ov = await m.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  console.log("mobile horizontal overflow px:", ov);
  await b.close();
})().catch((e) => { console.error(e); process.exit(1); });
