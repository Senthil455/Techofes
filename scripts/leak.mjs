import { chromium } from 'playwright-core';

const URL = process.env.SHOT_URL ?? 'http://localhost:5173/';
const EXE = process.env.CHROME_PATH ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe';

const browser = await chromium.launch({ executablePath: EXE, headless: true });
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
const errors = [];
page.on('pageerror', (e) => errors.push(String(e)));
page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));

await page.goto(URL, { waitUntil: 'networkidle' });
await page.waitForTimeout(800);

await page.evaluate(() => {
  const els = [...document.querySelectorAll('.hero__image')];
  window.__frames = [];
  const t0 = performance.now();
  const tick = () => {
    window.__frames.push({
      t: Math.round(performance.now() - t0),
      op: els.map((e) => +getComputedStyle(e).opacity),
      clip: getComputedStyle(document.querySelector('.hero__turn')).clipPath,
    });
    if (performance.now() - t0 < 2200) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);

});

const labels = await page.locator('.hero__chapter-label').allInnerTexts();
const idx = labels.findIndex((l) => l.trim().toLowerCase() === 'dance');
await page.locator('.hero__chapter').nth(idx).click();

await page.waitForTimeout(2400);
const frames = await page.evaluate(() => window.__frames);

console.log('frames:', frames.length);
console.log('first 12 (t, music, dance, clip):');
for (const f of frames.slice(0, 12)) {
  console.log(
    `  t=${String(f.t).padStart(4)}  music=${f.op[0].toFixed(2).padStart(5)}  dance=${f.op[1].toFixed(2).padStart(5)}  ${f.clip === 'inset(0px 100% 0px 0px)' ? 'HIDDEN' : f.clip === 'inset(0px 0px 0px 0px)' ? 'FULLY OPEN' : 'in-between'}`,
  );
}

// Find the first frame the dance image becomes meaningfully visible (>0.05) and
// whether the curtain has already started opening at that moment.
const firstVisible = frames.find((f) => f.op[1] > 0.05);
const curtainMoving = frames.find((f) => f.clip !== 'inset(0px 100% 0px 0px)');
console.log('\nfirst dance visible (op>0.05):', firstVisible && firstVisible.t, 'ms');
console.log('first curtain movement:', curtainMoving && curtainMoving.t, 'ms');
console.log('dance opacity at curtain start:',
  curtainMoving && curtainMoving.op[1].toFixed(4));

console.log('\nERRORS:', errors);