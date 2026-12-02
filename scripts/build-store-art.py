#!/usr/bin/env python3
"""Build the App Store product-page header and search-result images.

    python3 scripts/build-store-art.py

Apple's specs (Creative assets specifications, App Store Connect Help):

  Header         3840 x 1646  (21:9)   PNG only, no alpha
                 art safe area 1646 x 661 at x=1097, y=493
  Search result  3:2, 1920x1280 min to 3840x2560 max, JPEG or PNG
                 max safe area 2168 x 1030

Two constraints cause most rejections and are enforced here: the header
will not accept JPEG at all, and neither will accept an alpha channel. Both
images are flattened onto an opaque background and saved without alpha.

"Safe area" is where the artwork must keep its meaning — Apple crops and
overlays outside it across placements — so all text sits inside it.
"""

from __future__ import annotations

import pathlib
import sys

from PIL import Image, ImageDraw, ImageFilter, ImageFont

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / "screenshots/appstore-art"
FONTS = pathlib.Path("/tmp/easefonts")
SHOTS = ROOT / "screenshots/appstore-6.9"

# The app's own palette, from src/index.css.
VOID = (6, 4, 11)
OBSIDIAN = (12, 8, 22)
PEARL = (246, 241, 248)
GLOSS = (255, 45, 135)
PLASMA = (123, 77, 255)
GILT = (227, 184, 115)
ASH = (180, 168, 200)


def font(name: str, size: int) -> ImageFont.FreeTypeFont:
    path = FONTS / name
    if not path.exists():
        sys.exit(f"missing font: {path}. Fetch Playfair Display and Jost first.")
    return ImageFont.truetype(str(path), size)


def backdrop(w: int, h: int) -> Image.Image:
    """The app's atmosphere: obsidian with a gloss and plasma bloom."""
    img = Image.new("RGB", (w, h), VOID)
    glow = Image.new("RGB", (w, h), VOID)
    d = ImageDraw.Draw(glow)
    # Two soft pools of colour, then blurred hard so no banding shows.
    d.ellipse([-w * 0.10, -h * 0.75, w * 0.52, h * 0.95], fill=(70, 12, 42))
    d.ellipse([w * 0.55, h * 0.10, w * 1.18, h * 1.85], fill=(38, 22, 82))
    d.ellipse([w * 0.30, h * 0.55, w * 0.78, h * 1.50], fill=(28, 14, 48))
    glow = glow.filter(ImageFilter.GaussianBlur(radius=int(min(w, h) * 0.17)))
    return Image.blend(img, glow, 0.92)


def hairline(d: ImageDraw.ImageDraw, x: int, y: int, w: int) -> None:
    """The gilt rule the app uses under its headings."""
    for i in range(w):
        t = i / max(w - 1, 1)
        fade = 1 - abs(t - 0.5) * 2
        c = tuple(int(VOID[k] + (GILT[k] - VOID[k]) * fade) for k in range(3))
        d.line([(x + i, y), (x + i, y + 2)], fill=c)


def phone(shot: pathlib.Path, height: int) -> Image.Image:
    """A screenshot in a rounded dark bezel."""
    src = Image.open(shot).convert("RGB")
    scale = height / src.height
    w, h = int(src.width * scale), height
    src = src.resize((w, h), Image.LANCZOS)

    pad = max(int(w * 0.022), 6)
    frame = Image.new("RGBA", (w + pad * 2, h + pad * 2), (0, 0, 0, 0))
    fd = ImageDraw.Draw(frame)
    radius = int(w * 0.105)
    fd.rounded_rectangle([0, 0, frame.width - 1, frame.height - 1],
                         radius=radius + pad, fill=(26, 20, 38, 255))

    mask = Image.new("L", (w, h), 0)
    ImageDraw.Draw(mask).rounded_rectangle([0, 0, w - 1, h - 1], radius=radius, fill=255)
    frame.paste(src, (pad, pad), mask)
    return frame


def header() -> pathlib.Path:
    W, H = 3840, 1646
    SAFE = (1097, 493, 1646, 661)  # x, y, w, h
    img = backdrop(W, H)
    d = ImageDraw.Draw(img)

    sx, sy, sw, sh = SAFE
    title = font("PlayfairDisplay%5Bwght%5D.ttf", 150)
    sub = font("Jost%5Bwght%5D.ttf", 58)

    d.text((sx, sy + 40), "Ease", font=title, fill=PEARL)
    hairline(d, sx, sy + 235, 300)
    d.text((sx, sy + 300), "Cycle and symptom tracking", font=sub, fill=ASH)
    d.text((sx, sy + 380), "built for PCOS.", font=sub, fill=ASH)

    # Phones sit outside the safe area on the right, where cropping is fine.
    for i, (name, top, hgt) in enumerate(
        [("01-home.png", 300, 1180), ("03-patterns.png", 430, 1000)]
    ):
        p = SHOTS / name
        if p.exists():
            ph = phone(p, hgt)
            img.paste(ph, (2680 + i * 620, top), ph)

    OUT.mkdir(parents=True, exist_ok=True)
    out = OUT / "header-3840x1646.png"
    img.convert("RGB").save(out, "PNG", optimize=True)  # RGB => no alpha
    return out


def search_result() -> pathlib.Path:
    W, H = 3840, 2560  # 3:2, the maximum Apple accepts
    SAFE_W, SAFE_H = 2168, 1030
    img = backdrop(W, H)
    d = ImageDraw.Draw(img)

    sx = (W - SAFE_W) // 2
    sy = (H - SAFE_H) // 2
    title = font("PlayfairDisplay%5Bwght%5D.ttf", 190)
    sub = font("Jost%5Bwght%5D.ttf", 72)

    # Same line as the header, deliberately. No price or "no ads" claim:
    # store art outlives the pricing it describes, and a subscription would
    # make it false without anyone remembering to change the picture.
    d.text((sx, sy + 40), "Ease", font=title, fill=PEARL)
    hairline(d, sx, sy + 290, 380)
    d.text((sx, sy + 390), "Cycle and symptom tracking", font=sub, fill=ASH)
    d.text((sx, sy + 490), "built for PCOS.", font=sub, fill=ASH)

    for i, (name, top, hgt) in enumerate(
        [("01-home.png", 640, 1500), ("03-patterns.png", 790, 1260)]
    ):
        p = SHOTS / name
        if p.exists():
            ph = phone(p, hgt)
            img.paste(ph, (2420 + i * 700, top), ph)

    OUT.mkdir(parents=True, exist_ok=True)
    out = OUT / "search-result-3840x2560.png"
    img.convert("RGB").save(out, "PNG", optimize=True)
    return out


def main() -> int:
    made = [header(), search_result()]
    for p in made:
        im = Image.open(p)
        alpha = "yes" if im.mode in ("RGBA", "LA") else "no"
        ratio = im.width / im.height
        print(f"  {p.name}: {im.width}x{im.height}  {im.mode}  alpha={alpha}  "
              f"ratio={ratio:.3f}  {p.stat().st_size // 1024} KB")
    return 0


if __name__ == "__main__":
    sys.exit(main())
