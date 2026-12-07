const puppeteer = require("puppeteer-core");
const fs = require("fs");
(async () => {
  const b = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", headless: "new", args: ["--no-sandbox", "--disable-gpu", "--hide-scrollbars"] });
  const p = await b.newPage();
  await p.setViewport({ width: 1440, height: 900 });
  await p.goto("https://osamaatif33.github.io/studio-portfolio-demo/", { waitUntil: "networkidle0", timeout: 60000 });
  await new Promise((r) => setTimeout(r, 1200));
  const d = await p.evaluate(() => {
    const g = (sel) => {
      const el = document.querySelector(sel);
      if (!el) return null;
      const c = getComputedStyle(el);
      const r = el.getBoundingClientRect();
      return { fs: c.fontSize, fw: c.fontWeight, lh: c.lineHeight, ls: c.letterSpacing, pad: c.paddingTop + " " + c.paddingBottom, radius: c.borderRadius, cols: c.gridTemplateColumns, gap: c.gap, w: Math.round(r.width), h: Math.round(r.height) };
    };
    const secs = [];
    document.querySelectorAll("section, .contact, footer").forEach((el) => {
      const r = el.getBoundingClientRect();
      const c = getComputedStyle(el);
      secs.push({ id: el.id || el.className.split(" ")[0], h: Math.round(r.height), padT: c.paddingTop, padB: c.paddingBottom });
    });
    const img = document.querySelector(".work-media img");
    const ir = img.getBoundingClientRect();
    return {
      body: g("body"), h1: g(".display"), h2: g(".section-title"), h3: g(".work-title"),
      hero: g(".hero"), stats: g(".stats"), statValue: g(".stat-value"), service: g(".service-card"), serviceTitle: g(".service-card h3"),
      works: g(".works-grid"), card: g(".work-card"), media: g(".work-media"), contact: g(".contact-title"), secs,
      imgRatio: +(ir.width / ir.height).toFixed(2), docH: document.body.scrollHeight,
    };
  });
  fs.writeFileSync("/tmp/ours-metrics.json", JSON.stringify(d, null, 1));
  console.log(JSON.stringify({ h1: d.h1, h2: d.h2, body: d.body, works: d.works, card: d.card, media: d.media, imgRatio: d.imgRatio, docH: d.docH, secs: d.secs }, null, 1));
  await b.close();
})();
