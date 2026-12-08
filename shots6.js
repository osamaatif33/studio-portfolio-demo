const puppeteer = require("puppeteer-core");
const B = "http://127.0.0.1:4400/studio-portfolio-demo";
const OUT = "/downloads/shots/v2";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
(async () => {
  const b = await puppeteer.launch({
    executablePath: "/usr/bin/google-chrome",
    headless: "new",
    args: ["--no-sandbox", "--disable-gpu", "--hide-scrollbars"],
  });
  for (const [w, h, dpr, name] of [[390, 844, 2, "splash-reveal-mobile"], [360, 740, 2, "splash-reveal-360"]]) {
    const m = await b.newPage();
    await m.setViewport({ width: w, height: h, deviceScaleFactor: dpr, isMobile: true, hasTouch: true });
    await m.goto(`${B}/`, { waitUntil: "domcontentloaded" });
    await sleep(1150);
    await m.screenshot({ path: `${OUT}/${name}.png`, optimizeForSpeed: true, captureBeyondViewport: false });
    const r = await m.evaluate(() => {
      const w2 = document.querySelector(".splash-logo-wrap");
      const t = document.querySelector(".splash-text");
      const a = w2.getBoundingClientRect(), c = t.getBoundingClientRect();
      return { wrap: [Math.round(a.left), Math.round(a.right)], text: [Math.round(c.left), Math.round(c.right)], vw: innerWidth };
    });
    console.log(name, JSON.stringify(r));
    await m.close();
  }
  await b.close();
})();
