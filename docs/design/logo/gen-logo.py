#!/usr/bin/env python3
"""Kite UI logo generator (design source, 2026-12-22; v2 adds dark/mono sets + 1024 exports).

Mark: rounded-square app tile (#1989fa) + two-tone checker kite (tilted 12deg) + tail.
Exports PNG (mark / lockup light+dark+mono / favicon / preview sheet) matching the hand-written SVG masters.
Requires Pillow. Run from repo root:
  py docs/design/logo/gen-logo.py
"""
from pathlib import Path
from PIL import Image, ImageChops, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[3]
OUT = ROOT / "docs/design/logo"
PUB = ROOT / "packages/docs/public"
PUB_LOGO = PUB / "logo"

BLUE = (25, 137, 250, 255)      # --kt-primary-color #1989fa
LIGHT_FACET = (214, 235, 255, 255)  # #d6ebff
WHITE = (255, 255, 255, 255)
TEXT_LIGHT = (50, 50, 51, 255)   # --kt-text-color #323233
TEXT_DARK = (245, 245, 245, 255) # dark --kt-text-color #f5f5f5

S = 8
N = 120 * S

FONT_CANDIDATES = [
    "C:/Windows/Fonts/seguisb.ttf",
    "C:/Windows/Fonts/segoeuib.ttf",
    "C:/Windows/Fonts/arialbd.ttf",
]


def p(v: float) -> float:
    return v * S


def kite_layer() -> Image.Image:
    """Kite geometry on transparent layer (before tilt), drawn at N x N."""
    lay = Image.new("RGBA", (N, N), (0, 0, 0, 0))
    d = ImageDraw.Draw(lay)
    T = (60, 20)
    R = (88, 52)
    B = (60, 96)
    L = (32, 52)
    C = (60, 52)
    # checker facets: top-left + bottom-right white, other two light blue
    d.polygon([p(T[0]), p(T[1]), p(L[0]), p(L[1]), p(C[0]), p(C[1])], fill=WHITE)
    d.polygon([p(C[0]), p(C[1]), p(R[0]), p(R[1]), p(B[0]), p(B[1])], fill=WHITE)
    d.polygon([p(T[0]), p(T[1]), p(C[0]), p(C[1]), p(R[0]), p(R[1])], fill=LIGHT_FACET)
    d.polygon([p(L[0]), p(L[1]), p(C[0]), p(C[1]), p(B[0]), p(B[1])], fill=LIGHT_FACET)
    # string tail + tiny bob
    d.line([p(60), p(95), p(56.5), p(102), p(60.5), p(106), p(67), p(108)], fill=WHITE, width=int(p(3.5)), joint="curve")
    d.ellipse([p(68.5 - 2.8), p(108 - 2.8), p(68.5 + 2.8), p(108 + 2.8)], fill=WHITE)
    # tilt 12deg counter-clockwise around (60, 58) -> matches SVG rotate(-12 60 58)
    return lay.rotate(12, resample=Image.BICUBIC, center=(p(60), p(58)))


KITE = kite_layer()
KITE_CUT = ImageChops.invert(KITE.getchannel("A"))  # 0 where kite, 255 elsewhere


def _tile(fill) -> Image.Image:
    img = Image.new("RGBA", (N, N), (0, 0, 0, 0))
    ImageDraw.Draw(img).rounded_rectangle([0, 0, N - 1, N - 1], radius=p(27), fill=fill)
    return img


def mark(size: int) -> Image.Image:
    img = _tile(BLUE)
    img = Image.alpha_composite(img, KITE)
    return img.resize((size, size), Image.LANCZOS)


def mono_mark(size: int, color) -> Image.Image:
    """Single-color tile with the kite + tail knocked out (transparent)."""
    img = _tile(color)
    alpha = ImageChops.multiply(img.getchannel("A"), KITE_CUT)
    img.putalpha(alpha)
    return img.resize((size, size), Image.LANCZOS)


def app_icon(size: int) -> Image.Image:
    """Opaque square (for apple-touch-icon): blue tile edge-to-edge, kite centered."""
    img = Image.new("RGBA", (N, N), BLUE)
    scale = 0.86
    k = KITE.resize((int(N * scale), int(N * scale)), Image.LANCZOS)
    off = (N - k.width) // 2
    img.alpha_composite(k, (off, off))
    return img.resize((size, size), Image.LANCZOS)


def font(size: int) -> ImageFont.FreeTypeFont:
    for f in FONT_CANDIDATES:
        if Path(f).exists():
            return ImageFont.truetype(f, size)
    return ImageFont.load_default()


