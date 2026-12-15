#!/usr/bin/env python3
"""Generate crisp raster brand assets (og.png, apple-touch-icon.png, favicon-96.png)."""

from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
PUB = ROOT / "public"
ICONS = PUB / "icons"

BG_DARK = (13, 15, 19)
SURFACE = (24, 28, 37)
INK = (242, 239, 233)
INK_MUTED = (162, 169, 184)
ACCENT = (232, 130, 85)
LINE = (46, 52, 66)


def load_font(candidates, size):
    for p in candidates:
        if Path(p).exists():
            try:
                return ImageFont.truetype(p, size)
            except OSError:
                continue
    return ImageFont.load_default()


SERIF_CANDIDATES = [
    "/System/Library/Fonts/Supplemental/Georgia.ttf",
    "/System/Library/Fonts/NewYork.ttf",
    "/System/Library/Fonts/Times.ttc",
]
SERIF_ITALIC_CANDIDATES = [
    "/System/Library/Fonts/Supplemental/Georgia Italic.ttf",
    "/System/Library/Fonts/NewYorkItalic.ttf",
]
SANS_CANDIDATES = [
    "/System/Library/Fonts/SFNS.ttf",
    "/System/Library/Fonts/HelveticaNeue.ttc",
]
MONO_CANDIDATES = [
    "/System/Library/Fonts/SFNSMono.ttf",
    "/System/Library/Fonts/Menlo.ttc",
]


def rounded_mask(size, radius):
    mask = Image.new("L", size, 0)
    ImageDraw.Draw(mask).rounded_rectangle((0, 0, size[0], size[1]), radius=radius, fill=255)
    return mask


def generate_icon(size: int, filename: str):
    img = Image.new("RGB", (size, size), BG_DARK)
    draw = ImageDraw.Draw(img)
    pad = max(4, size // 20)
    r = max(12, size // 5)
    draw.rounded_rectangle((pad, pad, size - pad, size - pad), radius=r, outline=(200, 90, 43), width=max(2, size // 45))
    font = load_font(MONO_CANDIDATES, int(size * 0.44))
    bbox = draw.textbbox((0, 0), "nb", font=font)
    tw, th = bbox[2] - bbox[0], bbox[3] - bbox[1]
    draw.text(((size - tw) / 2 - bbox[0], (size - th) / 2 - bbox[1]), "nb", fill=INK, font=font)
    img.save(PUB / filename, optimize=True)


def generate_og():
    w, h = 1200, 630
    img = Image.new("RGB", (w, h), BG_DARK)
    draw = ImageDraw.Draw(img)

    # Subtle architectural border
    draw.rounded_rectangle((36, 36, w - 36, h - 36), radius=28, fill=(18, 21, 28), outline=LINE, width=2)

    # Top pill + mark
    draw.rounded_rectangle((84, 84, 136, 136), radius=14, fill=INK)
    f_mark = load_font(MONO_CANDIDATES, 24)
    draw.text((95, 96), "nb", fill=BG_DARK, font=f_mark)

    f_brand = load_font(SANS_CANDIDATES, 28)
    draw.text((152, 94), "navbytes.io", fill=INK, font=f_brand)

    f_eyebrow = load_font(MONO_CANDIDATES, 18)
    draw.text((84, 174), "INDEPENDENT SOFTWARE STUDIO", fill=ACCENT, font=f_eyebrow)

    f_h1 = load_font(SERIF_CANDIDATES, 66)
    f_h1_i = load_font(SERIF_ITALIC_CANDIDATES, 66)
    draw.text((84, 214), "Calm, native software", fill=INK, font=f_h1)
    prefix = "built to "
    draw.text((84, 290), prefix, fill=INK, font=f_h1)
    pw = draw.textbbox((0, 0), prefix, font=f_h1)[2]
    draw.text((84 + pw, 290), "last.", fill=ACCENT, font=f_h1_i)

    f_sub = load_font(SANS_CANDIDATES, 24)
    draw.text((84, 384), "Six iOS & iPadOS apps, macOS tools, and open-source", fill=INK_MUTED, font=f_sub)
    draw.text((84, 418), "developer utilities hosted across navbytes.io.", fill=INK_MUTED, font=f_sub)

    # Bottom row of real app icons
    icon_names = ["tripto", "nourish", "spothk", "chessling", "chessimals", "gogarden"]
    ix = 84
    iy = 486
    icon_size = 76
    for name in icon_names:
        p = ICONS / f"{name}.jpg"
        if not p.exists():
            continue
        ic = Image.open(p).convert("RGBA").resize((icon_size, icon_size), Image.Resampling.LANCZOS)
        mask = rounded_mask((icon_size, icon_size), 18)
        img.paste(ic, (ix, iy), mask)
        draw.rounded_rectangle((ix, iy, ix + icon_size, iy + icon_size), radius=18, outline=(58, 65, 80), width=1)
        ix += icon_size + 18

    # Right-side host summary
    f_host = load_font(MONO_CANDIDATES, 17)
    hosts = [
        "tripto.navbytes.io",
        "nourish.navbytes.io",
        "spothk.navbytes.io",
        "chessling.navbytes.io",
        "chessimals.navbytes.io",
        "gogarden.navbytes.io",
    ]
    hy = 482
    for host in hosts[:3]:
        draw.text((860, hy), host, fill=INK_MUTED, font=f_host)
        hy += 28

    img.save(PUB / "og.png", optimize=True)


if __name__ == "__main__":
    generate_icon(96, "favicon-96.png")
    generate_icon(180, "apple-touch-icon.png")
    generate_og()
    print("Generated favicon-96.png, apple-touch-icon.png, og.png")
