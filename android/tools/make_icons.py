#!/usr/bin/env python3
"""Generates the launcher icons for the disguises (activity-alias) of the Kunhã app.

Run from anywhere:  python3 android/tools/make_icons.py
Needs Pillow. Outputs (committed to the repo):
  android/app/src/main/res/mipmap-<dpi>/ic_<name>.png              legacy icon (API 24-25)
  android/app/src/main/res/mipmap-<dpi>/ic_<name>_foreground.png   adaptive foreground
  android/app/src/main/res/mipmap-anydpi-v26/ic_<name>.xml         adaptive icon
  android/app/src/main/res/values/ic_colors.xml                    background colors
  icons/disfarce/<name>.png                                        512 px preview for the web picker

Everything is drawn on a 1024 px canvas that represents the 108 dp adaptive
foreground; glyphs stay inside the 66 dp safe zone so no launcher mask cuts them.
"""
import os
import math

from PIL import Image, ImageDraw

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
RES = os.path.join(ROOT, "android", "app", "src", "main", "res")
PREVIEW = os.path.join(ROOT, "icons", "disfarce")

S = 1024          # canvas = 108 dp
C = S // 2
DPI = {"mdpi": 1, "hdpi": 1.5, "xhdpi": 2, "xxhdpi": 3, "xxxhdpi": 4}

BG = {
    "kunha": "#4C1D95",
    "receitas": "#F28C28",
    "calculadora": "#2B2B2B",
    "tempo": "#3B9EFF",
    "maquiagem": "#E8A0B4",
    "notas": "#F6C945",
}


def canvas():
    return Image.new("RGBA", (S, S), (0, 0, 0, 0))


def rr(d, box, r, fill):
    d.rounded_rectangle(box, radius=r, fill=fill)


# ------------------------------------------------------------------ glyphs

def g_kunha():
    """White "ã" taken from the PWA's maskable icon."""
    src = Image.open(os.path.join(ROOT, "icons", "maskable-512.png")).convert("RGB").resize((S, S), Image.LANCZOS)
    r, g, b = src.split()
    # white glyph on purple: green channel is ~29 on the background, 255 on the glyph
    alpha = g.point(lambda v: max(0, min(255, int((v - 40) * 255 / (235 - 40)))))
    im = Image.new("RGBA", (S, S), (255, 255, 255, 0))
    im.putalpha(alpha)
    return im


def g_receitas():
    im = canvas()
    d = ImageDraw.Draw(im)
    w = "#FFFFFF"
    # bowl
    d.pieslice((C - 250, 380, C + 250, 820), 0, 180, fill=w)
    rr(d, (C - 280, 575, C + 280, 625), 25, w)
    rr(d, (C - 90, 800, C + 90, 830), 15, w)
    # steam
    for dx in (-110, 0, 110):
        x = C + dx
        pts = []
        for i in range(0, 41):
            t = i / 40
            y = 530 - t * 200
            pts.append((x + 22 * math.sin(t * 2 * math.pi), y))
        d.line(pts, fill=w, width=30, joint="curve")
        d.ellipse((pts[0][0] - 15, pts[0][1] - 15, pts[0][0] + 15, pts[0][1] + 15), fill=w)
        d.ellipse((pts[-1][0] - 15, pts[-1][1] - 15, pts[-1][0] + 15, pts[-1][1] + 15), fill=w)
    return im


def g_calculadora():
    im = canvas()
    d = ImageDraw.Draw(im)
    # display
    rr(d, (C - 230, 260, C + 230, 380), 30, "#CFE3D4")
    rr(d, (C + 40, 300, C + 190, 340), 12, "#6B8F75")
    # keys 3x3
    k, gap = 130, 35
    x0 = C - (3 * k + 2 * gap) // 2
    y0 = 420
    for row in range(3):
        for col in range(3):
            x = x0 + col * (k + gap)
            y = y0 + row * (k + gap)
            color = "#F28C28" if (row == 2 and col == 2) else "#D9D9D9"
            rr(d, (x, y, x + k, y + k), 28, color)
    # "=" on the orange key
    x = x0 + 2 * (k + gap)
    y = y0 + 2 * (k + gap)
    rr(d, (x + 32, y + 42, x + k - 32, y + 58), 8, "#FFFFFF")
    rr(d, (x + 32, y + 72, x + k - 32, y + 88), 8, "#FFFFFF")
    return im


def g_tempo():
    im = canvas()
    d = ImageDraw.Draw(im)
    # sun with rays
    sx, sy, sr = C - 90, C - 90, 130
    for i in range(8):
        a = i * math.pi / 4
        x1, y1 = sx + math.cos(a) * (sr + 30), sy + math.sin(a) * (sr + 30)
        x2, y2 = sx + math.cos(a) * (sr + 85), sy + math.sin(a) * (sr + 85)
        d.line((x1, y1, x2, y2), fill="#FFD23F", width=34)
        d.ellipse((x2 - 17, y2 - 17, x2 + 17, y2 + 17), fill="#FFD23F")
    d.ellipse((sx - sr, sy - sr, sx + sr, sy + sr), fill="#FFD23F")
    # cloud (union of shapes)
    cloud = Image.new("L", (S, S), 0)
    cd = ImageDraw.Draw(cloud)
    cd.rounded_rectangle((C - 220, C + 70, C + 270, C + 250), radius=90, fill=255)
    cd.ellipse((C - 160, C - 20, C + 40, C + 180), fill=255)
    cd.ellipse((C - 20, C - 90, C + 220, C + 150), fill=255)
    im.paste((255, 255, 255, 255), (0, 0), cloud)
    return im


