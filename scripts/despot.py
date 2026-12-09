"""Haalt een stofvlek (sensor/lens) uit een egale lucht: het schijfje wordt vervangen door een vloeiende invulling
uit de omgeving (genormaliseerde vervaging), met wat korrel zodat het niet glad afsteekt.
Gebruik: .tmp/venv/Scripts/python scripts/despot.py <id> <x> <y> <straal>   (coördinaten in de 2400-versie)
Werkt alle breedtes van public/photos/<id>-<w>.webp bij. Back-up van de onbewerkte versies: .tmp/backup-photos."""
import sys, glob, re
import numpy as np
from PIL import Image, ImageFilter

ident, X, Y, R = sys.argv[1], float(sys.argv[2]), float(sys.argv[3]), float(sys.argv[4])
for path in glob.glob(f'public/photos/{ident}-*.webp'):
    m = re.search(rf'{ident}-(\d+)\.webp$', path)
    if not m: continue
    k = int(m.group(1)) / 2400
    im = Image.open(path).convert('RGB'); a = np.asarray(im).astype(np.float32)
    x, y, r = X * k, Y * k, max(R * k, 3)
    x0, y0, x1, y1 = [int(v) for v in (max(x - 5 * r, 0), max(y - 5 * r, 0), min(x + 5 * r, im.width), min(y + 5 * r, im.height))]
    reg = a[y0:y1, x0:x1]
    yy, xx = np.mgrid[y0:y1, x0:x1]
    d = np.hypot(xx - x, yy - y)
    keep = (d > r).astype(np.float32)
    blur = lambda arr, s: np.asarray(Image.fromarray(arr).filter(ImageFilter.GaussianBlur(s)))
    w = blur((keep * 255).astype(np.uint8), r * 0.9).astype(np.float32) / 255 + 1e-4
    fill = np.stack([blur((reg[..., c] * keep).astype(np.uint8), r * 0.9).astype(np.float32) / w for c in range(3)], -1)
    rng = np.random.default_rng(7)
    grain = (reg - np.stack([blur(reg[..., c].astype(np.uint8), 1.5) for c in range(3)], -1))
    sd = float(grain[d > 2 * r].std())
    fill += rng.normal(0, sd * 0.8, fill.shape[:2])[..., None]
    t = np.clip((r - d) / (0.35 * r) , 0, 1)[..., None]
    a[y0:y1, x0:x1] = reg * (1 - t) + fill * t
    Image.fromarray(np.clip(a, 0, 255).astype(np.uint8)).save(path, quality=90 if k >= 0.6 else 86, method=6)
    print(path, round(sd, 2))
