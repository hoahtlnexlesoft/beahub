#!/usr/bin/env python3
"""One small palette for the whole app (Triet 30 Dec: as few colours as possible, so devs can apply them).
  python3 tools/palette.py          snap every colour written by hand to the nearest palette colour, as var(--c-name)
  python3 tools/palette.py --export write tokens.json, the Flutter palette and colors/index.html from css/palette.css
  python3 tools/palette.py --check  list colours outside the palette; exit 1 when there are any
The palette itself lives in css/palette.css. Artwork (drawings, photos, payment logos, data: images) is not touched."""
import re, sys, math, pathlib
ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC = (ROOT / 'css/palette.css').read_text()
PAL = dict(re.findall(r'--c-([a-z0-9-]+):\s*(#[0-9A-Fa-f]{6})', SRC))
CSS = ['css/app.css', 'css/help.css', 'css/motion.css', 'staff/index.html']
JS = ['js/s-book.js', 'js/s-home.js', 'js/s-profile.js', 'js/s-rewards.js', 'js/s-shop.js', 'js/ui.js', 'js/hiw.js', 'staff/s-desk.js', 'staff/s-q.js']
KEEP = 'palette:keep'  # a line with this comment keeps its own colours (artwork drawn in CSS)
SECOND = re.compile(r'th-brand|(chip|date|slot|opt|row|of4-v|ship-t|tab|nav|mid)\b[^,{]*\.on\b|(bk|od)-steps|\.pi-(glow|pat|hero|sp)')
LIT = re.compile(r'#(?:[0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{3,4})(?![\w-])|rgba?\(\s*[\d.]+[\s,]+[\d.]+[\s,]+[\d.]+(?:\s*[/,]\s*[\d.%]+)?\s*\)')

def parse(t):
    if t[0] == '#':
        h = t[1:]; h = ''.join(c * 2 for c in h) if len(h) in (3, 4) else h
        return [int(h[i:i + 2], 16) for i in (0, 2, 4)], (int(h[6:8], 16) / 255 if len(h) == 8 else 1)
    n = re.findall(r'[\d.]+%?', t); a = 1
    if len(n) > 3: a = float(n[3].rstrip('%')) / (100 if n[3].endswith('%') else 1)
    return [float(x) for x in n[:3]], a

def lch(rgb):
    r, g, b = [(v / 255 / 12.92 if v / 255 <= .04045 else ((v / 255 + .055) / 1.055) ** 2.4) for v in rgb]
    l, m, s = [math.copysign(abs(x) ** (1 / 3), x) for x in (.4122214708 * r + .5363325363 * g + .0514459929 * b, .2119034982 * r + .6806995451 * g + .1073969566 * b, .0883024619 * r + .2817188376 * g + .6299787005 * b)]
    A, B = 1.9779984951 * l - 2.428592205 * m + .4505937099 * s, .0259040371 * l + .7827717662 * m - .808675766 * s
    return .2104542553 * l + .793617785 * m - .0040720468 * s, math.hypot(A, B), math.degrees(math.atan2(B, A)) % 360

def name(rgb, prop, sel, al=1):
    """which palette colour a hand-written colour becomes, from its hue, its lightness and what it paints"""
    L, C, H = lch(rgb); text = prop in ('color', 'fill', 'stroke', '-webkit-text-fill-color', 'caret-color'); second = bool(SECOND.search(sel))
    text = text or bool(re.match(r'--(\w*ink|mut|txt)\b', prop))
    if L > .915 and C > .011:  # a tint: decided by its hue
        if H > 325 or H < 12: return 'brand-soft'
        if 12 <= H < 40: return 'error-soft'
        if 100 < H < 172: return 'success-soft'
        if 40 <= H <= 100 and C > .013: return 'warning-soft'
    if C < .022 or (C < .045 and L < .42) or (C < .03 and .8 < L < .915 and not 100 < H < 150):
        if L > .984: return 'white'
        if L > .962: return 'canvas'
        if L > .934: return 'fill'
        if L > .885: return 'line'
        if L > .7: return 'grey'
        if L > .42: return 'ink-2'
        if text: return 'ink'
        return 'night-2' if L > .235 else 'night'
    if 100 < H < 172:
        if L > .92: return 'success-soft'
        if L > (.7 if text else .6): return 'second' if second else 'success'
        return 'second-ink' if second else 'success-ink'
    if 172 <= H < 290: return None
    if 40 <= H <= 100:
        if L > .925: return 'warning-soft' if C > .012 else 'canvas'
        if L > .68: return 'gold'
        if L > .36: return 'warning' if C > .115 and L > .45 else 'gold-ink'
        return 'ink' if text else 'night-2'
    if 17 < H < 40 and C > .03:
        if L > .9: return 'error-soft'
        if L > .75: return 'brand-light'
        return 'error' if L > .36 else ('ink' if text else 'night-2')
    # pink, rose, plum
    if al < .4 and L < .5 and C < .11: return 'ink'  # a plum shadow or a quiet track, not the brand
    if L > .925: return 'brand-soft'
    if L > .72: return 'brand-light'
    if L < .33: return 'ink' if text else ('night-2' if L > .22 else 'night')
    if C < .075: return 'ink-2' if L > .42 or text else 'night-2'
    if text: return 'brand-light' if L > .68 else ('brand' if prop == 'stroke' and L > .56 else 'brand-ink')
    return 'brand' if L > .555 else 'brand-ink'

