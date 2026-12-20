"""Pre-upscale screenshots 2x (Lanczos + light unsharp mask) for the vertical cut.

The 9:16 cut zooms deep into small UI. Zooming a 1440 px screenshot in the browser blurs it,
so we upscale once, offline, with a good filter and let VScreen.tsx cap zoom at MAX_PX (1.7)
screen pixels per source pixel.

Usage: python3 scripts/upscale2x.py template/public/shots template/public/shots2x
"""
import sys, pathlib
from PIL import Image, ImageFilter

src, dst = map(pathlib.Path, sys.argv[1:3])
dst.mkdir(parents=True, exist_ok=True)
for p in sorted(src.glob('*.png')):
    im = Image.open(p).convert('RGB')
    im = im.resize((im.width * 2, im.height * 2), Image.LANCZOS)
    im = im.filter(ImageFilter.UnsharpMask(radius=1.6, percent=70, threshold=2))
    im.save(dst / p.name, optimize=True)
    print(p.name, im.size)
