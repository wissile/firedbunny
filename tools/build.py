"""Build FiredBunny from src/.

Outputs
  dist/                    the deployable website: index.html (styles, loading screen), app.<hash>.js (every script),
                           sw.js (the service worker that makes it fast and offline), everything in public/ (audio,
                           fonts, icons, _headers, robots.txt, manifest), and, from tools/prerender.py, one pre-built
                           page per address (dist/lessons/<slug>/index.html ...), 404.html and sitemap.xml
  build/fragment.html      the same page as a fragment, for publishing as a claude.ai artifact
Usage: python3 tools/build.py [--no-mods] [--mods mod-a.js,mod-b.js] [--no-prerender]
The build itself uses only the Python standard library; the pre-built pages need Playwright (pip install playwright).
In CI (the CI environment variable is set) a failed prerender fails the build, so a site without its pages is never
deployed. Search metadata comes from src/seo.js (see tools/seohead.py).
"""
import os, sys, re, glob, shutil, hashlib, json, base64
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import seohead

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.environ.get('FB_SRC') or os.path.join(ROOT, 'src')  # FB_SRC: a translated copy (tools/i18n)
# Other languages (docs/i18n/README.md): the English build runs first, then builds each active language of
# tools/i18n/langs.json into dist/<prefix>/ by running this script again with FB_LANG set (and FB_SRC pointing at the
# translated copy made by tools/i18n/make.js). A language build adds to dist/ instead of replacing it.
LANGS_ALL = json.load(open(os.path.join(ROOT, 'tools', 'i18n', 'langs.json'), encoding='utf-8'))
ACTIVE = {k: v for k, v in LANGS_ALL.items() if not k.startswith('_') and not v.get('paused')}
LANG = os.environ.get('FB_LANG') or None
L = ACTIVE.get(LANG) if LANG else None
if LANG and not L:
    sys.exit(f'unknown or paused language: {LANG}')
# every build knows the languages (the language menu, links to the same page in another language)
LANGS_JS = '/* languages */\n(function () { const SML = (window.SML = window.SML || {}); SML.LANGS = ' + json.dumps(
    {k: {'name': v['name'], 'prefix': v['prefix'], 'htmlLang': v['htmlLang'], 'hreflang': v['hreflang'], 'live': bool(v.get('live')), **{f: v[f] for f in ('beta', 'betaNote', 'betaLink', 'hint', 'hintGo', 'hintClose') if f in v}} for k, v in ACTIVE.items()},
    ensure_ascii=False, separators=(',', ':')) + '; })();\n'
# the data behind the reminder emails (worker/email-data.js, worker/email-earn.js) comes from the same sources as the pages
if not LANG:
    import subprocess
    subprocess.run(['node', os.path.join(ROOT, 'tools', 'email-data.js')], check=True)
read = lambda f: open(os.path.join(SRC, f), encoding='utf-8').read()
if '--no-mods' in sys.argv:
    mods = []
elif '--mods' in sys.argv:
    mods = sys.argv[sys.argv.index('--mods') + 1].split(',')
else:
    order = ['mod-options.js', 'mod-charts.js', 'mod-risk.js', 'mod-company.js', 'mod-play.js', 'mod-indicator.js']
    found = [os.path.basename(p) for p in glob.glob(os.path.join(SRC, 'mod-*.js'))]
    mods = [m for m in order if m in found] + sorted(m for m in found if m not in order)

def script(name):
    body = read(name).replace('</script', '<\\/script')
    return f'<script>/* {name} */\n{body}\n</script>'

