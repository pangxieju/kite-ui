#!/usr/bin/env python3
"""Kite UI logo generator — v3 "Vant-style kite" (design source, 2026-12-22).

Style reference: Vant 4 logo (isometric multi-facet gradients, no tile, flat/geometric).
Kite version: an upright kite with 4 gradient facets split by white spars (cross frame),
plus a segmented tail with three bows — clearly a kite, drawn in Vant's gradient-facet language.

Exports SVG masters + PNG (mark, lockups light/dark/mono, favicon, apple-touch, preview).
Requires Pillow. Run from repo root:
  C:/Users/gtr7/AppData/Local/Programs/Python/Python312/python.exe docs/design/logo/gen-logo.py
"""
from pathlib import Path
import os
from PIL import Image, ImageChops, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[3]
OUT = Path(os.environ.get("LOGO_OUT", str(ROOT / "docs/design/logo")))
PUB = ROOT / "packages/docs/public"
PUB_LOGO = PUB / "logo"

# Counter-clockwise tilt (degrees) so the kite visually fills the square canvas.
ANGLE = float(os.environ.get("LOGO_ROT", "45"))

WHITE = (255, 255, 255, 255)
TEXT_LIGHT = (50, 50, 51, 255)
TEXT_DARK = (245, 245, 245, 255)

S = 8
N = 120 * S

# Kite body (upright): top, left, right, tail-bottom, centre
T, L, R, B, C = (60, 6), (28, 46), (92, 46), (60, 96), (60, 46)
FACETS = [
    ([T, L, C], (47, 208, 138), (14, 159, 118)),    # top-left  green-teal
    ([T, C, R], (56, 189, 248), (14, 165, 233)),    # top-right cyan
    ([L, C, B], (59, 130, 246), (37, 99, 235)),     # bottom-left sky blue
    ([C, R, B], (37, 99, 235), (30, 64, 175)),      # bottom-right deep blue
]
SPARS = [((60, 6), (60, 96)), ((28, 46), (92, 46))]  # white cross frame
TAIL_STRING = [(60, 96), (56, 104), (62, 110), (70, 113), (78, 114)]
BOWS = [((60, 106), 4.2), ((69, 112), 5.6), ((79, 114), 5.2)]
BOW_GRAD = ((56, 189, 248), (37, 99, 235))
STRING_COLOR = (125, 211, 252, 255)  # sky-300, visible on white and dark

FONT_CANDIDATES = [
    "C:/Windows/Fonts/seguisb.ttf",
    "C:/Windows/Fonts/segoeuib.ttf",
    "C:/Windows/Fonts/arialbd.ttf",
]


def p(v: float) -> float:
    return v * S


def vsize(v: float) -> int:
    return max(1, int(round(v * S)))


def gradient_fill(w: int, h: int, c1, c2) -> Image.Image:
    col = Image.new("RGBA", (1, max(1, h)))
    for y in range(max(1, h)):
        t = y / max(1, h - 1)
        col.putpixel((0, y), tuple(int(c1[i] + (c2[i] - c1[i]) * t) for i in range(3)) + (255,))
    return col.resize((max(1, w), max(1, h)), Image.NEAREST)


def diamond(center, r):
    cx, cy = center
    return [(cx, cy - r), (cx + r, cy), (cx, cy + r), (cx - r, cy)]


