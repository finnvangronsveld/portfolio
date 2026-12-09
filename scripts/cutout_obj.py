"""Vrijstaand voorwerp voor de interessesectie: achtergrond weg (rembg, lokaal model), bijsnijden tot het voorwerp,
en wegschrijven als doorzichtige WebP op 800 en 1600 px breed.

Gebruik: .tmp/venv/Scripts/python scripts/cutout_obj.py <id> <bronbestand>
Uit: public/interests/<id>-800.webp en <id>-1600.webp
"""
import sys, os
import numpy as np
from PIL import Image, ImageFilter
from rembg import remove, new_session

ident, src = sys.argv[1], sys.argv[2]
im = Image.open(src).convert('RGB')
session = new_session('isnet-general-use')
cut = remove(im, session=session, alpha_matting=False)
a = np.asarray(cut.split()[-1]).astype(np.float32) / 255
a = np.clip((a - 0.35) / 0.4, 0, 1)                      # randen iets harder, geen grijze waas van de studio-achtergrond
alpha = Image.fromarray((a * 255).astype(np.uint8)).filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(0.8))
out = im.convert('RGBA'); out.putalpha(alpha)
ys, xs = np.where(np.asarray(alpha) > 12)
pad = int(0.03 * im.width)
box = (max(xs.min() - pad, 0), max(ys.min() - pad, 0), min(xs.max() + pad, im.width), min(ys.max() + pad, im.height))
out = out.crop(box)
os.makedirs('public/interests', exist_ok=True)
for w in (800, 1600):
    h = round(out.height * w / out.width)
    out.resize((w, h), Image.LANCZOS).save(f'public/interests/{ident}-{w}.webp', quality=88, method=6)
print(ident, out.size, round(out.width / out.height, 3))
