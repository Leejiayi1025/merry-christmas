import { chromium } from 'playwright-core';
import path from 'node:path';

const base = process.env.QA_URL || 'http://localhost:4173';
const browser = await chromium.launch({
  executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  headless: true,
  args: ['--autoplay-policy=no-user-gesture-required'],
});
const context = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, locale: 'zh-CN' });
const page = await context.newPage();
const errors = [];
page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
page.on('pageerror', (e) => errors.push(e.message));
const results = {};
const wait = (ms) => page.waitForTimeout(ms);

await page.goto(base, { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);
await wait(500);
await page.getByRole('button', { name: /拆开礼物/ }).click();
await wait(3700);

// 1. Locked letter CTA sends you to the calendar
await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
await wait(300);
await page.locator('.letter-card .btn').click();
await wait(450);
results.lockedLetterGoesToCalendar = await page.evaluate(() => ({
  activeTab: document.querySelector('.bottom-nav__tab.is-active .bottom-nav__label')?.textContent,
  toast: document.querySelector('.toast')?.textContent,
}));

// 2. Replay intro from settings
await page.locator('.topbar__actions .icon-btn').nth(1).click();
await wait(500);
await page.locator('.settings-preview__actions .btn').first().click();
await wait(400);
results.replayIntroVisible = await page.locator('.onboarding').isVisible();
await page.getByRole('button', { name: /拆开礼物/ }).click();
await wait(1700);
results.afterReplayTab = await page.locator('.bottom-nav__tab.is-active .bottom-nav__label').textContent();

// 3. Unlock all from settings -> celebration -> escape
await page.locator('.topbar__actions .icon-btn').nth(1).click();
await wait(500);
await page.locator('.settings-preview__actions .btn').nth(1).click();
await wait(1300);
results.unlockAll = await page.evaluate(() => ({
  celebrationVisible: Boolean(document.querySelector('.celebration')),
  settingsVisible: Boolean(document.querySelector('.settings-sheet')),
  bodyOverflow: document.body.style.overflow,
  activeElement: document.activeElement?.textContent?.trim().slice(0, 20),
}));
await page.screenshot({ path: path.join('.qa', '70-edge-celebration.png') });
await page.keyboard.press('Escape');
await wait(400);
results.afterCelebrationEscape = await page.evaluate(() => ({
  celebrationVisible: Boolean(document.querySelector('.celebration')),
  bodyOverflow: document.body.style.overflow,
}));

// 4. Calendar complete banner -> letter -> back to envelope -> focus -> Escape
await wait(300);
results.completeBanner = await page.locator('.complete-banner').isVisible();
await page.locator('.complete-banner .btn').click();
await wait(700);
results.letterOpen = await page.locator('.letter-modal').isVisible();
await page.locator('.envelope').click();
await wait(1100);
await page.locator('.letter-actions .text-btn').click();
await wait(350);
results.backToEnvelope = await page.evaluate(() => ({
  envelopeVisible: Boolean(document.querySelector('.envelope')),
  focusClass: document.activeElement?.className,
  focusLabel: document.activeElement?.getAttribute('aria-label'),
}));
await page.keyboard.press('Escape');
await wait(400);
results.letterClosedByEscape = await page.evaluate(() => ({
  letterVisible: Boolean(document.querySelector('.letter-modal')),
  bodyOverflow: document.body.style.overflow,
}));

// 5. Sound toggle
const soundBtn = page.locator('.topbar__actions .icon-btn').first();
await soundBtn.click();
await wait(200);
results.soundOff = await page.evaluate(() => ({
  pressed: document.querySelector('.topbar__actions .icon-btn')?.getAttribute('aria-pressed'),
  toast: document.querySelector('.toast')?.textContent,
}));
await soundBtn.click();
await wait(200);
results.soundOn = await page.locator('.topbar__actions .icon-btn').first().getAttribute('aria-pressed');

// 6. Home shows unlocked letter & completed tree
await page.locator('.bottom-nav__tab').filter({ hasText: '首页' }).click();
await wait(600);
await page.evaluate(() => window.scrollTo(0, 600));
await wait(400);
await page.screenshot({ path: path.join('.qa', '71-edge-home-complete.png') });
results.homeComplete = await page.evaluate(() => ({
  unlocked: Boolean(document.querySelector('.letter-card.is-unlocked')),
  letterButton: document.querySelector('.letter-card .btn')?.textContent?.trim(),
  treeMeta: document.querySelector('.progress__meta')?.textContent,
  treeLit: document.querySelectorAll('.tree-orn.is-lit').length,
}));

// 7. Unlock all again (now via preview "重温点灯仪式") with body overflow sanity
await page.locator('.topbar__actions .icon-btn').nth(1).click();
await wait(500);
results.previewLabel = await page.locator('.settings-preview__actions .btn').nth(1).textContent();
await page.locator('.settings-sheet .sheet__close').click();
await wait(300);
results.errors = errors;
console.log(JSON.stringify(results, null, 2));
await browser.close();
