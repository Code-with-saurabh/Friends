import puppeteer from "puppeteer-core";
import fs from "fs";

const CHROME = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const BASE = "http://localhost:4173";
const OUT = "C:\\Users\\EasysK~1\\AppData\\Local\\Temp\\opencode\\himym\\notes";

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: true,
  args: ["--no-sandbox", "--disable-dev-shm-usage", "--hide-scrollbars"],
});

const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 });
await page.goto(BASE, { waitUntil: "networkidle2", timeout: 90000 });
await page
  .waitForFunction(() => !document.querySelector(".preloader"), { timeout: 20000 })
  .catch(() => {});
await sleep(3200);

// jump to finale and settle at full reveal
await page.evaluate(() => {
  const el = document.getElementById("finale");
  if (window.__lenis) window.__lenis.scrollTo(el, { immediate: true });
  else el.scrollIntoView();
});
await sleep(1800);
await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
await sleep(2000);
await page.screenshot({ path: `${OUT}/finale-full.png` });

const info = await page.evaluate(() => {
  const msg = document.querySelector(".finale__msg");
  const sec = document.getElementById("finale");
  const content = document.querySelector(".finale__content");
  const firstWord = msg.querySelector(".finale__word");
  const structure = msg.innerHTML.slice(0, 600);
  const r = (el) => {
    const b = el.getBoundingClientRect();
    return { t: Math.round(b.top), b: Math.round(b.bottom), h: Math.round(b.height) };
  };
  return {
    structure,
    wordClass: firstWord?.className,
    wordStyle: firstWord?.getAttribute("style"),
    parentStyle: firstWord?.parentElement?.getAttribute("style"),
    parentClass: firstWord?.parentElement?.className,
    msgRect: r(msg),
    secRect: r(sec),
    contentRect: r(content),
    innerH: window.innerHeight,
    scrollY: Math.round(window.scrollY),
    docH: document.documentElement.scrollHeight,
  };
});
console.log(JSON.stringify(info, null, 2));
fs.writeFileSync(`${OUT}/finale-dom.json`, JSON.stringify(info, null, 2));

await browser.close();
