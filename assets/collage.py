from PIL import Image
import random
OUT = "/downloads/site/public/img/"
W, H = 1081, 800
cols, rows, gap = 3, 2, 6
tw = (W - gap * (cols - 1)) // cols
th = (H - gap * (rows - 1)) // rows
keys = ["w1","w2","w3","w4","w5","w6","w7","w8","w9","d1","d2","d3"]
src = {k: Image.open(OUT + k + ".jpg").convert("RGB") for k in keys}
sets = {
 "c1": ["w1","d1","w4","d3","w9","w6"],
 "c2": ["w2","d2","w7","w5","d1","w3"],
 "c3": ["w3","d3","w9","w1","d2","w7"],
 "c4": ["w4","d1","w6","w2","d3","w8"],
 "c5": ["w5","w7","d3","w2","w6","d1"],
 "c6": ["w6","w1","d2","w8","w4","d3"],
 "c7": ["w7","w5","d1","d2","w3","w2"],
 "c8": ["w8","w6","d2","d3","w9","w4"],
 "c9": ["w9","d3","w1","d1","w3","w6"],
}
def cover(im, w, h, zoom, ox, oy):
    r = max(w / im.width, h / im.height) * zoom
    im2 = im.resize((max(1, int(im.width * r)), max(1, int(im.height * r))), Image.LANCZOS)
    maxx = max(0, im2.width - w)
    maxy = max(0, im2.height - h)
    left = int(maxx * ox)
    top = int(maxy * oy)
    return im2.crop((left, top, left + w, top + h))
for i, (name, ks) in enumerate(sets.items()):
    rnd = random.Random(1000 + i)
    canvas = Image.new("RGB", (W, H), (12, 9, 9))
    for idx, k in enumerate(ks):
        c, r = idx % cols, idx // cols
        if k in ("w5", "w3", "w9", "d3", "w2"):
            tile = cover(src[k], tw, th, 1.0, 0.5, 0.5)
        else:
            tile = cover(src[k], tw, th, rnd.uniform(1.0, 1.3), 0.3 + 0.4 * rnd.random(), 0.3 + 0.4 * rnd.random())
        canvas.paste(tile, (c * (tw + gap), r * (th + gap)))
    canvas.save(OUT + name + ".jpg", "JPEG", quality=88, optimize=True)
print("collages rebuilt")
