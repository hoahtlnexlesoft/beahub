# Build js/help-data.js from the Help Centre source (tools/help-src/*.md, synced from the wireframe site).
# Each page becomes {id, path, g, n, title, lead, html, text}; links between guides become #hNN, screenshots become
# frames of the real BeaHub screens (assets/help/<screen>.webp).
import re, json, html as H, os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, 'tools', 'help-src')
exec(open(os.path.join(SRC, 'imgmap.py')).read())  # M: wireframe image name -> app screen id
raw = ''.join(open(os.path.join(SRC, f)).read() for f in sorted(os.listdir(SRC)) if f.endswith('.md'))
pages = [(m.group(1), m.group(2)) for m in re.finditer(r'=====PAGE (\S+)\n(.*?)(?======PAGE |\Z)', raw, re.S)]

GROUPS = {'': 'Home', 'start': 'Getting started', 'setup': 'Settings', 'bookings': 'Appointments', 'catalog': 'Services & products',
          'customers': 'Customers & orders', 'growth': 'Marketing', 'team': 'Team & payroll', 'inventory': 'Warehouse',
          'insights': 'Insights', 'billing': 'Billing', 'apps': 'Apps', 'support': 'Help & legal', 'legal': 'Help & legal'}
NAV = {'/': 'Welcome', '/bookings/appointments/': 'Calendar', '/apps/tablet-terminal/': 'Tablet & Terminal app',
       '/inventory/warehouse/': 'Warehouse overview', '/team/payroll/': 'Running payroll'}
ids = {p: 'h%02d' % (i + 1) for i, (p, _) in enumerate(pages)}
# screen names for captions
SCN = {}
for f in ['js/s-start.js', 'js/s-home.js', 'js/s-book.js', 'js/s-shop.js', 'js/s-rewards.js', 'js/s-profile.js', 'staff/s-desk.js', 'staff/s-ops.js', 'staff/sapp.js']:
    p = os.path.join(ROOT, f)
    if os.path.exists(p):
        for m in re.finditer(r"screen\('([cs]\d+[a-z]?)',\s*[^,]+,\s*'([^']+)'", open(p).read()): SCN[m.group(1)] = m.group(2)

SCN.update({'m' + k: v for k, v in {'01': 'Sign in', '02': 'Today', '03': 'Appointment', '04': 'Check-in', '05': 'New booking', '06': 'Checkout', '07': 'Payment complete', '08': 'Clients', '09': 'Client profile', '10': 'Shop orders', '12': 'Team & shifts', '13': 'Reports', '14': 'Inventory', '15': 'Salon settings', '16': 'Activity'}.items()})

def resolve(base, href):
    if re.match(r'^(https?:|mailto:)', href): return href, True
    href = href.split('#')[0]
    parts = [x for x in base.strip('/').split('/') if x]
    for seg in href.split('/'):
        if seg == '..': parts = parts[:-1]
        elif seg in ('', '.'): continue
        else: parts.append(seg)
    p = '/' + '/'.join(parts) + ('/' if parts else '')
    return ('#' + ids[p]) if p in ids else '#h01', False

def inline(s, base):
    s = H.escape(s, quote=False)
    def link(m):
        href, ext = resolve(base, H.unescape(m.group(2)))
        if ext: return f'<a href="{H.escape(href)}" target="_blank" rel="noopener">{m.group(1)}</a>'
        return f'<a href="{href}" data-h="{href[1:]}">{m.group(1)}</a>'
    s = re.sub(r'\[([^\]]+)\]\(([^)]+)\)', link, s)
    s = re.sub(r'(?<![\w"=/])(https?://[^\s<|]+)', r'<a href="\1" target="_blank" rel="noopener">\1</a>', s)
    s = re.sub(r'\*\*(.+?)\*\*', r'<b>\1</b>', s)
    s = re.sub(r'(?<![\w*])_(.+?)_(?![\w*])', r'<em>\1</em>', s)
    s = re.sub(r'`([^`]+)`', r'<code>\1</code>', s)
    return s

def figure(alt, src, seen):
    name = re.sub(r'\.png$', '', src.split('/')[-1]); sid = M.get(name)
    if not sid or sid in seen: return '', None
    # The salon-manager tablet screens (m..) are no longer in the app, so their pictures are not shown
    if sid[0] == 'm': return '', None
    seen.add(sid); kind = 'tb' if sid[0] == 'm' else 'ph'
    app = {'c': 'Customer app', 's': 'Staff app', 'm': 'Salon manager'}[sid[0]]; code = '' if sid[0] == 'm' else sid.upper() + ' '
    cap = f'<figcaption><span>{H.escape(alt)}</span></figcaption>'
    return f'<figure class="hf {kind}" data-s="{sid}"><div class="hf-dev"><img src="/assets/help/{sid}.webp" alt="{H.escape(alt)}" loading="lazy"></div>{cap}</figure>', kind

ICON = {'info': 'info', 'tip': 'spark', 'warning': 'alert', 'note': 'info'}

