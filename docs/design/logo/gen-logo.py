#!/usr/bin/env python3
"""Kite UI logo generator — v2 "Vant-style" isometric kite (design source, 2026-12-22).

Style reference: Vant 4 logo (isometric 3-facet gradient mark with white negative-space
center, no tile, flat/geometric). Kite version: the negative space is a diamond (kite),
three gradient facets (green-teal / cyan / blue), transparent background.

Exports SVG masters + PNG (mark, lockups light/dark/mono, favicon, apple-touch, preview).
Requires Pillow. Run from repo root:
  C:/Users/gtr7/AppData/Local/Programs/Python/Python312/python.exe docs/design/logo/gen-logo.py
"""
from pathlib import Path
from PIL import Image, ImageChops, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[3]
OUT = ROOT / "docs/design/logo"
PUB = ROOT / "packages/docs/public"
PUB_LOGO = PUB / "logo"

WHITE = (255, 255, 255, 255)
TEXT_LIGHT = (50, 50, 51, 255)   # --kt-text-color #323233
TEXT_DARK = (245, 245, 245, 255) # dark --kt-text-color #f5f5f5

S = 8
N = 120 * S

# Facet polygons on the 120 design grid (outer diamond minus inner diamond).
# O: top(60,4) right(114,60) bottom(60,116) left(6,60); I: t(60,40) r(84,60) b(60,84) l(36,60)
FACETS = [
    # (points, gradient top color, gradient bottom color)
    ([(60, 4), (6, 60), (36, 60), (60, 40)], (47, 208, 138), (14, 159, 118)),    # top-left  green-teal
    ([(60, 4), (60, 40), (84, 60), (114, 60)], (56, 189, 248), (14, 165, 233)),  # top-right cyan
    ([(6, 60), (60, 116), (114, 60), (84, 60), (60, 84), (36, 60)], (59, 130, 246), (37, 99, 235)),  # bottom blue
]
INNER = [(60, 40), (84, 60), (60, 84), (36, 60)]

FONT_CANDIDATES = [
    "C:/Windows/Fonts/seguisb.ttf",
    "C:/Windows/Fonts/segoeuib.ttf",
    "C:/Windows/Fonts/arialbd.ttf",
]


def p(v: float) -> float:
    return v * S


def gradient_fill(w: int, h: int, c1, c2) -> Image.Image:
    """Vertical linear gradient image (w x h)."""
    col = Image.new("RGBA", (1, h))
    for y in range(h):
        t = y / max(1, h - 1)
        col.putpixel((0, y), tuple(int(c1[i] + (c2[i] - c1[i]) * t) for i in range(3)) + (255,))
    return col.resize((w, h), Image.NEAREST)


def mark_img(size: int) -> Image.Image:
    img = Image.new("RGBA", (N, N), (0, 0, 0, 0))
    for pts, c1, c2 in FACETS:
        xs = [p(x) for x, _ in pts]
        ys = [p(y) for _, y in pts]
        x0, y0 = int(min(xs)), int(min(ys))
        w, h = int(max(xs)) - x0, int(max(ys)) - y0
        grad = gradient_fill(w, h, c1, c2)
        mask = Image.new("L", (N, N), 0)
        ImageDraw.Draw(mask).polygon([(p(x), p(y)) for x, y in pts], fill=255)
        layer = Image.new("RGBA", (N, N), (0, 0, 0, 0))
        layer.alpha_composite(grad, (x0, y0))
        img.paste(layer, (0, 0), mask)
    # white kite negative space (opaque white, same as Vant's white center)
    d = ImageDraw.Draw(img)
    d.polygon([(p(x), p(y)) for x, y in INNER], fill=WHITE)
    return img.resize((size, size), Image.LANCZOS)