GOOGLE_FONTS = '''<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=IBM+Plex+Mono:wght@400;500;600;700&family=IBM+Plex+Sans:ital,wght@0,400;0,500;0,600;0,700;1,700&display=swap">
'''
# the running-bunny loading screen: its style comes first and its markup opens the body, so it shows while the
# rest of the page (mostly scripts) downloads; pages.js removes it once the site has drawn
HEAD = f'''<title>FiredBunny</title>
<meta name="claude:viewport-fit-sides" content="cover">
<meta name="description" content="FiredBunny: the money school they skipped. Learn trading, macro, crypto, retirement and FIRE by playing with interactive lessons, tools and a self-assessment.">
<style>
{read('loader.css')}</style>
{GOOGLE_FONTS}<style>
{read('style.css')}
</style>
'''
# every script of the site, in load order. The help chat comes last: it needs the router and every page to exist, and
# its launcher is added after the first page has drawn (its panel and search index wait for the first open).
SCRIPTS = [f for f in ('i18n-data.js',) if os.path.exists(os.path.join(SRC, f))] + ['core.js', 'i18n.js'] + ['brand.js', 'content.js', 'content-money.js', 'content-macro.js', 'content-realco.js', 'content-toolguide.js', 'cloud-config.js', 'brokerage-config.js', 'support-config.js', 'cloud.js', 'account.js',
           'feedback.js', 'assets.js', 'routes.js'] + mods + ['hero.js', 'seo.js', 'pages.js', 'chat-data.js', 'chat.js']
BODY = read('loader.html') + '<main id="view" class="view" tabindex="-1"></main>\n' + '\n'.join(script(n) for n in SCRIPTS) + '\n'


# 1) claude.ai artifact fragment (the artifact host adds the document skeleton)
BUILD_DIR = os.environ.get('FB_BUILD') or os.path.join(ROOT, 'build')
os.makedirs(BUILD_DIR, exist_ok=True)
frag = HEAD + BODY.replace('<script>/* core.js */', '<script>' + LANGS_JS + '</script>\n<script>/* core.js */', 1)
frag_out = os.path.join(BUILD_DIR, 'fragment.html')
if not LANG:
    open(frag_out, 'w', encoding='utf-8').write(frag)

# 2) the website: a complete HTML document plus public/ assets. It hosts its own fonts (public/fonts, src/fonts.css)
#    instead of Google Fonts and has a service worker (src/sw.js -> dist/sw.js), so it works offline.
pub = os.path.join(ROOT, 'public')
def file_hash(path):
    h = hashlib.sha1()
    with open(path, 'rb') as f:
        for chunk in iter(lambda: f.read(1 << 20), b''):
            h.update(chunk)
    return h.hexdigest()[:10]
# every audio file with its size and content hash: the page versions audio URLs (?v=) and offers them for download
assets = {}
for path in sorted(glob.glob(os.path.join(pub, 'audio', '**', '*.*'), recursive=True)):
    rel = os.path.relpath(path, pub).replace(os.sep, '/')
    assets[rel] = [os.path.getsize(path), file_hash(path)]
fonts_css = read('fonts.css') if os.path.exists(os.path.join(SRC, 'fonts.css')) else ''
# All scripts go into one file named by its content (app.<hash>.js): the page itself stays small, so the loading screen
# paints at once, and browsers keep a compiled copy of the script between visits. Each module is wrapped so one that
# fails cannot stop the others, as separate <script> tags did.
def module(name):
    return f'/* {name} */\ntry {{\n{read(name)}\n}} catch (e) {{ console.error("[FiredBunny] {name} failed to start", e); }}\n'
app_js = LANGS_JS + ''.join(module(n) for n in SCRIPTS)
# Large inline images (the bunny art, the apps mockup) become files under /img: the script gets ~300 KB lighter and the
# images load alongside it. The claude.ai copy keeps them inline (it has no files).
images = {}
def _extract(m):
    data = base64.b64decode(m.group(2))
    ext = {'image/webp': 'webp', 'image/jpeg': 'jpg', 'image/png': 'png'}.get(m.group(1), 'bin')
    name = '/img/' + hashlib.sha1(data).hexdigest()[:10] + '.' + ext
    images[name] = data
    return name
