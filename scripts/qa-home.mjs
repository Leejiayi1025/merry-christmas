import { chromium } from 'playwright-core';
import { mkdir } from 'node:fs/promises';
import path from 'node:path';

const outDir = path.resolve('.qa');
await mkdir(outDir, { recursive: true });
const base = process.env.QA_URL || 'http://localhost:4173';

const browser = await chromium.launch({
  executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  headless: true,
  args: ['--autoplay-policy=no-user-gesture-required'],
});
const context = await browser.newContext({
  viewport: { width: 390, height: 844 },
  deviceScaleFactor: 2,
  isMobile: true,
  hasTouch: true,
  locale: 'zh-CN',
});
const page = await context.newPage();
const errors = [];
page.on('console', (msg) => {
  if (msg.type() === 'error') errors.push(`console: ${msg.text()}`);
});
page.on('pageerror', (err) => errors.push(`pageerror: ${err.message}`));

await page.goto(base, { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(800);
await page.screenshot({ path: path.join(outDir, '01-onboarding.png') });

await page.getByRole('button', { name: /拆开礼物/ }).click();
await page.waitForTimeout(1900);
await page.screenshot({ path: path.join(outDir, '02-home-top.png') });

await page.evaluate(() => window.scrollTo(0, 610));
await page.waitForTimeout(500);
await page.screenshot({ path: path.join(outDir, '03-home-mid.png') });

await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
await page.waitForTimeout(500);
await page.screenshot({ path: path.join(outDir, '04-home-bottom.png') });

const metrics = await page.evaluate(() => ({
  innerWidth: window.innerWidth,
  scrollWidth: document.documentElement.scrollWidth,
  scrollHeight: document.documentElement.scrollHeight,
  fonts: document.fonts.status,
  bodyOverflow: document.body.style.overflow,
}));
console.log(JSON.stringify({ metrics, errors }, null, 2));

await browser.close();
