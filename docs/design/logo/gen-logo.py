#!/usr/bin/env python3
"""Kite UI logo generator (design source, 2026-12-22).

Mark: rounded-square app tile (#1989fa) + two-tone checker kite (tilted 12deg) + tail.
Exports PNG (mark / lockup light+dark / favicon / preview sheet) matching the hand-written SVG masters.
Requires Pillow. Run from repo root:
  python docs/design/logo/gen-logo.py
"""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[3]
OUT = ROOT / "docs/design/logo"
PUB = ROOT / "packages/docs/public"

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


def mark(size: int) -> Image.Image:
    img = Image.new("RGBA", (N, N), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    d.rounded_rectangle([0, 0, N - 1, N - 1], radius=p(27), fill=BLUE)
    img = Image.alpha_composite(img, KITE)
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


def lockup(dark: bool) -> Image.Image:
    """Horizontal lockup: mark + 'Kite UI' wordmark, height 120 (2x of 60 display)."""
    H = 160
    mark_img = mark(H)
    f = font(84)
    text = "Kite UI"
    tmp = Image.new("RGBA", (10, 10), (0, 0, 0, 0))
    td = ImageDraw.Draw(tmp)
    bbox = td.textbbox((0, 0), text, font=f)
    tw = bbox[2] - bbox[0]
    th = bbox[3] - bbox[1]
    W = H + 28 + tw + 8
    img = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    img.alpha_composite(mark_img, (0, 0))
    d = ImageDraw.Draw(img)
    color = TEXT_DARK if dark else TEXT_LIGHT
    y = (H - th) // 2 - bbox[1]
    d.text((H + 28, y), text, font=f, fill=color)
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
    # labels
    d.text((60, 40), "Light", font=font(28), fill=(100, 101, 102, 255))
    d.text((W // 2 + 60, 40), "Dark", font=font(28), fill=(166, 166, 171, 255))
    # tile on colored bg strip
    return img


MARK_SVG = '''<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120" viewBox="0 0 120 120" role="img" aria-label="Kite UI">
  <rect width="120" height="120" rx="27" fill="#1989fa"/>
  <g transform="rotate(-12 60 58)">
    <polygon points="60,20 32,52 60,52" fill="#ffffff"/>
    <polygon points="60,52 88,52 60,96" fill="#ffffff"/>
    <polygon points="60,20 60,52 88,52" fill="#d6ebff"/>
    <polygon points="32,52 60,52 60,96" fill="#d6ebff"/>
    <polyline points="60,95 56.5,102 60.5,106 67,108" fill="none" stroke="#ffffff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="68.5" cy="108" r="2.8" fill="#ffffff"/>
  </g>
</svg>
'''


def lockup_svg(dark: bool) -> str:
    color = "#f5f5f5" if dark else "#323233"
    f = font(84)
    tw = ImageDraw.Draw(Image.new("RGBA", (10, 10))).textbbox((0, 0), "Kite UI", font=f)[2]
    w = 120 + 21 + int(tw * 120 / 160) + 6
    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="120" viewBox="0 0 {w} 120" role="img" aria-label="Kite UI">\n'
        '  <rect width="120" height="120" rx="27" fill="#1989fa"/>\n'
        '  <g transform="rotate(-12 60 58)">\n'
        '    <polygon points="60,20 32,52 60,52" fill="#ffffff"/>\n'
        '    <polygon points="60,52 88,52 60,96" fill="#ffffff"/>\n'
        '    <polygon points="60,20 60,52 88,52" fill="#d6ebff"/>\n'
        '    <polygon points="32,52 60,52 60,96" fill="#d6ebff"/>\n'
        '    <polyline points="60,96 56,104 64,108" fill="none" stroke="#ffffff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>\n'
        '    <circle cx="66" cy="108" r="3" fill="#ffffff"/>\n'
        '  </g>\n'
        f'  <text x="141" y="80" font-family="Segoe UI, PingFang SC, Helvetica Neue, Arial, sans-serif" font-size="63" font-weight="600" fill="{color}">Kite UI</text>\n'
        '</svg>\n'
    )


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    PUB.mkdir(parents=True, exist_ok=True)
    (OUT / "logo-mark.svg").write_text(MARK_SVG, encoding="utf-8")
    (PUB / "logo.svg").write_text(MARK_SVG, encoding="utf-8")
    (OUT / "logo-lockup-light.svg").write_text(lockup_svg(False), encoding="utf-8")
    (OUT / "logo-lockup-dark.svg").write_text(lockup_svg(True), encoding="utf-8")
    big = Image.new("RGBA", (N, N), (0, 0, 0, 0))
    ImageDraw.Draw(big).rounded_rectangle([0, 0, N - 1, N - 1], radius=p(27), fill=BLUE)
    big = Image.alpha_composite(big, KITE)

    for sz in (512, 192, 48, 32, 16):
        mark(sz).save(OUT / f"logo-mark-{sz}.png")
    mark(32).save(PUB / "favicon.png")
    mark(32).save(OUT / "favicon-32.png")
    app_icon(180).save(PUB / "apple-touch-icon.png")
    app_icon(180).save(OUT / "apple-touch-icon-180.png")
    # favicon.ico multi-size
    mark(64).save(
        PUB / "favicon.ico",
        format="ICO",
        sizes=[(16, 16), (32, 32), (48, 48), (64, 64)],
    )
    mark(64).save(OUT / "favicon.ico", format="ICO", sizes=[(16, 16), (32, 32), (48, 48), (64, 64)])

    # docs nav logo (SVG written separately) -> copy masters handled by repo layout
    lockup(False).save(OUT / "logo-lockup-light.png")
    lockup(True).save(OUT / "logo-lockup-dark.png")
    preview().save(OUT / "logo-preview.png")

    # docs public logo: mark 120 svg source is the svg master; also keep png 2x fallback
    mark(240).save(PUB / "logo.png")
    print("logo assets written")


if __name__ == "__main__":
    main()
