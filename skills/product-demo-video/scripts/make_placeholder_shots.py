"""Draw stand-in app screenshots so the template renders before you have real screens.

Usage: python3 scripts/make_placeholder_shots.py template/public/shots
Writes one 1440x813 PNG per shot id used by the worked example (O1, R2, ...).
Replace them with your own screenshots (same size, same names) before rendering for real.
"""
import sys, pathlib, random
from PIL import Image, ImageDraw, ImageFont

IDS = ['O1','O2','O3','O4','O5','O6','O9','O10','O12','O13','O16','R2','R5','R6','D2','D4',
       'N2','N4','N5','N10','L1','L2','L5','P1','P2','P7','P9','B2','B8','B11']
W, H = 1440, 813
out = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else 'template/public/shots')
out.mkdir(parents=True, exist_ok=True)

def font(sz):
    for p in [str(pathlib.Path(__file__).resolve().parent.parent / "template/public/fonts/Inter-Bold.otf"), 'public/fonts/Inter-Bold.otf', '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf']:
        try:
            return ImageFont.truetype(p, sz)
        except OSError:
            pass
    return ImageFont.load_default()

for sid in IDS:
    rnd = random.Random(sid)
    im = Image.new('RGB', (W, H), '#f4f7f8')
    d = ImageDraw.Draw(im)
    d.rectangle([0, 0, 260, H], fill='#0f3d3a')                      # sidebar
    d.text((28, 28), 'Your App', font=font(26), fill='white')
    for i in range(10):
        d.rounded_rectangle([20, 100 + i * 52, 240, 136 + i * 52], 8, fill='#14524d' if i else '#14b8a6')
    d.rectangle([260, 0, W, 70], fill='white')                       # top bar
    d.text((290, 22), f'Screen {sid}', font=font(26), fill='#0f3d3a')
    d.rounded_rectangle([W - 420, 16, W - 40, 54], 18, fill='#eef2f3')
    for i in range(4):                                               # stat cards
        x = 290 + i * 280
        d.rounded_rectangle([x, 100, x + 260, 210], 14, fill='white', outline='#dde5e7')
        d.text((x + 20, 116), ['Patients', 'Beds', 'Collected', 'Dues'][i], font=font(18), fill='#5b6b70')
        d.text((x + 20, 146), str(rnd.randint(12, 980)), font=font(40), fill='#0f766e')
    d.rounded_rectangle([290, 240, 860, 780], 14, fill='white', outline='#dde5e7')  # chart
    pts = [(320 + i * 50, 700 - rnd.randint(40, 380)) for i in range(11)]
    d.line(pts, fill='#14b8a6', width=5)
    d.rounded_rectangle([890, 240, 1400, 780], 14, fill='white', outline='#dde5e7')  # table
    for r in range(11):
        y = 270 + r * 44
        d.rectangle([910, y, 1380, y + 30], fill='#f4f7f8' if r % 2 else 'white')
        d.rounded_rectangle([915, y + 8, 915 + rnd.randint(120, 300), y + 22], 6, fill='#cfd8db')
        d.rounded_rectangle([1290, y + 4, 1370, y + 26], 10, fill='#14b8a6' if rnd.random() > .5 else '#fb7185')
    im.save(out / f'{sid}.png')
print('wrote', len(IDS), 'placeholder shots to', out)