app_js = re.sub(r'data:(image/(?:webp|jpeg|png));base64,([A-Za-z0-9+/=]{4000,})', _extract, app_js)
app_name = ('app-' + LANG + '.' if LANG else 'app.') + hashlib.sha1(app_js.encode('utf-8')).hexdigest()[:10] + '.js'
# fonts the first screen uses: fetched straight away so text never repaints in a fallback font
# (the home page uses all ten latin faces; the latin-ext and greek files load only when a page needs them). Measured in
# Nov 2026: preloading only the seven faces visible above the fold made start-up longer (fonts arriving during the first
# render cost a second layout: +~300 ms blocking at 4x CPU). The app script is not preloaded and starts once the fonts
# are in (see the starter below): measured 25 Nov 2026 (4x CPU, 1.6 Mbps, 150 ms, the live 1.6 MB brotli script),
# first and largest paint came 70-150 ms sooner on the home, a lesson and a calculator page, with 40-230 ms less
# blocking, and the app was ready at most ~350 ms later out of ~10 s.
PRELOAD_FONTS = sorted(os.path.basename(f)[:-6] for f in glob.glob(os.path.join(pub, 'fonts', '*-latin-[0-9]*.woff2')))
preloads = ''.join(f'<link rel="preload" href="/fonts/{f}.woff2" as="font" type="font/woff2" crossorigin>\n' for f in PRELOAD_FONTS
                   if os.path.exists(os.path.join(pub, 'fonts', f + '.woff2')))
web_head = HEAD.replace('<meta name="claude:viewport-fit-sides" content="cover">\n', '')
# the title, description and link-preview tags go in the <!--seo--> block (tools/seohead.py), one per page
web_head = re.sub(r'<title>.*?</title>\n<meta name="description"[^>]*>\n', '', web_head, count=1)
if fonts_css:
    # 'block' instead of 'swap': text waits for its font (preloaded, then saved on the device) instead of showing in a
    # fallback font first and visibly changing
    web_head = web_head.replace(GOOGLE_FONTS, f'{preloads}<style>\n{fonts_css.replace("font-display:swap", "font-display:block")}</style>\n')
web_head = web_head.replace('<style>', '<style data-fb="base">')
# start the site only after the loading screen has painted
starter = f"""<script>(function () {{
  var started = false;
  function start() {{
    if (started) return; started = true;
    var s = document.createElement('script'); s.src = '/{app_name}';
    s.onerror = function () {{ var m = document.querySelector('#boot .boot-msg'); if (m) m.innerHTML = '<span class="boot-err">FiredBunny could not load. Check your connection, then reload.</span>'; }};
    document.body.appendChild(s);
  }}
  // once the fonts are in (the page paints in its own fonts without competing with the script's download), then two
  // frames: the loading screen paints and its animation starts, so it keeps running while the script works
  var go = function () {{ requestAnimationFrame(function () {{ requestAnimationFrame(function () {{ setTimeout(start, 0); }}); }}); }};
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(go, go); else go();
  setTimeout(start, 3000); // a tab opened in the background gets no frames
}})();</script>
"""
web_body = read('loader.html') + '<main id="view" class="view" tabindex="-1"></main>\n' + starter
version = hashlib.sha1((web_head + web_body + app_js + json.dumps(assets, sort_keys=True) + read('sw.js')).encode('utf-8')).hexdigest()[:12]
asset_js = '<script>window.FB_ASSETS=' + json.dumps({'v': version, 'files': assets}, separators=(',', ':')) + ';</script>\n'
page = f"""<!doctype html>
<html lang="{L['htmlLang'] if L else 'en'}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="theme-color" content="#0b0f19">
<meta name="color-scheme" content="dark">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/favicon-32.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="FiredBunny">
<meta name="apple-mobile-web-app-status-bar-style" content="black">
{seohead.block({})}{asset_js}{web_head}</head>
<body>
{web_body}</body>
</html>
"""
dist = os.environ.get('FB_DIST') or os.path.join(ROOT, 'dist')
home = os.path.join(dist, L['prefix'].strip('/')) if L else dist  # where this language's home page and 404 live
if not LANG:
    if os.path.isdir(dist):
        shutil.rmtree(dist)
    if os.path.isdir(pub):
        shutil.copytree(pub, dist)
    else:
        os.makedirs(dist)
os.makedirs(home, exist_ok=True)
out = os.path.join(home, 'index.html')
open(out, 'w', encoding='utf-8').write(page)
# unknown addresses get this page with a 404 status (wrangler.jsonc not_found_handling); the prerender adds its picture
open(os.path.join(home, '404.html'), 'w', encoding='utf-8').write(seohead.replace(page, seohead.block(
    {'title': 'Page not found · FiredBunny', 'description': 'This page does not exist. Browse the lessons and tools instead.', 'robots': 'noindex, follow', 'canonical': '', 'url': ''})))