def body(md, base):
    """markdown -> list of blocks (heading level, heading text, html, figures)"""
    lines = md.strip('\n').split('\n'); out = []; i = 0; seen = set()
    blocks = [{'lv': 0, 'h': '', 'html': [], 'figs': []}]
    def para(s): blocks[-1]['html'].append(s)
    while i < len(lines):
        L = lines[i]
        if not L.strip(): i += 1; continue
        m = re.match(r'^(#{1,4}) (.*)', L)
        if m:
            lv = len(m.group(1))
            if lv == 1: i += 1; continue
            blocks.append({'lv': lv, 'h': m.group(2).strip(), 'html': [], 'figs': []}); i += 1; continue
        m = re.match(r'^!\[([^\]]*)\]\(([^)]+)\)', L.strip())
        if m:
            f, k = figure(m.group(1), m.group(2), seen)
            if f: blocks[-1]['figs' if k == 'ph' else 'html'].append(f)
            i += 1; continue
        if L.startswith('>'):
            q = []
            while i < len(lines) and lines[i].startswith('>'): q.append(lines[i][1:].strip()); i += 1
            m = re.match(r'\[(\w+)[^\]]*\]\s*(.*)', q[0]); kind = m.group(1) if m else 'info'; title = m.group(2) if m else ''
            para(f'<aside class="hc {kind}"><span class="hc-ic">{{IC:{ICON.get(kind, "info")}}}</span><div><b>{inline(title, base)}</b><p>{inline(" ".join(q[1:]), base)}</p></div></aside>'); continue
        if L.startswith('|'):
            rows = []
            while i < len(lines) and lines[i].startswith('|'):
                rows.append([c.strip() for c in lines[i].strip().strip('|').split(' | ')]); i += 1
            head, rest = rows[0], rows[1:]
            th = ''.join(f'<th>{inline(c, base)}</th>' for c in head)
            tb = ''.join('<tr>' + ''.join(f'<td>{inline(c, base)}</td>' for c in r) + '</tr>' for r in rest)
            para(f'<div class="ht"><table><thead><tr>{th}</tr></thead><tbody>{tb}</tbody></table></div>'); continue
        if re.match(r'^(- |\d+\. )', L):
            ordered = bool(re.match(r'^\d+\. ', L)); items = []
            while i < len(lines) and re.match(r'^(- |\d+\. )', lines[i]):
                items.append(re.sub(r'^(- |\d+\. )', '', lines[i])); i += 1
            if ordered:
                para('<ol class="hs">' + ''.join(f'<li><span class="hs-n">{k + 1}</span><div>{inline(t, base)}</div></li>' for k, t in enumerate(items)) + '</ol>')
            else:
                para('<ul class="hl">' + ''.join(f'<li>{inline(t, base)}</li>' for t in items) + '</ul>')
            continue
        # paragraph
        p = [L]; i += 1
        while i < len(lines) and lines[i].strip() and not re.match(r'^(#|!\[|>|\||- |\d+\. )', lines[i]): p.append(lines[i]); i += 1
        t = ' '.join(x.strip() for x in p)
        m = re.fullmatch(r'\*\*(.+)\*\*', t)
        if m and (' · ' in m.group(1) or ' → ' in m.group(1)):
            sep = ' → ' if ' → ' in m.group(1) else ' · '
            chips = m.group(1).split(sep)
            cls = 'flow' if sep == ' → ' else 'tabs'
            para(f'<div class="hchips {cls}">' + ''.join(f'<span>{H.escape(c)}</span>' for c in chips) + '</div>')
        else:
            para(f'<p>{inline(t, base)}</p>')
    return blocks

def slugify(s): return re.sub(r'[^a-z0-9]+', '-', s.lower()).strip('-')

OUT = []
for idx, (path, md) in enumerate(pages):
    title = re.search(r'^# (.+)$', md, re.M).group(1).strip()
    seg = path.strip('/').split('/')[0]
    blocks = body(md, path)
    lead = ''
    for k, x in enumerate(blocks[0]['html']):
        if x.startswith('<p>'): lead = blocks[0]['html'].pop(k); break
    parts = []; toc = []
    for b in blocks:
        if not b['html'] and not b['figs'] and not b['h']: continue
        hid = slugify(b['h']) if b['h'] else ''
        if b['lv'] == 2: toc.append([hid, re.sub(r'<[^>]+>', '', inline(b['h'], path))])
        head = f'<h{b["lv"]} id="{hid}">{inline(b["h"], path)}</h{b["lv"]}>' if b['h'] else ''
        inner = ''.join(b['html'])
        if b['figs']:
            parts.append(f'<section class="hb lv{b["lv"]} has-ph"><div class="hb-t">{head}{inner}</div><div class="hb-f">{"".join(b["figs"])}</div></section>')
        else:
            parts.append(f'<section class="hb lv{b["lv"]}">{head}{inner}</section>')
    html = ''.join(parts)
    text = re.sub(r'\s+', ' ', re.sub(r'<[^>]+>', ' ', re.sub(r'<figure.*?</figure>', ' ', html)))
    OUT.append({'id': ids[path], 'path': path, 'g': GROUPS.get(seg, 'Help'), 'n': NAV.get(path, title), 'title': title,
                'lead': re.sub(r'^<p>|</p>$', '', lead), 'html': html, 'toc': toc, 'text': text[:4000]})
js = '// Generated by tools/build_help.py from tools/help-src — edit the .md sources, not this file.\nconst HELP = ' + json.dumps(OUT, ensure_ascii=False) + ';\n'
open(os.path.join(ROOT, 'js', 'help-data.js'), 'w').write(js)
print(len(OUT), 'pages', len(js), 'bytes')
