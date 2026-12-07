import random
from PIL import Image, ImageDraw, ImageFont, ImageFilter

W, H = 1600, 1200
A = "/downloads/site/assets/"
OUT = "/downloads/site/public/img/"

CRIMSON_DEEP = (44, 6, 9)
CRIMSON = (118, 14, 21)
CRIMSON_MID = (146, 22, 28)
CRIMSON_LIGHT = (172, 38, 42)
CHARCOAL = (12, 10, 10)
INK = (24, 20, 20)
GOLD = (201, 162, 75)
GOLD_LIGHT = (231, 199, 128)
IVORY = (244, 239, 231)
MUTED = (150, 140, 132)

def F(name, size):
    return ImageFont.truetype(A + name, size)

def poppins(size, weight="Regular"):
    return F(f"Poppins-{weight}.ttf", size)

def playfair(size):
    f = ImageFont.truetype(A + "PlayfairDisplay-Bold.ttf", size)
    try:
        f.set_variation_by_name("Bold")
    except Exception:
        pass
    return f

def base(glow=True, grid=True):
    img = Image.new("RGB", (W, H), CHARCOAL)
    d = ImageDraw.Draw(img)
    top = (38, 9, 12)
    bot = (10, 7, 7)
    for y in range(H):
        t = y / H
        c = tuple(int(top[i] + (bot[i] - top[i]) * t) for i in range(3))
        d.line([(0, y), (W, y)], fill=c)
    if glow:
        g = Image.new("L", (W, H), 0)
        gd = ImageDraw.Draw(g)
        gd.ellipse([W * 0.42, -H * 0.45, W * 1.3, H * 0.85], fill=120)
        g = g.filter(ImageFilter.GaussianBlur(170))
        red = Image.new("RGB", (W, H), (126, 16, 22))
        img = Image.composite(red, img, g.point(lambda v: int(v * 0.8)))
    if grid:
        ov = Image.new("RGBA", (W, H), (0, 0, 0, 0))
        od = ImageDraw.Draw(ov)
        for x in range(0, W, 80):
            od.line([(x, 0), (x, H)], fill=GOLD + (14,))
        for y in range(0, H, 80):
            od.line([(0, y), (W, y)], fill=GOLD + (14,))
        img = Image.alpha_composite(img.convert("RGBA"), ov).convert("RGB")
    return img

def vignette(img, strength=150):
    m = Image.radial_gradient("L").resize((W, H), Image.LANCZOS)
    m = m.point(lambda v: int(v * strength / 255))
    dark = Image.new(img.mode, (W, H), (6, 4, 4) if img.mode == "RGB" else (6, 4, 4, 255))
    return Image.composite(dark, img, m)

def grain(img, amt=0.05):
    n = Image.effect_noise((W, H), 28).convert("RGB")
    if img.mode == "RGBA":
        n = n.convert("RGBA")
    return Image.blend(img, n, amt)

def spaced(d, xy, text, font, fill, spacing=8):
    x, y = xy
    for ch in text:
        d.text((x, y), ch, font=font, fill=fill)
        x += d.textlength(ch, font=font) + spacing

def label(img, text="PLACEHOLDER ARTWORK"):
    d = ImageDraw.Draw(img)
    f = poppins(22, "Medium")
    spaced(d, (70, H - 66), text, f, (201, 162, 75, 220) if img.mode == "RGBA" else GOLD, 5)
    return img

def shadow(img, box, blur=40, alpha=120):
    sh = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    ImageDraw.Draw(sh).ellipse(box, fill=(0, 0, 0, alpha))
    sh = sh.filter(ImageFilter.GaussianBlur(blur))
    return Image.alpha_composite(img.convert("RGBA"), sh)

def save(img, name, q=90):
    img = vignette(img)
    img = grain(img)
    img = label(img)
    img.convert("RGB").save(OUT + name, "JPEG", quality=q, optimize=True)
    print(name, "ok")

def new(glow=True, grid=True):
    return base(glow=glow, grid=grid).convert("RGBA")

