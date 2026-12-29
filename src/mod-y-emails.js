/* Emails people ask for (worker/email.js sends them; docs/email/README.md is the owner's guide).
 *
 * Each offer sits where someone already wants the thing sent to them, and says what they get:
 *   calendar page         reminders a week before, the day before or on the morning; "Email me before this" on each date
 *   earnings lookup       this whole report by email, charts included, as a PDF too; and a note when that company next files
 *   course pages          the course, one lesson each weekday morning
 *   wash sale, tax-loss   when the 30-day window closes            } one date each, no amounts
 *   capital gains         when shares turn long-term               }
 *   balance transfers     before a 0% rate ends                    }
 *   home page             the week ahead, on Sundays
 *   /emails/              everything in one place, and each person's own settings (from the link in any email)
 *
 * - Shown only on the website, in English, once the Worker says email is set up (POST /api/email/status). The offers are
 *   added after a page has drawn, never by the build, so pre-built pages and lastmod dates do not change with them.
 * - A new address gets one email with a button, and nothing more until it is pressed. This browser then remembers it
 *   (localStorage fb-email: address and settings link), so later offers take one tap.
 * - Links in emails carry their key after the # (never sent to a server log or to analytics); it is taken off the address
 *   as soon as this file runs.
 * - If what is stored changes, change the privacy page, the Settings privacy list and the chat's notes in the same commit.
 * - Analytics: email_signup { label: what, method: 'new' | 'known' }. Never the address or a date. Prefix: .em- */