def finish(layer: Image.Image, size: int, margin: float = 0.94) -> Image.Image:
    """Rotate CCW about the 120-grid centre, crop to content, and fit square (margin)."""
    rot = layer.rotate(ANGLE, resample=Image.BICUBIC, center=(p(60), p(60)))
    bbox = rot.getbbox()
    if not bbox:
        return rot.resize((size, size), Image.LANCZOS)
    crop = rot.crop(bbox)
    target = max(1, int(size * margin))
    sc = min(target / crop.width, target / crop.height)
    crop = crop.resize((max(1, int(crop.width * sc)), max(1, int(crop.height * sc))), Image.LANCZOS)
    out = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    out.alpha_composite(crop, ((size - crop.width) // 2, (size - crop.height) // 2))
    return out


def mark_img(size: int) -> Image.Image:
    img = Image.new("RGBA", (N, N), (0, 0, 0, 0))
    for pts, c1, c2 in FACETS:
        xs = [p(x) for x, _ in pts]; ys = [p(y) for _, y in pts]
        x0, y0 = int(min(xs)), int(min(ys)); w, h = int(max(xs)) - x0, int(max(ys)) - y0
        grad = gradient_fill(w, h, c1, c2)
        mask = Image.new("L", (N, N), 0)
        ImageDraw.Draw(mask).polygon([(p(x), p(y)) for x, y in pts], fill=255)
        layer = Image.new("RGBA", (N, N), (0, 0, 0, 0)); layer.alpha_composite(grad, (x0, y0))
        img.paste(layer, (0, 0), mask)
    d = ImageDraw.Draw(img)
    # white spars (cross frame) — negative-space separators like Vant's clean facets
    for (a, b) in SPARS:
        d.line([p(a[0]), p(a[1]), p(b[0]), p(b[1])], fill=WHITE, width=vsize(2.2))
    # tail string
    d.line([(p(x), p(y)) for x, y in TAIL_STRING], fill=STRING_COLOR, width=vsize(1.8), joint="curve")
    # tail bows (gradient diamonds with white outline)
    for (cx, cy), r in BOWS:
        pts = diamond((cx, cy), r)
        xs = [p(x) for x, _ in pts]; ys = [p(y) for _, y in pts]
        x0, y0 = int(min(xs)), int(min(ys)); w, h = int(max(xs)) - x0, int(max(ys)) - y0
        grad = gradient_fill(w, h, *BOW_GRAD)
        mask = Image.new("L", (N, N), 0)
        ImageDraw.Draw(mask).polygon([(p(x), p(y)) for x, y in pts], fill=255)
        layer = Image.new("RGBA", (N, N), (0, 0, 0, 0)); layer.alpha_composite(grad, (x0, y0))
        img.paste(layer, (0, 0), mask)
        d.polygon([(p(x), p(y)) for x, y in pts], outline=WHITE, width=vsize(1.2))
    return finish(img, size)


def mono_mark(size: int, color) -> Image.Image:
    """Single-color kite silhouette: body diamond + tail bows (all one color)."""
    img = Image.new("RGBA", (N, N), (0, 0, 0, 0))
    solid = Image.new("RGBA", (N, N), tuple(color)[:3] + (255,))
    mask = Image.new("L", (N, N), 0)
    md = ImageDraw.Draw(mask)
    md.line([(p(x), p(y)) for x, y in TAIL_STRING], fill=255, width=vsize(1.8), joint="curve")
    md.polygon([(p(x), p(y)) for x, y in [T, R, B, L]], fill=255)
    for (cx, cy), r in BOWS:
        md.polygon([(p(x), p(y)) for x, y in diamond((cx, cy), r)], fill=255)
    img.paste(solid, (0, 0), mask)
    return finish(img, size)


def app_icon(size: int) -> Image.Image:
    img = Image.new("RGBA", (N, N), WHITE)
    m = mark_img(int(N * 0.82)); off = (N - m.width) // 2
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
    for dark, x0 in ((False, 0), (True, W // 2)):
        lock = lockup(dark)
        sc = min(1.0, (W // 2 - 120) / lock.width)
        li = lock.resize((int(lock.width * sc), int(lock.height * sc)), Image.LANCZOS)
        img.alpha_composite(li, (x0 + (W // 2 - li.width) // 2, 100))
    x = 60
    for sz in [64, 48, 32, 24, 16]:
        img.alpha_composite(mark_img(sz), (x, 470)); img.alpha_composite(mark_img(sz), (W // 2 + x, 470))
        d.text((x, 552), f"{sz}px", font=font(22), fill=(100, 101, 102, 255))
        d.text((W // 2 + x, 552), f"{sz}px", font=font(22), fill=(166, 166, 171, 255))
        x += sz + 46
    img.alpha_composite(mono_mark(64, TEXT_LIGHT), (60, 620)); img.alpha_composite(mono_mark(64, TEXT_DARK), (W // 2 + 60, 620))
    d.text((150, 642), "Mono (ink #323233 / #f5f5f5)", font=font(22), fill=(100, 101, 102, 255))
    d.text((W // 2 + 150, 642), "Mono", font=font(22), fill=(166, 166, 171, 255))
    d.text((60, 40), "Light", font=font(28), fill=(100, 101, 102, 255))
    d.text((W // 2 + 60, 40), "Dark", font=font(28), fill=(166, 166, 171, 255))
    return img


GRADS = (
    '  <defs>\n'
    '    <linearGradient id="kt-f1" x1="43" y1="6" x2="43" y2="46" gradientUnits="userSpaceOnUse"><stop stop-color="#2fd08a"/><stop offset="1" stop-color="#0e9f76"/></linearGradient>\n'
    '    <linearGradient id="kt-f2" x1="76" y1="6" x2="76" y2="46" gradientUnits="userSpaceOnUse"><stop stop-color="#38bdf8"/><stop offset="1" stop-color="#0ea5e9"/></linearGradient>\n'
    '    <linearGradient id="kt-f3" x1="43" y1="46" x2="43" y2="96" gradientUnits="userSpaceOnUse"><stop stop-color="#3b82f6"/><stop offset="1" stop-color="#2563eb"/></linearGradient>\n'
    '    <linearGradient id="kt-f4" x1="76" y1="46" x2="76" y2="96" gradientUnits="userSpaceOnUse"><stop stop-color="#2563eb"/><stop offset="1" stop-color="#1e40af"/></linearGradient>\n'
    '    <linearGradient id="kt-bow" x1="60" y1="96" x2="80" y2="116" gradientUnits="userSpaceOnUse"><stop stop-color="#38bdf8"/><stop offset="1" stop-color="#2563eb"/></linearGradient>\n'
    '  </defs>\n'
)

BODY_SVG = (
    '  <polygon points="60,6 28,46 60,46" fill="url(#kt-f1)"/>\n'
    '  <polygon points="60,6 60,46 92,46" fill="url(#kt-f2)"/>\n'
    '  <polygon points="28,46 60,46 60,96" fill="url(#kt-f3)"/>\n'
    '  <polygon points="60,46 92,46 60,96" fill="url(#kt-f4)"/>\n'
    '  <path d="M60 6V96M28 46H92" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round"/>\n'
)

TAIL_SVG = (
    '  <path d="M60 96 56 104 62 110 70 113 78 114" fill="none" stroke="#7dd3fc" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>\n'
    '  <g fill="url(#kt-bow)" stroke="#ffffff" stroke-width="1.2">\n'
    '    <polygon points="60,101.8 64.2,106 60,110.2 55.8,106"/>\n'
    '    <polygon points="69,106.4 74.6,112 69,117.6 63.4,112"/>\n'
    '    <polygon points="79,108.8 84.2,114 79,119.2 73.8,114"/>\n'
    '  </g>\n'
)


def _rot_pt(pt, deg):
    import math
    a = math.radians(deg)
    dx, dy = pt[0] - 60, pt[1] - 60
    return (60 + dx * math.cos(a) - dy * math.sin(a), 60 + dx * math.sin(a) + dy * math.cos(a))


def fit_params(margin=0.94):
    """(tx, ty, s) mapping rotate(-ANGLE 60 60) geometry into a 120 square."""
    pts = [T, L, R, B, C] + list(TAIL_STRING)
    for (cx, cy), r in BOWS:
        pts += diamond((cx, cy), r)
    rp = [_rot_pt(pt, ANGLE) for pt in pts]
    xs = [q[0] for q in rp]; ys = [q[1] for q in rp]
    xmin, xmax, ymin, ymax = min(xs), max(xs), min(ys), max(ys)
    s = (120 * margin) / max(xmax - xmin, ymax - ymin)
    cx, cy = (xmin + xmax) / 2, (ymin + ymax) / 2
    return 60 - s * cx, 60 - s * cy, s


def _wrap(inner: str) -> str:
    tx, ty, s = fit_params()
    return (f'  <g transform="translate({tx:.3f} {ty:.3f}) scale({s:.4f})">\n'
            f'    <g transform="rotate(-{ANGLE:g} 60 60)">\n' + inner + '    </g>\n  </g>\n')


def svg_mark(mono: bool = False) -> str:
    head = '<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120" viewBox="0 0 120 120" role="img" aria-label="Kite UI">\n'
    if mono:
        inner = (
            '      <g fill="currentColor">\n'
            '        <polygon points="60,6 92,46 60,96 28,46"/>\n'
            '        <path d="M60 96 56 104 62 110 70 113 78 114" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>\n'
            '        <polygon points="60,101.8 64.2,106 60,110.2 55.8,106"/>\n'
            '        <polygon points="69,106.4 74.6,112 69,117.6 63.4,112"/>\n'
            '        <polygon points="79,108.8 84.2,114 79,119.2 73.8,114"/>\n'
            '      </g>\n'
        )
        return head + _wrap(inner) + '</svg>\n'
    inner = (
        '    <g>\n'
        + GRADS + BODY_SVG + TAIL_SVG +
        '    </g>\n'
    )
    return head + _wrap(inner) + '</svg>\n'



def svg_lockup(dark: bool, mono: bool = False) -> str:
    color = "currentColor" if mono else ("#f5f5f5" if dark else "#323233")
    f = font(84)
    tw = ImageDraw.Draw(Image.new("RGBA", (10, 10))).textbbox((0, 0), "Kite UI", font=f)[2]
    w = 120 + 21 + int(tw * 120 / 160) + 6
    if mono:
        inner = (
            '      <g fill="currentColor">\n'
            '        <polygon points="60,6 92,46 60,96 28,46"/>\n'
            '        <path d="M60 96 56 104 62 110 70 113 78 114" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>\n'
            '        <polygon points="60,101.8 64.2,106 60,110.2 55.8,106"/>\n'
            '        <polygon points="69,106.4 74.6,112 69,117.6 63.4,112"/>\n'
            '        <polygon points="79,108.8 84.2,114 79,119.2 73.8,114"/>\n'
            '      </g>\n'
        )
    else:
        inner = '    <g>\n' + GRADS + BODY_SVG + TAIL_SVG + '    </g>\n'
    mark = _wrap(inner)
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
    print("v3 Vant-style kite logo assets written")


if __name__ == "__main__":
    main()
