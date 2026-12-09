// LinkedIn-banner: de giraf met FINN VANGRONSVELD erachter en het logo erop, zoals de header van de site.
// LinkedIn vraagt 1584 x 396 (4:1); we renderen op 3x (4752 x 1188) voor scherpte. Uit: exports/linkedin-banner.png (+ .jpg).
// Draaien: `npm run dev` moet lopen (fonts en foto's komen van localhost:4321), dan `node scripts/linkedin-banner.mjs`.
import { createRequire } from 'node:module';
import fs from 'node:fs';
const require = createRequire('C:/Users/Finn Vangronsveld/FlipForward/app/package.json');
const { chromium } = require('playwright-core');
const sharp = createRequire(import.meta.url)('sharp');

const W = 1584, H = 396, SCALE = 3;
const html = `<!doctype html><html><head><meta charset="utf-8">
<link rel="stylesheet" href="http://localhost:4321/src/styles/tokens.css">
<style>
  @font-face { font-family: "Archivo Variable"; src: url("http://localhost:4321/node_modules/@fontsource-variable/archivo/files/archivo-latin-wdth-normal.woff2") format("woff2-variations"); font-weight: 100 900; font-stretch: 62% 125%; }
  html, body { margin: 0; }
  .b { position: relative; width: ${W}px; height: ${H}px; overflow: hidden; background: #0b0f1c; font-family: "Archivo Variable", sans-serif; }
  .b img { position: absolute; left: var(--left); width: 100%; height: auto; top: var(--top); }
  .name { position: absolute; left: var(--nx); top: var(--ny); transform: translate(-50%, -50%); text-align: center; font-weight: 900; font-variation-settings: "wdth" 125; line-height: 0.82; letter-spacing: -0.02em; white-space: nowrap; color: transparent; background: linear-gradient(to bottom, #fff 20%, oklch(96% 0.035 75) 60%, oklch(94% 0.055 68)); -webkit-background-clip: text; background-clip: text; }
  .name span { display: block; }
  .first { font-size: calc(var(--nw) * 0.316); }
  .last { font-size: calc(var(--nw) * 0.0905); margin-top: 0.12em; }
  .logo { position: absolute; right: 64px; top: 50%; width: 44px; height: 44px; margin-top: -22px; color: #fff; }
</style></head><body>
<div class="b" style="--top: -330px; --left: 0px; --nx: 50%; --ny: 52%; --nw: 600px;">
  <img src="http://localhost:4321/photos/giraf-2400.webp">
  <div class="name"><span class="first">FINN</span><span class="last">VANGRONSVELD</span></div>
  <img src="http://localhost:4321/photos/giraf-fg-2400.webp">
  <svg class="logo" viewBox="0 0 8192 8192" fill="currentColor"><rect y="1.5" width="1534.1" height="8185"/><rect y="1.5" width="8190" height="1529.1"/><rect x="2553.4" y="5113.3" width="1542.4" height="3073.1"/><rect x="2553.4" y="2557.4" width="5636.5" height="1536.6"/><circle cx="6660.9" cy="6649.9" r="1536.6"/></svg>
</div></body></html>`;

const args = Object.fromEntries(process.argv.slice(2).map((a) => a.replace(/^--/, '').split('=')));
const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe' });
const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: SCALE });
await page.goto('http://localhost:4321/nl/', { waitUntil: 'domcontentloaded' }); // zelfde oorsprong voor fonts en foto's
await page.setContent(html, { waitUntil: 'networkidle' });
await page.evaluate((a) => { const b = document.querySelector('.b'); for (const [k, v] of Object.entries(a)) b.style.setProperty('--' + k, v); }, args);
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(400);
fs.mkdirSync('exports', { recursive: true });
await page.locator('.b').screenshot({ path: 'exports/linkedin-banner.png' });
await browser.close();
await sharp('exports/linkedin-banner.png').jpeg({ quality: 92 }).toFile('exports/linkedin-banner.jpg');
await sharp('exports/linkedin-banner.png').resize(1200).jpeg({ quality: 75 }).toFile('.tmp/banner-preview.jpg');
console.log('ok', (await sharp('exports/linkedin-banner.png').metadata()).width);
