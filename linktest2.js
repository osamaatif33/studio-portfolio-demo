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
  await sleep(2000);

  // scroll to contact section by offset
  const y = await p.evaluate(() => {
    const s = document.querySelector("#contact");
    return Math.round(s.getBoundingClientRect().top + window.scrollY);
  });
  await p.evaluate((yy) => window.scrollTo(0, yy - 40), y);
  await sleep(1200);

  const info = await p.evaluate(() => {
    const out = { scrollY: Math.round(window.scrollY), innerH: innerHeight, items: [] };
    document.querySelectorAll(".socials a").forEach((a) => {
      const r = a.getBoundingClientRect();
      const cx = Math.round(r.left + r.width / 2);
      const cy = Math.round(r.top + r.height / 2);
      const top = document.elementFromPoint(cx, cy);
      out.items.push({
        text: a.textContent.trim(),
        rect: [Math.round(r.left), Math.round(r.top), Math.round(r.width), Math.round(r.height)],
        point: [cx, cy],
        topEl: top ? top.tagName.toLowerCase() + "." + String(top.className) : null,
      });
    });
    const rev = document.querySelectorAll("#contact .reveal");
    out.reveals = [...rev].map((r) => ({
      cls: r.className,
      opacity: getComputedStyle(r).opacity,
      transform: getComputedStyle(r).transform,
    }));
    return out;
  });
  console.log(JSON.stringify(info, null, 1));

  // click the LinkedIn link in the contact socials row
  const handles = await p.$$(".socials a");
  if (handles[2]) {
    const tp = new Promise((res) => b.once("targetcreated", (t) => res(t)));
    await handles[2].click();
    const t = await Promise.race([tp, sleep(6000).then(() => null)]);
    await sleep(2000);
    let url = null;
    if (t) {
      const np = await t.page();
      if (np) {
        url = np.url();
        await np.close();
      }
    }
    console.log("CONTACT_CLICK " + JSON.stringify({ opened: !!t, url }));
  }
  await b.close();
})().catch((e) => {
  console.error("ERR", e.message);
  process.exit(1);
});
