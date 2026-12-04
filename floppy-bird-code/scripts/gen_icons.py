"""Generate PNG icons for the Floppy Bird PWA from the SVG icon."""
import subprocess
import sys
from pathlib import Path

PUBLIC = Path('/home/z/my-project/public')
SVG = PUBLIC / 'icon.svg'

# We'll render the PNG using cairosvg if available, else use a simple
# PIL-drawn fallback so we don't depend on system librsvg.

def try_cairosvg():
    try:
        import cairosvg  # type: ignore
    except Exception:
        return False
    for size in (192, 512):
        out = PUBLIC / f'icon-{size}.png'
        cairosvg.svg2png(url=str(SVG), write_to=str(out),
                         output_width=size, output_height=size)
        print(f'wrote {out}')
    return True

def fallback_pillow():
    try:
        from PIL import Image, ImageDraw  # noqa: F401
    except Exception:
        subprocess.check_call([sys.executable, '-m', 'pip', 'install', '-q', 'Pillow'])
        from PIL import Image, ImageDraw
    for size in (192, 512):
        img = Image.new('RGBA', (size, size), (0, 0, 0, 0))
        d = ImageDraw.Draw(img)
        # Rounded background
        radius = int(size * 0.19)
        bg = (125, 211, 252, 255)
        d.rounded_rectangle([0, 0, size - 1, size - 1], radius=radius, fill=bg)
        # Pipe rectangle (right side)
        pw = int(size * 0.14)
        ph = int(size * 0.34)
        px = int(size * 0.66)
        d.rectangle([px, 0, px + pw, ph], fill=(34, 197, 94, 255))
        d.rectangle([px, int(size * 0.66), px + pw, size], fill=(34, 197, 94, 255))
        # Bird body (yellow circle)
        cx, cy = int(size * 0.36), int(size * 0.5)
        r = int(size * 0.18)
        d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=(252, 211, 77, 255))
        # Eye
        er = int(size * 0.035)
        ex, ey = cx + int(r * 0.45), cy - int(r * 0.35)
        d.ellipse([ex - er * 2, ey - er * 2, ex + er * 2, ey + er * 2], fill=(255, 255, 255, 255))
        d.ellipse([ex - er, ey - er, ex + er, ey + er], fill=(31, 41, 55, 255))
        # Beak
        d.polygon([
            (cx + int(r * 0.7), cy - 4),
            (cx + int(r * 1.3), cy + 2),
            (cx + int(r * 0.7), cy + 10),
        ], fill=(249, 115, 22, 255))
        img.save(PUBLIC / f'icon-{size}.png')
        print(f'wrote icon-{size}.png (fallback)')

if __name__ == '__main__':
    if not try_cairosvg():
        print('cairosvg not available, using Pillow fallback')
        fallback_pillow()
    print('done')
