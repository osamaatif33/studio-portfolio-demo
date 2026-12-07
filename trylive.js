const puppeteer = require("puppeteer-core");
(async () => {
  const b = await puppeteer.launch({
    executablePath: "/usr/bin/google-chrome",
    headless: "new",
    args: ["--no-sandbox", "--disable-gpu", "--hide-scrollbars", "--disable-blink-features=AutomationControlled", "--lang=en-US"],
  });
  const p = await b.newPage();
  await p.setUserAgent("Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36");
  await p.setExtraHTTPHeaders({ "accept-language": "en-US,en;q=0.9" });
  await p.evaluateOnNewDocument(() => { Object.defineProperty(navigator, "webdriver", { get: () => undefined }); });
  await p.setViewport({ width: 1440, height: 900 });
  await p.goto("https://mennaabdelkhalek.com/", { waitUntil: "domcontentloaded", timeout: 60000 });
  for (let i = 0; i < 6; i++) {
    await new Promise((r) => setTimeout(r, 3000));
    const t = await p.title();
    const h1 = await p.evaluate(() => (document.querySelector("h1") || {}).innerText || "");
    console.log(i, JSON.stringify(t), "|", JSON.stringify(h1.slice(0, 50)));
    if (h1.includes("Building")) break;
  }
  await b.close();
})();
