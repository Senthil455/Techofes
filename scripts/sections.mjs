import { chromium } from 'playwright-core';
import { mkdirSync } from 'node:fs';

const exe = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const width = Number(process.argv[2] ?? 1440);
const height = Number(process.argv[3] ?? 900);
const tag = process.argv[4] ?? `w${width}`;
const sections = process.argv[5]?.split(',') ?? [
  'story',
  'events',
  'nights',
  'guardians',
  'gallery',
  'next',
];

mkdirSync('shots', { recursive: true });
const browser = await chromium.launch({ executablePath: exe });
const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 0.62 });
await page.emulateMedia({ reducedMotion: 'reduce' });
await page.goto('http://localhost:5180/', { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);
await page.addStyleTag({ content: '.nav{position:absolute!important} .skip-link{display:none!important}' });
await page.waitForTimeout(300);

const overflow = await page.evaluate(() => ({
  scrollWidth: document.documentElement.scrollWidth,
  clientWidth: document.documentElement.clientWidth,
  height: document.documentElement.scrollHeight,
}));
console.log('page', overflow);

for (const id of sections) {
  const el = page.locator(id === 'footer' ? 'footer' : `#${id}`);
  const count = await el.count();
  if (!count) {
    console.log('missing', id);
    continue;
  }
  await el.scrollIntoViewIfNeeded();
  await page.waitForTimeout(120);
  await el.screenshot({ path: `shots/${tag}-${id}.png` });
  const box = await el.boundingBox();
  console.log(id, box ? `${Math.round(box.width)}x${Math.round(box.height)}` : '');
}

await browser.close();
