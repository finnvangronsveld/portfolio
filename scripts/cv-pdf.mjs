// Pdf's van het cv: drukt /nl/cv/ en /en/cv/ af op A4 (de @media print-regels in src/styles/cv.css) naar
// public/cv/finn-vangronsveld-cv-<taal>.pdf, waar de knop "Download mijn cv" naar wijst.
// Draaien: eerst `npm run build` en `npx serve dist -l 4400`, dan `node scripts/cv-pdf.mjs [--url=http://localhost:4400]`.
// Playwright: het gewone pakket als het er is, anders playwright-core uit FlipForward/app met de geïnstalleerde Chrome
// (zoals scripts/linkedin-banner.mjs).
import { createRequire } from 'node:module';
import fs from 'node:fs';

const args = Object.fromEntries(process.argv.slice(2).map((a) => a.replace(/^--/, '').split('=')));
const base = args.url ?? 'http://localhost:4400';

let chromium, launch = {};
try { ({ chromium } = createRequire(import.meta.url)('playwright')); }
catch {
  ({ chromium } = createRequire('C:/Users/Finn Vangronsveld/FlipForward/app/package.json')('playwright-core'));
  launch = { executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe' };
}

const browser = await chromium.launch(launch);
fs.mkdirSync('public/cv', { recursive: true });
for (const lang of ['nl', 'en']) {
  const page = await browser.newPage();
  await page.goto(`${base}/${lang}/cv/`, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  const out = `public/cv/finn-vangronsveld-cv-${lang}.pdf`;
  await page.pdf({ path: out, printBackground: true, preferCSSPageSize: true, tagged: true });
  await page.close();
  console.log(out);
}
await browser.close();