open(os.path.join(dist, app_name), 'w', encoding='utf-8').write(app_js)
for name, data in images.items():
    os.makedirs(os.path.join(dist, 'img'), exist_ok=True)
    open(os.path.join(dist, name.lstrip('/')), 'wb').write(data)
# the service worker: saves the page, fonts, icons and manifest at install (audio only when the visitor asks)
shell = ['/', '/' + app_name, '/site.webmanifest'] + sorted('/' + os.path.relpath(p, dist).replace(os.sep, '/') for p in
        glob.glob(os.path.join(dist, 'img', '*.*')) + glob.glob(os.path.join(dist, 'fonts', '*.woff2')) + glob.glob(os.path.join(dist, '*.png')) + glob.glob(os.path.join(dist, '*.svg')))
# pre-build the home page into index.html when a headless browser is available (tools/prerender.py)
strict = bool(os.environ.get('CI'))
if '--no-prerender' not in sys.argv:
    from prerender import prerender
    if not prerender(dist, strict=strict, lang=LANG, L=L) and strict:
        sys.exit('The pages could not be pre-built, so this build must not be deployed (see the messages above).')
if LANG:
    # the English build reads this to add the language to the service worker
    json.dump({'app': app_name, 'version': version, 'prefix': L['prefix']}, open(os.path.join(home, '.build.json'), 'w'))
    print(out, f'{len(page)/1024:.0f} KB + {app_name} {len(app_js)/1024:.0f} KB; version {version}')
    sys.exit(0)

# 3) the other languages, each into dist/<prefix>/ (FB_LANGS=es,pt limits them; FB_LANGS=none skips them)
import subprocess
want = os.environ.get('FB_LANGS')
langs = [k for k in ACTIVE if not want or k in want.split(',')] if want != 'none' else []
langs = [k for k in langs if os.path.isdir(os.path.join(ROOT, 'tools', 'i18n', k)) or os.environ.get('FB_PSEUDO')]
lang_shells = {}
for code in langs:
    tmp = os.path.join(BUILD_DIR, 'i18n-src-' + code)
    r = subprocess.run(['node', os.path.join(ROOT, 'tools', 'i18n', 'make.js'), 'build', code, tmp] + (['--pseudo'] if os.environ.get('FB_PSEUDO') else []) + (['--keys'] if os.environ.get('FB_KEYS') else []))
    if r.returncode:
        sys.exit(f'tools/i18n/make.js failed for {code}')
    env = dict(os.environ, FB_LANG=code, FB_SRC=tmp, FB_DIST=dist, FB_BUILD=BUILD_DIR)
    r = subprocess.run([sys.executable, os.path.abspath(__file__)] + [a for a in sys.argv[1:]], env=env)
    if r.returncode:
        sys.exit(f'the {code} build failed')
    info = json.load(open(os.path.join(dist, ACTIVE[code]['prefix'].strip('/'), '.build.json')))
    lang_shells[code] = [info['prefix'] + '/', '/' + info['app']]
    version = hashlib.sha1((version + info['version']).encode()).hexdigest()[:12]

if '--no-prerender' not in sys.argv:
    # hreflang links between the languages that are live (tools/i18n/alternates.py), then the search checks on the result
    # (tools/seo_check.py): in CI an error stops the deploy
    if langs:
        import alternates  # tools/alternates.py
        alternates.main(dist, ACTIVE)
    import seo_check
    if seo_check.main(dist) and strict:
        sys.exit('The search checks failed, so this build must not be deployed (see the messages above).')
# the service worker: English pages save the English shell; a language's pages save their own (src/sw.js picks by path)
sw = '/* Generated by tools/build.py from src/sw.js. */\nconst BUILD = ' + json.dumps({'version': version, 'shell': shell, 'langs': lang_shells}) + ';\n' + read('sw.js')
open(os.path.join(dist, 'sw.js'), 'w', encoding='utf-8').write(sw)
print(out, f'{len(page)/1024:.0f} KB + {app_name} {len(app_js)/1024:.0f} KB;', frag_out, f'{len(frag)/1024:.0f} KB;', f'version {version}, {len(shell)} files saved for offline;',
      'modules:', ', '.join(mods) or '(none)', ('; languages: ' + ', '.join(langs)) if langs else '')