# 1. Monogram construction
img = new()
d = ImageDraw.Draw(img)
cx, cy, r = 820, 600, 330
d.ellipse([cx - r, cy - r, cx + r, cy + r], outline=GOLD + (190,), width=3)
d.ellipse([cx - r + 26, cy - r + 26, cx + r - 26, cy + r - 26], outline=GOLD + (60,), width=1)
d.line([(cx - r - 90, cy), (cx + r + 90, cy)], fill=GOLD + (70,), width=1)
d.line([(cx, cy - r - 90), (cx, cy + r + 90)], fill=GOLD + (70,), width=1)
f = playfair(560)
t = "A"
bb = d.textbbox((0, 0), t, font=f)
d.text((cx - (bb[2] - bb[0]) / 2 - bb[0], cy - (bb[3] - bb[1]) / 2 - bb[1] - 10), t, font=f, fill=GOLD_LIGHT)
d.text((150, 150), "MARK / CONSTRUCTION", font=poppins(26, "Medium"), fill=IVORY + (215,))
d.text((150, 196), "Primary logotype \u00b7 grid ratio 1:1.618", font=poppins(24), fill=MUTED + (230,))
save(img, "w1.jpg")

# 2. Packaging set
img = new()
img = shadow(img, [360, 950, 1250, 1120], 50, 150)
d = ImageDraw.Draw(img)
d.rounded_rectangle([420, 400, 800, 1010], 10, fill=IVORY)
d.rounded_rectangle([420, 400, 800, 560], 10, fill=CRIMSON_MID)
d.rectangle([420, 540, 800, 560], fill=CRIMSON_MID)
d.text((470, 610), "NOOR", font=poppins(58, "SemiBold"), fill=INK)
d.text((470, 686), "BOTANICAL", font=poppins(24, "Medium"), fill=(90, 84, 78))
d.line([(470, 740), (750, 740)], fill=GOLD, width=2)
d.text((470, 770), "Face oil \u00b7 30 ml", font=poppins(22), fill=(110, 104, 98))
d.rounded_rectangle([840, 520, 1130, 1010], 8, fill=CRIMSON_MID)
d.rounded_rectangle([856, 536, 1114, 994], 6, outline=GOLD + (200,), width=2)
d.text((905, 700), "N", font=playfair(150), fill=GOLD_LIGHT)
d.text((905, 880), "SERUM", font=poppins(20, "Medium"), fill=IVORY + (220,))
d.rounded_rectangle([1170, 620, 1420, 1010], 8, fill=(30, 22, 20))
d.rounded_rectangle([1170, 620, 1420, 700], 8, fill=GOLD)
d.text((1215, 740), "NOOR", font=poppins(26, "SemiBold"), fill=IVORY)
d.text((1215, 782), "gift set", font=poppins(20), fill=(160, 148, 138))
d.text((150, 150), "PACKAGING SYSTEM", font=poppins(26, "Medium"), fill=IVORY + (215,))
save(img, "w2.jpg")

# 3. Editorial spread
img = new()
p1 = Image.new("RGBA", (620, 800), IVORY + (255,))
d1 = ImageDraw.Draw(p1)
d1.rectangle([0, 0, 620, 250], fill=CRIMSON_MID)
d1.text((44, 90), "MERIDIAN", font=poppins(30, "SemiBold"), fill=IVORY)
d1.text((44, 150), "ANNUAL PROFILE 2026", font=poppins(18, "Medium"), fill=(245, 225, 200))
for i in range(9):
    d1.rounded_rectangle([44, 320 + i * 42, 44 + (300 if i % 3 else 420), 336 + i * 42], 4, fill=(214, 206, 196))
d1.line([(44, 740), (200, 740)], fill=GOLD, width=3)
p2 = Image.new("RGBA", (620, 800), IVORY + (255,))
d2 = ImageDraw.Draw(p2)
d2.text((44, 70), "Strategy", font=playfair(74), fill=INK)
d2.text((44, 160), "in print.", font=playfair(74), fill=CRIMSON_MID)
for i in range(11):
    d2.rounded_rectangle([44, 300 + i * 38, 44 + (420 if i % 4 else 300), 314 + i * 38], 4, fill=(214, 206, 196))
