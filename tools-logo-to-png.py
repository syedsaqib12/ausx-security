"""
Turn the AusX logo JPEG (bright artwork on a near-black navy field) into a
transparent PNG.

The artwork is additive/glowing, so the right conversion is luminance-to-alpha:
  alpha = how bright the pixel is above the background floor
  rgb   = the pixel un-premultiplied by that alpha
Composited normally, the result looks identical to the original on dark
backgrounds but has no rectangle around it.
"""
import sys
from PIL import Image

SRC = sys.argv[1]
DST = sys.argv[2]

im = Image.open(SRC).convert("RGB")
w, h = im.size
px = im.load()

# Sample the four corners to find the background floor.
corners = [px[2, 2], px[w - 3, 2], px[2, h - 3], px[w - 3, h - 3]]
floor = max(max(c) for c in corners)
floor = min(floor + 6, 70)          # small margin, never eat the artwork
print(f"source {w}x{h}  corner floor -> {floor}")

out = Image.new("RGBA", (w, h))
op = out.load()
span = 255.0 - floor

for y in range(h):
    for x in range(w):
        r, g, b = px[x, y]
        m = max(r, g, b)
        if m <= floor:
            op[x, y] = (0, 0, 0, 0)
            continue
        a = (m - floor) / span
        if a > 1.0:
            a = 1.0
        # un-premultiply so normal alpha compositing matches the original
        inv = 1.0 / a
        op[x, y] = (
            min(255, int(r * inv)),
            min(255, int(g * inv)),
            min(255, int(b * inv)),
            int(a * 255),
        )

# trim the empty border
bbox = out.getbbox()
if bbox:
    pad = 8
    l, t, rr, bb = bbox
    bbox = (max(0, l - pad), max(0, t - pad), min(w, rr + pad), min(h, bb + pad))
    out = out.crop(bbox)
    print(f"cropped to {out.size[0]}x{out.size[1]}")

out.save(DST, "PNG", optimize=True)
print(f"wrote {DST}")