def shade(rgb, n):
    """a stop in a gradient keeps its light and dark: the palette colour with some white or night mixed in, no new colour"""
    L = lch(rgb)[0]; base = parse(PAL[n])[0]; B = lch(base)[0]
    if abs(L - B) < .022: return f'var(--c-{n})'
    ink = {'gold': 'gold-ink'}.get(n, n + '-ink')
    if L < B and ink in PAL and L >= (I := lch(parse(PAL[ink])[0])[0]) - .02:  # darker in its own hue, not greyer
        return f'color-mix(in oklab,var(--c-{n}) {max(0, min(98, round(100 * (L - I) / (B - I) / 2) * 2))}%,var(--c-{ink}))'
    to, T = ('var(--c-white)', 1) if L > B else ('var(--c-night)', lch(parse(PAL['night'])[0])[0])
    if (T - B) * (L - B) <= 0 or abs(T - B) < .02: return f'var(--c-{n})'
    k = round(100 * (1 - (L - B) / (T - B)) / 2) * 2
    return f'color-mix(in oklab,var(--c-{n}) {max(4, min(98, k))}%,{to})'

def lightdark(s):
    """light mode only: light-dark(a,b) becomes a"""
    while (i := s.find('light-dark(')) >= 0:
        d, j, cut = 1, i + 11, None
        while d:
            c = s[j]
            d += c == '('; d -= c == ')'
            if c == ',' and d == 1 and cut is None: cut = j
            j += 1
        s = s[:i] + s[i + 11:cut].strip() + s[j:]
    return s

def css(s, found):
    s = lightdark(s); spans = [m.span() for m in re.finditer(r'/\*.*?\*/|url\("[^"]*"\)|url\(\'[^\']*\'\)|url\([^)]*\)', s, re.S)]
    out, last, k = [], 0, 0
    for m in LIT.finditer(s):
        a, b = m.span()
        while k < len(spans) and spans[k][1] <= a: k += 1
        if k < len(spans) and spans[k][0] <= a: continue
        st = max(s.rfind(c, 0, a) for c in '{};'); seg = s[st + 1:a]
        if ':' not in seg: continue
        nx = [x for x in (s.find(c, b) for c in '{};') if x >= 0]
        if nx and s[min(nx)] == '{': continue  # a selector
        ls = s.rfind('\n', 0, a); 
        if KEEP in s[ls + 1:s.find('\n', b)]: continue
        prop = re.sub(r'/\*.*?\*/', '', seg.split(':')[0], flags=re.S).strip().split('"')[-1].split()[-1:] or ['']; prop = prop[0].lower()
        o = s.rfind('{', 0, a); sel = s[max(s.rfind('}', 0, o), s.rfind('{', 0, o)) + 1:o]
        rgb, al = parse(m[0])
        if al < 1 and min(rgb) >= 250 or al == 0: continue  # white glass stays rgb(255 255 255/x)
        n = name(rgb, prop, sel, al)
        if n is None: found.append((m[0], prop)); continue
        if prop == 'color' and n in ('line', 'grey', 'fill'): new = 'rgb(255 255 255/.8)'
        elif al >= 1 and re.search(r'gradient\((?:[^()]|\((?:[^()]|\([^()]*\))*\))*$', seg): new = shade(rgb, n)
        else: new = f'var(--c-{n})' if al >= 1 else f'rgb(from var(--c-{n}) r g b/{al:g})'
        out.append(s[last:a]); out.append(new); last = b; found.append((m[0], prop, n))
    return ''.join(out) + s[last:]

