#!/usr/bin/env python3
"""Print a lesson's text (title, summary, sections, takeaways, examples...) as plain text: lesson_text.py <id> [<id> ...]
Reads the built site (dist/), so run a build first."""
import json, os, re, sys, threading, http.server
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
sys.path.insert(0, os.path.join(ROOT, 'tools', 'accounts')); import staticserver
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), staticserver.handler(os.path.join(ROOT, 'dist'))); threading.Thread(target=srv.serve_forever, daemon=True).start()
from playwright.sync_api import sync_playwright
plain = lambda s: re.sub(r'\s+', ' ', re.sub(r'<[^>]+>', ' ', str(s))).strip()
with sync_playwright() as p:
    pg = p.chromium.launch().new_page(); pg.goto(f'http://127.0.0.1:{srv.server_port}/'); pg.wait_for_function('()=>window.SML&&SML.lessons&&SML.lessons.length>50')
    for lid in sys.argv[1:]:
        l = pg.evaluate('(id)=>{const l=SML.lessons.find(x=>x.id===id); return l ? JSON.parse(JSON.stringify(l, (k,v)=> typeof v==="function" ? undefined : v)) : null}', lid)
        if not l: print('no lesson', lid); continue
        addr = pg.evaluate('(id)=>SML.routes && SML.routes.path ? SML.routes.path(id) : ""', lid)
        print(f'===== {lid} · {l.get("title")} · {addr}')
        for k, v in l.items():
            if k in ('id', 'title', 'course', 'order', 'sources', 'checked', 'icon'): continue
            if isinstance(v, (list, dict)): v = json.dumps(v, ensure_ascii=False)
            print(f'[{k}]', plain(v)[:4000])
