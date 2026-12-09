// Contactblad van een fotomap: node scripts/contact.mjs <map> <uit.jpg>
import sharp from 'sharp';
import { readdirSync } from 'node:fs';
import { join } from 'node:path';
const [dir, out] = process.argv.slice(2);
const files = readdirSync(dir).filter(f => /\.jpe?g$/i.test(f)).sort();
const W = 240, H = 160, COLS = 8;
const rows = Math.ceil(files.length / COLS);
const tiles = [];
for (let i = 0; i < files.length; i++) {
  const f = files[i];
  const meta = await sharp(join(dir, f)).metadata();
  const buf = await sharp(join(dir, f)).rotate().resize(W, H, { fit: 'contain', background: '#111' }).jpeg({ quality: 70 }).toBuffer();
  const label = Buffer.from(`<svg width="${W}" height="20"><rect width="100%" height="100%" fill="#000"/><text x="4" y="14" font-size="12" fill="#fff" font-family="Arial">${f.replace(/\.jpe?g$/i,'')} ${meta.width}x${meta.height}</text></svg>`);
  const x = (i % COLS) * W, y = Math.floor(i / COLS) * (H + 20);
  tiles.push({ input: buf, left: x, top: y }, { input: label, left: x, top: y + H });
}
await sharp({ create: { width: W * COLS, height: rows * (H + 20), channels: 3, background: '#111' } }).composite(tiles).jpeg({ quality: 75 }).toFile(out);
console.log(files.length, 'foto\'s ->', out);
