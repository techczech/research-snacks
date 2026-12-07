#!/usr/bin/env python3
"""Add the Research Snacks attribution footer to every static chart PNG.

Every `entries/<id>/charts/*.png` gets a strip under the image: the site name and the snack's public
address. This is the same text the live chart shows (src/scripts/site.ts), so a reader who saves,
copies or screenshots a chart always takes the source with them.

The script is idempotent: a stamped PNG carries a `RS-Attribution` text chunk and is skipped. After
regenerating a PNG from its analysis code, run this script again.

  python3 scripts/stamp-charts.py            stamp every unstamped PNG
  python3 scripts/stamp-charts.py --check    list unstamped PNGs and exit 1 if any (used by check-site.py)
  python3 scripts/stamp-charts.py ID ...     only these entry ids
"""
from pathlib import Path
import sys
from PIL import Image, ImageDraw, ImageFont
from PIL.PngImagePlugin import PngInfo

ROOT = Path(__file__).resolve().parent.parent
HOST = 'researchsnacks.semanticmachines.fyi'
NAME = 'Research Snacks'
KEY = 'RS-Attribution'
FONTS = {
    False: ['/System/Library/Fonts/Supplemental/Arial.ttf', '/System/Library/Fonts/Helvetica.ttc',
            '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 'DejaVuSans.ttf'],
    True: ['/System/Library/Fonts/Supplemental/Arial Bold.ttf',
           '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 'DejaVuSans-Bold.ttf'],
}

def font(bold: bool, size: int):
    paths = list(FONTS[bold])
    try:  # matplotlib's DejaVu Sans is the face the charts were drawn in
        import matplotlib
        paths.insert(0, str(Path(matplotlib.get_data_path()) / 'fonts/ttf' / ('DejaVuSans-Bold.ttf' if bold else 'DejaVuSans.ttf')))
    except Exception:
        pass
    for path in paths:
        try:
            return ImageFont.truetype(path, size)
        except OSError:
            continue
    raise SystemExit('No usable TrueType font found for the attribution footer')

def expected(entry_id: str) -> str:
    return f'{NAME} {HOST}/{entry_id}/'

def stamped(path: Path, entry_id: str) -> bool:
    with Image.open(path) as im:
        return im.text.get(KEY) == expected(entry_id) if hasattr(im, 'text') else False

def stamp(path: Path, entry_id: str) -> None:
    with Image.open(path) as source:
        im = source.convert('RGBA')
    width, height = im.size
    # Match the chart's own background so the footer reads as part of the image.
    corner = im.getpixel((0, height - 1))
    bg = corner if corner[3] == 255 else (255, 255, 255, 255)
    size = max(14, round(width * 0.0125))
    pad = round(size * 1.4)
    strip = round(size * 2.6)
    out = Image.new('RGBA', (width, height + strip), bg)
    out.paste(im, (0, 0))
    draw = ImageDraw.Draw(out)
    dark = sum(bg[:3]) / 3 < 128
    ink = (206, 206, 202, 255) if dark else (82, 81, 78, 255)
    rule = (70, 70, 68, 255) if dark else (228, 227, 223, 255)
    draw.line([(pad, height + 1), (width - pad, height + 1)], fill=rule, width=max(1, size // 14))
    bold, plain = font(True, size), font(False, size)
    y = height + round((strip - size) / 2) - round(size * 0.1)
    draw.text((pad, y), NAME, font=bold, fill=ink)
    x = pad + draw.textlength(NAME + '  ', font=bold)
    draw.text((x, y), f'·  {HOST}/{entry_id}/', font=plain, fill=ink)
    meta = PngInfo()
    meta.add_text(KEY, expected(entry_id))
    out.save(path, pnginfo=meta, optimize=True)

def main(argv: list[str]) -> int:
    check = '--check' in argv
    ids = [a for a in argv if not a.startswith('--')]
    pngs = sorted(ROOT.glob('entries/*/charts/*.png'))
    todo = [p for p in pngs if (not ids or p.parent.parent.name in ids) and not stamped(p, p.parent.parent.name)]
    if check:
        for p in todo:
            print(f'No attribution footer: {p.relative_to(ROOT)}')
        return 1 if todo else 0
    for p in todo:
        stamp(p, p.parent.parent.name)
        print(f'Stamped {p.relative_to(ROOT)}')
    print(f'{len(todo)} stamped, {len(pngs) - len(todo)} already carried the footer or were not selected')
    return 0

if __name__ == '__main__':
    raise SystemExit(main(sys.argv[1:]))
