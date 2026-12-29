"""End-to-end test of the emails people ask for: worker/email.js, supabase/schema.sql and src/mod-y-emails.js.

Usage: python3 tools/build.py --no-prerender && python3 tools/emailtest.py --wrangler PATH --pglite DIR [--shots DIR]
  (npm i wrangler @electric-sql/pglite in a folder of its own; DIR is node_modules/@electric-sql/pglite)
No network: tools/email/mock.mjs stands in for Supabase (a real Postgres with our schema), Resend and the SEC."""
import base64, datetime as dt, json, os, re, shutil, signal, subprocess, sys, tempfile, time, urllib.error, urllib.request
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
from playwright.sync_api import sync_playwright
arg = lambda n, d=None: sys.argv[sys.argv.index(n) + 1] if n in sys.argv else d
WR, PG = arg('--wrangler') or shutil.which('wrangler'), arg('--pglite'); SHOTS = arg('--shots', os.path.join(ROOT, 'shots', 'email')); os.makedirs(SHOTS, exist_ok=True)
MP, WP = 8921, 8791; B = f'http://127.0.0.1:{WP}'; M = f'http://127.0.0.1:{MP}'
ok = True
def check(c, msg):
    global ok; ok &= bool(c); print(('PASS ' if c else 'FAIL ') + msg, flush=True)
procs = []
def run(cmd, log, cwd=None):
    p = subprocess.Popen(cmd, stdout=open(log, 'w'), stderr=subprocess.STDOUT, stdin=subprocess.DEVNULL, start_new_session=True, cwd=cwd); procs.append(p); return p
def halt(p):
    try: os.killpg(p.pid, signal.SIGTERM); p.wait(10)
    except Exception: pass
import atexit; atexit.register(lambda: [halt(p) for p in procs])
def http(url, body=None, method='POST', h=None, origin=B, raw=None):
    hd = {'Content-Type': 'application/json'}; hd.update({'Origin': origin} if origin else {}); hd.update(h or {})
    r = urllib.request.Request(url, data=raw if raw is not None else json.dumps(body or {}).encode() if method == 'POST' else None, method=method, headers=hd)
    try: x = urllib.request.urlopen(r, timeout=60); return x.status, json.loads(x.read() or b'null')
    except urllib.error.HTTPError as e:
        t = e.read()
        try: return e.code, json.loads(t)
        except Exception: return e.code, t.decode()[:200]
api = lambda act, body=None, **k: http(f'{B}/api/email/{act}', body, **k)
sql = lambda q: http(M + '/__sql', {'q': q})[1]
def mails(clear=True): return http(M + '/__mails' + ('?clear' if clear else ''), method='GET')[1]
def cron(iso): # iso = UTC
    t = int(dt.datetime.fromisoformat(iso + '+00:00').timestamp() * 1000)
    return urllib.request.urlopen(f'{B}/cdn-cgi/handler/scheduled?cron=*/10+*+*+*+*&time={t}', timeout=60).read().decode()
key = lambda m, k: re.search(r'/emails/#' + k + r'=([0-9a-f]{32}[cm][\w-]{24})', m['html']).group(1)

mock_log = '/tmp/fb-email-mock.log'; run(['node', os.path.join(HERE, 'email', 'mock.mjs'), str(MP), PG], mock_log)
for i in range(100):
    if 'ready' in open(mock_log).read(): break
    time.sleep(0.2)
