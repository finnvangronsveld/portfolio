"""Voorstelscherm: Finns banner (ATLAZ-fotoshoot) plus een uitsnede van hemzelf, zodat zijn hoofd boven de rand uitsteekt.
Gebruik: .tmp/venv/Scripts/python scripts/banner.py
"""
import numpy as np
from PIL import Image, ImageFilter
from rembg import remove, new_session
SRC = 'G:/My Drive/ATLAZ/Brand/SOCIALS/PHOTOS/V2/BANNER.jpg'
im = Image.open(SRC).convert('RGB'); W, H = im.size
box = (round(0.30 * W), 0, round(0.70 * W), H)                       # enkel het stuk rond Finn naar het model
m = remove(im.crop(box), session=new_session('isnet-general-use'), only_mask=True).convert('L')
a = np.clip((np.asarray(m, dtype=np.float32) / 255 - 0.45) / 0.25, 0, 1)
m = Image.fromarray((a * 255).astype(np.uint8)).filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(1.0))
mask = Image.new('L', (W, H), 0); mask.paste(m, box[:2])
rgba = im.copy(); rgba.putalpha(mask)
for w in (1200, 2400):
    h = round(w * H / W)
    im.resize((w, h), Image.LANCZOS).save(f'public/me/banner-{w}.webp', quality=80, method=5)
    rgba.resize((w, h), Image.LANCZOS).save(f'public/me/banner-fg-{w}.webp', quality=80, alpha_quality=90, method=5)
chk = Image.new('RGB', (1100, round(1100 * H / W)), (255, 0, 170)); s = rgba.resize(chk.size); chk.paste(s, (0, 0), s)
chk.save('.tmp/banner-check.jpg', quality=75); print('ok', W, H)
