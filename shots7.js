const puppeteer = require("puppeteer-core");
const fs = require("fs");
const OUT = "/downloads/shots/v3";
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
  await sleep(2600);
  await p.screenshot({ path: `${OUT}/hero-desktop.png`, optimizeForSpeed: true });

  const to = async (sel, name) => {
    const y = await p.evaluate((s) => {
      const el = document.querySelector(s);
      return el ? Math.round(el.getBoundingClientRect().top + window.scrollY) : null;
    }, sel);
    if (y === null) return;
    await p.evaluate((yy) => window.scrollTo(0, yy - 60), y);
    await sleep(1000);
    await p.screenshot({ path: `${OUT}/${name}.png`, optimizeForSpeed: true });
  };
  await to("#about", "about-desktop");
  await to("#contact", "contact-desktop");

  log.measure = await p.evaluate(() => {
    const g = (sel, props) => {
      const el = document.querySelector(sel);
      if (!el) return null;
      const cs = getComputedStyle(el);
      const o = {};
      props.forEach((k) => (o[k] = cs[k]));
      return o;
    };
    return {
      aboutP: g(".about-copy p", ["fontSize", "lineHeight", "color"]),
      aboutTitle: g("#about .section-title", ["fontSize", "fontWeight"]),
      heroLead: g(".hero .lead", ["fontSize"]),
      statFirst: document.querySelector(".stat-value")?.textContent,
      role: document.querySelector(".portrait-meta span")?.textContent,
      tag: document.querySelector(".tag")?.textContent.trim(),
      desc: document.querySelector('meta[name="description"]')?.content.slice(0, 90),
      sections: [...document.querySelectorAll("section")].map((s) => s.id).filter(Boolean),
      docH: Math.round(document.body.scrollHeight),
      splashGone: !document.getElementById("splashScreen"),
    };
  });

  const m = await b.newPage();
  await m.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  await m.goto(`${B}/`, { waitUntil: "domcontentloaded" });
  await sleep(2600);
  await m.screenshot({ path: `${OUT}/hero-mobile.png`, optimizeForSpeed: true });
  const y = await m.evaluate(() => {
    const el = document.querySelector("#about");
    return Math.round(el.getBoundingClientRect().top + window.scrollY);
  });
  await m.evaluate((yy) => window.scrollTo(0, yy - 20), y);
  await sleep(1000);
  await m.screenshot({ path: `${OUT}/about-mobile.png`, optimizeForSpeed: true });

  console.log(JSON.stringify(log, null, 1));
  await b.close();
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
