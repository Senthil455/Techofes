import { chromium } from 'playwright-core';
import { mkdirSync } from 'node:fs';

const exe = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const url = 'http://localhost:5180/';
const out = 'docs/screenshots';
mkdirSync(out, { recursive: true });

const browser = await chromium.launch({ executablePath: exe });
const consoleErrors = [];

async function makePage(width, height) {
  const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1 });
  page.on('console', (m) => m.type() === 'error' && consoleErrors.push(m.text()));
  page.on('pageerror', (e) => consoleErrors.push(e.message));
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(300);
  return page;
}

const desktop = await makePage(1440, 900);
await desktop.screenshot({ path: `${out}/desktop-hero.png` });
await desktop.addStyleTag({
  content: '.nav{position:absolute!important} .skip-link{display:none!important}',
});
for (const id of ['story', 'events', 'nights', 'guardians', 'gallery', 'next']) {
  const el = desktop.locator(`#${id}`);
  await el.scrollIntoViewIfNeeded();
  await desktop.waitForTimeout(160);
  await el.screenshot({ path: `${out}/desktop-${id}.png` });
}
await desktop.locator('footer').screenshot({ path: `${out}/desktop-footer.png` });
await desktop.close();

const tablet = await makePage(768, 1024);
await tablet.screenshot({ path: `${out}/tablet-hero.png` });
await tablet.close();

const mobile = await makePage(390, 844);
await mobile.screenshot({ path: `${out}/mobile-hero.png` });
await mobile.addStyleTag({
  content: '.nav{position:absolute!important} .skip-link{display:none!important}',
});
for (const id of ['story', 'events', 'nights', 'guardians', 'gallery', 'next']) {
  const el = mobile.locator(`#${id}`);
  await el.scrollIntoViewIfNeeded();
  await mobile.waitForTimeout(140);
  await el.screenshot({ path: `${out}/mobile-${id}.png` });
}
await mobile.locator('footer').screenshot({ path: `${out}/mobile-footer.png` });
await mobile.close();

await browser.close();
console.log(JSON.stringify({ consoleErrors }, null, 2));