check('ready' in open(mock_log).read(), 'the schema runs twice on a real Postgres ' + open(mock_log).read()[:300].replace('ready', ''))
SECRETS = f'RESEND_API_KEY="re_test"\nSUPABASE_SECRET_KEY="sb_secret_test"\nEMAIL_KEY="{"k" * 40}"\nEMAIL_POSTAL="1 Test St, Salt Lake City, UT 84101"\nSEC_UA="FiredBunny test@example.com"\nEMAIL_DAILY_CAP="1000"\nRESEND_API="{M}"\nSUPABASE_URL="{M}"\nSEC_DATA="{M}"\n'
def worker(secrets):
    d = tempfile.mkdtemp(prefix='fb-email-wr-')
    json.dump({'name': 'fb-emailtest', 'main': os.path.join(ROOT, 'worker', 'index.js'), 'compatibility_date': '2026-10-01', 'triggers': {'crons': ['*/10 * * * *']},
      'assets': {'directory': os.path.join(ROOT, 'dist'), 'binding': 'ASSETS', 'not_found_handling': 'single-page-application', 'run_worker_first': ['/api/*', '/audio/*', '/tools/*']}}, open(d + '/wrangler.json', 'w'))
    if secrets: open(d + '/.dev.vars', 'w').write(secrets)
    p = run([WR, 'dev', '-c', d + '/wrangler.json', '--port', str(WP), '--ip', '127.0.0.1'], d + '/log', cwd=d); p.log = d + '/log'
    for i in range(200):
        try:
            if urllib.request.urlopen(B + '/sw.js', timeout=2).status == 200: return p
        except Exception: time.sleep(0.4)
    print(open(p.log).read()[-1500:]); sys.exit('the Worker did not start')

# ------------------------------------------------------------ not set up: nothing shows, nothing sends
w = worker(None)
check(api('status')[1] == {'on': False} and api('subscribe', {'email': 'a@example.com'})[0] == 503, 'without settings the API is off')
with sync_playwright() as pw:
    b = pw.chromium.launch(); pg = b.new_page(); pg.add_init_script('window.__fbEmailTest=1')
    pg.goto(B + '/calendar/'); pg.wait_for_selector('.xc-main'); pg.wait_for_timeout(1500)
    check(pg.locator('.em,.em-strip,a[href="/emails/"]').count() == 0, 'without settings no offer shows'); b.close()
halt(w); time.sleep(1)
w = worker(SECRETS)

# ------------------------------------------------------------ the API
A = 'ann@example.com'
want = {'cal': {'g': ['fed', 'inflation', 'bogus'], 'w': [7, 1, 0, 3]}, 'weekly': True, 'watch': [{'t': 'AAPL', 'cik': 320193}, {'t': 'EVIL', 'cik': 111}, {'t': '<b>', 'cik': 1}], 'course': 'taxes'}
check(api('subscribe', {'email': 'nope', 'want': want})[1] == {'error': 'email'}, 'a bad address is refused')
check(api('subscribe', {'email': A, 'want': {}})[1] == {'error': 'nothing'}, 'asking for nothing is refused')
check(api('subscribe', {'email': A, 'want': want}, origin='https://evil.example')[0] == 403 and api('subscribe', {'email': A, 'want': want}, origin=None)[0] == 403, 'other sites cannot use it')
check(api('subscribe', {'email': 'bot@example.com', 'want': want, 'website': 'x'})[1].get('state') == 'check' and not mails(), 'the hidden field stops scripts quietly')
r = api('subscribe', {'email': ' Ann@Example.com ', 'want': want, 'src': 'calendar'}); m = mails()
check(r[1] == {'ok': True, 'state': 'check'} and len(m) == 1 and m[0]['to'] == [A], f'a new address gets one confirmation {r}')
check('1 Test St' in m[0]['html'] and 'AAPL' in m[0]['html'] and 'bogus' not in m[0]['html'], 'it lists what was asked and has the mailing address')
check(not sql('select * from email_list') and sql('select watch from email_subscribers')[0]['watch'] == [], 'not on the list until confirmed')
cron('2027-01-13 12:07'); check(not mails(), 'nothing is sent to someone who has not confirmed')
c = key(m[0], 'c')
check(api('confirm', {'c': c[:-1] + ('A' if c[-1] != 'A' else 'B')})[0] == 404 and api('confirm', {'c': c.replace('c', 'm', 0)[:32] + 'm' + c[33:]})[0] == 404, 'a forged key is refused')
r = api('confirm', {'c': c})[1]; T = r['t']; p = r['prefs']
check(r['state'] == 'on' and p['cal'] == {'g': ['fed', 'inflation'], 'w': [7, 1, 0]} and p['weekly'] and p['watch'] == ['AAPL', 'EVIL'] and p['course'] == 'taxes', f'confirming switches it all on {p}')
check(api('prefs', {'t': c})[0] == 404, 'the confirm key does not open settings by itself')
x = [api('subscribe', {'email': e, 'want': {'weekly': True}})[1] for e in (A, 'zed@example.com')]
check(x[0] == x[1], 'a known and an unknown address get the same answer'); mails()
r = api('subscribe', {'email': A, 't': T, 'want': {'dates': [{'k': 'wash', 'd': '2026-01-01'}]}})
check(r[1] == {'error': 'nothing'}, 'a date that has passed is refused')

