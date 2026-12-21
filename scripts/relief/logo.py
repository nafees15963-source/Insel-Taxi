"""Stellt das Logo frei: Weiß wird durchsichtig, das Gelb und die schwarzen Karos im Taxischild bleiben."""
import numpy as np
from PIL import Image

bild = np.array(Image.open('public/logo-original.png').convert('RGB')).astype(float)
gelb = ((bild.max(-1) - bild.min(-1)) / 235 - 0.08).clip(0, 0.9) / 0.9
deckung = ((250 - bild.min(-1)) / 235).clip(0, 1)
ys, xs = np.where(deckung > 0.5)
rand = np.s_[ys.min() : ys.max() + 1, xs.min() : xs.max() + 1]
# Dunkle Stellen behalten ihre Farbe, helle Kanten werden zu durchsichtigem Gelb
dunkel = (bild[..., 0] / np.median(bild[gelb > 0.98], 0)[0]).clip(0, 1)[..., None]
farbe = np.median(bild[gelb > 0.98], 0) * dunkel + np.array([20, 20, 20]) * (1 - dunkel)
o = Image.fromarray(np.dstack([farbe, deckung * 255])[rand].astype('uint8'))
o.resize((round(o.width * 480 / o.height), 480), Image.LANCZOS).save('public/logo-marke.png', optimize=True)
