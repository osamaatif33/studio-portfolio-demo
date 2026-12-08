const puppeteer = require("puppeteer-core");
const fs = require("fs");
const OUT = "/downloads/shots/live4";
fs.mkdirSync(OUT, { recursive: true });
const B = "https://osamaatif33.github.io/studio-portfolio-demo";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36";

(async () => {
  const b = await puppeteer.launch({
    executablePath: "/usr/bin/google-chrome",
    headless: "new",
    args: ["--no-sandbox", "--disable-gpu", "--hide-scrollbars"],
  });
  const shot = (p, n) => p.screenshot({ path: `${OUT}/${n}.png`, optimizeForSpeed: true });

  const p = await b.newPage();
  await p.setUserAgent(UA);
  await p.setViewport({ width: 1440, height: 900 });
  await p.goto(`${B}/?v=9`, { waitUntil: "networkidle2" });
  await sleep(2600);
  await p.evaluate(() => window.scrollTo(0, 300));
  await sleep(700);
  await shot(p, "hero");
  const y = await p.evaluate(() => Math.round(document.querySelector("#contact").getBoundingClientRect().top + window.scrollY));
  await p.evaluate((yy) => window.scrollTo(0, yy - 60), y);
  await sleep(1000);
  await shot(p, "contact");
  await p.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await sleep(900);
  await shot(p, "footer");

  const m = await b.newPage();
  await m.setUserAgent(UA);
  await m.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  await m.goto(`${B}/?v=9`, { waitUntil: "networkidle2" });
  await sleep(2600);
  const my = await m.evaluate(() => Math.round(document.querySelector("#contact").getBoundingClientRect().top + window.scrollY));
  await m.evaluate((yy) => window.scrollTo(0, yy - 20), my);
  await sleep(1000);
  await shot(m, "contact-mobile");
  const sizes = await m.evaluate(() =>
    [...document.querySelectorAll(".socials a")].map((a) => Math.round(a.getBoundingClientRect().height))
  );
  console.log("mobile social tap heights", JSON.stringify(sizes));
  await b.close();
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
