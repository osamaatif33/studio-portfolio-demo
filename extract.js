const puppeteer = require("puppeteer-core");
const fs = require("fs");

const SITES = [
  { name: "orig", url: "https://mennaabdelkhalek.com/", sel: 'a[href*="cinera-studio-identity"]' },
  { name: "ours", url: "https://osamaatif33.github.io/studio-portfolio-demo/", sel: ".work-card" },
];

(async () => {
  const b = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", headless: "new", args: ["--no-sandbox", "--disable-gpu", "--hide-scrollbars"] });
  for (const s of SITES) {
    const p = await b.newPage();
    await p.setViewport({ width: 1440, height: 900 });
    await p.goto(s.url, { waitUntil: "networkidle0", timeout: 60000 });
    await p.evaluate(async () => {
      await new Promise((r) => {
        let y = 0;
        const t = setInterval(() => {
          window.scrollBy(0, 600);
          y += 600;
          if (y > document.body.scrollHeight + 600) { clearInterval(t); r(); }
        }, 90);
      });
      window.scrollTo(0, 0);
    });
    await new Promise((r) => setTimeout(r, 1500));
    await p.screenshot({ path: `/downloads/shots/${s.name}-full-desktop.png`, fullPage: true });

    const data = await p.evaluate((sel) => {
      const cs = (el, props) => {
        if (!el) return null;
        const c = getComputedStyle(el);
        const o = {};
        props.forEach((k) => (o[k] = c[k]));
        return o;
      };
      const info = (el) => {
        if (!el) return null;
        const r = el.getBoundingClientRect();
        return { tag: el.tagName, cls: (el.className || "").toString().slice(0, 70), w: Math.round(r.width), h: Math.round(r.height), top: Math.round(r.top + window.scrollY), text: (el.innerText || "").trim().slice(0, 60).replace(/\s+/g, " ") };
      };
      const h1 = document.querySelector("h1");
      const h2 = document.querySelector("h2");
      const h3 = document.querySelector("h3");
      const card = document.querySelector(sel);
      const cardImg = card && (card.querySelector("img") || card);
      const grid = card && card.parentElement;
      // section outline
      const outline = [];
      const seen = new Set();
      document.querySelectorAll("section, main > div, main > section, .elementor-section, [data-element_type='section']").forEach((el) => {
        if (seen.has(el)) return;
        seen.add(el);
        const i = info(el);
        if (i && i.h > 120) outline.push(i);
      });
      const bodyCS = getComputedStyle(document.body);
      const imgRatio = cardImg && cardImg.getBoundingClientRect ? (() => {
        const r = cardImg.getBoundingClientRect();
        return { w: Math.round(r.width), h: Math.round(r.height), ratio: +(r.width / r.height).toFixed(3) };
      })() : null;
      return {
        body: { bg: bodyCS.backgroundColor, ff: bodyCS.fontFamily, fs: bodyCS.fontSize, color: bodyCS.color },
        h1: { ...cs(h1, ["fontSize", "fontWeight", "lineHeight", "letterSpacing", "fontFamily", "color"]), text: h1 && h1.innerText.slice(0, 60) },
        h2: { ...cs(h2, ["fontSize", "fontWeight", "lineHeight", "letterSpacing"]), text: h2 && h2.innerText.slice(0, 60) },
        h3: { ...cs(h3, ["fontSize", "fontWeight", "lineHeight", "letterSpacing"]), text: h3 && h3.innerText.slice(0, 60) },
        card: card ? { ...cs(card, ["borderRadius", "backgroundColor", "overflow", "padding"]), rect: info(card) } : null,
        cardImg,
        img: imgRatio,
        imgCS: cardImg ? cs(cardImg, ["borderRadius", "objectFit"]) : null,
        grid: grid ? { ...cs(grid, ["display", "gridTemplateColumns", "gap", "rowGap", "columnGap"]) } : null,
        outline: outline.slice(0, 14),
        navHeight: (() => { const n = document.querySelector("header, nav"); const r = n && n.getBoundingClientRect(); return r ? Math.round(r.height) : null; })(),
        docHeight: document.body.scrollHeight,
      };
    }, s.sel);
    fs.writeFileSync(`/tmp/${s.name}.json`, JSON.stringify(data, null, 1));
    console.log(s.name, "docHeight", data.docHeight);
    await p.close();

    // mobile full page
    const m = await b.newPage();
    await m.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
    await m.goto(s.url, { waitUntil: "networkidle0", timeout: 60000 });
    await m.evaluate(async () => {
      await new Promise((r) => {
        let y = 0;
        const t = setInterval(() => { window.scrollBy(0, 500); y += 500; if (y > document.body.scrollHeight + 500) { clearInterval(t); r(); } }, 80);
      });
      window.scrollTo(0, 0);
    });
    await new Promise((r) => setTimeout(r, 1500));
    await m.screenshot({ path: `/downloads/shots/${s.name}-full-mobile.png`, fullPage: true });
    console.log(s.name, "mobile h", await m.evaluate(() => document.body.scrollHeight));
    await m.close();
  }
  await b.close();
})();
