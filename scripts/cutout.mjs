// Snijdt de voorgrond (giraf, takken, grond) los van de lucht, zodat tekst ERACHTER kan staan.
// De lucht is een gladde verticale gradient: per rij schatten we de luchtkleur links en rechts,
// en alles wat daar genoeg van afwijkt is voorgrond. Onder de horizon is alles voorgrond.
// Gebruik: node scripts/cutout.mjs  (schrijft public/photos/giraf-fg-<breedte>.webp en .tmp/cutout-check.jpg)
import sharp from 'sharp';

const DIR = 'G:/My Drive/Afbeeldingen/WALLPAPERS/DESKTOP';
const W = 2400, H = 1600;
const WIDTHS = [960, 1600, 2400];
// mode 'sky': afwijking van de geschatte luchtkleur (onderwerp met kleur en detail, zoals de giraf)
// mode 'dark': alles wat donker is (silhouetten tegen een lichte lucht); t = drempel in helderheid
const PICKS = [
  { id: 'giraf', file: 'SAF-230.jpg', mode: 'sky' },
  { id: 'silhouet', file: 'SAF-447.jpg', mode: 'dark', t: 0.2 },
  { id: 'zon', file: 'SAF-246.jpg', mode: 'dark', t: 0.2 },
];
const LO = 0.055, HI = 0.12; // 'sky': afwijking waar de voorgrond begint en volledig is

const tiles = [];
for (const pick of PICKS) {
const { data } = await sharp(`${DIR}/${pick.file}`).rotate().resize(W, H, { fit: 'cover' }).removeAlpha().raw().toBuffer({ resolveWithObject: true });
const px = (x, y, c) => data[(y * W + x) * 3 + c] / 255;
const alpha = Buffer.alloc(W * H);
if (pick.mode === 'dark') {
  for (let i = 0; i < W * H; i++) {
    const l = (0.3 * data[i * 3] + 0.6 * data[i * 3 + 1] + 0.1 * data[i * 3 + 2]) / 255;
    const k = Math.min(Math.max((pick.t + 0.05 - l) / 0.1, 0), 1);
    alpha[i] = Math.round(k * k * (3 - 2 * k) * 255);
  }
} else {
  const median = (a) => a.sort((p, q) => p - q)[a.length >> 1];
  const stripRef = (y, x0, x1) => [0, 1, 2].map((c) => { const a = []; for (let x = x0; x < x1; x += 3) a.push(px(x, y, c)); return median(a); });
  const left = [], right = [];
  for (let y = 0; y < H; y++) { left.push(stripRef(y, 0, Math.round(W * 0.1))); right.push(stripRef(y, Math.round(W * 0.9), W)); }
  const lum = (r) => 0.3 * r[0] + 0.6 * r[1] + 0.1 * r[2];
  const mid = lum(left[H >> 1]);
  let horizon = H;
  for (let y = H >> 1; y < H; y++) if (lum(left[y]) < mid * 0.45) { horizon = y; break; }
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      let a = 1;
      if (y < horizon - 6) {
        const t = x / (W - 1);
        let d = 0;
        for (let c = 0; c < 3; c++) d = Math.max(d, Math.abs(px(x, y, c) - (left[y][c] * (1 - t) + right[y][c] * t)));
        const k = Math.min(Math.max((d - LO) / (HI - LO), 0), 1);
        a = k * k * (3 - 2 * k);
      }
      alpha[y * W + x] = Math.round(a * 255);
    }
  }
}
// enkel houden wat aan de grond vastzit (giraf, takken): losse vlekken in de lucht vallen weg
const keep = new Uint8Array(W * H);
const stack = new Int32Array(W * H);
let sp = 0;
for (let x = 0; x < W; x++) { const i = (H - 1) * W + x; keep[i] = 1; stack[sp++] = i; }
while (sp) {
  const i = stack[--sp], x = i % W, y = (i / W) | 0;
  for (const j of [x > 0 ? i - 1 : -1, x < W - 1 ? i + 1 : -1, y > 0 ? i - W : -1, y < H - 1 ? i + W : -1]) {
    if (j >= 0 && !keep[j] && alpha[j] > 110) { keep[j] = 1; stack[sp++] = j; }
  }
}
for (let i = 0; i < W * H; i++) if (!keep[i]) alpha[i] = 0;
// kleine gaatjes dichten en de rand verzachten
const soft = await sharp(alpha, { raw: { width: W, height: H, channels: 1 } }).blur(1.2).linear(1.6, -40).blur(0.7).toColourspace('b-w').raw().toBuffer({ resolveWithObject: true });
const rgba = await sharp(data, { raw: { width: W, height: H, channels: 3 } }).joinChannel(soft.data, { raw: { width: W, height: H, channels: soft.info.channels } }).png().toBuffer();
for (const w of WIDTHS) await sharp(rgba).resize(w).webp({ quality: 72, alphaQuality: 85 }).toFile(`public/photos/${pick.id}-fg-${w}.webp`);
tiles.push(await sharp({ create: { width: 900, height: 600, channels: 3, background: '#ff00aa' } }).composite([{ input: await sharp(rgba).resize(900).png().toBuffer() }]).jpeg().toBuffer());
tiles.push(await sharp(data, { raw: { width: W, height: H, channels: 3 } }).resize(900).jpeg().toBuffer());
console.log('ok', pick.id);
}
await sharp({ create: { width: 1800, height: 600 * PICKS.length, channels: 3, background: '#000' } })
  .composite(tiles.map((input, i) => ({ input, left: (i % 2) * 900, top: Math.floor(i / 2) * 600 }))).jpeg({ quality: 70 }).toFile('.tmp/cutout-check.jpg');
