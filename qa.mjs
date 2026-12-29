import puppeteer from "puppeteer-core";
import fs from "fs";

const CHROME = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const BASE = "http://localhost:4173";
const OUT = "D:\\New folder\\site\\qa";
fs.mkdirSync(OUT, { recursive: true });

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const errors = [];

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: true,
  args: ["--no-sandbox", "--disable-dev-shm-usage", "--hide-scrollbars"],
});

const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 });
page.on("console", (m) => {
  const t = m.type();
  if (t === "error" || t === "warning") errors.push(`[console.${t}] ${m.text()}`);
});
page.on("pageerror", (e) => errors.push(`[pageerror] ${e.message}`));
page.on("requestfailed", (r) =>
  errors.push(`[reqfail] ${r.url()} — ${r.failure()?.errorText}`)
);

console.log("loading…");
await page.goto(BASE, { waitUntil: "networkidle2", timeout: 90000 });

// preloader
await page
  .waitForFunction(() => !document.querySelector(".preloader"), { timeout: 20000 })
  .catch(() => errors.push("[qa] preloader never finished"));
await sleep(3200);
await page.screenshot({ path: `${OUT}/01-hero.png` });
console.log("hero shot");

const jump = async (id, extra = 0) => {
  await page.evaluate(
    (id, extra) => {
      const el = document.getElementById(id);
      if (window.__lenis) window.__lenis.scrollTo(el, { immediate: true });
      else el.scrollIntoView();
      if (extra) window.scrollBy(0, extra);
    },
    id,
    extra
  );
  await sleep(1600);
};

await jump("story", 200);
await page.screenshot({ path: `${OUT}/02-story.png` });
// mid-story (pinned): scroll deeper into the pin
await page.evaluate(() => window.scrollBy(0, window.innerHeight * 2.2));
await sleep(1600);
await page.screenshot({ path: `${OUT}/02b-story-mid.png` });

await jump("crew");
await page.screenshot({ path: `${OUT}/03-crew.png` });
await page.evaluate(() => window.scrollBy(0, window.innerHeight * 1.4));
await sleep(1400);
await page.screenshot({ path: `${OUT}/03b-crew-mid.png` });

await jump("wall");
await page.screenshot({ path: `${OUT}/04-wall.png` });
await page.evaluate(() => window.scrollBy(0, window.innerHeight * 1.6));
await sleep(1600);
await page.screenshot({ path: `${OUT}/04b-wall-mid.png` });

await jump("moments");
await page.screenshot({ path: `${OUT}/05-moments.png` });
await page.evaluate(() => window.scrollBy(0, window.innerHeight * 1.3));
await sleep(1400);
await page.screenshot({ path: `${OUT}/05b-moments-mid.png` });

await jump("quotes");
await page.screenshot({ path: `${OUT}/06-quotes.png` });
await page.evaluate(() => window.scrollBy(0, window.innerHeight * 2.4));
await sleep(1600);
await page.screenshot({ path: `${OUT}/06b-quotes-mid.png` });
await page.evaluate(() => window.scrollBy(0, window.innerHeight * 2.6));
await sleep(1600);
await page.screenshot({ path: `${OUT}/06c-quotes-late.png` });
await page.evaluate(() => window.scrollBy(0, window.innerHeight * 2.4));
await sleep(1600);
await page.screenshot({ path: `${OUT}/06d-quotes-end.png` });

await jump("exhibit");
await page.screenshot({ path: `${OUT}/07-exhibit.png` });

// filters
await page.evaluate(() => window.scrollBy(0, window.innerHeight * 0.7));
await sleep(800);
const chips = await page.$$(".exhibit__chip");
if (chips[4]) {
  await chips[4].click();
  await sleep(1400);
  await page.screenshot({ path: `${OUT}/07b-exhibit-filter.png` });
}

// lightbox
await page.evaluate(() => {
  const card = document.querySelector(".exhibit__card");
  card?.click();
});
await sleep(1200);
await page.screenshot({ path: `${OUT}/07c-lightbox.png` });
await page.keyboard.press("ArrowRight");
await sleep(700);
await page.screenshot({ path: `${OUT}/07d-lightbox-next.png` });
await page.keyboard.press("Escape");
await sleep(600);

// nav overlay
await page.click(".nav__toggle");
await sleep(1400);
await page.screenshot({ path: `${OUT}/08-nav.png` });
await page.keyboard.press("Escape");
await sleep(800);

await jump("finale");
await page.screenshot({ path: `${OUT}/09-finale.png` });
await page.evaluate(() => window.scrollBy(0, window.innerHeight * 0.6));
await sleep(1400);
await page.screenshot({ path: `${OUT}/09b-finale-mid.png` });

// ---------- mobile ----------
const mob = await browser.newPage();
await mob.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
mob.on("console", (m) => {
  if (m.type() === "error") errors.push(`[mobile.console] ${m.text()}`);
});
mob.on("pageerror", (e) => errors.push(`[mobile.pageerror] ${e.message}`));
await mob.goto(BASE, { waitUntil: "networkidle2", timeout: 90000 });
await mob
  .waitForFunction(() => !document.querySelector(".preloader"), { timeout: 20000 })
  .catch(() => errors.push("[qa] mobile preloader never finished"));
await sleep(3000);
await mob.screenshot({ path: `${OUT}/m1-hero.png` });

for (const id of ["story", "crew", "wall", "quotes", "exhibit", "finale"]) {
  await mob.evaluate((id) => {
    const el = document.getElementById(id);
    if (window.__lenis) window.__lenis.scrollTo(el, { immediate: true });
    else el.scrollIntoView();
  }, id);
  await sleep(1500);
  await mob.screenshot({ path: `${OUT}/m-${id}.png` });
}

// horizontal overflow check
const overflow = await page.evaluate(() => ({
  scrollW: document.documentElement.scrollWidth,
  clientW: document.documentElement.clientWidth,
}));
const mobOverflow = await mob.evaluate(() => ({
  scrollW: document.documentElement.scrollWidth,
  clientW: document.documentElement.clientWidth,
}));

console.log("desktop overflow:", JSON.stringify(overflow));
console.log("mobile overflow:", JSON.stringify(mobOverflow));
console.log("---- ERRORS ----");
console.log(errors.length ? errors.join("\n") : "none");

await browser.close();
