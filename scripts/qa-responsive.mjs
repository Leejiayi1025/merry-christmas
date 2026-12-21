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

async function runViewport(name, width, height, isMobile, fullFlow = true) {
  const context = await browser.newContext({
    viewport: { width, height },
    deviceScaleFactor: isMobile ? 2 : 1,
    isMobile,
    hasTouch: isMobile,
    locale: 'zh-CN',
  });
  const page = await context.newPage();
  const errors = [];
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  page.on('pageerror', (e) => errors.push(e.message));
  const shot = async (suffix, wait = 350) => {
    await page.waitForTimeout(wait);
    await page.screenshot({ path: path.join(outDir, `${name}-${suffix}.png`) });
  };
  const overflow = async (label) => {
    const m = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, iw: window.innerWidth }));
    return m.sw > m.iw + 1 ? `${label}: ${m.sw}>${m.iw}` : null;
  };
  const overflows = [];

  await page.goto(base, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await shot('onboarding', 700);
  overflows.push(await overflow('onboarding'));
  await page.getByRole('button', { name: /拆开礼物/ }).click();
  await page.waitForTimeout(3700);
  await shot('home-top');
  overflows.push(await overflow('home-top'));
  if (!fullFlow) {
    await page.evaluate(() => window.scrollTo(0, 600));
    await shot('home-mid', 500);
    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
    await shot('home-bottom', 500);
    await page.locator('.bottom-nav__tab').filter({ hasText: '圣诞小门' }).click();
    await shot('calendar', 600);
    overflows.push(await overflow('calendar'));
    await page.locator('.bottom-nav__tab').filter({ hasText: '回忆' }).click();
    await shot('memories', 600);
    overflows.push(await overflow('memories'));
    await page.locator('.bottom-nav__tab').filter({ hasText: '首页' }).click();
    await page.waitForTimeout(500);
    await page.locator('.topbar__actions .icon-btn').nth(1).click();
    await shot('settings', 600);
    overflows.push(await overflow('settings'));
  } else {
    await page.evaluate(() => window.scrollTo(0, 500));
    await shot('home-mid', 500);
    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
    await shot('home-bottom', 500);
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.locator('.bottom-nav__tab').filter({ hasText: '圣诞小门' }).click();
    await shot('calendar-top', 600);
    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
    await shot('calendar-bottom', 500);
    overflows.push(await overflow('calendar'));
    await page.locator('.bottom-nav__tab').filter({ hasText: '兑换券' }).click();
    await shot('wallet', 600);
    overflows.push(await overflow('wallet'));
    await page.locator('.bottom-nav__tab').filter({ hasText: '回忆' }).click();
    await shot('memories', 600);
    overflows.push(await overflow('memories'));
    await page.locator('.topbar__actions .icon-btn').nth(1).click();
    await shot('settings', 600);
    overflows.push(await overflow('settings'));
    await page.locator('.settings-sheet .sheet__close').click();
    await page.waitForTimeout(300);
    await page.locator('.bottom-nav__tab').filter({ hasText: '兑换券' }).click();
    await page.waitForTimeout(500);
    await page.locator('.bottom-nav__tab').filter({ hasText: '圣诞小门' }).click();
    await page.waitForTimeout(500);
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.locator('.door').nth(0).click();
    await shot('gift-coupon', 650);
    overflows.push(await overflow('gift-sheet'));
  }
  const dims = await page.evaluate(() => ({ docH: document.documentElement.scrollHeight, innerH: window.innerHeight }));
  await context.close();
  return { name, errors, overflows: overflows.filter(Boolean), dims };
}

const results = [];
results.push(await runViewport('320', 320, 568, true, true));
results.push(await runViewport('430', 430, 932, true, false));
results.push(await runViewport('desktop', 1440, 900, false, false));
console.log(JSON.stringify(results, null, 2));
await browser.close();
