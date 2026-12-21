import { chromium } from 'playwright-core';
import { mkdir } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const outDir = path.resolve('.qa');
await mkdir(outDir, { recursive: true });
const base = process.env.QA_URL || 'http://localhost:4173';

// A pretty placeholder "couple photo" for testing the upload flow.
const svgPhoto = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="900" viewBox="0 0 1200 900">
  <defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#173f4a"/><stop offset="1" stop-color="#7b9f95"/></linearGradient></defs>
  <rect width="1200" height="900" fill="url(#s)"/>
  <circle cx="920" cy="210" r="110" fill="#f4dfb2"/><circle cx="880" cy="190" r="24" fill="#e4cc9b" opacity=".6"/>
  <path d="M0 650 Q300 560 620 650 T1200 620 V900 H0Z" fill="#eef0e3"/>
  <g transform="translate(600 640)"><circle cx="-55" cy="-150" r="46" fill="#f2c6a8"/><path d="M-100 -140 Q-96 -205 -55 -205 Q-14 -205 -10 -140Z" fill="#4f2f25"/><path d="M-116 -110 Q-55 -150 6 -110 L18 40 H-130Z" fill="#c84739"/><circle cx="55" cy="-165" r="48" fill="#f0c3a3"/><path d="M9 -155 Q12 -220 55 -220 Q99 -220 101 -155Z" fill="#33261f"/><path d="M-6 -124 Q55 -164 118 -124 L128 44 H-16Z" fill="#22503f"/><path d="M-16 -86 Q10 -96 26 -86" stroke="#e7bd76" stroke-width="20" fill="none" stroke-linecap="round"/></g>
  <g fill="#fffaf0" opacity=".9"><circle cx="180" cy="140" r="8"/><circle cx="420" cy="90" r="6"/><circle cx="680" cy="160" r="7"/><circle cx="1040" cy="430" r="8"/><circle cx="120" cy="420" r="7"/><circle cx="300" cy="280" r="5"/></g>
