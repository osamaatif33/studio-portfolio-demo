const puppeteer = require("puppeteer-core");
const fs = require("fs");
const OUT = "/downloads/shots/live";
fs.mkdirSync(OUT, { recursive: true });
const B = "https://osamaatif33.github.io/studio-portfolio-demo";

const jobs = [
  { url: `${B}/`, name: "home-desktop", w: 1440, h: 900, dpr: 1, full: true },
  { url: `${B}/work/atlas-studio-identity/`, name: "case-desktop", w: 1440, h: 900, dpr: 1, full: true },
  { url: `${B}/`, name: "home-mobile", w: 390, h: 844, dpr: 2, full: true },
  { url: `${B}/work/atlas-studio-identity/`, name: "case-mobile", w: 390, h: 844, dpr: 2, full: true },
  { url: `${B}/`, name: "m-hero", w: 390, h: 844, dpr: 2, full: false },
  { url: `${B}/`, name: "m-services", w: 390, h: 844, dpr: 2, full: false, sel: "#services" },
  { url: `${B}/`, name: "m-work", w: 390, h: 844, dpr: 2, full: false, sel: "#work" },
  { url: `${B}/`, name: "m-contact", w: 390, h: 844, dpr: 2, full: false, sel: "#contact" },
];

async function warm(page) {
  await new Promise((r) => setTimeout(r, 1500));
  await page.evaluate(async () => {
    const step = 400;
    const max = document.body.scrollHeight;
    for (let y = 0; y < max + 800; y += step) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 110));
    }
  });
  await new Promise((r) => setTimeout(r, 900));
  await page.evaluate(() => {
    document.querySelectorAll('img[loading="lazy"]').forEach((i) => (i.loading = "eager"));
  });
  await new Promise((r) => setTimeout(r, 800));
}

(async () => {
  const browser = await puppeteer.launch({
    executablePath: "/usr/bin/google-chrome",
    headless: "new",
    args: ["--no-sandbox", "--disable-gpu", "--hide-scrollbars"],
  });
  for (const j of jobs) {
    const page = await browser.newPage();
    await page.setViewport({ width: j.w, height: j.h, deviceScaleFactor: j.dpr, isMobile: j.w < 500, hasTouch: j.w < 500 });
    await page.goto(j.url, { waitUntil: "networkidle0", timeout: 60000 });
    await warm(page);
    if (j.sel) {
      await page.evaluate((sel) => {
        const el = document.querySelector(sel);
        window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 40);
      }, j.sel);
    } else {
      await page.evaluate(() => window.scrollTo(0, 0));
    }
    await new Promise((r) => setTimeout(r, 1400));
    await page.screenshot({ path: `${OUT}/${j.name}.png`, fullPage: j.full });
    console.log(j.name, "ok");
    await page.close();
  }
  await browser.close();
})();
