"""Blur personal data (names, phones, addresses, IDs) in screenshots before they go anywhere.

Usage: python3 scripts/blur.py spec.json <raw_dir> <out_dir>

spec.json maps an output shot id to a source image and a list of [x0, y0, x1, y1] boxes:
  {"O1": {"src": "Owner-Admin/img-001.png", "boxes": [[452,108,612,142], [58,742,205,800]]}}
Coordinates are in source pixels. Open the image, find each name or number, add a box.
A shot with "boxes": [] is copied as is. Every output must be checked by eye afterwards.
"""
import sys, json, pathlib
from PIL import Image, ImageFilter

spec = json.loads(pathlib.Path(sys.argv[1]).read_text())
raw, out = pathlib.Path(sys.argv[2]), pathlib.Path(sys.argv[3])
out.mkdir(parents=True, exist_ok=True)
for sid, item in spec.items():
    im = Image.open(raw / item['src']).convert('RGB')
    for b in item.get('boxes', []):
        b = tuple(int(v) for v in b)
        im.paste(im.crop(b).filter(ImageFilter.GaussianBlur(item.get('radius', 7))), b[:2])
    im.save(out / f'{sid}.png')
    print(sid, len(item.get('boxes', [])), 'boxes')