# dates are checked against the real clock; put them straight in for the schedule tests
sql("update email_subscribers set daily_on=null, dates='[{\"k\":\"wash\",\"d\":\"2026-12-13\",\"s\":\"NVDA\"},{\"k\":\"apr\",\"d\":\"2027-03-14\"},{\"k\":\"long\",\"d\":\"2026-01-26\",\"s\":\"MSFT\"}]' where email='ann@example.com'")
cron('2027-01-13 11:50'); check(not mails(), 'nothing before 7 am in New York')
http(M + '/__set', {'fail': 1}); cron('2027-01-13 12:07'); check(not mails(), 'Resend down: nothing sent')
cron('2027-01-13 12:17'); m = mails()  # Wed: CPI day? checked below against the site's calendar
check(len(m) == 1 and m[0]['subject'] == 'Wash-sale window closed: NVDA', f"then one email with everything due: {m and m[0]['subject']}")
h = m[0]['html']; check('MSFT' in h and 'Jan 27, 2027' in h and '60 days' in h, 'the long-term date (two weeks before) and the 0% date (60 days) are in it')
check('lesson 1 of' in h and '/lessons/' in h, 'and the first lesson of the course'); open(SHOTS + '/daily.html', 'w').write(h)
check(re.search(r'unsubscribe\?t=', m[0]['headers']['List-Unsubscribe']) and m[0]['headers']['List-Unsubscribe-Post'] == 'List-Unsubscribe=One-Click', 'it has the one-click unsubscribe header')
cron('2027-01-13 12:27'); check(not mails(), 'never twice in a day')
row = sql("select course_pos, dates from email_subscribers where email='ann@example.com'")[0]
check(row['course_pos'] == 1 and [d['k'] for d in row['dates']] == ['apr', 'long'], f'the course moved on and the finished date is gone {row}')
ev = json.loads(subprocess.run(['node', '--input-type=module', '-e', f"import {{EVENTS,KINDS}} from '{ROOT}/worker/email-data.js'; console.log(JSON.stringify(EVENTS.filter(e=>KINDS[e[2]].g=='inflation'||KINDS[e[2]].g=='fed')))"], capture_output=True, text=True).stdout)
cpi = next(e for e in ev if e[2] == 'cpi' and e[0] > '2027-02-01'); D = dt.date.fromisoformat(cpi[0]); utc = lambda d: f'{d} 12:07'
sql("update email_subscribers set dates='[]', course=null where email='ann@example.com'")
for back, word in ((7, 'In a week'), (1, 'Tomorrow'), (0, 'Today')):
    cron(utc(D - dt.timedelta(days=back))); m = mails(); check(m and any(f'{word}: ' in x['subject'] or f'>{word} ' in x['html'] for x in m) and 'CPI' in m[0]['html'], f'CPI on {D}: “{m and m[0]["subject"]}”')
