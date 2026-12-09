"""Schuift het onderwerp omlaag door de egale lucht bovenaan uit te rekken (geen AI, enkel de bovenste strook).
Gebruik: .tmp/venv/Scripts/python scripts/extend_sky.py <in.jpg> <uit.jpg> <strook 0..1> <extra 0..1>
De bovenste <strook> van de foto wordt uitgerekt tot <strook + extra>; onderaan valt <extra> weg, de verhouding blijft.
"""
import sys
from PIL import Image
src, out, band, extra = sys.argv[1], sys.argv[2], float(sys.argv[3]), float(sys.argv[4])
im = Image.open(src).convert('RGB'); W, H = im.size
b, e = round(band * H), round(extra * H)
res = Image.new('RGB', (W, H))
res.paste(im.crop((0, 0, W, b)).resize((W, b + e), Image.BICUBIC), (0, 0))
res.paste(im.crop((0, b, W, H - e)), (0, b + e))
res.save(out, quality=95)