def mono_mark(size: int, color) -> Image.Image:
    """Single-color ring: outer diamond minus inner diamond (transparent center hole)."""
    img = Image.new("RGBA", (N, N), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    mask = Image.new("L", (N, N), 0)
    md = ImageDraw.Draw(mask)
    md.polygon([(p(x), p(y)) for x, y in [(60, 4), (114, 60), (60, 116), (6, 60)]], fill=255)
    md.polygon([(p(x), p(y)) for x, y in INNER], fill=0)
    solid = Image.new("RGBA", (N, N), tuple(color)[:3] + (255,))
    img.paste(solid, (0, 0), mask)
    return img.resize((size, size), Image.LANCZOS)


def app_icon(size: int) -> Image.Image:
    """Opaque white square with the mark inset (iOS will round it)."""
    img = Image.new("RGBA", (N, N), WHITE)
    scale = 0.82
    m = mark_img(int(N * scale))
    off = (N - m.width) // 2
    img.alpha_composite(m, (off, off))
    return img.resize((size, size), Image.LANCZOS)


def font(size: int) -> ImageFont.FreeTypeFont:
    for f in FONT_CANDIDATES:
        if Path(f).exists():
            return ImageFont.truetype(f, size)
    return ImageFont.load_default()


def lockup(dark: bool, H: int = 160, mono_color=None) -> Image.Image:
    k = H / 160.0
    mark = mono_mark(H, mono_color) if mono_color else mark_img(H)
    f = font(int(round(84 * k)))
    tmp = ImageDraw.Draw(Image.new("RGBA", (10, 10)))
    bbox = tmp.textbbox((0, 0), "Kite UI", font=f)
    tw, th = bbox[2] - bbox[0], bbox[3] - bbox[1]
    gap = int(round(28 * k))
    W = H + gap + tw + int(round(8 * k))
    img = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    img.alpha_composite(mark, (0, 0))
    d = ImageDraw.Draw(img)
    color = mono_color or (TEXT_DARK if dark else TEXT_LIGHT)
    d.text((H + gap, (H - th) // 2 - bbox[1]), "Kite UI", font=f, fill=color)
    return img


def preview() -> Image.Image:
    W, H = 1400, 780
    img = Image.new("RGBA", (W, H), (247, 248, 250, 255))
    d = ImageDraw.Draw(img)
    d.rectangle([W // 2, 0, W, H], fill=(0, 0, 0, 255))
    for i, (dark, x0) in enumerate(((False, 0), (True, W // 2))):
        lock = lockup(dark)
        sc = min(1.0, (W // 2 - 120) / lock.width)
        li = lock.resize((int(lock.width * sc), int(lock.height * sc)), Image.LANCZOS)
        img.alpha_composite(li, (x0 + (W // 2 - li.width) // 2, 100))
    sizes = [64, 48, 32, 24, 16]
    x = 60
    for sz in sizes:
        img.alpha_composite(mark_img(sz), (x, 470))
        img.alpha_composite(mark_img(sz), (W // 2 + x, 470))
        d.text((x, 542), f"{sz}px", font=font(22), fill=(100, 101, 102, 255))
        d.text((W // 2 + x, 542), f"{sz}px", font=font(22), fill=(166, 166, 171, 255))
        x += sz + 46
    img.alpha_composite(mono_mark(64, TEXT_LIGHT), (60, 620))
    img.alpha_composite(mono_mark(64, TEXT_DARK), (W // 2 + 60, 620))
    d.text((150, 642), "Mono (ink #323233 / #f5f5f5)", font=font(22), fill=(100, 101, 102, 255))
    d.text((W // 2 + 150, 642), "Mono", font=font(22), fill=(166, 166, 171, 255))
    d.text((60, 40), "Light", font=font(28), fill=(100, 101, 102, 255))
    d.text((W // 2 + 60, 40), "Dark", font=font(28), fill=(166, 166, 171, 255))
    return img


def svg_mark(mono: bool = False) -> str:
    if mono:
        return (
            '<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120" viewBox="0 0 120 120" role="img" aria-label="Kite UI">\n'
            '  <path fill="currentColor" fill-rule="evenodd" d="M60 4 L114 60 L60 116 L6 60 Z M60 40 L84 60 L60 84 L36 60 Z"/>\n'
            '</svg>\n'
        )
    return (
        '<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120" viewBox="0 0 120 120" role="img" aria-label="Kite UI">\n'
        '  <defs>\n'
        '    <linearGradient id="kt-f1" x1="33" y1="4" x2="33" y2="60" gradientUnits="userSpaceOnUse"><stop stop-color="#2fd08a"/><stop offset="1" stop-color="#0e9f76"/></linearGradient>\n'
        '    <linearGradient id="kt-f2" x1="87" y1="4" x2="87" y2="60" gradientUnits="userSpaceOnUse"><stop stop-color="#38bdf8"/><stop offset="1" stop-color="#0ea5e9"/></linearGradient>\n'
        '    <linearGradient id="kt-f3" x1="60" y1="60" x2="60" y2="116" gradientUnits="userSpaceOnUse"><stop stop-color="#3b82f6"/><stop offset="1" stop-color="#2563eb"/></linearGradient>\n'
        '  </defs>\n'
        '  <polygon points="60,4 6,60 36,60 60,40" fill="url(#kt-f1)"/>\n'
        '  <polygon points="60,4 60,40 84,60 114,60" fill="url(#kt-f2)"/>\n'
        '  <polygon points="6,60 60,116 114,60 84,60 60,84 36,60" fill="url(#kt-f3)"/>\n'
        '  <polygon points="60,40 84,60 60,84 36,60" fill="#ffffff"/>\n'
        '</svg>\n'
    )


def svg_lockup(dark: bool, mono: bool = False) -> str:
    color = "currentColor" if mono else ("#f5f5f5" if dark else "#323233")
    f = font(84)
    tw = ImageDraw.Draw(Image.new("RGBA", (10, 10))).textbbox((0, 0), "Kite UI", font=f)[2]
    w = 120 + 21 + int(tw * 120 / 160) + 6
    if mono:
        mark = '  <path fill="currentColor" fill-rule="evenodd" d="M60 4 L114 60 L60 116 L6 60 Z M60 40 L84 60 L60 84 L36 60 Z"/>\n'
    else:
        mark = (
            '  <defs>\n'
            '    <linearGradient id="kt-f1" x1="33" y1="4" x2="33" y2="60" gradientUnits="userSpaceOnUse"><stop stop-color="#2fd08a"/><stop offset="1" stop-color="#0e9f76"/></linearGradient>\n'
            '    <linearGradient id="kt-f2" x1="87" y1="4" x2="87" y2="60" gradientUnits="userSpaceOnUse"><stop stop-color="#38bdf8"/><stop offset="1" stop-color="#0ea5e9"/></linearGradient>\n'
            '    <linearGradient id="kt-f3" x1="60" y1="60" x2="60" y2="116" gradientUnits="userSpaceOnUse"><stop stop-color="#3b82f6"/><stop offset="1" stop-color="#2563eb"/></linearGradient>\n'
            '  </defs>\n'
            '  <polygon points="60,4 6,60 36,60 60,40" fill="url(#kt-f1)"/>\n'
            '  <polygon points="60,4 60,40 84,60 114,60" fill="url(#kt-f2)"/>\n'
            '  <polygon points="6,60 60,116 114,60 84,60 60,84 36,60" fill="url(#kt-f3)"/>\n'
            '  <polygon points="60,40 84,60 60,84 36,60" fill="#ffffff"/>\n'
        )
    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="120" viewBox="0 0 {w} 120" role="img" aria-label="Kite UI">\n'
        + mark
        + f'  <text x="141" y="80" font-family="Segoe UI, PingFang SC, Helvetica Neue, Arial, sans-serif" font-size="63" font-weight="600" fill="{color}">Kite UI</text>\n'
        '</svg>\n'
    )


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    PUB.mkdir(parents=True, exist_ok=True)
    PUB_LOGO.mkdir(parents=True, exist_ok=True)

    svgs = {
        "logo-mark.svg": svg_mark(False),
        "logo-mark-mono.svg": svg_mark(True),
        "logo-lockup-light.svg": svg_lockup(False),
        "logo-lockup-dark.svg": svg_lockup(True),
        "logo-lockup-mono.svg": svg_lockup(False, mono=True),
    }
    for name, text in svgs.items():
        (OUT / name).write_text(text, encoding="utf-8")
        (PUB_LOGO / name).write_text(text, encoding="utf-8")
    (PUB / "logo.svg").write_text(svg_mark(False), encoding="utf-8")

    for sz in (1024, 512, 192, 48, 32, 16):
        mark_img(sz).save(OUT / f"logo-mark-{sz}.png")
    for sz in (1024, 512):
        mark_img(sz).save(PUB_LOGO / f"logo-mark-{sz}.png")
    mark_img(32).save(PUB / "favicon.png")
    mark_img(32).save(OUT / "favicon-32.png")
    app_icon(180).save(PUB / "apple-touch-icon.png")
    app_icon(180).save(OUT / "apple-touch-icon-180.png")
    mark_img(64).save(PUB / "favicon.ico", format="ICO", sizes=[(16, 16), (32, 32), (48, 48), (64, 64)])
    mark_img(64).save(OUT / "favicon.ico", format="ICO", sizes=[(16, 16), (32, 32), (48, 48), (64, 64)])

    for dark, name in ((False, "light"), (True, "dark")):
        lockup(dark).save(OUT / f"logo-lockup-{name}.png")
        lockup(dark, 512).save(OUT / f"logo-lockup-{name}-512.png")
        lockup(dark, 512).save(PUB_LOGO / f"logo-lockup-{name}-512.png")
    mono_ink, mono_white = TEXT_LIGHT, TEXT_DARK
    lockup(False, 512, mono_color=mono_ink).save(OUT / "logo-lockup-mono-black-512.png")
    lockup(False, 512, mono_color=mono_white).save(OUT / "logo-lockup-mono-white-512.png")
    lockup(False, 512, mono_color=mono_ink).save(PUB_LOGO / "logo-lockup-mono-black-512.png")
    lockup(False, 512, mono_color=mono_white).save(PUB_LOGO / "logo-lockup-mono-white-512.png")
    for sz in (512, 1024):
        mono_mark(sz, mono_ink).save(OUT / f"logo-mark-mono-black-{sz}.png")
        mono_mark(sz, mono_white).save(OUT / f"logo-mark-mono-white-{sz}.png")
        mono_mark(sz, mono_ink).save(PUB_LOGO / f"logo-mark-mono-black-{sz}.png")
        mono_mark(sz, mono_white).save(PUB_LOGO / f"logo-mark-mono-white-{sz}.png")

    preview().save(OUT / "logo-preview.png")
    mark_img(240).save(PUB / "logo.png")
    print("v2 Vant-style logo assets written")


if __name__ == "__main__":
    main()
