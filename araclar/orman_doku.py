# Gri orman görünümünü tek renk (yosun) saydam WebP'ye çevirir: koyu yer daha örtücü, ışıklı yer daha saydam (en çok %24), gökyüzü boş.
import sys, numpy as np
from PIL import Image
gri, cikti, kalite = sys.argv[1:4]
g = np.asarray(Image.open(gri), np.float32) / 255
orman = g < .97; a, b = np.percentile(g[orman], (3, 97))
k = np.clip((b - g) / (b - a), 0, 1) ** .9
r = np.empty(g.shape + (4,), np.uint8); r[..., :3] = (63, 90, 72); r[..., 3] = np.round(np.where(orman, 5 + 56 * k, 61 * np.clip((1 - g) / .5, 0, 1) * 5 / 61))
Image.fromarray(r, 'RGBA').save(cikti, quality=40, alpha_quality=int(kalite), method=6)
print(cikti, r[..., 3].mean())
