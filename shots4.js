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

  const p = await b.newPage();
  await p.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 });
  await p.goto(`${B}/`, { waitUntil: "domcontentloaded" });
  await sleep(330);
  await p.screenshot({ path: `${OUT}/splash-pop.png` });
  await sleep(880);
  await p.screenshot({ path: `${OUT}/splash-reveal.png` });
  await sleep(700);
  await p.screenshot({ path: `${OUT}/splash-exit.png` });
  log.rects = await p.evaluate(() => {
    const w = document.querySelector(".splash-logo-wrap");
    const t = document.querySelector(".splash-text");
    if (!w || !t) return "gone";
    const a = w.getBoundingClientRect(), c = t.getBoundingClientRect();
    return {
      wrapW: Math.round(a.width),
      textW: Math.round(c.width),
      overflow: Math.round(c.right - (a.right - 8)),
      lines: Math.round(c.height),
    };
  });

  const m = await b.newPage();
  await m.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  await m.goto(`${B}/`, { waitUntil: "domcontentloaded" });
  await sleep(1200);
  await m.screenshot({ path: `${OUT}/splash-reveal-mobile.png` });

  console.log(JSON.stringify(log));
  await b.close();
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
