// Verkleint een selectie foto's uit Google Drive naar public/photos (WebP, 3 breedtes)
// en schrijft src/data/photos.json. Originelen komen nooit in de repo.
// Gebruik: npm run photos
import sharp from 'sharp';
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const SRC = 'G:/My Drive/Afbeeldingen/WALLPAPERS/DESKTOP';
const OUT = 'public/photos';
const WIDTHS = [480, 960, 1600, 2400];
// id, bestand, alt-tekst (nl/en), uitsnede-verhouding
const PICKS = [
  { id: 'giraf',    file: 'SAF-230.jpg', ratio: 3 / 2, nl: 'Giraf als silhouet tegen een avondlucht', en: 'Giraffe silhouetted against an evening sky' },
  { id: 'olifant',  file: 'SAF-360.jpg', ratio: 3 / 2, nl: 'Olifant met jong steekt een zandweg over', en: 'Elephant and calf crossing a dirt road' },
  { id: 'leeuw',    file: 'SAF-389.jpg', ratio: 3 / 2, nl: 'Leeuw en leeuwin in hoog droog gras', en: 'Lion and lioness in tall dry grass' },
  { id: 'golven',   file: 'SAF-509.jpg', ratio: 3 / 2, nl: 'Golven breken op rotsen onder een grijze lucht', en: 'Waves breaking on rocks under a grey sky' },
  { id: 'silhouet', file: 'SAF-447.jpg', ratio: 3 / 2, nl: 'Silhouet van een persoon voor de lage zon', en: 'Silhouette of a person in front of the low sun' },
  { id: 'boom',     file: 'SAF-219.jpg', ratio: 3 / 2, nl: 'Boom op een heuvel bij zonsondergang', en: 'Tree on a hill at sunset' },
  { id: 'zon',      file: 'SAF-246.jpg', ratio: 3 / 2, nl: 'Kale boom naast de ondergaande zon', en: 'Bare tree beside the setting sun' },
];

mkdirSync(OUT, { recursive: true });
mkdirSync('src/data', { recursive: true });
const manifest = [];
for (const p of PICKS) {
  for (const w of WIDTHS) {
    const h = Math.round(w / p.ratio);
    await sharp(join(SRC, p.file)).rotate().resize(w, h, { fit: 'cover' }).webp({ quality: 78 }).toFile(join(OUT, `${p.id}-${w}.webp`));
  }
  manifest.push({ id: p.id, ratio: p.ratio, widths: WIDTHS, alt: { nl: p.nl, en: p.en } });
  console.log('ok', p.id);
}
writeFileSync('src/data/photos.json', JSON.stringify(manifest, null, 2));
