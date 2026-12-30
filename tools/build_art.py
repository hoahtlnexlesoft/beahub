# Build the claude.ai artifact copy of the BeaHub repo: same files, paths made relative so it runs inside the artifact.
import os, re, shutil, sys
SRC=sys.argv[1] if len(sys.argv)>1 else '.'; OUT=sys.argv[2] if len(sys.argv)>2 else '/tmp/artbuild'
shutil.rmtree(OUT, ignore_errors=True); os.makedirs(OUT)
def put(rel, text):
    p=os.path.join(OUT,rel); os.makedirs(os.path.dirname(p),exist_ok=True); open(p,'w').write(text)
FAV=re.compile(r'<link rel="(?:icon|apple-touch-icon)"[^>]*>')
# JS
for f in sorted(os.listdir(SRC+'/js')):
    if not f.endswith('.js'): continue
    s=open(f'{SRC}/js/{f}').read()
    if f=='art.js':
        s=s.replace("const PH = (id, w = 800, extra = '') => id ? `<img class=\"ph\" src=\"/assets/ph/${id}",
          "const PH_BASE = (document.currentScript && document.currentScript.src) ? new URL('../assets/ph/', document.currentScript.src).href : 'assets/ph/';\nconst PH = (id, w = 800, extra = '') => id ? `<img class=\"ph\" src=\"${PH_BASE}${id}")
    s=re.sub(r'(["\'(`])/assets/', r'\1../assets/', s)
    if f=='help.js': s=s.replace('href="/app"','href="../app/index.html"')
    put('js/'+f, s)
for f in sorted(os.listdir(SRC+'/css')):
    if f.endswith('.css'): put('css/'+f, re.sub(r'url\((["\']?)/assets/', r'url(\1../assets/', open(f'{SRC}/css/{f}').read()))
if os.path.isdir(SRC+'/assets'): shutil.copytree(SRC+'/assets', OUT+'/assets', dirs_exist_ok=True)
for f in os.listdir(SRC+'/staff'):
    s=open(f'{SRC}/staff/{f}').read()
    if f.endswith('.html'):
        s=FAV.sub('',s); s=re.sub(r'(href|src)="/(css|js|assets)/', r'\1="../\2/', s)
        s=s.replace('src="/staff/','src="./').replace('href="/app"','href="../app/index.html"')
    else: s=re.sub(r'(["\'(`])/assets/', r'\1../assets/', s)
    put('staff/'+f, s)
s=open(SRC+'/app/index.html').read(); s=FAV.sub('',s)
s=re.sub(r'(href|src)="/(css|js|assets)/', r'\1="../\2/', s).replace('href="/"','href="../index.html"')
put('app/index.html', s)
if os.path.isdir(SRC+'/help'):
    s=open(SRC+'/help/index.html').read(); s=FAV.sub('',s)
    s=re.sub(r'(href|src)="/(css|js|assets)/', r'\1="../\2/', s)
    put('help/index.html', s)
if os.path.isdir(SRC+'/colors'):
    put('colors/index.html', re.sub(r'(href|src)="/(css|js|assets)/', r'\1="../\2/', open(SRC+'/colors/index.html').read()))
s=open(SRC+'/index.html').read(); s=FAV.sub('',s).replace('href="/colors"','href="colors/index.html"')
s=re.sub(r'(href|src)="/(css|js|assets)/', r'\1="\2/', s).replace('href="/app"','href="app/index.html"')
s=re.sub(r"([`'\"])/app(?=[?#`'\"/])/?", r"\1app/index.html", s)
s=re.sub(r"([`'\"])/staff(?=[?#`'\"/])/?", r"\1staff/index.html", s)
s=re.sub(r"([`'\"])/help(?=[?#`'\"/])/?", r"\1help/index.html", s)
META=open(os.path.join(SRC,'tools','artifact-meta.txt')).read() if os.path.exists(os.path.join(SRC,'tools','artifact-meta.txt')) else ''
if META and 'claude:search' not in s: s=s.replace('</title>', '</title>\n'+META, 1)
put('index.html', s)
shutil.copy(SRC+'/favicon.svg', OUT+'/favicon.svg')
print('built')
