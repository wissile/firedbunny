"""Pre-build every page of the site as static HTML, so each address answers with its own content on the first paint
(like a server-rendered site) and search engines read real pages instead of an empty shell.

Run by tools/build.py after it writes dist/. It opens the built site in a headless browser (the system Chrome, or
Playwright's own Chromium), then visits every page through the router (SML.routes.all()) and writes:
  - dist/<path>/index.html for each page (dist/index.html for the home page), with
      * its own title, description, canonical address, robots, link-preview tags and JSON-LD (src/seo.js, written by
        tools/seohead.py),
      * the header, page and footer as static HTML inside <div id="pre">, shown until the script takes over (pages.js
        swaps it for the live page in the same frame), and
      * the rules it uses from the styles the modules add at runtime (for every screen width), inlined so the
        snapshot looks right before any script runs;
    per-visitor pages (dashboard, settings...) get the shell with noindex and no snapshot;
  - dist/404.html: the Not found page, served with a 404 status for unknown addresses;
  - dist/sitemap.xml: every indexable page with the date its content last changed.

lastmod: the date of a page's last content change is kept in tools/seo-lastmod.json as {path: {h: hash, d: date, p:
first-shipped date}}. 'p' is set once (lessons: the day they first entered the repository) and feeds datePublished. The
hash covers the page's text (interactive widgets left out). When it changes, the date becomes today; a page seen for
the first time takes the last git commit date of the file that defines it. Build before committing a content change
(CLAUDE.md) so the updated file goes in with it.

A link to another page shows the loading screen instead of the snapshot (the head script compares the address with
the page's own). Needs `pip install playwright`; without it the site builds without pre-built pages (local use only:
in CI tools/build.py fails the build).
"""
import datetime, functools, hashlib, html, http.server, json, os, re, subprocess, sys, threading

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import seohead

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
LASTMOD_FILE = os.path.join(ROOT, 'tools', 'seo-lastmod.json')
ORIGIN = 'https://firedbunny.com'

SNAPSHOT_JS = r"""() => {
  // only the rules the snapshot uses (any screen width: media queries are kept around the rules they hold); the
  // script adds the full styles when it takes over
  const STATE = /::?(before|after|placeholder|selection|marker|backdrop|-webkit-[a-z-]+|-moz-[a-z-]+)|:(hover|focus|focus-visible|focus-within|active|visited|checked|disabled|enabled|invalid|valid|target|indeterminate|placeholder-shown|user-invalid)\b/g;
  const used = (selText) => selText.split(',').some((s) => { const b = s.replace(STATE, '').trim() || '*'; try { return !!document.querySelector(b); } catch (e) { return true; } });
  const walk = (rules) => { let out = ''; for (const r of rules) {
    if (r instanceof CSSStyleRule) { if (used(r.selectorText)) out += r.cssText + '\n'; }
    else if (r instanceof CSSMediaRule || (window.CSSSupportsRule && r instanceof CSSSupportsRule)) { const inner = walk(r.cssRules); if (inner) out += (r instanceof CSSMediaRule ? '@media ' + r.media.mediaText : '@supports ' + r.conditionText) + '{\n' + inner + '}\n'; }
    else out += r.cssText + '\n';
  } return out; };
  let css = '', all = 0;
  for (const s of document.querySelectorAll('head style:not([data-fb])')) { all += s.textContent.length; try { css += walk(s.sheet.cssRules); } catch (e) { css += s.textContent + '\n'; } }
  const keep = (el) => { if (!el) return ''; const c = el.cloneNode(true); c.querySelectorAll('[data-mounted]').forEach((w) => w.removeAttribute('data-mounted')); c.querySelectorAll('canvas').forEach((x) => x.remove()); return c.outerHTML; };
  const view = document.getElementById('view').cloneNode(true);
  view.removeAttribute('id'); view.removeAttribute('tabindex'); view.classList.add('pre-view');
  view.querySelectorAll('[data-mounted]').forEach((w) => w.removeAttribute('data-mounted'));
  view.querySelectorAll('canvas').forEach((x) => x.remove());
  // the page's text for lastmod: interactive widgets, charts and live parts (data-volatile: countdowns, the month on
  // show) left out, so only real edits change it; .otp-top is the lesson title repeated in "On this page"
  const t = document.getElementById('view').cloneNode(true);
  t.querySelectorAll('[data-widget], [data-volatile], svg, canvas, script, style, [aria-live], .ticker, .ticker-track, .nar, .otp-top').forEach((x) => x.remove());
  const text = (t.textContent || '').replace(/\s+/g, ' ').trim();
  const words = text ? text.split(' ').length : 0;
  return { css, all, text, words, title: document.title, html: keep(document.querySelector('body > header.nav')) + view.outerHTML + keep(document.querySelector('body > footer.foot')) };
}"""

