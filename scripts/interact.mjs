import { chromium } from 'playwright-core';
import { mkdirSync } from 'node:fs';

const exe = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const url = 'http://localhost:5173/';
mkdirSync('shots', { recursive: true });

const browser = await chromium.launch({ executablePath: exe });
const errors = [];

const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
page.on('console', (m) => m.type() === 'error' && errors.push(`console: ${m.text()}`));
page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`));
await page.goto(url, { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(1600);
await page.screenshot({ path: 'shots/i-hero.png' });

const before = await page.locator('.hero__chapter.is-active').innerText();
console.log('start chapter:', before.replace(/\n/g, ' / '));
await page.waitForTimeout(250);
await page.screenshot({ path: 'shots/i-hero-before.png' });
await page.getByRole('button', { name: /dance/i }).first().click();
await page.waitForTimeout(70);
await page.screenshot({ path: 'shots/i-hero-dance-wipe.png' });
await page.waitForTimeout(600);
await page.screenshot({ path: 'shots/i-hero-dance-done.png' });

await page.getByRole('button', { name: /drama/i }).first().click();
await page.waitForTimeout(70);
await page.screenshot({ path: 'shots/i-hero-drama-wipe.png' });
await page.waitForTimeout(600);
await page.screenshot({ path: 'shots/i-hero-drama-done.png' });

const pressed = await page.locator('.hero__chapter[aria-pressed="true"]').innerText();
console.log('active chapter:', pressed.replace(/\n/g, ' / '));

await page.locator('#events').scrollIntoViewIfNeeded();
await page.waitForTimeout(1200);
await page.locator('.event--music .event__trigger').click();
await page.waitForTimeout(350);
await page.screenshot({ path: 'shots/i-event-dialog.png' });
console.log('event dialog open:', await page.locator('.event-dialog').evaluate((d) => d.open));
await page.keyboard.press('Escape');
await page.waitForTimeout(200);
console.log('event dialog closed:', !(await page.locator('.event-dialog').evaluate((d) => d.open)));

await page.locator('#gallery').scrollIntoViewIfNeeded();
await page.waitForTimeout(1200);
await page.locator('.gallery__item').first().click();
await page.waitForTimeout(300);
await page.screenshot({ path: 'shots/i-lightbox.png' });
console.log('lightbox open:', await page.locator('.lightbox').evaluate((d) => d.open));
await page.getByRole('button', { name: /^close/i }).last().click();
await page.waitForTimeout(200);

// widths / overflow
const widths = [320, 375, 390, 430, 768, 1024, 1280, 1440, 1920];
for (const width of widths) {
  const p = await browser.newPage({ viewport: { width, height: 900 } });
  await p.emulateMedia({ reducedMotion: 'reduce' });
  await p.goto(url, { waitUntil: 'networkidle' });
  await p.evaluate(() => document.fonts.ready);
  const r = await p.evaluate(() => {
    const de = document.documentElement;
    const bad = [];
    document.querySelectorAll('body *').forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.width > 0 && (rect.right > de.clientWidth + 1 || rect.left < -1)) {
        const style = getComputedStyle(el);
        if (style.position !== 'fixed' && !el.closest('.ticker, .hero__cover-back, .seal, svg')) {
          bad.push(`${el.tagName.toLowerCase()}.${(el.className || '').toString().split(' ')[0]}`);
        }
      }
    });
    return {
      scroll: de.scrollWidth,
      client: de.clientWidth,
      bad: [...new Set(bad)].slice(0, 8),
    };
  });
  console.log(width, JSON.stringify(r));
  await p.close();
}

// mobile menu
const m = await browser.newPage({ viewport: { width: 390, height: 844 } });
await m.goto(url, { waitUntil: 'networkidle' });
await m.evaluate(() => document.fonts.ready);
await m.waitForTimeout(1200);
await m.getByRole('button', { name: /menu/i }).click();
await m.waitForTimeout(350);
await m.screenshot({ path: 'shots/i-menu.png' });
console.log('menu expanded:', await m.getByRole('button', { name: /close/i }).getAttribute('aria-expanded'));
await m.keyboard.press('Escape');
await m.waitForTimeout(200);

// mobile hero tabs
await m.locator('.hero__chapters').scrollIntoViewIfNeeded();
await m.waitForTimeout(500);
await m.screenshot({ path: 'shots/i-mobile-tabs.png' });

await browser.close();
console.log(JSON.stringify({ errors }, null, 2));
