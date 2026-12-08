const puppeteer = require("puppeteer-core");
const fs = require("fs");
const OUT = "/downloads/shots/v2";
fs.mkdirSync(OUT, { recursive: true });
const B = "http://127.0.0.1:4400/studio-portfolio-demo";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

(async () => {
  const b = await puppeteer.launch({
    executablePath: "/usr/bin/google-chrome",
    headless: "new",
    args: ["--no-sandbox", "--disable-gpu", "--hide-scrollbars"],
  });
  const p = await b.newPage();
  await p.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 });
  await p.goto(`${B}/`, { waitUntil: "domcontentloaded" });

  const shot = (name) =>
    p.screenshot({ path: `${OUT}/${name}.png`, optimizeForSpeed: true, captureBeyondViewport: false });
  const state = () =>
    p.evaluate(() => {
      const s = document.getElementById("splashScreen");
      if (!s) return { gone: true };
      const m = new DOMMatrixReadOnly(getComputedStyle(s).transform);
      return { ty: Math.round(m.m42), h: s.getBoundingClientRect().height };
    });

  const t0 = Date.now();
  await sleep(300);
  await shot("splash-pop");
  console.log("pop", JSON.stringify(await state()), Date.now() - t0);

  await sleep(700);
  await shot("splash-reveal");
  console.log("reveal", JSON.stringify(await state()), Date.now() - t0);

  const frames = [];
  for (let i = 0; i < 8; i++) {
    const st = await state();
    const at = Date.now() - t0;
    await shot(`exit-frame-${i}`);
    frames.push({ i, at, ...st });
    await sleep(60);
  }
  console.log(JSON.stringify(frames, null, 1));
  await b.close();
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