# draw one page through the router and wait until it (and its widgets) have painted
GO_JS = r"""async (tok) => {
  await new Promise((done) => {
    const on = (e) => { if (e.detail && e.detail.tok === tok) { document.removeEventListener('sml:route', on); done(); } };
    document.addEventListener('sml:route', on);
    if (tok === 'not-found') { history.pushState(null, '', '/__fb-not-found__/'); SML.route(); } else SML.go(tok);
  });
  await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
  await new Promise((r) => setTimeout(r, 120));
  return true;
}"""


def _git_date(path):
    """The last commit date of a file, or today when it has uncommitted changes (a page being added right now)."""
    try:
        dirty = subprocess.run(['git', 'status', '--porcelain', '--', path], cwd=ROOT, capture_output=True, text=True, timeout=20).stdout.strip()
        if dirty:
            return datetime.date.today().isoformat()
        out = subprocess.run(['git', 'log', '-1', '--format=%cs', '--', path], cwd=ROOT, capture_output=True, text=True, timeout=20).stdout.strip()
        return out or None
    except Exception:
        return None


def _seed_dates(routes):
    """First-seen date for each token: the last commit of the file that defines it (a lesson, tool or note in the content
    and module files; a named page in its module). Pages drawn by code files (the router, the home page, the glossary
    and tools hubs) and courses and tracks take the newest date of the content they show."""
    src = os.path.join(ROOT, 'src')
    CODE = {'pages.js', 'routes.js', 'seo.js', 'core.js', 'account.js', 'sw.js', 'mod-a-analytics.js', 'brand.js', 'hero.js'}
    toks = {r['tok'] for r in routes}
    where = {}
    for f in sorted(os.listdir(src)):
        if not f.endswith('.js') or f in CODE:
            continue
        body = open(os.path.join(src, f), encoding='utf-8').read()
        for m in re.finditer(r"""['"]((?:l|tool|post)-[A-Za-z0-9-]+)['"]""", body):  # id: 'l-x', or T('wealth', 'tool-x', ...)
            if m.group(1) in toks:
                where.setdefault(m.group(1), f)
        for m in re.finditer(r"""SML\.pages(?:\.([A-Za-z]\w*)|\[['"]([\w-]+)['"]\])\s*=""", body):
            where.setdefault(m.group(1) or m.group(2), f)
    cache, dates = {}, {}
    def date_of(f):
        if f not in cache:
            cache[f] = _git_date(os.path.join('src', f))
        return cache[f]
    for r in routes:
        f = where.get(r['tok'])
        if f:
            dates[r['tok']] = date_of(f)
    for r in routes:  # courses: newest lesson
        if r['tok'].startswith('c-'):
            ds = [dates.get(l) for l in r.get('lessons', []) if dates.get(l)]
            if ds: dates[r['tok']] = max(ds)
    for r in routes:  # tracks: newest course
        if r['tok'].startswith('track-'):
            ds = [dates.get('c-' + c) for c in r.get('courses', []) if dates.get('c-' + c)]
            if ds: dates[r['tok']] = max(ds)
    content = [d for t, d in dates.items() if d and re.match(r'(l|tool|post)-', t)]
    newest = max(content) if content else None
    for r in routes:  # everything else (home, hubs drawn by pages.js): the newest content date
        if not dates.get(r['tok']) and newest:
            dates[r['tok']] = newest
    return dates


def _head_js(path, tok, named):
    """Show the snapshot only at its own address: any other path (the offline copy serves the home document for every
    address) or an old #token link shows the loading screen until the script draws the right page."""
    pat = '^(?:l-|c-|tool-|track-|post-)[\\w.~-]+$|^(?:' + '|'.join(re.escape(n) for n in named) + ')$'
    # /learn/ shows the visitor's own track: its Trading snapshot only fits visitors who have not picked another one
    own = ("try{var t=localStorage.getItem('sml:track');if(t&&JSON.parse(t)!=='trading')d.classList.add('fb-deep')}catch(e){}" if tok == 'learn' else '')
    return ("<script>(function(){var d=document.documentElement,p=location.pathname.replace(/index\\.html?$/,'');"
            "if(p.slice(-1)!=='/')p+='/';var h=location.hash.slice(1);"
            f"if(p.toLowerCase()!=={json.dumps(path)}||(h&&h!=={json.dumps(tok)}&&/{pat}/.test(h)))d.classList.add('fb-deep');{own}}})()</script>\n")