def g_maquiagem():
    im = canvas()
    d = ImageDraw.Draw(im)
    w = 170
    # base
    rr(d, (C - w // 2 - 10, 600, C + w // 2 + 10, 820), 26, "#3A2A35")
    # gold ring
    rr(d, (C - w // 2, 520, C + w // 2, 610), 10, "#D4A64A")
    rr(d, (C - w // 2, 545, C + w // 2, 560), 4, "#B8892F")
    # bullet with slanted tip
    d.polygon([(C - w // 2 + 18, 525), (C - w // 2 + 18, 330), (C + w // 2 - 18, 230),
               (C + w // 2 - 18, 525)], fill="#C2185B")
    d.line([(C - w // 2 + 40, 330), (C - w // 2 + 40, 500)], fill="#E0507F", width=18)
    return im


def g_notas():
    im = canvas()
    d = ImageDraw.Draw(im)
    x0, y0, x1, y1 = C - 210, C - 270, C + 210, C + 270
    rr(d, (x0 + 14, y0 + 18, x1 + 14, y1 + 18), 34, (0, 0, 0, 40))  # soft shadow
    rr(d, (x0, y0, x1, y1), 34, "#FFFFFF")
    # red margin
    d.line([(x0 + 95, y0 + 20), (x0 + 95, y1 - 20)], fill="#E57373", width=10)
    # lines
    for i in range(6):
        y = y0 + 120 + i * 68
        d.line([(x0 + 40, y), (x1 - 40, y)], fill="#9DB3C8", width=12)
    return im


GLYPHS = {
    "kunha": g_kunha,
    "receitas": g_receitas,
    "calculadora": g_calculadora,
    "tempo": g_tempo,
    "maquiagem": g_maquiagem,
    "notas": g_notas,
}


# how much of the drawing size each glyph keeps (keeps it inside the safe zone)
SCALE = {"kunha": 0.85, "receitas": 0.62, "calculadora": 0.58, "tempo": 0.62, "maquiagem": 0.66, "notas": 0.66}


def fit(name, im):
    """Shrinks a glyph around the canvas center."""
    k = SCALE[name]
    n = int(S * k)
    small = im.resize((n, n), Image.LANCZOS)
    out = canvas()
    out.paste(small, ((S - n) // 2, (S - n) // 2), small)
    return out


def full_icon(name, fg, size):
    """Legacy / preview icon: rounded square, glyph scaled from the safe zone."""
    bg = Image.new("RGBA", (S, S), BG[name])
    comp = Image.alpha_composite(bg, fg)
    # visible part of an adaptive icon is the central 72/108
    m = int(S * (18 / 108))
    comp = comp.crop((m, m, S - m, S - m)).resize((S, S), Image.LANCZOS)
    mask = Image.new("L", (S, S), 0)
    ImageDraw.Draw(mask).rounded_rectangle((0, 0, S - 1, S - 1), radius=int(S * 0.22), fill=255)
    out = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    out.paste(comp, (0, 0), mask)
    return out.resize((size, size), Image.LANCZOS)


def main():
    os.makedirs(PREVIEW, exist_ok=True)
    anydpi = os.path.join(RES, "mipmap-anydpi-v26")
    os.makedirs(anydpi, exist_ok=True)
    colors = ['<?xml version="1.0" encoding="utf-8"?>', "<!-- Gerado por android/tools/make_icons.py -->", "<resources>"]
    for name, fn in GLYPHS.items():
        fg = fit(name, fn())
        for dpi, f in DPI.items():
            d = os.path.join(RES, "mipmap-" + dpi)
            os.makedirs(d, exist_ok=True)
            full_icon(name, fg, int(48 * f)).save(os.path.join(d, "ic_%s.png" % name), optimize=True)
            fg.resize((int(108 * f), int(108 * f)), Image.LANCZOS).save(
                os.path.join(d, "ic_%s_foreground.png" % name), optimize=True)
        full_icon(name, fg, 512).save(os.path.join(PREVIEW, name + ".png"), optimize=True)
        colors.append('    <color name="ic_%s_bg">%s</color>' % (name, BG[name]))
        with open(os.path.join(anydpi, "ic_%s.xml" % name), "w", encoding="utf-8") as fh:
            fh.write('<?xml version="1.0" encoding="utf-8"?>\n'
                     '<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android">\n'
                     '    <background android:drawable="@color/ic_%s_bg" />\n'
                     '    <foreground android:drawable="@mipmap/ic_%s_foreground" />\n'
                     '    <monochrome android:drawable="@mipmap/ic_%s_foreground" />\n'
                     '</adaptive-icon>\n' % (name, name, name))
        print("ok", name)
    colors.append("</resources>")
    with open(os.path.join(RES, "values", "ic_colors.xml"), "w", encoding="utf-8") as fh:
        fh.write("\n".join(colors) + "\n")


if __name__ == "__main__":
    main()