d2.rounded_rectangle([44, 740, 330, 748], 4, fill=GOLD)
img.alpha_composite(p1.rotate(-2, expand=True, resample=Image.BICUBIC), (170, 200))
img.alpha_composite(p2.rotate(2, expand=True, resample=Image.BICUBIC), (800, 200))
d = ImageDraw.Draw(img)
d.text((150, 110), "EDITORIAL / CORPORATE PROFILE", font=poppins(26, "Medium"), fill=IVORY + (215,))
save(img, "w3.jpg")

# 4. Stationery
img = new()
d = ImageDraw.Draw(img)
d.rounded_rectangle([300, 260, 1300, 900], 6, fill=(232, 225, 214))
d.rounded_rectangle([300, 260, 1300, 300], 6, fill=CRIMSON_MID)
c = Image.new("RGBA", (900, 520), (18, 14, 13, 255))
dc = ImageDraw.Draw(c)
dc.rounded_rectangle([16, 16, 884, 504], 4, outline=GOLD + (210,), width=2)
dc.text((70, 120), "ATLAS", font=poppins(72, "SemiBold"), fill=GOLD_LIGHT)
dc.text((72, 220), "studio identity", font=poppins(22), fill=(178, 166, 156))
dc.line([(70, 300), (330, 300)], fill=GOLD, width=2)
dc.text((70, 330), "hello@yourbrand.com", font=poppins(20), fill=(198, 186, 176))
img.alpha_composite(c.rotate(-7, expand=True, resample=Image.BICUBIC), (430, 470))
c2 = Image.new("RGBA", (900, 520), (244, 239, 231, 255))
dc2 = ImageDraw.Draw(c2)
dc2.rounded_rectangle([16, 16, 884, 504], 4, outline=(118, 14, 21, 90), width=2)
dc2.text((70, 120), "A", font=playfair(230), fill=(118, 14, 21, 255))
dc2.text((70, 380), "ATLAS STUDIO", font=poppins(26, "SemiBold"), fill=(30, 26, 24))
dc2.text((70, 420), "cairo, egypt", font=poppins(18), fill=(120, 110, 104))
img.alpha_composite(c2.rotate(9, expand=True, resample=Image.BICUBIC), (330, 380))
d.text((150, 120), "STATIONERY SUITE", font=poppins(26, "Medium"), fill=IVORY + (215,))
save(img, "w4.jpg")

# 5. Poster typography
img = base(glow=False, grid=True).convert("RGBA")
ov = Image.new("RGBA", (W, H), (110, 12, 19, 255))
img = Image.alpha_composite(img, ov)
d = ImageDraw.Draw(img)
f = playfair(230)
d.text((140, 250), "BRAND", font=f, fill=IVORY)
d.text((140, 480), "IN MOTION", font=f, fill=GOLD_LIGHT)
d.line([(148, 760), (760, 760)], fill=IVORY + (200,), width=3)
d.text((148, 800), "A campaign system for a Cairo studio", font=poppins(30), fill=(248, 232, 222))
d.text((1330, 60), "01", font=playfair(190), fill=(255, 255, 255, 44))
d.text((150, 120), "CAMPAIGN / POSTER", font=poppins(26, "Medium"), fill=(250, 236, 226))
save(img, "w5.jpg")