</svg>`;
const samplePath = path.join(outDir, 'sample-couple.jpg');
await sharp(Buffer.from(svgPhoto)).jpeg({ quality: 86 }).toFile(samplePath);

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

const shot = async (name) => {
  await page.waitForTimeout(320);
  await page.screenshot({ path: path.join(outDir, `${name}.png`) });
};
const nav = async (text) => {
  await page.locator('.bottom-nav__tab').filter({ hasText: text }).click();
  await page.waitForTimeout(550);
};
const openDoor = async (n) => {
  await page.locator('.door').nth(n - 1).click();
  await page.waitForTimeout(520);
};
const primary = async () => {
  await page.locator('.gift-sheet .gift-actions .btn').click();
  await page.waitForTimeout(420);
};

await page.goto(base, { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(600);
await page.getByRole('button', { name: /拆开礼物/ }).click();
await page.waitForTimeout(3600);

// ----- Calendar -----
await nav('圣诞小门');
await shot('10-calendar-empty');
await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
await shot('11-calendar-bottom');

// Note (door 2)
await page.evaluate(() => window.scrollTo(0, 0));
await openDoor(2);
await shot('12-gift-note');
await primary();

// Coupon (door 1)
await openDoor(1);
await shot('13-gift-coupon');
await primary();

// Task (door 3)
await openDoor(3);
await shot('14-gift-task');
await page.locator('.task-check').click();
await page.waitForTimeout(650);
await shot('15-gift-task-done');
await primary();

// Memory (door 5)
await openDoor(5);
await shot('16-gift-memory');
await primary();

// Wallet with one coupon
await nav('兑换券');
await shot('20-wallet-one');
await page.locator('.coupon-use').first().click();
await page.waitForTimeout(750);
await shot('21-wallet-used');

// Memories page
await nav('回忆');
await shot('30-memories-top');
await page.evaluate(() => window.scrollTo(0, 560));
await shot('31-memories-mid');
await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
await shot('32-memories-bottom');

// ----- Open remaining doors -----
await nav('圣诞小门');
await page.evaluate(() => window.scrollTo(0, 0));
for (const n of [4, 6, 7, 8, 9, 10, 11]) {
  await openDoor(n);
  if (n === 6) await shot('17-gift-coupon-red');
  if (n === 8) await shot('18-gift-coupon-gold');
  await primary();
}
await openDoor(12);
await shot('19-gift-final-door');
await primary();
await page.waitForTimeout(1200);
await shot('40-celebration');
await page.locator('.celebration__actions .btn').click();
await page.waitForTimeout(1000);
await shot('41-letter-envelope');
await page.locator('.envelope').click();
await page.waitForTimeout(330);
await shot('42-letter-opening');
await page.waitForTimeout(1100);
await shot('43-letter-paper');
await page.locator('.letter-modal').evaluate((el) => el.scrollTo(0, el.scrollHeight));
await page.waitForTimeout(400);
await shot('44-letter-paper-bottom');
await page.locator('.letter-actions .btn').click();
await page.waitForTimeout(650);

// ----- Completed home -----
await nav('首页');
await page.evaluate(() => window.scrollTo(0, 0));
await page.waitForTimeout(500);
await shot('50-home-complete-top');
await page.evaluate(() => window.scrollTo(0, 610));
await page.waitForTimeout(500);
await shot('51-home-complete-mid');
await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
await page.waitForTimeout(500);
await shot('52-home-complete-bottom');

// footer metrics
const footerMetrics = await page.evaluate(() => {
  const footer = document.querySelector('.home-footer')?.getBoundingClientRect();
  const nav = document.querySelector('.bottom-nav')?.getBoundingClientRect();
  return { footer: footer ? { top: footer.top, bottom: footer.bottom } : null, nav: nav ? { top: nav.top, bottom: nav.bottom } : null, scrollY: window.scrollY, scrollHeight: document.documentElement.scrollHeight, innerHeight: window.innerHeight };
});

// ----- Wallet full -----
await nav('兑换券');
await shot('22-wallet-full');
await page.evaluate(() => window.scrollTo(0, 620));
await shot('23-wallet-full-mid');

// ----- Customize -----
await page.locator('.topbar__actions .icon-btn').nth(1).click();
await page.waitForTimeout(650);
await shot('60-settings-top');
await page.locator('#field-his-name').fill('小朋友');
await page.locator('#field-my-name').fill('你的女孩');
await page.locator('#field-letter').fill('圣诞快乐，亲爱的小朋友。\n\n今年最开心的事，就是能和你一起把这个冬天过得很暖。\n\n新的一年，我们继续一起吃很多顿饭，看很多场雪。\n\n永远爱你。');
await page.locator('.hidden-file').first().setInputFiles(samplePath);
await page.waitForTimeout(1000);
await page.locator('.settings-scroll').evaluate((el) => el.scrollTo(0, 370));
await page.waitForTimeout(350);
await shot('61-settings-memories');
await page.locator('.settings-scroll').evaluate((el) => el.scrollTo(0, el.scrollHeight));
await page.waitForTimeout(350);
await shot('62-settings-bottom');
await page.locator('.settings-foot .btn').click();
await page.waitForTimeout(750);
await shot('63-home-customized');

// ----- Persistence -----
await page.reload({ waitUntil: 'networkidle' });
await page.waitForTimeout(1200);
const afterReload = await page.evaluate(() => ({
  onboardingVisible: Boolean(document.querySelector('.onboarding')),
  name: document.querySelector('.home-hero__name')?.textContent,
  stored: JSON.parse(localStorage.getItem('our-christmas-gift-v1') || '{}'),
  scrollWidth: document.documentElement.scrollWidth,
  innerWidth: window.innerWidth,
}));
await nav('回忆');
await shot('33-memories-custom-photo');
await nav('首页');
const homeComplete = await page.evaluate(() => ({ scrollHeight: document.documentElement.scrollHeight, scrollWidth: document.documentElement.scrollWidth }));

console.log(JSON.stringify({
  errors,
  footerMetrics,
  afterReload: {
    onboardingVisible: afterReload.onboardingVisible,
    name: afterReload.name,
    openedCount: afterReload.stored.openedDoors?.length,
    usedCoupons: Object.keys(afterReload.stored.usedCoupons || {}),
    doneTasks: afterReload.stored.doneTasks,
    photoStored: Boolean(afterReload.stored.customization?.memories?.[0]?.photo),
    photoLength: afterReload.stored.customization?.memories?.[0]?.photo?.length,
    letterHead: afterReload.stored.customization?.letter?.slice(0, 20),
    storedBytes: JSON.stringify(afterReload.stored).length,
    scrollWidth: afterReload.scrollWidth,
    innerWidth: afterReload.innerWidth,
  },
  homeComplete,
}, null, 2));

await browser.close();