def _with_snapshot(page_html, snap, head_js):
    style = ('<style data-fb="pre">\n' + snap['css'] + '\n'
             'html:not(.fb-deep) #boot{display:none}\n.fb-deep #pre{display:none}\n'
             '#pre .pre-view{animation:none}\n</style>\n')
    page_html = page_html.replace('</head>', head_js + style + '</head>', 1)
    return page_html.replace('<div id="boot"', '<div id="pre">' + snap['html'] + '</div>\n<div id="boot"', 1)


# The preview image of each indexable page (SML.seo.card / imageOf in src/seo.js): 1200 x 630, the site's colours and
# fonts, drawn once per build. Same fonts and browser give the same bytes, so Cloudflare re-uploads only changed ones.
CARD_HTML = """<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:'Bebas Neue';src:url(/fonts/bebas-neue-latin-400-normal.woff2) format('woff2')}
@font-face{font-family:'Plex';font-weight:400;src:url(/fonts/ibm-plex-sans-latin-400-normal.woff2) format('woff2')}
@font-face{font-family:'Mono';font-weight:600;src:url(/fonts/ibm-plex-mono-latin-600-normal.woff2) format('woff2')}
*{box-sizing:border-box;margin:0}html,body{width:1200px;height:630px;overflow:hidden}
body{background:#0b0f19;color:#e8edf5;font-family:'Plex',sans-serif;position:relative}
body:before{content:"";position:absolute;inset:0;background-image:linear-gradient(#1a2335 1px,transparent 1px),linear-gradient(90deg,#1a2335 1px,transparent 1px);background-size:60px 60px;opacity:.55}
body:after{content:"";position:absolute;right:-180px;top:-200px;width:620px;height:620px;border-radius:50%;background:radial-gradient(circle,rgba(255,98,36,.28),rgba(255,98,36,0) 68%)}
.c{position:absolute;inset:64px 72px;display:flex;flex-direction:column;z-index:1}
.brand{display:flex;align-items:center;gap:14px;font:600 26px/1 'Mono',monospace;letter-spacing:.02em}
.brand img{width:52px;height:52px}.brand b{color:#ffb547}
.kind{margin-top:56px;font:600 22px/1.2 'Mono',monospace;letter-spacing:.14em;text-transform:uppercase;color:#ffb547;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
h1{margin-top:16px;font:400 112px/0.92 'Bebas Neue',sans-serif;text-transform:uppercase;letter-spacing:.005em;max-width:1000px}
p{margin-top:22px;font-size:30px;line-height:1.35;color:#c4cad5;max-width:980px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.foot{margin-top:auto;display:flex;justify-content:space-between;font:600 20px/1 'Mono',monospace;color:#8b95a8;letter-spacing:.06em}
.foot i{font-style:normal;color:#e8edf5}
</style></head><body><div class="c"><div class="brand"><img src="/favicon.svg" alt=""><span>Fired<b>Bunny</b></span></div>
<div class="kind" id="k"></div><h1 id="t"></h1><p id="s"></p><div class="foot"><span><i>firedbunny.com</i></span><span id="g">Free lessons and tools</span></div></div></body></html>"""
FILL_JS = """(c) => { const t = document.getElementById('t'); document.getElementById('k').textContent = c.kind;
  t.textContent = c.title; document.getElementById('s').textContent = c.sub || ''; if (c.tag) document.getElementById('g').textContent = c.tag;
  for (let fs = 112; fs >= 64; fs -= 4) { t.style.fontSize = fs + 'px'; if (t.scrollHeight <= fs * 0.92 * 2 + 6 && t.scrollWidth <= 1000) break; }
  return document.fonts.ready.then(() => true); }"""


