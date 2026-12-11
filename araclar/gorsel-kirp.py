"""Crop Divit store screenshots into the focused site images (webp).

Usage: python araclar/gorsel-kirp.py <app-repo>/divit/magaza/goruntuler assets/img
The English page uses the en-US captures; the Turkish page and the dark shot use the TR set.
"""
import sys
from PIL import Image

KAYNAK = sys.argv[1]
HEDEF = sys.argv[2]

ISLER = [
    # (source, crop box, output size, output name)
    ("en-US/raw-3.png", (830, 30, 2430, 1030), (1600, 1000), "yaz-en.webp"),
    ("en-US/raw-2.png", (930, 0, 2690, 1100), (1600, 1000), "renk-en.webp"),
    ("en-US/raw-5.png", (660, 110, 3280, 1290), (1600, 720), "dosya-en.webp"),
    ("en-US/raw-1.png", (400, 0, 2800, 1200), (2000, 1000), "bant-en.webp"),
    ("3-kitap.png", (532, 60, 2132, 1060), (1600, 1000), "yaz.webp"),
    ("1-renk.png", (464, 0, 2264, 1125), (1600, 1000), "renk.webp"),
    ("5-panel.png", (330, 0, 2730, 1500), (1600, 1000), "dosya.webp"),
    ("4-koyu.png", (426, 0, 2266, 1150), (1600, 1000), "koyu.webp"),
    ("2-senaryo.png", (166, 0, 2566, 1200), (2000, 1000), "bant.webp"),
]

for kaynak, kutu, boyut, ad in ISLER:
    im = Image.open(f"{KAYNAK}/{kaynak}").convert("RGB").crop(kutu)
    if im.size != boyut:
        im = im.resize(boyut, Image.LANCZOS)
    im.save(f"{HEDEF}/{ad}", "WEBP", quality=84, method=6)
    print(ad, im.size)