# 6. Pattern system
img = new()
ov = Image.new("RGBA", (W, H), (0, 0, 0, 0))
od = ImageDraw.Draw(ov)
step = 150
for gy in range(-1, H // step + 2):
    for gx in range(-1, W // step + 2):
        cx = gx * step + (step // 2 if gy % 2 else 0)
        cy = gy * step
        od.polygon([(cx, cy - 44), (cx + 44, cy), (cx, cy + 44), (cx - 44, cy)], outline=GOLD + (46,))
img = Image.alpha_composite(img, ov)
d = ImageDraw.Draw(img)
d.rounded_rectangle([560, 330, 1040, 900], 14, fill=IVORY + (255,))
d.rounded_rectangle([580, 350, 1020, 880], 10, outline=GOLD + (170,), width=2)
d.text((730, 470), "A", font=playfair(230), fill=CRIMSON_MID)
d.text((655, 720), "ATLAS STUDIO", font=poppins(26, "SemiBold"), fill=INK)
d.text((690, 762), "identity system", font=poppins(20), fill=(120, 112, 106))
d.text((150, 150), "PATTERN & MONOGRAM TILE", font=poppins(26, "Medium"), fill=IVORY + (215,))
save(img, "w6.jpg")

# 7. Digital screens
img = new()
d = ImageDraw.Draw(img)
def phone(x, y, screen):
    d.rounded_rectangle([x, y, x + 400, y + 800], 42, fill=(20, 16, 15))
    d.rounded_rectangle([x + 14, y + 14, x + 386, y + 786], 32, fill=screen)
    return x + 14, y + 14
sx, sy = phone(330, 220, IVORY)
d.rectangle([sx, sy, sx + 372, sy + 230], fill=CRIMSON_MID)
d.text((sx + 30, sy + 70), "VITA", font=poppins(34, "SemiBold"), fill=IVORY)
d.text((sx + 30, sy + 120), "clinic campaign", font=poppins(18), fill=(250, 226, 214))
for i in range(3):
    d.rounded_rectangle([sx + 26, sy + 260 + i * 120, sx + 346, sy + 350 + i * 120], 16, fill=(232, 226, 216))
    d.rounded_rectangle([sx + 44, sy + 280 + i * 120, sx + 210, sy + 296 + i * 120], 6, fill=(196, 188, 178))
    d.rounded_rectangle([sx + 44, sy + 312 + i * 120, sx + 300, sy + 324 + i * 120], 6, fill=(210, 202, 192))
d.rounded_rectangle([sx + 26, sy + 640, sx + 346, sy + 700], 30, fill=CRIMSON_MID)
d.text((sx + 120, sy + 656), "Book now", font=poppins(20, "Medium"), fill=IVORY)
sx2, sy2 = phone(900, 220, (18, 14, 13))
d.text((sx2 + 30, sy2 + 60), "SOLIS", font=poppins(32, "SemiBold"), fill=GOLD_LIGHT)
for i in range(4):
    hgt = [120, 190, 90, 230][i]
    d.rounded_rectangle([sx2 + 40 + i * 78, sy2 + 500 - hgt, sx2 + 100 + i * 78, sy2 + 500], 10, fill=CRIMSON_LIGHT)
d.line([(sx2 + 34, sy2 + 520), (sx2 + 340, sy2 + 520)], fill=GOLD + (200,), width=2)
for i in range(3):
    d.rounded_rectangle([sx2 + 40, sy2 + 560 + i * 54, sx2 + 330, sy2 + 574 + i * 54], 6, fill=(70, 60, 56))
d.text((150, 120), "SOCIAL / DIGITAL SYSTEM", font=poppins(26, "Medium"), fill=IVORY + (215,))
save(img, "w7.jpg")

# 8. Signage
img = base(grid=False).convert("RGBA")
glow = Image.new("RGBA", (W, H), (0, 0, 0, 0))
ImageDraw.Draw(glow).ellipse([300, 350, 1300, 850], fill=(201, 162, 75, 70))
glow = glow.filter(ImageFilter.GaussianBlur(120))
img = Image.alpha_composite(img, glow)
d = ImageDraw.Draw(img)
f = poppins(150, "SemiBold")
txt = "S T U D I O"
tw = d.textlength(txt, font=f)
d.text(((W - tw) / 2, 520), txt, font=f, fill=GOLD_LIGHT)
d.line([(W / 2 - 260, 730), (W / 2 + 260, 730)], fill=GOLD + (200,), width=2)
d.text((W / 2 - 120, 770), "CAIRO \u00b7 EGYPT", font=poppins(24, "Medium"), fill=(226, 214, 202))
d.text((150, 120), "SIGNAGE & SPACE", font=poppins(26, "Medium"), fill=IVORY + (215,))
save(img, "w8.jpg")

# 9. Guidelines
img = new()
d = ImageDraw.Draw(img)
sw = [CRIMSON_DEEP, CRIMSON, CRIMSON_LIGHT, GOLD, IVORY, (30, 26, 24)]
names = ["#2C0609", "#760E15", "#AC262A", "#C9A24B", "#F4EFE7", "#1E1A18"]
for i, c in enumerate(sw):
    x = 160 + i * 215
    d.rounded_rectangle([x, 240, x + 180, 420], 10, fill=c + (255,), outline=(255, 255, 255, 30), width=1)
    d.text((x, 436), names[i], font=poppins(18), fill=MUTED + (235,))
d.text((160, 540), "Aa", font=playfair(240), fill=IVORY)
d.text((470, 560), "Poppins \u00b7 Playfair", font=poppins(30, "Medium"), fill=GOLD_LIGHT)
d.text((470, 606), "Display 96 / 64 / 40  \u00b7  Body 18 / 16", font=poppins(22), fill=MUTED + (240,))
d.line([(470, 660), (900, 660)], fill=GOLD + (180,), width=2)
for i in range(3):
    d.rounded_rectangle([470, 700 + i * 40, 470 + (620 if i == 0 else 540 - i * 60), 714 + i * 40], 5, fill=(120, 108, 100, 200))
d.text((160, 120), "BRAND GUIDELINES", font=poppins(26, "Medium"), fill=IVORY + (215,))
save(img, "w9.jpg")

# detail images
img = new()
d = ImageDraw.Draw(img)
d.rounded_rectangle([260, 180, 1340, 1020], 8, fill=IVORY + (255,))
for x in range(300, 1340, 60):
    d.line([(x, 180), (x, 1020)], fill=(206, 198, 188, 90), width=1)
d.rectangle([260, 180, 1340, 300], fill=CRIMSON_MID)
d.text((320, 212), "STATIONERY / FLATLAY", font=poppins(26, "Medium"), fill=IVORY)
d.text((320, 400), "Brand", font=playfair(120), fill=INK)
d.text((320, 520), "foundations", font=playfair(120), fill=CRIMSON_MID)
d.line([(320, 700), (700, 700)], fill=GOLD, width=3)
for i in range(4):
    d.rounded_rectangle([320, 740 + i * 40, 320 + (520 if i % 2 else 420), 754 + i * 40], 5, fill=(206, 198, 188))
save(img, "d1.jpg")

img = new(glow=False)
d = ImageDraw.Draw(img)
d.rectangle([0, 0, W, H], fill=(96, 11, 17))
g = Image.new("RGBA", (W, H), (0, 0, 0, 0))
ImageDraw.Draw(g).ellipse([200, 100, 1200, 1100], fill=(201, 162, 75, 60))
img = Image.alpha_composite(img, g.filter(ImageFilter.GaussianBlur(160)))
d = ImageDraw.Draw(img)
d.text((560, 470), "A", font=playfair(420), fill=GOLD_LIGHT)
d.text((470, 900), "GOLD FOIL ON CRIMSON BOARD", font=poppins(26, "Medium"), fill=(246, 232, 218))
save(img, "d2.jpg")

img = new()
d = ImageDraw.Draw(img)
d.rounded_rectangle([380, 140, 1220, 1060], 6, fill=IVORY + (255,))
d.text((440, 220), "01", font=playfair(300), fill=CRIMSON_MID)
d.text((440, 560), "Editorial grid", font=poppins(40, "SemiBold"), fill=INK)
d.line([(440, 640), (900, 640)], fill=GOLD, width=3)
for i in range(6):
    d.rounded_rectangle([440, 700 + i * 46, 440 + (620 if i % 3 else 420), 716 + i * 46], 5, fill=(210, 202, 192))
d.rectangle([900, 140, 1220, 420], fill=CRIMSON_MID)
save(img, "d3.jpg")

# portrait: crop to 4:5 and upscale
p = Image.open("/downloads/image-d93b3a9a.jpg").convert("RGB")
w, h = p.size
tw = int(h * 0.8)
left = (w - tw) // 2
p2 = p.crop((left, 0, left + tw, h)).resize((tw * 2, h * 2), Image.LANCZOS)
p2 = p2.filter(ImageFilter.UnsharpMask(radius=1.4, percent=70, threshold=3))
p2.save("/downloads/site/public/portrait.jpg", "JPEG", quality=94, optimize=True)
print("portrait", p2.size)