def draw_cards(ctx, url, dist, items):
    """Screenshot one card per page. items: [(image url under ORIGIN/og/, {kind, title, sub})]; returns the count."""
    pg = ctx.new_page()
    pg.set_viewport_size({'width': 1200, 'height': 630})
    pg.route(url + '__card__.html', lambda r: r.fulfill(status=200, content_type='text/html', body=CARD_HTML))
    pg.goto(url + '__card__.html')
    pg.wait_for_function("document.fonts.status === 'loaded'")
    for img, card in items:
        out = os.path.join(dist, img.split(ORIGIN + '/', 1)[1])
        os.makedirs(os.path.dirname(out), exist_ok=True)
        pg.evaluate(FILL_JS, card)
        pg.screenshot(path=out, type='jpeg', quality=82)
    pg.close()
    return len(items)


def _out_path(dist, path):
    return os.path.join(dist, 'index.html') if path == '/' else os.path.join(dist, path.strip('/'), 'index.html')


def prerender(dist, strict=False, lang=None, L=None):
    """lang/L: a language build (tools/i18n): its pages live under L['prefix'] in the same dist/, its 404 page in
    dist/<prefix>/404.html; until the language is live its pages are noindex, so it gets no lastmod record, sitemap or
    preview images."""
    say = (lambda *a: print(f'prerender {lang}:', *a)) if lang else (lambda *a: print('prerender:', *a))
    home = os.path.join(dist, L['prefix'].strip('/')) if L else dist
    live = not L or bool(L.get('live'))
    lastmod_file = LASTMOD_FILE if not L else os.path.join(ROOT, 'tools', 'i18n', lang, 'seo-lastmod.json')
    try:
        from playwright.sync_api import sync_playwright
    except ImportError:
        say('skipped: Playwright is not installed (pip install playwright); only the home shell was built')
        return False
    template = open(os.path.join(home, 'index.html'), encoding='utf-8').read()
    if seohead.START not in template or '<div id="boot"' not in template or '</head>' not in template:
        say('skipped: unexpected page layout')
        return False

    class Quiet(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *a): pass
    srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Quiet, directory=dist))
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    url = f'http://127.0.0.1:{srv.server_address[1]}/'
    errors, snaps, metas = [], {}, {}
    try:
        with sync_playwright() as p:
            browser = None
            for opts in ({'channel': 'chrome'}, {}):
                try:
                    browser = p.chromium.launch(**opts); break
                except Exception:
                    continue
            if not browser:
                say('skipped: no browser could start')
                return False
            ctx = browser.new_context(viewport={'width': 1280, 'height': 900}, service_workers='block')
            page = ctx.new_page()
            page.on('pageerror', lambda e: errors.append(str(e)))
            page.goto(url + (L['prefix'].strip('/') + '/' if L else ''))
            page.wait_for_selector('#view section', timeout=60000)
            page.wait_for_function("() => !document.getElementById('boot') && document.fonts.status === 'loaded'", timeout=30000)
            page.wait_for_timeout(300)
            routes = page.evaluate("""() => SML.routes.all().map((t) => ({ tok: t, path: SML.routes.path(t), private: SML.routes.isPrivate(t),
              lessons: t.indexOf('c-') === 0 ? SML.lessons.filter((l) => l.course === t.slice(2)).map((l) => l.id) : [],
              courses: t.indexOf('track-') === 0 ? SML.courses.filter((c) => (c.track || 'trading') === t.slice(6)).map((c) => c.id) : [] }))""")
            named = page.evaluate("() => SML.routes.all().filter((t) => !/^(l|c|tool|track|post)-/.test(t))")
            unfrozen = page.evaluate('() => SML.routes.unfrozen()')
            if unfrozen and live:
                say(f'{len(unfrozen)} page(s) have an automatic address; add them to FROZEN in src/routes.js:' if not L else
                    f'{len(unfrozen)} page(s) have an automatic address; freeze them in tools/i18n/{lang}/frozen.json:', ', '.join(unfrozen[:20]))
            for r in routes + [{'tok': 'not-found', 'path': None, 'private': False}]:
                tok = r['tok']
                page.evaluate(GO_JS, tok)
                metas[tok] = page.evaluate('(t) => Object.assign(SML.seo.meta(t, null), { title: document.title })', tok)
                if not r['private']:
                    snaps[tok] = page.evaluate(SNAPSHOT_JS)
            # lastmod: content hash against tools/seo-lastmod.json
            try:
                book = json.load(open(lastmod_file, encoding='utf-8'))
            except Exception:
                book = {}
            fresh = not book and not L  # no record yet: seed dates from git; otherwise a page not in the record is new today
            today = datetime.date.today().isoformat()
            seeds = None
            changed, lastmod, published = [], {}, {}
            for r in routes:
                if r['private'] or not metas[r['tok']]['indexable']:
                    continue
                h = hashlib.sha1(snaps[r['tok']]['text'].encode('utf-8')).hexdigest()[:16]
                old = book.get(r['path'])
                if old and old.get('h') == h:
                    d = old['d']
                elif old:
                    d = today; changed.append(r['path'])
                else:
                    if fresh and seeds is None:
                        seeds = _seed_dates(routes)
                    d = (seeds.get(r['tok']) or today) if fresh else today
                book[r['path']] = {'h': h, 'd': d}
                # 'p': the day the page first shipped. Kept once set; a page seen for the first time gets today.
                p = old.get('p') if old else today
                if p:
                    book[r['path']]['p'] = p; published[r['tok']] = p
                lastmod[r['tok']] = d
            lds = page.evaluate('(a) => Object.fromEntries(Object.keys(a.lm).map((t) => [t, SML.seo.jsonld(t, { lastmod: a.lm[t], published: a.pub[t] })]))',
                                {'lm': {r['tok']: lastmod.get(r['tok']) for r in routes if not r['private']}, 'pub': published})
            # preview images for the pages that have their own (see draw_cards)
            card_items = page.evaluate("(toks) => toks.map((t) => [SML.seo.imageOf(t), SML.seo.card(t)]).filter((x) => x[0].indexOf('/og/') > 0)", list(lastmod))
            cards = draw_cards(ctx, url, dist, card_items)
            browser.close()
    except Exception as e:
        say('failed:', str(e).splitlines()[0][:300])
        return False
    finally:
        srv.shutdown()
    if errors:
        say('failed: the pages reported script errors:', errors[:3])
        return False
    empty = [t for t, s in snaps.items() if s['words'] < 20 and t != 'not-found']
    if empty:
        say('failed: these pages drew (almost) nothing:', empty[:10])
        return False

    # write the pages
    total = 0
    for r in routes:
        tok, path = r['tok'], r['path']
        doc = seohead.replace(template, seohead.block(metas[tok], lds.get(tok, []), tok))
        if not r['private']:
            doc = _with_snapshot(doc, snaps[tok], _head_js(path, tok, named))
        out = _out_path(dist, path)
        os.makedirs(os.path.dirname(out), exist_ok=True)
        open(out, 'w', encoding='utf-8').write(doc)
        total += len(doc)
    # the Not found page: its picture shows at any address (unless an old #token link asks for a real page)
    nf = metas['not-found']; nf.update({'canonical': '', 'url': ''})
    doc = seohead.replace(template, seohead.block(nf, [], 'not-found'))
    nf_js = _head_js('/__any__/', 'not-found', named).replace("p.toLowerCase()!==\"/__any__/\"||", '')
    open(os.path.join(home, '404.html'), 'w', encoding='utf-8').write(_with_snapshot(doc, snaps['not-found'], nf_js))
    # the sitemap: indexable pages only (no per-visitor pages, no pages that point elsewhere with a canonical). A live
    # language gets its own (dist/<prefix>/sitemap.xml, listed in robots.txt by tools/i18n/alternates.py).
    items = [f'  <url><loc>{html.escape(ORIGIN + r["path"])}</loc><lastmod>{lastmod[r["tok"]]}</lastmod></url>' for r in routes if r['tok'] in lastmod]
    if live:
        open(os.path.join(home, 'sitemap.xml'), 'w', encoding='utf-8').write(
            '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + '\n'.join(items) + '\n</urlset>\n')
        book = {k: book[k] for k in sorted(book) if any(r['path'] == k for r in routes)}
        try:
            os.makedirs(os.path.dirname(lastmod_file), exist_ok=True)
            with open(lastmod_file, 'w', encoding='utf-8') as f:
                json.dump(book, f, indent=0, sort_keys=True); f.write('\n')
        except OSError as e:
            say('could not update', lastmod_file, e)
    # every page's address by token, for the hreflang links between languages (tools/i18n/alternates.py)
    json.dump({r['tok']: r['path'] for r in routes if not r['private']}, open(os.path.join(home, '.paths.json'), 'w'))
    if changed:
        say(f'{len(changed)} page(s) changed content (lastmod {today}); commit tools/seo-lastmod.json with the change:', ', '.join(changed[:8]) + (' ...' if len(changed) > 8 else ''))
    say(f"{len(routes)} pages written ({total // 1024} KB of HTML), {len(items)} in sitemap.xml, {cards} preview images, 404.html")
    return True
