const puppeteer = require("puppeteer-core");
const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";
(async () => {
  const b = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", headless: "new", args: ["--no-sandbox", "--disable-gpu", "--hide-scrollbars", "--disable-blink-features=AutomationControlled", "--lang=en-US"] });
  for (const v of [{ n: "desktop", w: 1440, h: 900, dpr: 1, mob: false }, { n: "mobile", w: 390, h: 844, dpr: 2, mob: true }]) {
    const p = await b.newPage();
    await p.setUserAgent(UA);
    await p.setExtraHTTPHeaders({ "accept-language": "en-US,en;q=0.9" });
    await p.evaluateOnNewDocument(() => { Object.defineProperty(navigator, "webdriver", { get: () => undefined }); });
    await p.setViewport({ width: v.w, height: v.h, deviceScaleFactor: v.dpr, isMobile: v.mob, hasTouch: v.mob });
    await p.goto("https://mennaabdelkhalek.com/", { waitUntil: "networkidle2", timeout: 90000 });
    await new Promise((r) => setTimeout(r, 2500));
    await p.evaluate(async () => {
      document.querySelectorAll("img").forEach((i) => (i.loading = "eager"));
      await new Promise((r) => { let y = 0; const t = setInterval(() => { window.scrollBy(0, 450); y += 450; if (y > document.body.scrollHeight + 900) { clearInterval(t); r(); } }, 90); });
      window.scrollTo(0, 0);
    });
    await new Promise((r) => setTimeout(r, 3000));
    const info = await p.evaluate(async () => {
      const all = [...document.images];
      await Promise.all(all.map((i) => (i.complete ? Promise.resolve() : new Promise((r) => { i.onload = i.onerror = r; }))));
      return { h: document.body.scrollHeight, imgs: all.length, broken: all.filter((i) => !i.naturalWidth).length, title: document.title.slice(0, 40) };
    });
    await new Promise((r) => setTimeout(r, 1200));
    await p.screenshot({ path: `/downloads/shots/menna-${v.n}.png`, fullPage: true });
    console.log(v.n, JSON.stringify(info));
    await p.close();
  }
  await b.close();
})();
