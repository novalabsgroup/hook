"""Bushra Bakir logo set — outlined SVGs (text converted to paths, no font needed to open them).

  python tools/brand_logo.py            → brand/clients/bushra-bakir/logo/*.svg

Concept A «المراية» (approved by Salah 7/11): a Cormorant Garamond Light «B» and its mirror image share
one stem inside an arch (a mirror), with a champagne sparkle. Wordmark Cormorant Garamond Medium,
tagline Jost, Arabic El Messiri. Text is shaped with HarfBuzz (correct Arabic joining) and drawn as paths.
"""
from pathlib import Path

import uharfbuzz as hb
from fontTools.pens.basePen import decomposeQuadraticSegment

ROOT = Path(__file__).resolve().parents[1] / "brand" / "clients" / "bushra-bakir"
FONTS = ROOT / "fonts"
OUT = ROOT / "logo"

C = {"mulberry": "#4B2335", "rosewood": "#A8676F", "blush": "#E8C9C1", "ivory": "#F8F2EC", "champagne": "#BF9F76", "ink": "#2B1720"}

FONT_FILES = {
    "cormorant": FONTS / "CormorantGaramond%5Bwght%5D.ttf",
    "jost": FONTS / "Jost%5Bwght%5D.ttf",
    "messiri": FONTS / "ElMessiri%5Bwght%5D.ttf",
}
_cache = {}


def _font(name, wght):
    key = (name, wght)
    if key not in _cache:
        blob = hb.Blob.from_file_path(str(FONT_FILES[name]))
        face = hb.Face(blob)
        font = hb.Font(face)
        font.set_variations({"wght": wght})
        _cache[key] = (font, face.upem)
    return _cache[key]


class _Pen:
    """Collects a glyph outline as SVG path commands, in px, y down."""

    def __init__(self, ox, oy, k, flip_x=False, mirror_axis=0.0):
        self.d, self.ox, self.oy, self.k, self.fx, self.ax = [], ox, oy, k, flip_x, mirror_axis

    def _p(self, x, y):
        px, py = self.ox + x * self.k, self.oy - y * self.k
        if self.fx:
            px = 2 * self.ax - px
        return f"{px:.2f} {py:.2f}"

    # fontTools pen protocol (uharfbuzz draw_glyph_with_pen)
    def moveTo(self, p): self.d.append("M" + self._p(*p))
    def lineTo(self, p): self.d.append("L" + self._p(*p))
    def qCurveTo(self, *pts):
        # TrueType allows several off-curve points with implied on-curve points between them
        for c, e in decomposeQuadraticSegment(pts) if len(pts) > 2 else [pts]:
            self.d.append("Q" + self._p(*c) + " " + self._p(*e))
    def curveTo(self, *pts): self.d.append("C" + " ".join(self._p(*q) for q in pts))
    def closePath(self): self.d.append("Z")
    def endPath(self): pass


def text_path(text, font, wght, size, x, y, anchor="start", tracking=0.0, rtl=False, flip_x=False, mirror_axis=0.0):
    """Shape `text` and return (svg path d, width px). x is the start/middle per anchor; y is the baseline."""
    f, upem = _font(font, wght)
    buf = hb.Buffer()
    buf.add_str(text)
    buf.guess_segment_properties()
    if rtl:
        buf.direction = "rtl"
    hb.shape(f, buf, {"kern": True, "liga": True})
    k = size / upem
    adv = [p.x_advance * k for p in buf.glyph_positions]
    width = sum(adv) + tracking * (len(adv) - 1)
    cx = x - (width / 2 if anchor == "middle" else width if anchor == "end" else 0)
    d = []
    for info, pos, a in zip(buf.glyph_infos, buf.glyph_positions, adv):
        pen = _Pen(cx + pos.x_offset * k, y - pos.y_offset * k, k, flip_x, mirror_axis)
        f.draw_glyph_with_pen(info.codepoint, pen)
        d.extend(pen.d)
        cx += a + tracking
    return " ".join(d), width


