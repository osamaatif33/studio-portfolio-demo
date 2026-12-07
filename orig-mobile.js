const puppeteer = require("puppeteer-core");
(async () => {
  const b = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", headless: "new", args: ["--no-sandbox", "--disable-gpu", "--hide-scrollbars"] });
  const p = await b.newPage();
  await p.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  await p.goto("file:///tmp/origsite/index.html", { waitUntil: "networkidle2", timeout: 90000 });
  await p.evaluate(async () => {
    await new Promise((r) => { let y = 0; const t = setInterval(() => { window.scrollBy(0, 500); y += 500; if (y > document.body.scrollHeight + 500) { clearInterval(t); r(); } }, 70); });
    window.scrollTo(0, 0);
  });
  await new Promise((r) => setTimeout(r, 2500));
  await p.screenshot({ path: "/downloads/shots/orig-full-mobile.png", fullPage: true });
  const h = await p.evaluate(() => document.body.scrollHeight);
  console.log("mobile height", h);
  await b.close();
})();