(function () {
  'use strict';
  const SML = window.SML;
  /* the calendar groups people choose from; also read by tools/email-data.js for the Worker (ids are stored) */
  const GROUPS = [
    { id: 'fed', t: 'Fed decisions', kinds: ['fomc', 'fomcsep', 'minutes', 'fedtalk', 'jackson'] },
    { id: 'inflation', t: 'Inflation (CPI, PPI, PCE)', kinds: ['cpi', 'ppi', 'pce'] },
    { id: 'jobs', t: 'Jobs', kinds: ['jobs', 'jolts', 'eci'] },
    { id: 'growth', t: 'GDP, retail sales, ISM', kinds: ['gdp', 'retail', 'ismm', 'isms'] },
    { id: 'markets', t: 'Market closures, options expiration', kinds: ['holiday', 'early', 'opex', 'quad', 'earnings'] },
    { id: 'tax', t: 'Tax deadlines', kinds: ['esttax', 'filing', 'extension', 'contrib', 'forms', 'yearend', 'tlh', 'irsopen', 'rmd'] },
    { id: 'benefits', t: 'Medicare, ACA, benefits', kinds: ['medicare', 'maoe', 'aca', 'acadl', 'employer', 'fsa', 'cola'] },
  ];
  const groupOfKind = (k) => { const g = GROUPS.find((x) => x.kinds.indexOf(k) >= 0); return g ? g.id : null; };
  SML.emails = { GROUPS };
  if (SML.LANG) return; // the emails are in English
  const web = SML.host === 'web' && /^https?:$/.test(location.protocol);
  const esc = SML.esc, $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const emailOk = (s) => s.length <= 254 && /^[^\s@,"()]+@[^\s@]+\.[^\s@]+$/.test(s);

  // a link from an email: #c=<key> confirm, #m=<key> my settings, #u=<key> stop. Off the address before anything reads it
  let opened = null;
  function takeKey() {
    const m = web && /^#([cmu])=([0-9a-f]{32}[cm][A-Za-z0-9_-]{24})$/.exec(location.hash || ''); if (!m) return;
    opened = { kind: m[1], t: m[2] };
    try { history.replaceState(history.state, '', location.pathname + location.search); } catch (e) {}
  }
  takeKey();

  /* ---------------- talking to the Worker ---------------- */
  const ls = { get() { try { return JSON.parse(localStorage.getItem('fb-email') || 'null') || null; } catch (e) { return null; } }, set(v) { try { if (v) localStorage.setItem('fb-email', JSON.stringify(v)); else localStorage.removeItem('fb-email'); } catch (e) {} } };
  const account = () => (SML.cloud && SML.cloud.enabled && SML.cloud.user && SML.cloud.user.email) || '';
  async function call(act, body) {
    if (navigator.onLine === false) return { error: 'offline' };
    const h = { 'Content-Type': 'application/json' };
    if (account() && (act === 'subscribe' || act === 'report')) { // signed in: the address is already confirmed
      try { const s = await (await SML.cloud.client()).auth.getSession(); const k = s.data && s.data.session && s.data.session.access_token; if (k) h.Authorization = 'Bearer ' + k; } catch (e) {}
    }
    try { const r = await fetch('/api/email/' + act, { method: 'POST', headers: h, body: JSON.stringify(body || {}) }); const d = await r.json(); return r.ok ? d : { error: (d && d.error) || 'server' }; }
    catch (e) { return { error: navigator.onLine === false ? 'offline' : 'server' }; }
  }
  let onP = null;
  function ready() {
    if (!web || SML.embed || (navigator.webdriver && !window.__fbEmailTest)) return Promise.resolve(false);
    let kept = null; try { kept = sessionStorage.getItem('fb-email-on'); } catch (e) {}
    if (!onP) onP = kept === '1' ? Promise.resolve(true) : call('status').then((d) => { const on = d.on === true; try { if (on) sessionStorage.setItem('fb-email-on', '1'); } catch (e) {} if (!on) onP = null; return on; });
    return onP;
  }
  SML.emails.ready = ready;
  const WHY = {
    offline: 'You’re offline. Nothing was sent; try again when you’re back.', email: 'Check the address. It should look like name@example.com.', nothing: 'Pick at least one thing first.',
    busy: 'That’s a lot of emails in a short time. Try again tomorrow.', full: 'Today’s emails have run out. Try again tomorrow.', report: 'This report couldn’t be read. Look the company up again, then retry.',
    link: 'This link no longer works. Ask for a new one below.', off: 'Emails are switched off right now. Try again later.', send: 'The email didn’t go out. Try again in a minute.',
  };
  const why = (e) => WHY[e] || 'Something went wrong and nothing was sent. Try again in a minute.';

  /* ---------------- styles ---------------- */
  SML.css(`
    .em{border:1px solid color-mix(in srgb,var(--accent) 45%,var(--line));border-radius:var(--r);background:var(--surface);padding:20px;min-width:0;text-align:left}
    @media(min-width:768px){.em{padding:24px 26px}}
    .em h2,.em h3{font:600 19px/1.3 var(--sans);letter-spacing:0;text-transform:none;color:var(--ink)}
    .em p{font-size:15px;line-height:1.6;color:color-mix(in srgb,var(--ink) 80%,transparent);margin-top:6px;max-width:64ch}
    .em form{display:flex;flex-direction:column;gap:16px;margin-top:16px}
    .em fieldset{border:0;margin:0;padding:0;min-width:0}
    .em legend{padding:0;margin-bottom:8px;font-size:14px;font-weight:600;color:var(--ink)}
    .em-ch{display:flex;flex-wrap:wrap;gap:8px}
    .em-c{display:inline-flex;align-items:center;gap:9px;min-height:44px;padding:8px 13px;border:1px solid var(--line);border-radius:var(--r);background:var(--bg);font-size:14.5px;line-height:1.35;color:var(--ink);cursor:pointer}
    .em-c:hover{border-color:var(--input)}
    .em-c:has(input:checked){border-color:var(--accent);background:color-mix(in srgb,var(--accent) 10%,var(--bg))}
    .em-c:has(input:focus-visible){outline:2px solid var(--accent);outline-offset:2px}
    .em-c input{width:18px;height:18px;margin:0;flex:0 0 auto;accent-color:var(--accent)}
    .em-row{display:flex;flex-wrap:wrap;gap:12px;align-items:flex-end}
    .em-row .fld{flex:1 1 230px;max-width:360px}.em-row .fld.sm{flex:0 1 170px}
    .em .fld > span{font:600 14px/1.3 var(--sans);letter-spacing:0;text-transform:none;color:var(--ink)}
    .em .fld input{min-height:44px;font-family:var(--sans);font-size:16px;color-scheme:dark}
    .em .fld input[aria-invalid="true"]{border-color:var(--down)}
    .em .em-fine{font-size:13px;line-height:1.55;color:var(--muted);margin:0}
    .em-fine a,.em-say a,.em-link{color:var(--ink);text-decoration:underline;text-decoration-color:var(--accent);text-underline-offset:3px}
    .em-link{background:none;border:0;padding:6px 0;font:inherit;cursor:pointer}
    .em-hp{position:absolute;left:-9999px;width:1px;height:1px;overflow:hidden}
    .em-say{border-radius:var(--r);padding:13px 15px;font-size:15px;line-height:1.55;color:var(--ink);border:1px solid color-mix(in srgb,var(--up) 40%,var(--line));background:color-mix(in srgb,var(--up) 10%,var(--surface))}
    .em-say.err{border-color:color-mix(in srgb,var(--down) 40%,var(--line));background:color-mix(in srgb,var(--down) 10%,var(--surface))}
    .em-say:focus{outline:2px solid var(--accent);outline-offset:2px}
    .em-strip{display:flex;flex-wrap:wrap;gap:12px 20px;align-items:center;justify-content:space-between;padding:14px 18px;border:1px solid color-mix(in srgb,var(--accent) 45%,var(--line));border-radius:var(--r);background:var(--surface);margin-top:20px}
    .em-strip p{font-size:15px;line-height:1.5;color:var(--ink);flex:1 1 260px}
    .em-gap{margin-block:28px}
    .em-list{display:grid;gap:16px;grid-template-columns:minmax(0,1fr)}
    @media(min-width:960px){.em-list{grid-template-columns:repeat(2,minmax(0,1fr));align-items:start}}
    .em-row select{min-height:44px}
  `);

  /* ---------------- one offer ----------------
     o = { src, title, text, fields: html, want(form) -> what to ask for (or { error }), go: button, done: words once it is on,
           send(base) (reports: another call), after() } */
  let n = 0;
  function offer(o) {
    const el = document.createElement('section'), id = 'em' + (++n); el.className = 'em ' + (o.cls || ''); el.setAttribute('data-volatile', ''); el.setAttribute('data-em', o.src); el.setAttribute('aria-labelledby', id + 'h');
    function draw() {
      const me = ls.get(), known = me && me.email && me.t;
      el.innerHTML = `<h3 id="${id}h">${o.title}</h3>${o.text ? `<p>${o.text}</p>` : ''}
        <form novalidate>${o.fields || ''}
          <div class="em-row">${known ? '' : `<label class="fld"><span>Email</span><input type="email" autocomplete="email" inputmode="email" spellcheck="false" maxlength="254" value="${esc(account())}" aria-describedby="${id}f"></label>`}
          <button type="submit" class="btn btn-p">${o.go}</button></div>
          <label class="em-hp" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off"></label>
          <div class="em-say" role="status" tabindex="-1" hidden></div>
          <p class="em-fine" id="${id}f">${known ? `Goes to ${esc(me.email)}. <button type="button" class="em-link" data-em-other>Use another address</button>` : `${o.fine || 'You’ll get one email to confirm. Then only what you asked for, with a link to stop in each one.'} <a href="#privacy">Privacy</a>`}</p>
        </form>`;
      const f = $('form', el), mail = $('input[type=email]', el), b = $('[type=submit]', f), box = $('.em-say', el);
      const say = (html, err) => { box.hidden = false; box.className = 'em-say' + (err ? ' err' : ''); box.innerHTML = html; box.focus(); };
      if (o.wire) o.wire(f);
      const other = $('[data-em-other]', el); if (other) other.addEventListener('click', () => { ls.set(null); draw(); const m = $('input[type=email]', el); if (m) { m.value = ''; m.focus(); } });
      if (mail) mail.addEventListener('input', () => mail.removeAttribute('aria-invalid'));
      f.addEventListener('input', () => { if (box.classList.contains('err')) box.hidden = true; }); // being fixed
      f.addEventListener('submit', async (e) => {
        e.preventDefault();
        const to = known ? me.email : mail.value.trim(), w = o.want(f);
        if (w.error) { say(w.error, true); return; }
        if (!known && !emailOk(to)) { mail.setAttribute('aria-invalid', 'true'); say(why('email'), true); mail.focus(); return; }
        const label = b.textContent; b.disabled = true; b.textContent = 'Sending…';
        const base = { email: to, src: o.src, website: f.elements.website.value }; if (known) base.t = me.t;
        const d = await (o.send ? o.send(base, w) : call('subscribe', Object.assign(base, { want: w })));
        if (!el.isConnected) return;
        b.disabled = false; b.textContent = label;
        if (d.error) { say(why(d.error), true); return; }
        if (d.t) ls.set({ email: to, t: d.t });
        if (SML.track) SML.track('email_signup', { label: o.src, method: d.state === 'on' ? 'known' : 'new' });
        const done = o.done(d, to);
        if (d.state === 'check') say(`<b>Check your inbox.</b> We sent a button to ${esc(to)}. Press it and it’s on. If it’s not there in a few minutes, look in spam.`);
        else say(done + (d.state === 'on' ? ' <a href="#emails">All my emails</a>' : ''));
        b.hidden = true; if (mail) mail.closest('.fld').hidden = true;
      });
    }
    draw();
    return el;
  }
  const chips = (name, list, on) => `<div class="em-ch">${list.map((x) => `<label class="em-c"><input type="checkbox" name="${name}" value="${x.id}"${on.indexOf(x.id) >= 0 ? ' checked' : ''}>${esc(x.t)}</label>`).join('')}</div>`;
  const picked = (f, name) => $$(`input[name="${name}"]:checked`, f).map((i) => i.value);
  const WHEN = [{ id: 7, t: 'A week before' }, { id: 1, t: 'The day before' }, { id: 0, t: 'That morning' }];
  const calFields = (g, w) => `<fieldset><legend>Remind me about</legend>${chips('g', GROUPS, g)}</fieldset><fieldset><legend>When</legend>${chips('w', WHEN, w)}</fieldset>`;
  const wantCal = (f) => { const g = picked(f, 'g'), w = picked(f, 'w').map(Number); return !g.length ? { error: 'Pick at least one kind of date.' } : !w.length ? { error: 'Pick when you want the reminder.' } : { cal: { g, w } }; };

  const calOffer = (g, src) => offer({ src: src || 'calendar', cls: 'em-cal', title: 'Get an email before the dates you care about', text: 'It arrives around 7 am New York time and says what the date is, why it matters and which lesson explains it. Never more than one a day.',
    fields: calFields(g || ['fed', 'inflation', 'jobs'], [1]), want: wantCal, go: 'Email me reminders', done: () => '<b>Reminders are on.</b>' });
  const weekOffer = (src) => offer({ src, title: 'The week ahead, every Sunday', text: 'What’s on the calendar from Monday, why it matters, and one five-minute lesson.', want: () => ({ weekly: true }), go: 'Email me on Sundays', done: () => '<b>You’re on for Sundays.</b>' });
  const courseOffer = (c, count) => offer({ src: 'course', title: 'Take this course by email', text: `One lesson each weekday morning: the idea, the key points and a link to try it. ${count} lessons, then it stops.`, want: () => ({ course: c.id }), go: 'Start tomorrow morning', done: () => '<b>You’re enrolled.</b> The first lesson comes on the next weekday morning.' });

  /* one date: when the wash-sale window closes, when shares turn long-term, before a 0% rate ends (worker/email-mail.js
     target() works out the same days) */
  const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const plus = (s, days, years) => { const [y, m, d] = s.split('-').map(Number); const t = new Date(y, m - 1, d + days, 12); if (years) t.setFullYear(t.getFullYear() + years); return iso(t); };
  const nice = (s) => (SML.fmtDate ? SML.fmtDate(s, true) : s);
  const DATE = {
    wash: { src: 'washsale', title: 'Sold at a loss? We’ll tell you when the 30 days are up', text: 'You get one email on the first day a new purchase falls outside the wash-sale window.', label: 'Day you sold', tick: true, day: (d) => plus(d, 31), line: (t) => `The window is over on ${nice(t)}.`, past: 'More than 30 days have already passed since that sale.' },
    long: { src: 'longterm', title: 'Know the day your shares turn long-term', text: 'You get one email two weeks before and one on the day.', label: 'Day you bought', tick: true, day: (d) => plus(plus(d, 1), 0, 1), line: (t) => `They count as long-term from ${nice(t)}.`, past: 'Those shares are already long-term.' },
    apr: { src: 'zeroapr', title: 'Don’t let a 0% rate end by surprise', text: 'You get one email 60 days before it ends and one 14 days before.', label: 'Day the 0% ends', day: (d) => d, line: (t) => `We’ll write before ${nice(t)}.`, past: 'That day has already passed.' },
  };
  function dateOffer(k) {
    const x = DATE[k], today = () => iso(new Date());
    const state = (f) => { const d = f.elements.d.value; if (!/^\d{4}-\d{2}-\d{2}$/.test(d)) return { error: 'Pick the date first.' }; if (k !== 'apr' && d > today()) return { error: 'That day is in the future.' }; const t = x.day(d); return t <= today() ? { error: x.past } : { d, t }; };
    return offer({ src: x.src, title: x.title, text: x.text, go: 'Email me then',
      fields: `<div class="em-row"><label class="fld sm"><span>${x.label}</span><input type="date" name="d"></label>${x.tick ? '<label class="fld sm"><span>Ticker (optional)</span><input name="s" maxlength="10" autocapitalize="characters" autocomplete="off" spellcheck="false" placeholder="AAPL"></label>' : ''}</div><p class="em-fine" data-em-line aria-live="polite">Only the date${x.tick ? ' and ticker are' : ' is'} saved, never an amount.</p>`,
      wire: (f) => f.elements.d.addEventListener('change', () => { const s = state(f); $('[data-em-line]', f).textContent = s.error || x.line(s.t); }),
      want: (f) => { const s = state(f); if (s.error) return s; const v = { k, d: s.d }, t = f.elements.s && f.elements.s.value.trim().toUpperCase().replace(/^\$/, ''); if (t) { if (!/^[A-Z][A-Z0-9.\-]{0,9}$/.test(t)) return { error: 'A ticker is a short code like AAPL. You can also leave it empty.' }; v.s = t; } return { dates: [v] }; },
      done: () => '<b>Noted.</b> You’ll hear from us then, and not before.' });
  }

  function reportOffer(m) {
    const t = esc(m.ticker);
    return offer({ src: 'earnings', cls: 'em-gap', title: `Email me this ${t} report`, text: 'The full report with every chart, to read later or pass on.', go: 'Send it now',
      fields: `<div class="em-ch"><label class="em-c"><input type="checkbox" name="pdf" checked>Attach it as a PDF</label><label class="em-c"><input type="checkbox" name="watch">Also tell me when ${t} files its next one</label></div>`,
      fine: 'The report comes once.', want: (f) => ({ pdf: f.elements.pdf.checked, watch: f.elements.watch.checked }),
      send: async (base, w) => {
        const d = await call('report', Object.assign(base, w, { model: m }));
        // a new address: the report has a link that turns the alerts on, so nobody is signed up without a tap
        return d.error || !w.watch || d.state === 'on' ? d : Object.assign({}, d, { state: 'sent+' });
      },
      done: (d, to) => `<b>Sent to ${esc(to)}.</b> ${d.state === 'on' ? `You’ll also hear when ${t} files its next report.` : d.state === 'sent+' ? `Press “Email me when ${t} files its next report” in it to switch the alerts on.` : 'It can take a minute to arrive.'}` });
  }

  /* ---------------- where they go ---------------- */
  const LESSON = { 'l-wash-sale': 'wash', 'l-tax-loss': 'wash', 'l-cap-gains': 'long', 'l-balance-transfer': 'apr' }, TOOL = { 'tool-tlh': 'wash', 'tool-transfer': 'apr' };
  let foot = false;
  function place(tok) {
    const view = document.getElementById('view'); if (!view) return;
    if (!foot) { const p = $('footer.foot a[href="/plans/"],footer.foot a[href="#plans"]'); if (p) { foot = true; p.insertAdjacentHTML('beforebegin', '<a href="#emails">Emails and reminders</a>'); } }
    if (view.querySelector('.em,.em-strip')) return;
    if (tok === 'calendar') {
      const bar = $('.xc .xc-main', view); if (!bar) return;
      const s = document.createElement('div'); s.className = 'em-strip'; s.setAttribute('data-volatile', '');
      s.innerHTML = '<p>Get an email before Fed decisions, inflation reports or tax deadlines.</p><button type="button" class="btn btn-p" aria-expanded="false">Set up reminders</button>';
      const open = (g) => { let f = $('.em-cal', view); if (f) f.remove(); f = calOffer(g); f.style.marginTop = '20px'; s.hidden = true; bar.parentNode.insertBefore(f, bar); f.scrollIntoView({ behavior: SML.reduced() ? 'auto' : 'smooth', block: 'center' }); const c = $('input', f); if (c) c.focus({ preventScroll: true }); };
      $('button', s).addEventListener('click', () => open());
      bar.parentNode.insertBefore(s, bar);
      // "Email me before this" beside "Add to my calendar" on each date (the page redraws that panel, so it is kept there)
      const add = () => $$('[data-ics]', bar).forEach((b) => { const ev = SML.calendarEvents.find((x) => x.id === b.dataset.ics), g = ev && groupOfKind(ev.kind); if (!g || b.parentNode.querySelector('[data-em-ev]')) return; const x = document.createElement('button'); x.type = 'button'; x.className = 'btn btn-p'; x.style.cssText = 'min-height:38px;margin:0 8px 8px 0'; x.dataset.emEv = g; x.textContent = 'Email me before this'; b.parentNode.insertBefore(x, b); });
      const mo = new MutationObserver(add); mo.observe(bar, { childList: true, subtree: true }); SML.onCleanup(() => mo.disconnect()); add();
      bar.addEventListener('click', (e) => { const b = e.target.closest('[data-em-ev]'); if (b) { e.stopPropagation(); open([b.dataset.emEv]); } }, true);
    } else if (tok === 'home') {
      const last = view.lastElementChild; if (!last) return;
      const w = document.createElement('div'); w.className = 'wrap'; w.style.paddingBottom = '72px'; w.appendChild(weekOffer('home')); view.appendChild(w);
    } else if (tok.indexOf('c-') === 0) {
      const g = $('.c-guide', view), c = SML.courses.find((x) => x.id === tok.slice(2)); if (!g || !c) return;
      const f = courseOffer(c, SML.lessons.filter((l) => l.course === c.id).length); f.classList.add('em-gap'); g.parentNode.insertBefore(f, g);
    } else if (LESSON[tok]) {
      const at = $('#sec-rem', view); if (at) { const f = dateOffer(LESSON[tok]); f.classList.add('em-gap'); at.parentNode.insertBefore(f, at); }
    } else if (TOOL[tok]) {
      const at = $('.tool-sec', view); if (at) { const f = dateOffer(TOOL[tok]); f.classList.add('em-gap'); at.appendChild(f); }
    }
  }

  /* ---------------- /emails/ ---------------- */
  SML.pages.emails = function (view) {
    view.innerHTML = `${SML.pageHeader('', 'Emails and reminders', 'Only what you <em>ask</em> for', '<p>Calendar reminders, a Sunday look ahead, a course one lesson at a time, a note when a company reports. Pick what you want, and stop it any time from any email.</p>')}
      <section class="chapter"><div class="wrap" id="em-page" data-volatile><p class="note">Checking your settings…</p></div></section>`;
    const box = $('#em-page', view); let alive = true; SML.onCleanup(() => { alive = false; });
    ready().then(async (on) => {
      if (!alive) return;
      if (!on) { box.innerHTML = `<div class="em"><h2>${web ? 'Emails aren’t switched on yet' : 'Emails are on the FiredBunny website'}</h2><p>${web ? 'Nothing can be sent right now. The calendar and every lesson work without them.' : 'Find them at firedbunny.com/emails.'}</p></div>`; return; }
      const key = opened; opened = null;
      if (key && key.kind === 'u') { stopPage(key.t); return; }
      if (key && key.kind === 'c') {
        const d = await call('confirm', { c: key.t }); if (!alive) return;
        if (d.error) { all(why(d.error), true); return; }
        ls.set({ email: d.prefs.email, t: d.t });
        mine(d.prefs, d.t, d.state === 'on' ? `<b>You’re all set.</b>${d.added.length ? ' ' + d.added.map(esc).join('. ') + '.' : ''}` : '<b>These emails are stopped.</b> Choose what you want below and save to start again.');
        return;
      }
      const t = key ? key.t : (ls.get() || {}).t;
      if (t) { const d = await call('prefs', { t }); if (!alive) return; if (!d.error) { ls.set({ email: d.prefs.email, t }); mine(d.prefs, t); return; } if (d.error === 'link') ls.set(null); all(why(d.error), true); return; }
      all();
    });

    function all(msg, err) {
      box.innerHTML = `${msg ? `<div class="em-say${err ? ' err' : ''}" role="status" style="margin-bottom:20px">${msg}</div>` : ''}<div class="em-list"></div>
        <section class="em em-gap"><h2>Already get our emails?</h2><p>We’ll send you a link to your settings.</p><form novalidate id="em-find"><div class="em-row"><label class="fld"><span>Email</span><input type="email" autocomplete="email" maxlength="254"></label><button class="btn btn-g">Send my link</button></div><div class="em-say" role="status" tabindex="-1" hidden></div></form></section>
        <p class="note">Looking for one company’s results? Open the <a href="#tool-earnings">earnings lookup</a> and press “Send it now” under the report.</p>`;
      const l = $('.em-list', box);
      const track = SML.courses.map((c) => `<option value="${esc(c.id)}">${esc(c.title)}</option>`).join('');
      l.append(calOffer(null, 'emails'), weekOffer('emails'), offer({ src: 'emails', title: 'A course by email', text: 'One lesson each weekday morning until the course is done.', go: 'Start the course', fields: `<label class="fld" style="max-width:360px"><span>Course</span><select name="c">${track}</select></label>`, want: (f) => ({ course: f.elements.c.value }), done: () => '<b>You’re enrolled.</b> The first lesson comes on the next weekday morning.' }), dateOffer('wash'), dateOffer('long'), dateOffer('apr'));
      const f = $('#em-find', box), s = $('.em-say', f);
      f.addEventListener('submit', async (e) => { e.preventDefault(); const to = $('input', f).value.trim(); const d = emailOk(to) ? await call('link', { email: to }) : { error: 'email' }; s.hidden = false; s.className = 'em-say' + (d.error ? ' err' : ''); s.innerHTML = d.error ? why(d.error) : `If ${esc(to)} gets our emails, the link is on its way.`; s.focus(); });
    }
    function stopPage(t) {
      box.innerHTML = '<div class="em"><h2>Stop all FiredBunny emails?</h2><p>Reminders, the Sunday email, courses and company alerts all stop. Emails about a FiredBunny account, such as a password reset, still work.</p><div class="em-row" style="margin-top:16px"><button type="button" class="btn btn-p" data-a="stop">Stop them all</button><button type="button" class="btn btn-g" data-a="keep">Choose which to keep</button></div></div>';
      box.onclick = async (e) => {
        const b = e.target.closest('[data-a]'); if (!b) return; b.disabled = true;
        const d = await call(b.dataset.a === 'stop' ? 'unsubscribe' : 'prefs', { t }); if (!alive) return; box.onclick = null;
        if (d.error) { all(why(d.error), true); return; }
        if (b.dataset.a === 'stop') { ls.set(null); box.innerHTML = '<div class="em"><h2>Stopped</h2><p>No more emails will come. You can start again here whenever you like.</p></div>'; } else { ls.set({ email: d.prefs.email, t }); mine(d.prefs, t); }
      };
    }
    function mine(p, t, msg) {
      const dn = (x) => (x.k === 'wash' ? `Wash-sale window${x.s ? ' for ' + x.s : ''}, sold ${nice(x.d)}` : x.k === 'long' ? `${x.s || 'Shares'} turning long-term, bought ${nice(x.d)}` : `0% rate ending ${nice(x.d)}`);
      const c = p.course && SML.courses.find((x) => x.id === p.course), keep = (name, v, txt) => `<label class="em-c"><input type="checkbox" name="${name}" value="${esc(v)}" checked>${esc(txt)}</label>`;
      box.innerHTML = `${msg ? `<div class="em-say" role="status" tabindex="-1" style="margin-bottom:20px">${msg}</div>` : ''}
        <section class="em"><h2>What ${esc(p.email)} gets</h2>${p.on ? '' : '<p>All emails are stopped. Saving starts the ones you tick.</p>'}
          <form novalidate>${calFields(p.cal.g, p.cal.w)}
            <fieldset><legend>Regular emails</legend><div class="em-ch"><label class="em-c"><input type="checkbox" name="weekly"${p.weekly ? ' checked' : ''}>The week ahead, on Sundays</label>${c ? keep('course', c.id, `${c.title}, by email (${p.coursePos} sent)`) : ''}</div></fieldset>
            ${p.watch.length ? `<fieldset><legend>Tell me when these file a report</legend><div class="em-ch">${p.watch.map((x) => keep('watch', x, x)).join('')}</div></fieldset>` : ''}
            ${p.dates.length ? `<fieldset><legend>My dates</legend><div class="em-ch">${p.dates.map((x, i) => keep('date', i, dn(x))).join('')}</div></fieldset>` : ''}
            <div class="em-row"><button type="submit" class="btn btn-p">Save</button><button type="button" class="btn btn-g" data-a="stop">Stop all emails</button><button type="button" class="em-link" data-a="forget">Delete my sign-up</button></div>
            <div class="em-say" role="status" tabindex="-1" hidden></div></form></section>
        <h2 class="wg-title" style="margin:40px 0 16px">Add something</h2><div class="em-list"></div>`;
      if (msg) $('.em-say', box).focus();
      $('.em-list', box).append(...[p.weekly ? null : weekOffer('emails'), dateOffer('wash'), dateOffer('long'), dateOffer('apr')].filter(Boolean));
      const f = $('form', box), s = $('.em-say', f), say = (h, err) => { s.hidden = false; s.className = 'em-say' + (err ? ' err' : ''); s.innerHTML = h; s.focus(); };
      f.addEventListener('submit', async (e) => {
        e.preventDefault();
        const g = picked(f, 'g'), w = picked(f, 'w').map(Number); if (g.length && !w.length) { say('Pick when you want the calendar reminders.', true); return; }
        const d = await call('update', { t, prefs: { cal: { g, w }, weekly: f.elements.weekly.checked, course: picked(f, 'course')[0] || null, watch: picked(f, 'watch'), dates: picked(f, 'date').map((i) => p.dates[+i]) } });
        if (!alive) return; if (d.error) say(why(d.error), true); else mine(d.prefs, t, '<b>Saved.</b>');
      });
      let sure = false;
      f.addEventListener('click', async (e) => {
        const b = e.target.closest('[data-a]'); if (!b) return;
        if (b.dataset.a === 'forget' && !sure) { sure = true; b.textContent = 'Press again to delete it for good'; return; }
        const d = await call(b.dataset.a === 'stop' ? 'unsubscribe' : 'forget', { t }); if (!alive) return;
        if (d.error) { say(why(d.error), true); return; }
        ls.set(null); all(b.dataset.a === 'stop' ? '<b>All emails are stopped.</b>' : '<b>Your sign-up is deleted.</b>');
      });
    }
    return 'Emails and reminders';
  };

  if (!web) return;
  // this module starts before the first page draws, and pages can be drawn again in place: each drawing gets its offers
  document.addEventListener('sml:route', (e) => { const tok = (e.detail && e.detail.tok) || ''; ready().then((on) => { if (on && SML.routes.token(location.pathname) === tok) place(tok); }); });
  document.addEventListener('sml:earnings', (e) => { const d = e.detail; ready().then((on) => { if (on && d.after && d.after.isConnected && !d.after.parentNode.querySelector('.em')) d.after.insertAdjacentElement('afterend', reportOffer(d.model)); }); });
  window.addEventListener('hashchange', () => { takeKey(); if (opened && SML.routes.token(location.pathname) === 'emails') SML.rerender(); });
})();
