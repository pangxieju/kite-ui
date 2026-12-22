#!/usr/bin/env python3
"""Kite UI — kt-empty default illustration generator (design source, 2026-12-22).

Design: 120x120 display; flat neutral "empty tray + card" with one primary accent.
Produces 2x (240) and 3x (360) PNG for light/dark into
packages/components/uni_modules/kite-ui/static/empty/.
Requires Pillow (PIL). Run from repo root:
  python docs/design/tools/gen-empty-illustration.py
"""
from pathlib import Path
import os
from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parents[3]

# Design grid size (Vant 4 Empty image = 160; legacy Kite = 120). Override with EMPTY_BASE.
BASE = int(os.environ.get("EMPTY_BASE", "120"))
OUT = Path(os.environ.get("EMPTY_OUT", str(ROOT / "packages/components/uni_modules/kite-ui/static/empty")))
S = 8            # supersample factor on the design grid
SCALE = BASE / 120.0
N = BASE * S

LIGHT = dict(
    shadow=(240, 242, 245, 255),
    box=(247, 248, 250, 255),
    box_stroke=(227, 230, 236, 255),
    inner=(233, 236, 241, 255),
    card=(255, 255, 255, 255),
    card_stroke=(227, 230, 236, 255),
    line=(227, 230, 236, 255),
    accent=(25, 137, 250, 255),
    soft=(217, 221, 228, 255),
)
DARK = dict(
    shadow=(28, 28, 30, 255),
    box=(44, 44, 46, 255),
    box_stroke=(58, 58, 60, 255),
    inner=(28, 28, 30, 255),
    card=(51, 51, 54, 255),
    card_stroke=(63, 63, 65, 255),
    line=(72, 72, 74, 255),
    accent=(59, 155, 255, 255),
    soft=(72, 72, 74, 255),
)


def p(v: float) -> float:
    return v * S * SCALE


def render(pal: dict) -> Image.Image:
    img = Image.new("RGBA", (N, N), (0, 0, 0, 0))

    # soft ground ellipse
    d = ImageDraw.Draw(img)
    d.ellipse([p(60 - 34), p(99.5 - 5), p(60 + 34), p(99.5 + 5)], fill=pal["shadow"])

    # floating card (inserted into tray), drawn on its own layer then rotated
    card = Image.new("RGBA", (N, N), (0, 0, 0, 0))
    cd = ImageDraw.Draw(card)
    cd.rounded_rectangle([p(48), p(21), p(74), p(57)], radius=p(4),
                         fill=pal["card"], outline=pal["card_stroke"], width=max(1, int(p(1.2))))
    cd.rounded_rectangle([p(53), p(30.5), p(69), p(33.1)], radius=p(1.3), fill=pal["line"])
    cd.rounded_rectangle([p(53), p(36.5), p(64), p(39.1)], radius=p(1.3), fill=pal["line"])
    cd.ellipse([p(53), p(43.7), p(57.8), p(48.5)], fill=pal["accent"])
    cx, cy = p(61), p(38)
    card = card.rotate(8, resample=Image.BICUBIC, center=(cx, cy))
    img = Image.alpha_composite(img, card)

    d = ImageDraw.Draw(img)
    # tray body
    d.rounded_rectangle([p(29), p(60), p(91), p(97)], radius=p(9),
                        fill=pal["box"], outline=pal["box_stroke"], width=max(1, int(p(1.2))))
    # tray opening
    d.ellipse([p(60 - 29), p(60 - 6.5), p(60 + 29), p(60 + 6.5)],
              fill=pal["inner"], outline=pal["box_stroke"], width=max(1, int(p(1.2))))
    # front slot
    d.rounded_rectangle([p(49), p(78.5), p(71), p(81.5)], radius=p(1.5), fill=pal["inner"])

    # floating accents
    d.ellipse([p(92 - 2.3), p(36 - 2.3), p(92 + 2.3), p(36 + 2.3)], fill=pal["accent"])
    d.ellipse([p(26 - 1.8), p(44 - 1.8), p(26 + 1.8), p(44 + 1.8)], fill=pal["soft"])
    return img


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    for name, pal in (("light", LIGHT), ("dark", DARK)):
        big = render(pal)
        for scale in (2, 3):
            size = BASE * scale
            out = big.resize((size, size), Image.LANCZOS)
            path = OUT / f"empty-{name}@{scale}x.png"
            out.save(path, "PNG", optimize=True)
            print(path.relative_to(ROOT), f"{size}x{size}")


if __name__ == "__main__":
    main()
