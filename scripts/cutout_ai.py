"""Maakt een headerfoto met losse voorgrondlaag, zodat de naam achter het onderwerp kan staan.
Gebruik: .tmp/venv/Scripts/python scripts/cutout_ai.py <id> <pad naar foto> <ai|sky> [uitsnede|-] [focus]
  ai  = lokaal model (rembg), voor een onderwerp tegen een drukke achtergrond
  sky = alles wat duidelijk donkerder is dan de lucht op dezelfde hoogte (bomen, silhouetten), zonder model
De optionele uitsnede (delen van 0 tot 1, of - voor geen) zet het onderwerp in het midden; focus is het vak rond een
klein onderwerp (delen van het eindbeeld).
Schrijft public/photos/<id>-<breedte>.webp, public/photos/<id>-fg-<breedte>.webp en .tmp/ai-check-<id>.jpg.
"""
import sys
import numpy as np
from PIL import Image, ImageOps, ImageFilter

W, H = 2400, 1600
pid, path, mode = sys.argv[1], sys.argv[2], sys.argv[3]
crop = [float(v) for v in sys.argv[4].split(',')] if len(sys.argv) > 4 and sys.argv[4] != '-' else None

im = ImageOps.exif_transpose(Image.open(path)).convert('RGB')
if crop:
    im = im.crop((round(crop[0] * im.width), round(crop[1] * im.height), round(crop[2] * im.width), round(crop[3] * im.height)))
im = ImageOps.fit(im, (W, H), Image.LANCZOS)

focus = [float(v) for v in sys.argv[5].split(',')] if len(sys.argv) > 5 else None

if mode == 'ai':
    from rembg import remove, new_session
    session = new_session('isnet-general-use')
    if focus:
        # klein onderwerp: het model enkel op dat stuk laten kijken geeft een veel fijner masker
        box = (round(focus[0] * W), round(focus[1] * H), round(focus[2] * W), round(focus[3] * H))
        mask = Image.new('L', (W, H), 0)
        mask.paste(remove(im.crop(box), session=session, only_mask=True).convert('L'), box[:2])
    else:
        mask = remove(im, session=session, only_mask=True).convert('L')
    # harde rand: twijfelzones weg, 1 px naar binnen (geen halo van de achtergrond), dan heel licht verzachten
    a = np.clip((np.asarray(mask, dtype=np.float32) / 255 - 0.45) / 0.25, 0, 1)
    mask = Image.fromarray((a * 255).astype(np.uint8)).filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(0.7))
else:
    lum = np.asarray(im.convert('L'), dtype=np.float32)
    sky = np.percentile(lum, 85, axis=1, keepdims=True)          # helderheid van de lucht per rij
    d = (sky - lum) / np.maximum(sky, 1)
    a = np.clip((d - 0.22) / 0.22, 0, 1)
    mask = Image.fromarray((a * a * (3 - 2 * a) * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(0.8))

for w in (480, 960, 1600, 2400):
    im.resize((w, round(w * H / W)), Image.LANCZOS).save(f'public/photos/{pid}-{w}.webp', quality=78, method=5)
rgba = im.copy(); rgba.putalpha(mask)
for w in (960, 1600, 2400):
    rgba.resize((w, round(w * H / W)), Image.LANCZOS).save(f'public/photos/{pid}-fg-{w}.webp', quality=72, alpha_quality=85, method=5)
check = Image.new('RGB', (900, 600), (255, 0, 170))
small = rgba.resize((900, 600)); check.paste(small, (0, 0), small)
check.save(f'.tmp/ai-check-{pid}.jpg', quality=75)
print('ok', pid)
