const puppeteer = require("puppeteer-core");
(async () => {
  const b = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", headless: "new", args: ["--no-sandbox", "--disable-gpu", "--hide-scrollbars"] });
  for (const v of [{ n: "desktop", w: 1440, h: 900, dpr: 1, mob: false }, { n: "mobile", w: 390, h: 844, dpr: 2, mob: true }]) {
    const p = await b.newPage();
    await p.setViewport({ width: v.w, height: v.h, deviceScaleFactor: v.dpr, isMobile: v.mob, hasTouch: v.mob });
    await p.goto("file:///tmp/origsite/index.html", { waitUntil: "networkidle2", timeout: 90000 });
    await p.evaluate(async () => {
      document.querySelectorAll("img").forEach((i) => (i.loading = "eager"));
      await new Promise((r) => { let y = 0; const t = setInterval(() => { window.scrollBy(0, 500); y += 500; if (y > document.body.scrollHeight + 500) { clearInterval(t); r(); } }, 70); });
      window.scrollTo(0, 0);
    });
    await new Promise((r) => setTimeout(r, 3000));
    const imgs = await p.evaluate(async () => {
      const all = [...document.images];
      await Promise.all(all.map((i) => (i.complete ? Promise.resolve() : new Promise((r) => { i.onload = i.onerror = r; }))));
      return { total: all.length, broken: all.filter((i) => !i.naturalWidth).length };
    });
    await new Promise((r) => setTimeout(r, 800));
    await p.screenshot({ path: `/downloads/shots/orig-${v.n}.png`, fullPage: true });
    console.log(v.n, JSON.stringify(imgs), await p.evaluate(() => document.body.scrollHeight));
    await p.close();
  }
  await b.close();
})();
