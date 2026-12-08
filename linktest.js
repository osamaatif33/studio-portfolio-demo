const puppeteer = require("puppeteer-core");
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
  const p = await b.newPage();
  await p.setUserAgent(UA);
  await p.setViewport({ width: 1440, height: 900 });
  await p.goto(`${B}/`, { waitUntil: "networkidle2" });
  await sleep(2500);

  const groups = [
    ["hero CONNECT", ".connect-row a"],
    ["contact socials", ".socials a"],
    ["footer socials", ".footer-social a"],
  ];
  const report = [];
  for (const [name, sel] of groups) {
    await p.evaluate((s) => document.querySelector(s).scrollIntoView({ block: "center" }), sel);
    await sleep(700);
    const rows = await p.evaluate(
      (s, nm) =>
        [...document.querySelectorAll(s)].map((a) => {
          const r = a.getBoundingClientRect();
          const cx = Math.round(r.left + r.width / 2);
          const cy = Math.round(r.top + r.height / 2);
          const top = document.elementFromPoint(cx, cy);
          return {
            where: nm,
            text: a.textContent.trim().replace(/\s+/g, " ").slice(0, 14),
            href: a.getAttribute("href"),
            target: a.getAttribute("target"),
            pe: getComputedStyle(a).pointerEvents,
            clickable: !!top && (top === a || a.contains(top)),
            topEl: top ? top.tagName.toLowerCase() + (top.className ? "." + String(top.className).split(" ")[0] : "") : null,
          };
        }),
      sel,
      name
    );
    report.push(...rows);
  }
  console.log("HITTEST " + JSON.stringify(report));

  await p.evaluate(() => document.querySelector(".connect-row a").scrollIntoView({ block: "center" }));
  await sleep(500);
  const before = (await b.pages()).length;
  const targetPromise = new Promise((res) => b.once("targetcreated", (tg) => res(tg)));
  await p.click(".connect-row a");
  const t = await Promise.race([targetPromise, sleep(6000).then(() => null)]);
  await sleep(2000);
  let newTab = null;
  if (t) {
    const np = await t.page();
    if (np) {
      await sleep(1500);
      newTab = { url: np.url() };
      await np.close();
    }
  }
  console.log("CLICK_TEST " + JSON.stringify({ pagesBefore: before, newTab }));

  const m = await b.newPage();
  await m.setUserAgent(UA);
  await m.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  await m.goto(`${B}/`, { waitUntil: "networkidle2" });
  await sleep(2500);
  await m.evaluate(() => document.querySelector(".connect-row").scrollIntoView({ block: "center" }));
  await sleep(700);
  const mob = await m.evaluate(() =>
    [...document.querySelectorAll(".connect-row a")].map((a) => {
      const r = a.getBoundingClientRect();
      const top = document.elementFromPoint(
        Math.round(r.left + r.width / 2),
        Math.round(r.top + r.height / 2)
      );
      return {
        text: a.textContent.trim(),
        clickable: !!top && (top === a || a.contains(top)),
        topEl: top ? top.tagName.toLowerCase() : null,
      };
    })
  );
  console.log("MOBILE " + JSON.stringify(mob));
  await b.close();
})().catch((e) => {
  console.error("ERR", e.message);
  process.exit(1);
});
