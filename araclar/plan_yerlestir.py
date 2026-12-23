"""kat_plani.py çıktısını web'e hazırlar: plan-<tip>.webp ve numaralı plan-<tip>-buyuk.webp"""
import json, sys, subprocess, io
from PIL import Image, ImageDraw, ImageFont
from fontTools.ttLib import TTFont
K, D = sys.argv[1], 'kaynak/varlik/daire/'
v = json.loads(subprocess.check_output(['node', '-e', "import('./kaynak/veri.mjs').then(m=>console.log(JSON.stringify([m.planlar,m.planRozetleri])))"]))
f = TTFont('kaynak/varlik/yazi/oswald-latin-wght-normal.woff2'); f.flavor = None; b = io.BytesIO(); f.save(b)
for t, ad in (('Fidan', 'fidan'), ('Çınar', 'cinar'), ('Meşe', 'mese'), ('Sedir', 'sedir')):
    im = Image.open(f'{K}/{t}.png').convert('RGBA'); im.save(f'{D}plan-{ad}.webp', quality=84, method=6)
    p = 40; o = Image.new('RGBA', (im.width + 2 * p, im.height + 2 * p), '#F3F4EF'); o.alpha_composite(im, (p, p)); u = 4
    r = 21; yz = ImageFont.truetype(io.BytesIO(b.getvalue()), 24 * u); yz.set_variation_by_axes([500]); n = len(v[0][t]['odalar'])
    for i, (x, y) in enumerate(v[1][t]):
        c = Image.new('RGBA', (2 * r * u + 8, 2 * r * u + 8)); d = ImageDraw.Draw(c); m = c.width / 2
        d.ellipse((2, 2, c.width - 3, c.width - 3), fill='#12322A', outline='white', width=2 * u); d.text((m, m), str(i + 1) if i < n else 'B', font=yz, fill='white', anchor='mm')
        c = c.resize((2 * r + 2, 2 * r + 2), Image.LANCZOS); o.alpha_composite(c, (round((x + .3) * 110) + p - r - 1, round((y + 1.55) * 110) + p - r - 1))
    o.convert('RGB').save(f'{D}plan-{ad}-buyuk.webp', quality=86, method=6)
