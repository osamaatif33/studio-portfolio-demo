const puppeteer = require("puppeteer-core");
const B = "https://osamaatif33.github.io/studio-portfolio-demo";
(async () => {
  const b = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", headless: "new", args: ["--no-sandbox", "--disable-gpu"] });
  const p = await b.newPage();
  await p.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  await p.goto(`${B}/`, { waitUntil: "networkidle0" });
  await new Promise(r => setTimeout(r, 1200));
  await p.click(".menu-btn");
  await new Promise(r => setTimeout(r, 600));
  const open = await p.evaluate(() => !!document.querySelector(".mobile-panel.open"));
  await p.screenshot({ path: "/downloads/shots/live/m-menu.png" });
  console.log("mobile menu open:", open);
  // filter test on desktop
  const d = await b.newPage();
  await d.setViewport({ width: 1440, height: 900 });
  await d.goto(`${B}/`, { waitUntil: "networkidle0" });
  await new Promise(r => setTimeout(r, 1200));
  const before = await d.evaluate(() => document.querySelectorAll(".work-card").length);
  const chips = await d.$$(".filters .chip");
  await chips[2].click();
  await new Promise(r => setTimeout(r, 500));
  const after = await d.evaluate(() => document.querySelectorAll(".work-card").length);
  console.log("cards all:", before, "after Logo filter:", after);
  // case page link check
  const c = await b.newPage();
  await c.goto(`${B}/work/kora-campaign-posters/`, { waitUntil: "networkidle0" });
  const title = await c.title();
  console.log("case title:", title);
  await b.close();
})();