def js(s, found):
    def one(m):
        rgb, al = parse(m[3]); n = name(rgb, m[1].strip(), '')
        if al < 1 or n is None: return m[0]
        L, C, H = lch(rgb); l, c, h = lch(parse(PAL[n])[0]); x = lambda C, H: (C * math.cos(math.radians(H)), C * math.sin(math.radians(H)))
        if math.dist((L, *x(C, H)), (l, *x(c, h))) > .05: return m[0]  # a drawing's own colour
        found.append((m[3], m[1], n)); return f'{m[1]}{m[2]}var(--c-{n})'
    return re.sub(r'(\b(?:fill|stroke|stop-color|color|background))(="|:)(#[0-9a-fA-F]{6})(?![0-9a-fA-F])', one, s)

def groups():
    out = []
    for part in SRC.split('/* == ')[1:]:
        head = part.split('*/')[0].strip(); t, _, n = head.partition(':')
        out.append((t, n.strip(), re.findall(r'--c-([a-z0-9-]+):\s*(#[0-9A-Fa-f]{6});\s*/\*\s*(.*?)\s*\*/', part)))
    return out

camel = lambda n: re.sub(r'-(\w)', lambda m: m[1].upper(), n)

def export():
    import json, html
    G = groups(); f = ROOT / 'tokens.json'; t = json.loads(f.read_text())
    t['color'] = {'_note': 'The only colours in the app. Generated from css/palette.css by tools/palette.py --export; do not edit here. Light mode only. A client theme changes the client group.',
                  **{g.lower(): {n: {'value': h, 'css': f'--c-{n}', 'flutter': f'P.{camel(n)}', 'use': u} for n, h, u in L} for g, _, L in G}}
    f.write_text(json.dumps(t, indent=2, ensure_ascii=False) + '\n')
    d = ["// The only colours in the app. Generated from css/palette.css by tools/palette.py --export; do not edit.", "import 'package:flutter/painting.dart';", '', 'abstract final class P {']
    for g, n, L in G:
        d.append(f'  // {g}: {n}'); d += [f'  static const {camel(k)} = Color(0xFF{h[1:].upper()}); // {u}' for k, h, u in L]
    (ROOT / 'flutter/beahub/lib/core/palette.dart').write_text('\n'.join(d + ['}', '']))
    tpl = (ROOT / 'tools/colors.tpl.html').read_text(); n = sum(len(L) for *_, L in G); v = len({h.upper() for *_, L in G for _, h, _ in L})
    body = ''.join(f'<section><h2>{g}</h2><p class="n">{n_[:1].upper() + n_[1:]}</p><div class="g">' + ''.join(
        f'<button class="c" data-css="var(--c-{k})" data-hex="{h}" data-dart="P.{camel(k)}"><i style="background:{h}"></i><b>{k}</b><code>{h}</code><span>{html.escape(u)}</span></button>' for k, h, u in L) + '</div></section>' for g, n_, L in G)
    p = ROOT / 'colors'; p.mkdir(exist_ok=True); (p / 'index.html').write_text(tpl.replace('{{BODY}}', body).replace('{{N}}', str(n)).replace('{{V}}', str(v)))
    print(f'exported {n} names, {v} colours')

if __name__ == '__main__':
    if '--export' in sys.argv: export(); sys.exit()
    chk = '--check' in sys.argv; bad = 0
    for f in CSS + JS:
        p = ROOT / f
        if not p.exists(): continue
        s = p.read_text(); found = []; n = css(s, found) if f in CSS else js(s, found)
        done = [x for x in found if len(x) == 3]; left = [x for x in found if len(x) == 2]
        if chk:
            if n != s: bad += len(done); print(f'{f}: {len(done)} colours outside the palette, e.g.', ', '.join(f'{a} -> --c-{c}' for a, _, c in done[:6]))
        elif n != s: p.write_text(n); print(f'{f}: {len(done)} snapped', f'| left alone (blue): {sorted(set(x[0] for x in left))}' if left else '')
    if chk: print('Fix with: python3 tools/palette.py' if bad else 'OK: every colour comes from the palette'); sys.exit(bool(bad))