# courses: weekdays only, and an end
n = sql("update email_subscribers set course='taxes', course_pos=2, cal_groups='{}' returning id"); cron('2027-02-20 12:07'); check(not mails(), 'no lesson on a Saturday')
cron('2027-02-22 12:07'); m = mails(); check(m and 'last lesson' in m[0]['html'] and sql("select course from email_subscribers where email='ann@example.com'")[0]['course'] is None, 'the last lesson ends the course')
# Sunday
cron('2027-01-10 22:07'); m = mails(); check(len(m) == 1 and m[0]['subject'].startswith('The week ahead'), f"Sunday: {m and m[0]['subject']}"); open(SHOTS + '/weekly.html', 'w').write(m[0]['html'])
cron('2027-01-10 22:17'); check(not mails(), 'the Sunday email comes once')
# filings
sub = lambda a: {'tickers': ['AAPL'], 'name': 'Apple Inc.', 'filings': {'recent': {'form': ['8-K', '10-Q'], 'accessionNumber': ['x', a], 'filingDate': ['2027-01-29', '2027-01-30']}}}
http(M + '/__set', {'sec': {'CIK0000320193.json': sub('a1'), 'CIK0000000111.json': {'tickers': ['OTHER'], 'filings': {'recent': {'form': []}}}}})
sql('update email_companies set checked_at=null')  # the runs above were not in date order
cron('2027-01-30 19:07'); check(not mails() and [x['ticker'] for x in sql('select ticker from email_companies')] == ['AAPL'], 'the first look takes note, and a wrong company number is dropped')
http(M + '/__set', {'sec': {'CIK0000320193.json': sub('a2')}}); cron('2027-01-30 19:17'); check(not mails(), 'not checked again within three hours')
cron('2027-01-30 23:07'); m = mails(); check(len(m) == 1 and m[0]['subject'] == 'AAPL filed its quarterly report', f"a new filing: {m and m[0]['subject']}")
cron('2027-01-31 03:00'); cron('2027-01-31 15:07'); check(not mails(), 'told once')
# settings
r = api('update', {'t': T, 'prefs': {'cal': {'g': ['tax'], 'w': [0]}, 'weekly': False, 'watch': ['NEW'], 'dates': []}})[1]['prefs']
check(r['cal'] == {'g': ['tax'], 'w': [0]} and not r['weekly'] and r['watch'] == [], 'settings change only what they may')
check(http(f'{B}/api/email/unsubscribe?t={T}', raw=b'List-Unsubscribe=One-Click', h={'Content-Type': 'application/x-www-form-urlencoded'}, origin=None)[0] == 200 and not sql('select * from email_list'), 'the mail app’s Unsubscribe button works without an Origin')
check(api('confirm', {'c': c})[1]['state'] == 'off', 'an old confirm link does not switch it back on')
check(api('link', {'email': 'nobody@example.com'})[1] == api('link', {'email': A})[1] and len(mails()) == 1, 'the settings link goes only to people on the list, with the same answer')
check(api('forget', {'t': T})[0] == 200 and not sql("select * from email_subscribers where email='ann@example.com'"), 'delete my sign-up deletes it')
# the report
http(M + '/__set', {'sec': {'CIK0000320193.json': {'cik': '0000320193', 'sic': '3571', 'sicDescription': 'Electronic Computers', 'name': 'Apple Inc.', 'tickers': ['TEST'], 'exchanges': ['Nasdaq'], 'filings': {'recent': {'form': []}}}}})
model = json.loads(subprocess.run(['node', os.path.join(HERE, 'email', 'sample.cjs')], capture_output=True, text=True).stdout)
r = api('report', {'email': 'rep@example.com', 'model': model, 'pdf': True}); m = mails()
check(r[1] == {'ok': True, 'state': 'sent'} and m and m[0]['attachments'][0]['filename'].endswith('.pdf'), f'a report goes out with its PDF {r}')
if m:
    open(SHOTS + '/report.html', 'w').write(m[0]['html']); open(SHOTS + '/report.pdf', 'wb').write(base64.b64decode(m[0]['attachments'][0]['content']))
    check(api('confirm', {'c': key(m[0], 'c')})[1]['prefs']['watch'] == [model['ticker']], 'one tap in the report switches the company alerts on')
    # everything on the page is in both, and every chart is a real picture
    ht = m[0]['html']; imgs = [x.replace('&amp;', '&') for x in re.findall(r'src="(https://firedbunny.com/api/email/chart.png[^"]+)"', ht)]
    pdf = subprocess.run(['pdftotext', '-layout', f'{SHOTS}/report.pdf', '-'], capture_output=True, text=True).stdout; flat = re.sub(r'\s+', ' ', pdf)
    for part in ('Report card', 'What happened this quarter', 'Revenue by quarter', 'Net income and EPS', 'EPS (diluted)', 'How much of each sales dollar is kept', 'Free cash flow', 'Rolling 12 months', 'Cash vs debt', 'Share count', 'Buybacks, 12 months', 'Ten years, one bar per fiscal year', 'Five years of price', 'The 10-year lens', 'Every quarterly number', 'Words to know', 'Seasonality', 'Keep learning', 'Data notes and sources', 'Market cap', 'FCF yield'):
        if part not in ht or part not in flat: check(False, f'missing from the report: {part} (email {part in ht}, PDF {part in flat})')
    check(len(imgs) == 22, f'the email has all 14 charts and 8 trend lines ({len(imgs)})'); check(len(ht.encode()) < 102000, f'Gmail shows all of it ({len(ht.encode())} bytes)')
    pics = [urllib.request.urlopen(x.replace('https://firedbunny.com', B)) for x in imgs]; data = [p.read() for p in pics]
    check(all(p.headers['Content-Type'] == 'image/png' and 'immutable' in p.headers['Cache-Control'] and d[:8] == b'\x89PNG\r\n\x1a\n' for p, d in zip(pics, data)), 'every chart is drawn')
    os.makedirs(SHOTS + '/charts', exist_ok=True); local = ht
    for i, x in enumerate(imgs): open(f'{SHOTS}/charts/{i}.png', 'wb').write(data[i]); local = local.replace(x.replace('&', '&amp;'), f'charts/{i}.png', 1)
    open(SHOTS + '/report.html', 'w').write(local)
    check(http(imgs[0].replace('https://firedbunny.com', B).replace('?d=', '?d=A'), raw=None, method='GET')[0] == 404 and 'rep@' not in ''.join(imgs), 'a chart nobody signed is not drawn, and a chart’s address says nothing about the reader')
    check('Apple Inc.' in ht and 'Electronic Computers' in ht and 'Nasdaq' in ht, 'the company’s name, industry and exchange come from the SEC')
