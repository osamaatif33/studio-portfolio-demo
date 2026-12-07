const puppeteer = require("puppeteer-core");
const fs = require("fs");
(async () => {
  const b = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", headless: "new", args: ["--no-sandbox", "--disable-gpu", "--hide-scrollbars"] });
  const p = await b.newPage();
  await p.setViewport({ width: 1440, height: 900 });
  await p.goto("file:///tmp/origsite/index.html", { waitUntil: "networkidle2", timeout: 90000 });
  await p.evaluate(async () => {
    await new Promise((r) => { let y = 0; const t = setInterval(() => { window.scrollBy(0, 600); y += 600; if (y > document.body.scrollHeight + 600) { clearInterval(t); r(); } }, 80); });
    window.scrollTo(0, 0);
  });
  await new Promise((r) => setTimeout(r, 2000));
  await p.screenshot({ path: "/downloads/shots/orig-full-desktop.png", fullPage: true });

  const data = await p.evaluate(() => {
    const g = (sel) => {
      const el = document.querySelector(sel);
      if (!el) return null;
      const c = getComputedStyle(el);
      const r = el.getBoundingClientRect();
      return {
        fs: c.fontSize, fw: c.fontWeight, lh: c.lineHeight, ls: c.letterSpacing, ff: c.fontFamily.split(",")[0],
        color: c.color, bg: c.backgroundColor, pad: [c.paddingTop, c.paddingRight, c.paddingBottom, c.paddingLeft].join(" "),
        margin: c.marginBottom, radius: c.borderRadius, display: c.display, gap: c.gap,
        cols: c.gridTemplateColumns, w: Math.round(r.width), h: Math.round(r.height),
        text: (el.innerText || "").trim().replace(/\s+/g, " ").slice(0, 50),
      };
    };
    const sels = ["body", ".hero-section", ".hero-grid", ".hero-headline", ".hero-bio", ".hero-image-col", ".hero-portrait img",
      ".stats-row", ".stat-card", ".stat-number", ".stat-label", ".clients-crossed-section",
      ".services-section", ".section-tag", ".section-title", ".services-list", ".service-item", ".service-num", ".service-title",
      ".works-section", ".filter-controls", ".works-grid", ".project-card", ".card-inner", ".project-meta-top", ".card-engagement",
      ".contact-cta-section", ".contact-container", ".contact-tile", ".site-footer", ".footer-meta"];
    const out = {};
    sels.forEach((s) => (out[s] = g(s)));
    const secs = [];
    document.querySelectorAll("section, footer.site-footer, header.site-header").forEach((el) => {
      const r = el.getBoundingClientRect();
      const c = getComputedStyle(el);
      secs.push({ id: el.id || el.className.split(" ")[0], h: Math.round(r.height), padT: c.paddingTop, padB: c.paddingBottom, top: Math.round(r.top + window.scrollY), text: (el.innerText || "").trim().replace(/\s+/g, " ").slice(0, 45) });
    });
    const img = document.querySelector(".project-card img");
    const ir = img && img.getBoundingClientRect();
    return { out, secs, docH: document.body.scrollHeight, cardImg: ir ? { w: Math.round(ir.width), h: Math.round(ir.height), ratio: +(ir.width / ir.height).toFixed(2) } : null };
  });
  fs.writeFileSync("/tmp/orig-metrics.json", JSON.stringify(data, null, 1));
  console.log("docH", data.docH, "cardImg", JSON.stringify(data.cardImg));
  await b.close();
})();
