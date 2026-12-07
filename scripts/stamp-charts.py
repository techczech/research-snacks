#!/usr/bin/env python3
"""Add the Research Snacks attribution footer to every static chart PNG.

Every `entries/<id>/charts/*.png` gets a strip under the image:
  Research Snacks · Dominik Lukeš · semanticmachines.fyi/rs-xxxx
where `rs-xxxx` is the entry's `shortlink` frontmatter field. It is the same text the live charts
show (src/scripts/chart-share.ts), so a reader who saves, copies or screenshots a chart takes the
source with them.

A stamped PNG carries two text chunks: `RS-Attribution` (format version and short link) and
`RS-Footer-Height` (pixels of the strip). Stamping again replaces the strip: the old one is cut off
using the recorded height (PNGs stamped by the first version, which recorded no height, are cut
using the formula that version used), so a PNG never carries two footers.

  python3 scripts/stamp-charts.py            stamp every PNG that lacks the current footer
  python3 scripts/stamp-charts.py --force    restamp all (after changing the footer design)
  python3 scripts/stamp-charts.py --check    list PNGs without the current footer; exit 1 if any
  python3 scripts/stamp-charts.py ID ...     only these entry ids

`--check` needs only the standard library (it is part of `bun run check`). Stamping needs Pillow:
`python3 -m pip install -r scripts/requirements.txt`, or `uv run --with pillow scripts/stamp-charts.py`.
After regenerating a PNG from its analysis code, run this script again.
"""
from pathlib import Path
import re
import struct
import sys
import zlib