http(M + '/__set', {'sec': {}})  # and with the SEC not answering
bad = dict(model, sic='Call now', exchange='Win big', name='Win at http://evil.example now', notes=['<script>'], latest=dict(model['latest'], release={'date': '<b>x'}))
api('report', {'email': 'rep@example.com', 'model': bad}); m = mails(); check(m and not re.search('evil|Call now|Win big', json.dumps(m)) and '<script>' not in m[0]['html'], 'nobody can put their own words in a report')
for i in range(7): r = api('report', {'email': 'rep@example.com', 'model': model})
check(r[1] == {'error': 'busy'}, 'a sixth email a day to one address is the last'); mails()
# many people, many runs
sql("delete from email_sends"); sql("delete from email_subscribers"); sql("insert into email_subscribers (email, confirmed_at, cal_groups, cal_when) select 'p'||g||'@example.com', now(), '{inflation}', '{0}' from generate_series(1,60) g")
for i in range(4): cron(f'{D} 12:{i}7')
m = mails(); check(len(m) == 60 and len({x['to'][0] for x in m}) == 60, f'60 people in runs of 25, each once ({len(m)})')
check(sql("select has_table_privilege('anon','email_subscribers','select') or has_table_privilege('authenticated','email_subscribers','insert') or has_table_privilege('anon','email_list','select') or has_function_privilege('anon','email_mark(jsonb)','execute') x")[0]['x'] is False, 'visitors have no rights on the list')
u = sql("insert into auth.users (email) values ('P1@example.com') returning id")[0]['id']; http(M + '/__sql', {'q': f"select set_config('test.uid','{u}',false)"}); sql('select delete_my_account()'); check(not sql("select 1 from email_subscribers where email='p1@example.com'"), 'deleting an account deletes its sign-up'); sql("select set_config('test.uid','',false)")

