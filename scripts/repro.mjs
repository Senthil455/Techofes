import { chromium } from 'playwright-core';

const URL = process.env.SHOT_URL ?? 'http://localhost:5173/';
const EXE = process.env.CHROME_PATH ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe';

const browser = await chromium.launch({
  executablePath: EXE,
  headless: true,
  args: ['--force-device-scale-factor=1', '--use-gl=swiftshader'],
});

const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
const errors = [];
page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
page.on('pageerror', (e) => errors.push(String(e)));

await page.goto(URL, { waitUntil: 'networkidle' });
await page.waitForTimeout(900);

const clip = () =>
  page
    .locator('.hero__turn')
    .evaluate((el) => {
      const cs = getComputedStyle(el);
      return {
        clip: cs.clipPath,
        anim: cs.animationName,
        opacity: cs.opacity,
        display: cs.display,
      };
    });

const imgOpacity = (i) =>
  page
    .locator('.hero__image')
    .nth(i)
    .evaluate((el) => ({ op: getComputedStyle(el).opacity, cls: el.className }));

// names of images
const imgs = await page.locator('.hero__image').evaluateAll((els) =>
  els.map((e) => ({ src: e.getAttribute('src'), cls: e.className, alt: e.getAttribute('alt'), aria: e.getAttribute('aria-hidden') })),
);
console.log('IMGS', JSON.stringify(imgs, null, 1));

// live transition and sample clip-path per frame
await page.evaluate(() => {
  const t = document.querySelector('.hero__turn');
  window.__samples = [];
  const obs = new MutationObserver(() => {});
  // sample clip-path via rAF
  const start = performance.now();
  const sample = () => {
    const cs = getComputedStyle(t);
    window.__samples.push({ t: Math.round(performance.now() - start), clip: cs.clipPath });
    if (performance.now() - start < 1400) requestAnimationFrame(sample);
  };
  requestAnimationFrame(sample);
});

const labels = await page.locator('.hero__chapter-label').allInnerTexts();
const idx = labels.findIndex((l) => l.trim().toLowerCase() === 'dance');
const danceIdx = idx === -1 ? 1 : idx;

await page.locator('.hero__chapter').nth(danceIdx).click();
await page.waitForTimeout(1500);
const samples = await page.evaluate(() => window.__samples);

const transitions = samples.filter((s, i, a) => i === 0 || s.clip !== a[i - 1].clip);
console.log('CLIP CHANGES:', JSON.stringify(transitions.slice(0, 40)));
console.log('first 10:', JSON.stringify(samples.slice(0, 10)));
console.log('last 5:', JSON.stringify(samples.slice(-5)));

await page.screenshot({ path: 'shots/repro-after.png' });
console.log('ERRORS', JSON.stringify(errors, null, 1));
await browser.close();