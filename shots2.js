const puppeteer = require("puppeteer-core");
const B = "https://osamaatif33.github.io/studio-portfolio-demo";
(async () => {
  const b = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", headless: "new", args: ["--no-sandbox", "--disable-gpu", "--hide-scrollbars"] });
  const p = await b.newPage();
  await p.setViewport({ width: 1440, height: 900 });
  await p.goto(`${B}/work/atlas-studio-identity/`, { waitUntil: "networkidle0" });
  await new Promise(r => setTimeout(r, 1200));
  await p.click(".gallery button");
  await new Promise(r => setTimeout(r, 900));
  const navCheck = await p.evaluate(() => {
    const el = document.elementFromPoint(720, 42);
    return el ? (el.className || el.tagName) : null;
  });
  await p.screenshot({ path: "/downloads/shots/live/lightbox2.png" });
  console.log("top element at nav:", navCheck);
  await p.keyboard.press("Escape");

  const h = await b.newPage();
  await h.setViewport({ width: 1440, height: 900 });
  await h.goto(`${B}/`, { waitUntil: "networkidle0" });
  await new Promise(r => setTimeout(r, 1200));
  await h.evaluate(() => {
    const el = document.querySelector("#clients");
    window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 20);
  });
  await new Promise(r => setTimeout(r, 1500));
  await h.screenshot({ path: "/downloads/shots/live/marquee.png" });

  const m = await b.newPage();
  await m.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  await m.goto(`${B}/`, { waitUntil: "networkidle0" });
  await new Promise(r => setTimeout(r, 1200));
  await m.evaluate(() => {
    const el = document.querySelector("#clients");
    window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 10);
  });
  await new Promise(r => setTimeout(r, 1500));
  await m.screenshot({ path: "/downloads/shots/live/marquee-mobile.png" });
  await b.close();
  console.log("done");
})();