# ------------------------------------------------------------ the pages
sql('delete from email_sends')
with sync_playwright() as pw:
    b = pw.chromium.launch()
    ctx = b.new_context(viewport={'width': 1280, 'height': 900}); errs = []
    ctx.add_init_script('window.__fbEmailTest=1'); ctx.route(re.compile(r'supabase\.co|googletagmanager'), lambda r: r.abort())
    pg = ctx.new_page(); pg.on('pageerror', lambda e: errs.append(str(e)))
    go = lambda path, sel: (pg.goto(B + path), pg.wait_for_selector(sel, timeout=20000), pg.wait_for_timeout(500))
    shot = lambda n, sel=None: (pg.locator(sel).first if sel else pg).screenshot(path=f'{SHOTS}/{n}.png')
    go('/calendar/', '.em-strip'); pg.evaluate("document.querySelector('.em-strip').scrollIntoView({block:'center'})"); shot('calendar-strip'); pg.click('.em-strip button'); pg.wait_for_selector('.em-cal'); pg.wait_for_timeout(600)
    pg.click('.em-cal [type=submit]'); check('Check the address' in pg.inner_text('.em-cal .em-say'), 'calendar: asks for an address')
    pg.fill('.em-cal input[type=email]', 'web@example.com'); shot('calendar', '.em-cal'); pg.click('.em-cal [type=submit]'); pg.wait_for_selector('.em-cal .em-say:has-text("Check your inbox")'); m = mails()
    check(len(m) == 1, 'calendar: the confirmation goes out')
    pg.goto('about:blank'); pg.goto(B + '/emails/#c=' + key(m[0], 'c')); pg.wait_for_selector('.em-say:has-text("all set")'); check('#' not in pg.url and '/emails/' in pg.url, f'the key is taken off the address ({pg.url})'); shot('settings')
    go('/calendar/', '.em-strip'); pg.click('[data-nav="1"]'); pg.locator('.xc-cell:not(.out)', has=pg.locator('.xc-ev', has_text='CPI')).first.click(); pg.wait_for_timeout(300)
    if not pg.locator('[data-em-ev]').count(): pg.locator('#xc-detail [data-ev]', has_text='CPI').first.click()
    pg.wait_for_selector('[data-em-ev]'); shot('calendar-date', '#xc-detail'); pg.click('[data-em-ev]'); pg.wait_for_selector('.em-cal'); check(pg.eval_on_selector_all('.em-cal [name=g]:checked', 'a => a.map(x => x.value)') == ['inflation'], 'calendar: “Email me before this” opens the form for that kind of date')
    go('/courses/market-basics/', '.em'); shot('course', '.em'); pg.click('.em [type=submit]'); pg.wait_for_selector('.em-say:has-text("enrolled")'); check(sql("select course from email_subscribers where email='web@example.com'")[0]['course'] == 'basics' and not mails(), 'course: one tap for someone known')
    go('/lessons/wash-sale-rule/', '.em'); d = (dt.date.today() - dt.timedelta(days=3)).isoformat(); pg.fill('.em input[type=date]', d); pg.dispatch_event('.em input[type=date]', 'change'); pg.fill('.em input[name=s]', 'tsla'); pg.wait_for_timeout(200); shot('washsale', '.em'); pg.click('.em [type=submit]'); pg.wait_for_selector('.em-say:has-text("Noted")')
    check(sql("select dates from email_subscribers where email='web@example.com'")[0]['dates'] == [{'k': 'wash', 'd': d, 's': 'TSLA'}], 'wash sale: the date is kept')
    for path in ('/lessons/tax-loss-harvesting/', '/lessons/short-vs-long-term-gains/', '/lessons/0-percent-apr-and-balance-transfers/', '/'): go(path, '.em'); check(pg.locator('.em').count() == 1, f'{path} has one offer')
    # the earnings lookup, with the sample company served as a live one
    pg.goto(B + '/tools/earnings-lookup/'); pg.wait_for_selector('.ern-search'); pg.evaluate("""(m) => { SML.earn.load = () => Promise.resolve(m); }""", model); pg.fill('.ern-search input', model['ticker']); pg.press('.ern-search input', 'Enter'); pg.wait_for_selector('.em'); shot('earnings', '.em'); pg.check('.em input[name=watch]'); pg.click('.em [type=submit]'); pg.wait_for_selector('.em-say:has-text("Sent to")'); m = mails()
    check(len(m) == 1 and 'attachments' in m[0] and model['ticker'] in sql("select watch from email_subscribers where email='web@example.com'")[0]['watch'], 'earnings: the report and the alert in one tap')
    page_txt, mail_txt = re.sub(r'\s+', ' ', pg.inner_text('.ern-tiles')).replace('\u2060', ''), re.sub(r'<[^>]+>', '', m[0]['html'])
    first = re.search(r'(Sales (?:grew|fell)[^.]*\.\d[^.]*)', page_txt); check(bool(first) and first.group(1)[:60] in mail_txt, f'the email says what the page says: {first and first.group(1)[:60]}')
    go('/emails/', 'form'); pg.locator('input[name=weekly]').check(); pg.click('text=Save'); pg.wait_for_selector('.em-say:has-text("Saved")'); check(sql("select weekly from email_subscribers where email='web@example.com'")[0]['weekly'], 'settings save')
    t = json.loads(pg.evaluate("localStorage.getItem('fb-email')"))['t']; pg.goto('about:blank'); pg.goto(B + '/emails/#u=' + t); pg.wait_for_selector('text=Stop them all'); check(sql('select 1 from email_list'), 'the stop link alone changes nothing'); pg.click('text=Stop them all'); pg.wait_for_selector('h2:has-text("Stopped")'); check(not sql("select 1 from email_list where email='web@example.com'"), 'one press stops everything')
    go('/emails/', '.em-list'); pg.screenshot(path=f'{SHOTS}/emails.png', full_page=True); check(pg.locator('footer a[href="/emails/"]').count() == 1, 'footer link')
    ph = b.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=2); ph.add_init_script('window.__fbEmailTest=1'); q = ph.new_page()
    for n, path in (('calendar', '/calendar/'), ('emails', '/emails/'), ('washsale', '/lessons/wash-sale-rule/')):
        q.goto(B + path); q.wait_for_selector('.em,.em-strip'); 
        if n == 'calendar': q.click('.em-strip button')
        q.wait_for_timeout(700); check(q.evaluate('document.documentElement.scrollWidth <= innerWidth'), f'phone {path}: no sideways scroll'); q.locator('.em').first.screenshot(path=f'{SHOTS}/phone-{n}.png')
    for n in ('daily', 'weekly', 'report'):
        e = b.new_page(viewport={'width': 640, 'height': 900}); e.goto(f'file://{SHOTS}/{n}.html'); e.screenshot(path=f'{SHOTS}/mail-{n}.png', full_page=True); e.close()
    if os.path.isdir(os.path.join(ROOT, 'dist', 'es')): pg.goto(B + '/es/?to=calendar'); pg.wait_for_selector('.xc-main'); pg.wait_for_timeout(1000); check(pg.locator('.em-strip').count() == 0, 'no offer on the Spanish pages')
    check(not errs, f'no script errors {errs[:2]}'); b.close()
lg = open(w.log).read(); check('sb_secret' not in lg and 're_test' not in lg.replace('RESEND_API_KEY', '') and '@example.com' not in lg, 'no key or address in the Worker’s log')
print('ALL PASSED' if ok else 'SOME FAILED'); sys.exit(0 if ok else 1)