ROOT = Path(__file__).resolve().parent.parent
HOST = 'semanticmachines.fyi'
NAME = 'Research Snacks'
AUTHOR = 'Dominik Lukeš'
KEY, HEIGHT_KEY, VERSION = 'RS-Attribution', 'RS-Footer-Height', 'v2'
FONTS = {
    False: ['/System/Library/Fonts/Supplemental/Arial.ttf', '/System/Library/Fonts/Helvetica.ttc',
            '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 'DejaVuSans.ttf'],
    True: ['/System/Library/Fonts/Supplemental/Arial Bold.ttf',
           '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 'DejaVuSans-Bold.ttf'],
}

def shortlink(entry_id: str) -> str:
    """The entry's short link code, from YAML (`shortlink: rs-abcd`) or JSON-style frontmatter."""
    head = (ROOT / 'entries' / entry_id / 'index.md').read_text(encoding='utf8').split('\n---\n', 1)[0]
    m = re.search(r'^\s*"?shortlink"?\s*:\s*"?(rs-[a-z2-7]{4})"?', head, re.M)
    if not m:
        raise SystemExit(f'{entry_id}: no shortlink in the frontmatter. Mint one in the semanticmachines repo '
                         f'(node scripts/shortlinks.mjs mint rs https://researchsnacks.semanticmachines.fyi/{entry_id}/) and add `shortlink: rs-xxxx`.')
    return m.group(1)

def expected(code: str) -> str:
    return f'{VERSION} {HOST}/{code}'

def text_chunks(path: Path) -> dict[str, str]:
    """Text chunks of a PNG, read without Pillow (tEXt, zTXt and iTXt)."""
    data = path.read_bytes()
    out, pos = {}, 8
    while pos + 8 <= len(data):
        length, kind = struct.unpack('>I4s', data[pos:pos + 8])
        body = data[pos + 8:pos + 8 + length]
        try:
            if kind == b'tEXt':
                key, _, value = body.partition(b'\0'); out[key.decode('latin-1')] = value.decode('latin-1')
            elif kind == b'zTXt':
                key, _, rest = body.partition(b'\0'); out[key.decode('latin-1')] = zlib.decompress(rest[1:]).decode('latin-1')
            elif kind == b'iTXt':
                key, _, rest = body.partition(b'\0')
                flag, rest = rest[0], rest[2:]
                _, _, rest = rest.partition(b'\0'); _, _, value = rest.partition(b'\0')
                out[key.decode('latin-1')] = (zlib.decompress(value) if flag else value).decode('utf8')
        except Exception:
            pass
        if kind == b'IDAT':
            break
        pos += 12 + length
    return out

def stamped(path: Path, code: str) -> bool:
    return text_chunks(path).get(KEY) == expected(code)

def font_size(width: int) -> int:
    return max(14, round(width * 0.0125))

def load_font(bold: bool, size: int):
    from PIL import ImageFont
    paths = list(FONTS[bold])
    try:  # matplotlib's DejaVu Sans is the face the charts were drawn in
        import matplotlib
        paths.insert(0, str(Path(matplotlib.get_data_path()) / 'fonts/ttf' / ('DejaVuSans-Bold.ttf' if bold else 'DejaVuSans.ttf')))
    except Exception:
        pass
    for path in paths:
        try:
            font = ImageFont.truetype(path, size)
            if font.getmask('š').getbbox() is None or font.getmask('š').getbbox() == font.getmask('s').getbbox():
                continue  # this face has no š (it would draw the notdef box or a bare s)
            return font
        except OSError:
            continue
    raise SystemExit('No usable TrueType font with š found for the attribution footer')

def strip_height(width: int) -> int:
    size = font_size(width)
    return round(size * 2.6)

def original(im, chunks: dict[str, str]):
    """The chart without any earlier footer."""
    if KEY not in chunks:
        return im
    width, height = im.size
    old = int(chunks[HEIGHT_KEY]) if HEIGHT_KEY in chunks else strip_height(width)  # v1 stamps used the same formula
    return im.crop((0, 0, width, height - old))

def stamp(path: Path, code: str) -> None:
    from PIL import Image, ImageDraw
    from PIL.PngImagePlugin import PngInfo
    chunks = text_chunks(path)
    with Image.open(path) as source:
        im = original(source.convert('RGBA'), chunks)
    width, height = im.size
    # Match the chart's own background so the footer reads as part of the image.
    corner = im.getpixel((0, height - 1))
    bg = corner if corner[3] == 255 else (255, 255, 255, 255)
    size, strip = font_size(width), strip_height(width)
    pad = round(size * 1.4)
    out = Image.new('RGBA', (width, height + strip), bg)
    out.paste(im, (0, 0))
    draw = ImageDraw.Draw(out)
    dark = sum(bg[:3]) / 3 < 128
    ink = (206, 206, 202, 255) if dark else (82, 81, 78, 255)
    rule = (70, 70, 68, 255) if dark else (228, 227, 223, 255)
    draw.line([(pad, height + 1), (width - pad, height + 1)], fill=rule, width=max(1, size // 14))
    bold, plain = load_font(True, size), load_font(False, size)
    y = height + round((strip - size) / 2) - round(size * 0.1)
    x = pad
    for text, face in ((NAME, bold), ('  ·  ', plain), (AUTHOR, plain), ('  ·  ', plain), (f'{HOST}/{code}', plain)):
        draw.text((x, y), text, font=face, fill=ink)
        x += draw.textlength(text, font=face)
    meta = PngInfo()
    meta.add_text(KEY, expected(code))
    meta.add_text(HEIGHT_KEY, str(strip))
    out.save(path, pnginfo=meta, optimize=True)

def main(argv: list[str]) -> int:
    check, force = '--check' in argv, '--force' in argv
    ids = [a for a in argv if not a.startswith('--')]
    pngs = sorted(ROOT.glob('entries/*/charts/*.png'))
    todo = []
    for p in pngs:
        entry_id = p.parent.parent.name
        if ids and entry_id not in ids:
            continue
        if force or not stamped(p, shortlink(entry_id)):
            todo.append(p)
    if check:
        for p in todo:
            print(f'No current attribution footer: {p.relative_to(ROOT)}')
        return 1 if todo else 0
    try:
        import PIL  # noqa: F401
    except ImportError:
        if todo:
            raise SystemExit('Stamping needs Pillow: python3 -m pip install -r scripts/requirements.txt')
    for p in todo:
        stamp(p, shortlink(p.parent.parent.name))
        print(f'Stamped {p.relative_to(ROOT)}')
    print(f'{len(todo)} stamped, {len(pngs) - len(todo)} already carried the current footer or were not selected')
    return 0

if __name__ == '__main__':
    raise SystemExit(main(sys.argv[1:]))
