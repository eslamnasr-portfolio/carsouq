#!/usr/bin/env python3
"""يولّد أيقونات التطبيق (res/mipmap-*) من غير أي ملفات تصميم خارجية.

الاستخدام من جذر المشروع:
    python3 tools/gen_icons.py
محتاج Pillow (pip install pillow).
"""
import os
from PIL import Image, ImageDraw

C1, C2 = (14, 42, 79), (29, 78, 140)
BODY = [(38, 158), (50, 128), (58, 108), (90, 104), (138, 100), (166, 66),
        (206, 64), (250, 64), (282, 96), (342, 108), (370, 114), (376, 138), (378, 158)]
WIN = [(148, 100), (170, 74), (204, 72), (244, 72), (270, 96)]


def lerp(a, b, t):
    return tuple(int(a[i] + (b[i] - a[i]) * t) for i in range(3))


def make(size, path):
    scale = 4
    n = size * scale
    img = Image.new("RGB", (n, n), C1)
    d = ImageDraw.Draw(img)
    for y in range(n):
        d.line([(0, y), (n, y)], fill=lerp(C1, C2, (y / (n - 1)) * 0.85))

    mask = Image.new("L", (n, n), 0)
    ImageDraw.Draw(mask).rounded_rectangle([0, 0, n - 1, n - 1], radius=int(n * 0.22), fill=255)

    sc = n / 400.0 * 0.94
    ox, oy = (n - 400 * sc) / 2.0, (n - 210 * sc) / 2.0 + n * 0.02

    def t(p):
        return (ox + p[0] * sc, oy + p[1] * sc)

    d.polygon([t(p) for p in BODY], fill=(255, 255, 255))
    d.polygon([t(p) for p in WIN], fill=(24, 52, 90))
    for cx in (118, 298):
        x, y = t((cx, 160))
        rr, ri = 24 * sc, 10 * sc
        d.ellipse([x - rr, y - rr, x + rr, y + rr], fill=(255, 255, 255))
        d.ellipse([x - ri, y - ri, x + ri, y + ri], fill=(24, 52, 90))
    d.ellipse([n * 0.78, n * 0.13, n * 0.90, n * 0.25], fill=(242, 106, 27))

    out = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    out.paste(img.resize((size, size), Image.LANCZOS), (0, 0), mask.resize((size, size), Image.LANCZOS))
    out.save(path)


if __name__ == "__main__":
    for bucket, px in {"mdpi": 48, "hdpi": 72, "xhdpi": 96, "xxhdpi": 144, "xxxhdpi": 192}.items():
        folder = os.path.join("res", "mipmap-" + bucket)
        os.makedirs(folder, exist_ok=True)
        target = os.path.join(folder, "ic_launcher.png")
        make(px, target)
        print("wrote", target)
