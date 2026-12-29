import puppeteer from "puppeteer-core";

const CHROME = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const BASE = "http://localhost:4173";
const OUT = "C:\\Users\\EasysK~1\\AppData\\Local\\Temp\\opencode\\himym\\notes";

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const sizes = [
  { w: 1280, h: 520, tag: "1280x520" },
  { w: 844, h: 390, tag: "844x390-landscape" },
  { w: 1440, h: 640, tag: "1440x640" },
  { w: 1366, h: 768, tag: "1366x768" },
  { w: 1440, h: 900, tag: "1440x900" },
  { w: 390, h: 844, tag: "390x844-mobile" },
];

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: true,
  args: ["--no-sandbox", "--disable-dev-shm-usage", "--hide-scrollbars"],
});

for (const s of sizes) {
  const page = await browser.newPage();
  await page.setViewport({ width: s.w, height: s.h, deviceScaleFactor: 1 });
  await page.goto(BASE, { waitUntil: "networkidle2", timeout: 90000 });
  await page
    .waitForFunction(() => !document.querySelector(".preloader"), { timeout: 20000 })
    .catch(() => {});
  await sleep(3000);

  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await sleep(2500);
  await page.screenshot({ path: `${OUT}/finale-${s.tag}.png` });

  const m = await page.evaluate(() => {
    const msg = document.querySelector(".finale__msg");
    const content = document.querySelector(".finale__content");
    const r = (el) => {
      const b = el.getBoundingClientRect();
      return { t: Math.round(b.top), b: Math.round(b.bottom), h: Math.round(b.height) };
    };
    return {
      innerH: window.innerHeight,
      msg: r(msg),
      content: r(content),
      msgFullyVisible:
        msg.getBoundingClientRect().top >= 0 &&
        msg.getBoundingClientRect().bottom <= window.innerHeight,
      contentFullyVisible:
        content.getBoundingClientRect().top >= 0 &&
        content.getBoundingClientRect().bottom <= window.innerHeight,
    };
  });
  console.log(s.tag, JSON.stringify(m));
  await page.close();
}

await browser.close();