def lockup(dark: bool, H: int = 160, mono_color=None) -> Image.Image:
    """Horizontal lockup: mark + 'Kite UI' wordmark, height H (base 160 = 2x of 80 display)."""
    k = H / 160.0
    mark_img = mono_mark(H, mono_color) if mono_color else mark(H)
    f = font(int(round(84 * k)))
    text = "Kite UI"
    tmp = Image.new("RGBA", (10, 10), (0, 0, 0, 0))
    td = ImageDraw.Draw(tmp)
    bbox = td.textbbox((0, 0), text, font=f)
    tw = bbox[2] - bbox[0]
    th = bbox[3] - bbox[1]
    gap = int(round(28 * k))
    W = H + gap + tw + int(round(8 * k))
    img = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    img.alpha_composite(mark_img, (0, 0))
    d = ImageDraw.Draw(img)
    color = mono_color or (TEXT_DARK if dark else TEXT_LIGHT)
    y = (H - th) // 2 - bbox[1]
    d.text((H + gap, y), text, font=f, fill=color)
    return img


def preview() -> Image.Image:
    W, H = 1400, 760
    img = Image.new("RGBA", (W, H), (247, 248, 250, 255))
    d = ImageDraw.Draw(img)
    # dark half
    d.rectangle([W // 2, 0, W, H], fill=(0, 0, 0, 255))
    light = lockup(False)
    dark = lockup(True)
    lw = light.width
    dw = dark.width
    scale_l = min(1.0, (W // 2 - 120) / lw)
    scale_d = min(1.0, (W // 2 - 120) / dw)
    li = light.resize((int(lw * scale_l), int(light.height * scale_l)), Image.LANCZOS)
    di = dark.resize((int(dw * scale_d), int(dark.height * scale_d)), Image.LANCZOS)
    img.alpha_composite(li, ((W // 2 - li.width) // 2, 110))
    img.alpha_composite(di, (W // 2 + (W // 2 - di.width) // 2, 110))
    # small sizes row
    sizes = [64, 48, 32, 24, 16]
    x0 = 60
    for sz in sizes:
        m = mark(sz)
        img.alpha_composite(m, (x0, 470))
        img.alpha_composite(m, (W // 2 + x0, 470))
        d.text((x0, 470 + 72), f"{sz}px", font=font(22), fill=(100, 101, 102, 255))
        d.text((W // 2 + x0, 470 + 72), f"{sz}px", font=font(22), fill=(166, 166, 171, 255))
        x0 += sz + 46
    # mono row (on light / dark)
    mb = mono_mark(64, TEXT_LIGHT)
    mw = mono_mark(64, TEXT_DARK)
    img.alpha_composite(mb, (60, 600))
    img.alpha_composite(mw, (W // 2 + 60, 600))
    d.text((150, 622), "Mono (ink #323233 / #f5f5f5)", font=font(22), fill=(100, 101, 102, 255))
    d.text((W // 2 + 150, 622), "Mono", font=font(22), fill=(166, 166, 171, 255))
    # labels
    d.text((60, 40), "Light", font=font(28), fill=(100, 101, 102, 255))
    d.text((W // 2 + 60, 40), "Dark", font=font(28), fill=(166, 166, 171, 255))
    return img


KITE_GROUP = (
    '  <g transform="rotate(-12 60 58)">\n'
    '    <polygon points="60,20 32,52 60,52" fill="#ffffff"/>\n'
    '    <polygon points="60,52 88,52 60,96" fill="#ffffff"/>\n'
    '    <polygon points="60,20 60,52 88,52" fill="#d6ebff"/>\n'
    '    <polygon points="32,52 60,52 60,96" fill="#d6ebff"/>\n'
    '    <polyline points="60,95 56.5,102 60.5,106 67,108" fill="none" stroke="#ffffff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>\n'
    '    <circle cx="68.5" cy="108" r="2.8" fill="#ffffff"/>\n'
    '  </g>\n'
)

MARK_SVG = (
    '<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120" viewBox="0 0 120 120" role="img" aria-label="Kite UI">\n'
    '  <rect width="120" height="120" rx="27" fill="#1989fa"/>\n'
    + KITE_GROUP
    + '</svg>\n'
)

# Single-color mark: tile in currentColor with kite + tail knocked out (transparent).
MARK_MONO_SVG = (
    '<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120" viewBox="0 0 120 120" role="img" aria-label="Kite UI">\n'
    '  <defs>\n'
    '    <mask id="kt-kite-cut" maskUnits="userSpaceOnUse" x="0" y="0" width="120" height="120">\n'
    '      <rect width="120" height="120" rx="27" fill="#ffffff"/>\n'
    '      <g transform="rotate(-12 60 58)" fill="#000000">\n'
    '        <polygon points="60,20 88,52 60,96 32,52"/>\n'
    '        <polyline points="60,95 56.5,102 60.5,106 67,108" fill="none" stroke="#000000" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>\n'
    '        <circle cx="68.5" cy="108" r="2.8"/>\n'
    '      </g>\n'
    '    </mask>\n'
    '  </defs>\n'
    '  <rect width="120" height="120" rx="27" fill="currentColor" mask="url(#kt-kite-cut)"/>\n'
    '</svg>\n'
)


def lockup_svg(dark: bool, mono: bool = False) -> str:
    color = "currentColor" if mono else ("#f5f5f5" if dark else "#323233")
    f = font(84)
    tw = ImageDraw.Draw(Image.new("RGBA", (10, 10))).textbbox((0, 0), "Kite UI", font=f)[2]
    w = 120 + 21 + int(tw * 120 / 160) + 6
    if mono:
        mark_part = (
            '  <defs>\n'
            '    <mask id="kt-kite-cut" maskUnits="userSpaceOnUse" x="0" y="0" width="120" height="120">\n'
            '      <rect width="120" height="120" rx="27" fill="#ffffff"/>\n'
            '      <g transform="rotate(-12 60 58)" fill="#000000">\n'
            '        <polygon points="60,20 88,52 60,96 32,52"/>\n'
            '        <polyline points="60,95 56.5,102 60.5,106 67,108" fill="none" stroke="#000000" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>\n'
            '        <circle cx="68.5" cy="108" r="2.8"/>\n'
            '      </g>\n'
            '    </mask>\n'
            '  </defs>\n'
            '  <rect width="120" height="120" rx="27" fill="currentColor" mask="url(#kt-kite-cut)"/>\n'
        )
    else:
        mark_part = (
            '  <rect width="120" height="120" rx="27" fill="#1989fa"/>\n'
            '  <g transform="rotate(-12 60 58)">\n'
            '    <polygon points="60,20 32,52 60,52" fill="#ffffff"/>\n'
            '    <polygon points="60,52 88,52 60,96" fill="#ffffff"/>\n'
            '    <polygon points="60,20 60,52 88,52" fill="#d6ebff"/>\n'
            '    <polygon points="32,52 60,52 60,96" fill="#d6ebff"/>\n'
            '    <polyline points="60,96 56,104 64,108" fill="none" stroke="#ffffff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>\n'
            '    <circle cx="66" cy="108" r="3" fill="#ffffff"/>\n'
            '  </g>\n'
        )
    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="120" viewBox="0 0 {w} 120" role="img" aria-label="Kite UI">\n'
        + mark_part
        + f'  <text x="141" y="80" font-family="Segoe UI, PingFang SC, Helvetica Neue, Arial, sans-serif" font-size="63" font-weight="600" fill="{color}">Kite UI</text>\n'
        '</svg>\n'
    )


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    PUB.mkdir(parents=True, exist_ok=True)
    PUB_LOGO.mkdir(parents=True, exist_ok=True)

    # ---- SVG masters ----
    svgs = {
        "logo-mark.svg": MARK_SVG,
        "logo-mark-mono.svg": MARK_MONO_SVG,
        "logo-lockup-light.svg": lockup_svg(False),
        "logo-lockup-dark.svg": lockup_svg(True),
        "logo-lockup-mono.svg": lockup_svg(False, mono=True),
    }
    for name, text in svgs.items():
        (OUT / name).write_text(text, encoding="utf-8")
        (PUB_LOGO / name).write_text(text, encoding="utf-8")
    (PUB / "logo.svg").write_text(MARK_SVG, encoding="utf-8")

    # ---- PNG exports (transparent) ----
    for sz in (1024, 512, 192, 48, 32, 16):
        mark(sz).save(OUT / f"logo-mark-{sz}.png")
    for sz in (1024, 512):
        mark(sz).save(PUB_LOGO / f"logo-mark-{sz}.png")
    mark(32).save(PUB / "favicon.png")
    mark(32).save(OUT / "favicon-32.png")
    app_icon(180).save(PUB / "apple-touch-icon.png")
    app_icon(180).save(OUT / "apple-touch-icon-180.png")
    mark(64).save(PUB / "favicon.ico", format="ICO", sizes=[(16, 16), (32, 32), (48, 48), (64, 64)])
    mark(64).save(OUT / "favicon.ico", format="ICO", sizes=[(16, 16), (32, 32), (48, 48), (64, 64)])

    # lockups: light / dark / mono, 512 high (transparent), 160 base kept for README/preview
    for dark, name in ((False, "light"), (True, "dark")):
        lockup(dark).save(OUT / f"logo-lockup-{name}.png")
        lockup(dark, 512).save(OUT / f"logo-lockup-{name}-512.png")
        lockup(dark, 512).save(PUB_LOGO / f"logo-lockup-{name}-512.png")
    mono_ink = (50, 50, 51, 255)
    mono_white = (245, 245, 245, 255)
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

    # docs public root fallback
    mark(240).save(PUB / "logo.png")
    print("logo assets written")


if __name__ == "__main__":
    main()
