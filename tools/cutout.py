"""Cut an instructor out of the plain studio backdrop.

Fits a smooth (quadratic) model of the backdrop from the image border, marks
pixels far from it as the person, keeps the largest blob that touches the
bottom edge, fills holes (including gaps at the edge of the face, where skin
is close to the peach backdrop) and feathers the edge. Writes an RGBA PNG.

usage: python cutout.py in.jpg out.png [x0,y0,x1,y1 ...]
  optional boxes (in pixels of in.jpg) where warm, light backdrop-coloured
  props such as a chair should be removed.
"""
import sys
import numpy as np
from PIL import Image, ImageFilter
from scipy import ndimage as ndi

src, dst = sys.argv[1], sys.argv[2]
boxes = [tuple(int(v) for v in b.split(',')) for b in sys.argv[3:]]
im = Image.open(src).convert('RGB')
a = np.asarray(im).astype(np.float32)
h, w, _ = a.shape

ys, xs = np.mgrid[0:h, 0:w]
band = (ys < h * 0.06) | (((xs < w * 0.05) | (xs > w * 0.95)) & (ys < h * 0.85))
X = np.stack([np.ones_like(xs), xs / w, ys / h, (xs / w) ** 2, (ys / h) ** 2, xs * ys / (w * h)], -1).astype(np.float32)
coef, *_ = np.linalg.lstsq(X[band], a[band], rcond=None)
bg = X @ coef

d = np.sqrt(((a - bg) ** 2).sum(-1))
fg = d > 28
r, g, b = a[..., 0], a[..., 1], a[..., 2]
warm = (r > 100) & (r > g + 12) & (g > b) & (r - b > 35)
for x0, y0, x1, y1 in boxes:
    zone = (xs >= x0) & (xs < x1) & (ys >= y0) & (ys < y1)
    fg &= ~(ndi.binary_dilation(warm & zone, iterations=3) & zone)
fg = ndi.binary_opening(fg, iterations=2)

# the person: the largest blob touching the bottom edge
lab, n = ndi.label(fg)
cands = [l for l in np.unique(lab[-3:, :]) if l]
sizes = ndi.sum(fg, lab, cands) if cands else ndi.sum(fg, lab, range(1, n + 1))
fg = lab == (cands[int(np.argmax(sizes))] if cands else int(np.argmax(sizes)) + 1)
fg = ndi.binary_closing(fg, iterations=4)
fg = ndi.binary_fill_holes(fg)

# head and neck are convex row by row: close notches at the face's edge with
# a wide closing, then fill each row between its outer edges
top = int(np.where(fg.any(1))[0][0])
head = int(top + (h - top) * 0.17)
rad = max(8, w // 30)
disk = np.hypot(*np.mgrid[-rad:rad + 1, -rad:rad + 1]) <= rad
pad = rad + 2
region = np.pad(fg[top:head], pad)
fg[top:head] |= ndi.binary_closing(region, structure=disk)[pad:-pad, pad:-pad]
for y in range(top, min(head, h)):
    row = np.where(fg[y])[0]
    if row.size:
        fg[y, row[0]:row[-1] + 1] = True

m = Image.fromarray((fg * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(1.6))
# pull the edge in slightly so no peach halo survives
m = Image.fromarray(np.clip((np.asarray(m).astype(np.float32) - 60) * 255 / 195, 0, 255).astype(np.uint8))
out = im.copy(); out.putalpha(m)
out.save(dst, optimize=True)
