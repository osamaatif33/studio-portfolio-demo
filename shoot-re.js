const puppeteer = require("/workspace/site/node_modules/puppeteer-core");
const fs = require("fs");

const URL = "http://localhost:8128/studio-portfolio-demo/";
const OUT = "/tmp/shots";
fs.mkdirSync(OUT, { recursive: true });

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function shoot(browser, { name, width, height, mobile, hash, action }) {
  const page = await browser.newPage();
  await page.setViewport({ width, height, deviceScaleFactor: 1, isMobile: !!mobile, hasTouch: !!mobile });
  await page.goto(URL + (hash || ""), { waitUntil: "networkidle2", timeout: 60000 });
  await sleep(1800);
  if (action) await action(page);
  await sleep(1200);
  await page.screenshot({ path: `${OUT}/${name}.png` });
  await page.close();
}

(async () => {
  const browser = await puppeteer.launch({
    executablePath: "/usr/bin/google-chrome",
    headless: "new",
    args: ["--no-sandbox", "--disable-dev-shm-usage", "--autoplay-policy=no-user-gesture-required", "--font-render-hinting=none"],
  });

  // 1. Desktop: the work accordion with the new fifth tile.
  await shoot(browser, {
    name: "01-desktop-accordion",
    width: 1440, height: 900,
    action: async (page) => {
      await page.evaluate(() => document.querySelector("#work")?.scrollIntoView());
      await sleep(900);
    },
  });

  // 2. Desktop: the Real Estate section opened.
  await shoot(browser, { name: "02-desktop-realestate", width: 1440, height: 1000, hash: "#c-real-estate" });

  // 3. Desktop: posters block.
  await shoot(browser, {
    name: "03-desktop-posters", width: 1440, height: 1000, hash: "#c-real-estate",
    action: async (page) => {
      await page.evaluate(() => {
        const el = document.getElementById("re-posters-title");
        el?.scrollIntoView({ block: "start" });
        window.scrollBy(0, -90);
      });
    },
  });

  // 4. Desktop: reels block.
  await shoot(browser, {
    name: "04-desktop-reels", width: 1440, height: 1000, hash: "#c-real-estate",
    action: async (page) => {
      await page.evaluate(() => {
        const el = document.getElementById("re-reels-title");
        el?.scrollIntoView({ block: "start" });
        window.scrollBy(0, -90);
      });
    },
  });

  // 5. Desktop: reel player.
  await shoot(browser, {
    name: "05-desktop-reel-player", width: 1440, height: 900, hash: "#c-real-estate",
    action: async (page) => {
      const btn = await page.$(".reel-card .reel-open");
      await btn.click();
      await sleep(1500);
    },
  });

  // 6. Desktop: a Daran poster project page.
  await shoot(browser, { name: "06-desktop-poster-project", width: 1440, height: 1000, hash: "#p-daran-tuwaiq" });

  // 7. Mobile: section top.
  await shoot(browser, { name: "07-mobile-realestate", width: 390, height: 844, mobile: true, hash: "#c-real-estate" });

  // 8. Mobile: posters block.
  await shoot(browser, {
    name: "08-mobile-posters", width: 390, height: 844, mobile: true, hash: "#c-real-estate",
    action: async (page) => {
      await page.evaluate(() => {
        const el = document.getElementById("re-posters-title");
        el?.scrollIntoView({ block: "start" });
        window.scrollBy(0, -70);
      });
    },
  });

  // 9. Mobile: reels block.
  await shoot(browser, {
    name: "09-mobile-reels", width: 390, height: 844, mobile: true, hash: "#c-real-estate",
    action: async (page) => {
      await page.evaluate(() => {
        const el = document.getElementById("re-reels-title");
        el?.scrollIntoView({ block: "start" });
        window.scrollBy(0, -70);
      });
    },
  });

  // 10. Mobile: reel player.
  await shoot(browser, {
    name: "10-mobile-reel-player", width: 390, height: 844, mobile: true, hash: "#c-real-estate",
    action: async (page) => {
      const btn = await page.$(".reel-card .reel-open");
      await btn.click();
      await sleep(1500);
    },
  });

  // 11. Mobile: accordion with the new tile.
  await shoot(browser, {
    name: "11-mobile-accordion", width: 390, height: 844, mobile: true,
    action: async (page) => {
      await page.evaluate(() => {
        const tiles = document.querySelectorAll(".discipline-tile");
        tiles[tiles.length - 1]?.scrollIntoView({ block: "center" });
      });
      await sleep(700);
    },
  });

  await browser.close();
  console.log("done");
})().catch((error) => { console.error(error); process.exit(1); });