def mark(color, accent, sx=0.0, sy=0.0, s=1.0, arch=True, sparkle=True):
    """The mirror mark in a 200×250 box, placed at (sx, sy) with scale s."""
    b, _ = text_path("B", "cormorant", 300, 150, 83, 205)
    bm, _ = text_path("B", "cormorant", 300, 150, 83, 205, flip_x=True, mirror_axis=100)
    parts = [f'<g transform="translate({sx:.2f} {sy:.2f}) scale({s:.4f})">']
    if arch:
        parts.append(f'<path d="M30 240 V100 A70 70 0 0 1 170 100 V240" fill="none" stroke="{accent}" stroke-width="1.6"/>')
    # two separate paths: the serifs overlap at the shared stem, one path would cancel the overlap (opposite winding)
    parts.append(f'<path d="{b}" fill="{color}"/><path d="{bm}" fill="{color}"/>')
    if sparkle:
        parts.append(f'<path d="M100 52 l3 9 l9 3 l-9 3 l-3 9 l-3 -9 l-9 -3 l9 -3 z" fill="{accent}"/>')
    parts.append("</g>")
    return "".join(parts)


def svg(w, h, body, bg=None):
    rect = f'<rect width="{w}" height="{h}" fill="{bg}"/>' if bg else ""
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}">{rect}{body}</svg>\n'


def primary(fg, sub, accent, bg=None):
    """Stacked lockup: mark, BUSHRA BAKIR, hairline, BEAUTY STUDIO · BURSA, بشرى باكير."""
    W, H = 900, 1000
    s = 1.4
    body = [mark(fg, accent, W / 2 - 100 * s, 40, s)]
    wm, _ = text_path("BUSHRA BAKIR", "cormorant", 500, 76, W / 2, 500, "middle", tracking=14)
    tg, _ = text_path("BEAUTY STUDIO · BURSA", "jost", 400, 21, W / 2, 586, "middle", tracking=8.5)
    ar, _ = text_path("بشرى باكير", "messiri", 500, 46, W / 2, 668, "middle", rtl=True)
    body += [f'<path d="{wm}" fill="{fg}"/>', f'<rect x="{W/2-45}" y="534" width="90" height="1.6" fill="{sub}"/>',
             f'<path d="{tg}" fill="{sub}"/>', f'<path d="{ar}" fill="{fg}"/>']
    return svg(W, 720, "".join(body), bg)


def horizontal(fg, sub, accent, bg=None):
    W, H = 1400, 420
    s = 1.35
    body = [mark(fg, accent, 60, 40, s)]
    x = 60 + 200 * s + 70
    wm, w1 = text_path("BUSHRA BAKIR", "cormorant", 500, 92, x, 200, tracking=16)
    tg, _ = text_path("BEAUTY STUDIO · BURSA", "jost", 400, 24, x + 3, 262, tracking=10)
    ar, _ = text_path("بشرى باكير", "messiri", 500, 50, x + w1, 345, "end", rtl=True)
    body += [f'<path d="{wm}" fill="{fg}"/>', f'<path d="{tg}" fill="{sub}"/>',
             f'<rect x="{x+3}" y="300" width="90" height="1.6" fill="{sub}"/>', f'<path d="{ar}" fill="{fg}"/>']
    return svg(round(x + w1 + 60), H, "".join(body), bg)


def monogram(fg, accent, bg=None, arch=True):
    return svg(200, 250, mark(fg, accent, 0, 0, 1, arch=arch), bg)


def avatar(fg, accent, bg):
    """Square profile image: the BB without the arch, big, centred (Instagram crops to a circle)."""
    S = 1080
    s = 4.2  # the BB's optical centre sits at y≈158 of the 250 box
    body = f'<rect width="{S}" height="{S}" fill="{bg}"/>' + mark(fg, accent, S / 2 - 100 * s, S / 2 - 158 * s, s, arch=False, sparkle=False)
    return svg(S, S, body)


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    files = {
        "bb-logo-primary-mulberry.svg": primary(C["mulberry"], C["rosewood"], C["champagne"]),
        "bb-logo-primary-ivory.svg": primary(C["ivory"], C["blush"], C["champagne"]),
        "bb-logo-horizontal-mulberry.svg": horizontal(C["mulberry"], C["rosewood"], C["champagne"]),
        "bb-logo-horizontal-ivory.svg": horizontal(C["ivory"], C["blush"], C["champagne"]),
        "bb-monogram-mulberry.svg": monogram(C["mulberry"], C["champagne"]),
        "bb-monogram-ivory.svg": monogram(C["ivory"], C["champagne"]),
        "bb-monogram-plain-mulberry.svg": monogram(C["mulberry"], C["champagne"], arch=False),
        "bb-avatar-blush.svg": avatar(C["mulberry"], C["champagne"], C["blush"]),
        "bb-avatar-mulberry.svg": avatar(C["ivory"], C["champagne"], C["mulberry"]),
    }
    for name, content in files.items():
        (OUT / name).write_text(content, encoding="utf-8")
        print(OUT / name)


if __name__ == "__main__":
    main()
