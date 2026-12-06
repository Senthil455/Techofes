import { chromium } from 'playwright-core';
import { mkdirSync } from 'node:fs';

const exe = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const url = process.env.SHOT_URL ?? 'http://localhost:5180/';
const only = process.argv[2];

const sizes = [
  ['desktop', 1440, 900],
  ['wide', 1920, 1080],
  ['tablet', 768, 1024],
  ['mobile', 390, 844],
  ['small', 320, 700],
];

mkdirSync('shots', { recursive: true });

const browser = await chromium.launch({ executablePath: exe });
const errors = [];

for (const [name, width, height] of sizes) {
  if (only && only !== name) continue;
  const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1 });
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(`[${name}] ${msg.text()}`);
  });
  page.on('pageerror', (err) => errors.push(`[${name}] pageerror: ${err.message}`));

  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(400);

  const overflow = await page.evaluate(() => {
    const de = document.documentElement;
    return { scrollWidth: de.scrollWidth, clientWidth: de.clientWidth };
  });
  if (overflow.scrollWidth > overflow.clientWidth + 1) {
    errors.push(`[${name}] horizontal overflow: ${overflow.scrollWidth} > ${overflow.clientWidth}`);
  }

  await page.screenshot({ path: `shots/${name}.png`, fullPage: true });
  await page.screenshot({ path: `shots/${name}-fold.png` });
  await page.close();
}

await browser.close();
console.log(JSON.stringify({ errors }, null, 2));
