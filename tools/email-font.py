#!/usr/bin/env python3
"""Make worker/email-font.js: the letters used in the charts of an emailed earnings report (worker/email-chart.js draws
them itself, because a Worker has no canvas). IBM Plex Mono, SIL Open Font License (public/fonts/LICENSE-ibm-plex-mono.txt).
Run only when the font or the letters change; needs `pip install fonttools brotli`. Usage: python3 tools/email-font.py"""
import json, os
from fontTools.ttLib import TTFont
from fontTools.pens.recordingPen import DecomposingRecordingPen
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
CHARS = ''.join(chr(c) for c in range(33, 127)) + '−’±·×÷'
STEPS = 3  # lines per curve: plenty at chart sizes

def glyph(gs, name):
    pen = DecomposingRecordingPen(gs); gs[name].draw(pen)
    out, cur, at = [], [], (0, 0)
    for op, a in pen.value:
        if op == 'moveTo': cur = [a[0]]; at = a[0]
        elif op == 'lineTo': cur.append(a[0]); at = a[0]
        elif op == 'qCurveTo':
            pts = list(a)
            for i in range(len(pts) - 1):  # implied on-curve points between the off-curve ones
                c = pts[i]; e = pts[i + 1] if i == len(pts) - 2 else ((c[0] + pts[i + 1][0]) / 2, (c[1] + pts[i + 1][1]) / 2)
                for s in range(1, STEPS + 1):
                    t = s / STEPS; u = 1 - t
                    cur.append((u * u * at[0] + 2 * u * t * c[0] + t * t * e[0], u * u * at[1] + 2 * u * t * c[1] + t * t * e[1]))
                at = e
        elif op in ('closePath', 'endPath'):
            if len(cur) > 2: out.append([round(v) for p in cur for v in p])
    return out

fonts = []
for w in (400, 600):
    f = TTFont(os.path.join(ROOT, f'public/fonts/ibm-plex-mono-latin-{w}-normal.woff2')); gs = f.getGlyphSet(); cm = f.getBestCmap()
    g = {c: glyph(gs, cm[ord(c)]) for c in CHARS}
    g['≈'] = [[v + (0 if i % 2 == 0 else d) for i, v in enumerate(c)] for d in (-110, 110) for c in g['~']]
    fonts.append(g)
js = '// Made by tools/email-font.py from IBM Plex Mono (SIL Open Font License, public/fonts/LICENSE-ibm-plex-mono.txt).\n// Letter outlines as closed polygons [x, y, x, y, ...], 1000 units to the em; every letter is 600 wide. Regular, then semibold.\nexport const GLYPHS = [\n' + ',\n'.join(json.dumps(g, ensure_ascii=False, separators=(',', ':')) for g in fonts) + '\n];\n'
open(os.path.join(ROOT, 'worker', 'email-font.js'), 'w').write(js); print('email-font:', len(js) // 1024, 'KB,', len(fonts[0]), 'letters')
