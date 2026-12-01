/* FiredBunny lesson videos: shared look, helpers and scene templates (see README.md).
   A lesson's spec (specs/<id>.js) calls VIDEO({...}) with its scenes; each scene has its narration `beats` and either a
   template (`type`) or its own `draw(t, c, el)` function. Everything on screen is drawn from the clock alone (t = seconds
   into the scene, c = [[start, length], ...] of each narrated beat), so any frame can be drawn at any time. */
'use strict';
const $ = (id) => document.getElementById(id);
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const eo = (x) => 1 - Math.pow(1 - clamp(x), 3);
const eio = (x) => { x = clamp(x); return x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
const back = (x) => { x = clamp(x); const c1 = 1.6, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); };
const pr = (t, a, d) => clamp((t - a) / d);
const lerp = (a, b, k) => a + (b - a) * k;
const show = (el, k, dy = 30, dx = 0) => { el = typeof el === 'string' ? $(el) : el; if (!el) return; el.style.opacity = clamp(k); el.style.transform = `translate(${dx * (1 - eo(k))}px,${dy * (1 - eo(k))}px)`; };
const UP = '#5fc28d', DN = '#e2685c', GOLD = '#ffb52e', FLAME = '#ff6224', INK = '#e8edf5', TXT = '#c4cad5', MUT = '#8b95a8', LINE = '#1f2a3d', INFO = '#7c93f2', VIOLET = '#b48cf2';
const f2 = (v) => v.toFixed(2);
const money = (v, d = 0) => (v < 0 ? '−' : '') + '$' + Math.abs(v).toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
const pct = (v, d = 0) => (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v).toFixed(d) + '%';
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const noise = (x, seed) => { const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f); return lerp(hash(i + seed * 101), hash(i + 1 + seed * 101), u) * 2 - 1; };
// when a beat-relative moment happens: at(c, 2) = start of beat 2; at(c, [2, 1.5]) = 1.5 s after it; a number < 0 counts from the end of beat
const at = (c, a) => { if (a == null) return 0; if (typeof a === 'number') return c[a] ? c[a][0] : 0; const [i, off] = a; const b = c[i] || [0, 0]; return off === 'end' ? b[0] + b[1] : b[0] + off; };

// ---------- prices and candles ----------
function mkPath(wp, amp, seed) {
  return (u) => {
    u = clamp(u); let i = 0; while (i < wp.length - 2 && u > wp[i + 1][0]) i++;
    const [u0, p0] = wp[i], [u1, p1] = wp[i + 1]; const k = (u - u0) / (u1 - u0 || 1);
    const base = lerp(p0, p1, (1 - Math.cos(Math.PI * clamp(k))) / 2);
    return base + amp * Math.sin(Math.PI * clamp(k)) * (noise(u * 38, seed) * .7 + noise(u * 97, seed + 3) * .3);
  };
}
function formed(path, u, n = 240) {
  const o = path(0); let h = o, l = o; const m = Math.max(1, Math.round(n * clamp(u)));
  for (let i = 0; i <= m; i++) { const p = path(i / n); if (p > h) h = p; if (p < l) l = p; }
  return { o, h, l, c: path(clamp(u)) };
}
// a run of candles that passes through waypoints [[index, price], ...]
function genCandles({ n, wp, vol = 1, seed = 1, wick = .5 }) {
  const out = []; let prev = wp[0][1];
  for (let i = 0; i < n; i++) {
    let j = 0; while (j < wp.length - 2 && i > wp[j + 1][0]) j++;
    const [i0, p0] = wp[j], [i1, p1] = wp[j + 1]; const k = clamp((i + 1 - i0) / ((i1 - i0) || 1));
    const target = lerp(p0, p1, k) + vol * .55 * noise(i * .9, seed);
    const o = prev, c = target; const h = Math.max(o, c) + vol * wick * hash(i * 7.3 + seed), l = Math.min(o, c) - vol * wick * hash(i * 3.7 + seed * 2);
    out.push({ o, h, l, c, v: .4 + Math.abs(c - o) / vol * .5 + hash(i * 1.9 + seed) * .5 }); prev = c;
  }
  return out;
}
// candles from [o, h, l, c, volume] rows, or from a list of closes (each opens at the last close)
const K4 = (rows) => rows.map(([o, h, l, c, v]) => ({ o, h, l, c, v: v == null ? 1 : v }));
function fromCloses(closes, { open, wick = .1, seed = 1, vols } = {}) {
  let prev = open == null ? closes[0] : open;
  return closes.map((c, i) => { const o = prev; prev = c; return { o, c, h: Math.max(o, c) + wick * (.3 + hash(i * 7.1 + seed)), l: Math.min(o, c) - wick * (.3 + hash(i * 3.3 + seed * 2)), v: vols ? vols[i] : .5 + Math.abs(c - o) / wick * .3 + hash(i + seed) * .4 }; });
}
// the candle a slice [a, b] of a price path makes, as far as progress u has reached
function sliceCandle(path, a, b, u, n = 40) { if (u <= a) return null; const e = Math.min(u, b); const o = path(a); let h = o, l = o; for (let i = 0; i <= n; i++) { const p = path(lerp(a, e, i / n)); if (p > h) h = p; if (p < l) l = p; } return { o, h, l, c: path(e) }; }
function cndl(x, w, k, Y, o = {}) {
  const col = o.col || (k.c >= k.o ? UP : DN); const top = Y(Math.max(k.o, k.c)), bot = Y(Math.min(k.o, k.c));
  return `<g opacity="${o.op == null ? 1 : o.op}"${o.glow ? ' filter="url(#glow)"' : ''}><line x1="${x}" x2="${x}" y1="${Y(k.h)}" y2="${Y(k.l)}" stroke="${col}" stroke-width="${o.ww || Math.max(2, w * .1)}" stroke-linecap="round"/><rect x="${x - w / 2}" y="${top}" width="${w}" height="${Math.max(o.minh || 3, bot - top)}" rx="${Math.min(8, w * .12)}" fill="${col}"/></g>`;
}
const DEFS = `<defs><filter id="glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="8" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
  <linearGradient id="gUp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5fc28d" stop-opacity=".3"/><stop offset="1" stop-color="#5fc28d" stop-opacity=".04"/></linearGradient>
  <linearGradient id="gDn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e2685c" stop-opacity=".04"/><stop offset="1" stop-color="#e2685c" stop-opacity=".3"/></linearGradient>
  <linearGradient id="gGold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffb52e" stop-opacity=".28"/><stop offset="1" stop-color="#ffb52e" stop-opacity="0"/></linearGradient></defs>`;
const tag = (x, y, txt, col, o = {}) => { const fs = o.fs || 26; const w = o.w || (String(txt).length * fs * (o.mono ? .62 : .56) + 30); const al = o.al || 'l'; const x0 = al === 'r' ? x - w : (al === 'c' ? x - w / 2 : x);
  return `<g opacity="${o.op == null ? 1 : o.op}"><rect x="${x0}" y="${y - fs * .85}" width="${w}" height="${fs * 1.7}" rx="10" fill="${o.bg || '#161f31'}" stroke="${col}" stroke-opacity=".7"/><text x="${x0 + w / 2}" y="${y + fs * .34}" text-anchor="middle" font-family="${o.mono ? 'Mono' : 'Plex'}" font-size="${fs}" font-weight="600" fill="${o.fg || col}">${txt}</text></g>`; };
const arrow = (x1, y1, x2, y2, col, w = 5, k = 1) => { const x = lerp(x1, x2, k), y = lerp(y1, y2, k), a = Math.atan2(y - y1, x - x1), h = 16;
  return `<line x1="${x1}" y1="${y1}" x2="${x}" y2="${y}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/><path d="M${x - h * Math.cos(a - .5)} ${y - h * Math.sin(a - .5)} L${x} ${y} L${x - h * Math.cos(a + .5)} ${y - h * Math.sin(a + .5)}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`; };
// Black-Scholes helpers (no rates or dividends), for illustrating option values and Greeks
const NCDF = (x) => { const k = 1 / (1 + .2316419 * Math.abs(x)); const p = .3989423 * Math.exp(-x * x / 2) * k * (.3193815 + k * (-.3565638 + k * (1.781478 + k * (-1.821256 + k * 1.330274)))); return x > 0 ? 1 - p : p; };
const bsD1 = (S, K, T, v) => (Math.log(S / K) + v * v / 2 * T) / (v * Math.sqrt(T));
const BSC = (S, K, T, v) => { if (T <= 0) return Math.max(S - K, 0); const d1 = bsD1(S, K, T, v); return S * NCDF(d1) - K * NCDF(d1 - v * Math.sqrt(T)); };
const BSP = (S, K, T, v) => BSC(S, K, T, v) - S + K;
const bsDelta = (S, K, T, v, put) => (T <= 0 ? (put ? -(S < K) : +(S > K)) : NCDF(bsD1(S, K, T, v)) - (put ? 1 : 0));
const bsGamma = (S, K, T, v) => { const d1 = bsD1(S, K, T, v); return Math.exp(-d1 * d1 / 2) / Math.sqrt(2 * Math.PI) / (S * v * Math.sqrt(T)); };
const sma = (vals, n) => vals.map((v, i) => { const a = vals.slice(Math.max(0, i - n + 1), i + 1); return a.reduce((x, y) => x + y, 0) / a.length; });
const ema = (vals, n) => { const k = 2 / (n + 1); let e = vals[0]; return vals.map((v) => (e = v * k + e * (1 - k))); };

// ---------- icons (24-unit line drawings) ----------
const IC = {
  building: '<path d="M4 21V6l8-3 8 3v15M2 21h20M8 10h2M14 10h2M8 14h2M14 14h2M10 21v-3h4v3"/>',
  pie: '<path d="M12 3a9 9 0 1 0 9 9h-9z"/><path d="M15 3.5A9 9 0 0 1 20.5 9H15z"/>',
  bond: '<path d="M6 3h9l4 4v14H6z"/><path d="M15 3v4h4"/><path d="M9 16l6-6"/><circle cx="9.5" cy="10.5" r="1"/><circle cx="14.5" cy="15.5" r="1"/>',
  basket: '<path d="M3 9h18l-2 11H5z"/><path d="M8 9l4-6 4 6"/><path d="M9 13v4M12 13v4M15 13v4"/>',
  ladder: '<path d="M7 2v20M17 2v20M7 6h10M7 11h10M7 16h10"/>',
  shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
  warn: '<path d="M12 3l10 18H2z"/><path d="M12 10v5M12 18v.5"/>',
  check: '<circle cx="12" cy="12" r="9"/><path d="M7.5 12.5l3 3 6-6.5"/>',
  x: '<circle cx="12" cy="12" r="9"/><path d="M9 9l6 6M15 9l-6 6"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  coin: '<ellipse cx="12" cy="7" rx="7" ry="3"/><path d="M5 7v5c0 1.7 3.1 3 7 3s7-1.3 7-3V7M5 12v5c0 1.7 3.1 3 7 3s7-1.3 7-3v-5"/>',
  bank: '<path d="M3 9l9-5 9 5M5 9v9M9.5 9v9M14.5 9v9M19 9v9M3 21h18"/>',
  up: '<path d="M3 17l6-6 4 4 8-8"/><path d="M15 7h6v6"/>',
  down: '<path d="M3 7l6 6 4-4 8 8"/><path d="M15 17h6v-6"/>',
  scale: '<path d="M12 3v18M5 21h14M4 7h16"/><path d="M4 7l-2.5 6a3 3 0 0 0 5 0zM20 7l-2.5 6a3 3 0 0 0 5 0z"/>',
  lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  phone: '<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/>',
  percent: '<path d="M19 5L5 19"/><circle cx="7" cy="7" r="2.5"/><circle cx="17" cy="17" r="2.5"/>',
  cal: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  house: '<path d="M3 11l9-7 9 7"/><path d="M5 10v11h14V10"/><path d="M10 21v-6h4v6"/>',
  fire: '<path d="M12 22c4 0 7-2.7 7-7 0-4-3-6-4-9-1 2-2 3-3 3 0-2-1-4-3-6 0 4-4 7-4 12 0 4.3 3 7 7 7z"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
  heart: '<path d="M12 20s-8-4.5-8-10a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.5-8 10-8 10z"/>',
  receipt: '<path d="M6 2h12v20l-3-2-3 2-3-2-3 2z"/><path d="M9 7h6M9 11h6M9 15h4"/>',
  card: '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20M6 15h4"/>',
  robot: '<rect x="4" y="8" width="16" height="12" rx="3"/><path d="M12 4v4M9 13v1M15 13v1M9 17h6"/><circle cx="12" cy="3" r="1"/>',
  drop: '<path d="M12 3s7 7.5 7 12a7 7 0 0 1-14 0c0-4.5 7-12 7-12z"/>',
  gem: '<path d="M6 3h12l4 6-10 12L2 9z"/><path d="M2 9h20M9 3l3 18 3-18"/>',
  bolt: '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  book: '<path d="M4 4h6a2 2 0 0 1 2 2v14a2 2 0 0 0-2-2H4zM20 4h-6a2 2 0 0 0-2 2v14a2 2 0 0 1 2-2h6z"/>',
  eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  sliders: '<path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/>',
  cash: '<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="3"/><path d="M6 9v.5M18 14.5v.5"/>',
  candle: '<path d="M8 3v4M8 15v6M16 2v6M16 17v5"/><rect x="5.5" y="7" width="5" height="8" rx="1"/><rect x="13.5" y="8" width="5" height="9" rx="1"/>',
  hourglass: '<path d="M6 2h12M6 22h12M7 2c0 6 10 6 10 10S7 16 7 22M17 2c0 6-10 6-10 10s10 4 10 10"/>',
  rocket: '<path d="M12 2c4 3 6 7 5 12l-5 4-5-4c-1-5 1-9 5-12z"/><circle cx="12" cy="9" r="2"/><path d="M7 14l-3 3 3 1M17 14l3 3-3 1"/>',
  plug: '<path d="M9 2v6M15 2v6M6 8h12v4a6 6 0 0 1-12 0zM12 18v4"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="M21 21l-5-5"/>',
  layers: '<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',
  flag: '<path d="M5 21V4M5 4h12l-2 4 2 4H5"/>',
  oil: '<path d="M7 3h10l-1 3H8zM6 6h12v15H6z"/><path d="M12 10s2.5 2.7 2.5 4.5a2.5 2.5 0 0 1-5 0C9.5 12.7 12 10 12 10z"/>',
  btc: '<circle cx="12" cy="12" r="9"/><path d="M9.5 7.5h4a2 2 0 0 1 0 4h-4zM9.5 11.5h4.5a2 2 0 0 1 0 4H9.5zM9.5 7.5v8M11 6v1.5M13 6v1.5M11 15.5V17M13 15.5V17"/>',
};
const icon = (name, col = GOLD, size = 64, sw = 1.7) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${col}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">${IC[name] || IC.check}</svg>`;

// ---------- background market (scrolls behind every scene) ----------
const BG = []; { let p = 100; for (let i = 0; i < 1400; i++) { const o = p; const d = (hash(i * 3.1) - .48) * 2.2; const c = o + d; BG.push({ o, h: Math.max(o, c) + hash(i * 7.7) * 1.3, l: Math.min(o, c) - hash(i * 5.3) * 1.3, c }); p = c + (100 - c) * .02; } }
function drawBg(gt, op) {
  const sp = 26, x0 = -gt * 22; let s = ''; const Y = (v) => 560 - (v - 100) * 26;
  for (let i = 0; i < BG.length; i++) { const x = x0 + i * sp; if (x < -30) continue; if (x > 1950) break; s += cndl(x, 14, BG[i], Y); }
  $('bgc').innerHTML = s; $('bgc').style.opacity = op;
}

// ================= scene templates =================
// Every template gets its options and returns draw(t, c, el); el has a full-stage <svg class="sv"> and <div class="ht">.
const T = {};
const svgOf = (el) => el.querySelector('.sv'), htOf = (el) => el.querySelector('.ht');
const kickHtml = (k) => k ? `<div class="abs kick" style="left:150px;top:170px">${k}</div>` : '';
const once = (el, html) => { const h = htOf(el); if (!h.dataset.ok) { h.innerHTML = html; h.dataset.ok = 1; } return h; };

// title: big title over a live chart
T.title = (o) => {
  const IN = []; { let p = 50; for (let i = 0; i < 160; i++) { const op = p; const c = op + (hash(i * 9.1 + (o.seed || 4)) - .45) * 1.6; IN.push({ o: op, h: Math.max(op, c) + hash(i * 2.3) * .9, l: Math.min(op, c) - hash(i * 4.9) * .9, c }); p = c; } }
  return (t, c, el) => {
    once(el, `<div class="abs" style="left:150px;top:290px;max-width:1150px"><div class="kick tk">${o.kick || 'A FiredBunny lesson'}</div>
      <div class="big tt" style="font-size:${o.size || 200}px;margin-top:18px;white-space:nowrap"></div><div class="ts" style="font:500 44px/1.3 Plex;color:var(--text);margin-top:14px">${o.sub || ''}</div></div>`);
    const sp = 40, w = 24, n = Math.floor(t * 3.2), frac = t * 3.2 - n; let s = DEFS; const base = 1820 - n * sp;
    const yc = IN.slice(0, n + 1).reduce((a, k) => a + k.c, 0) / (n + 1); const Yc = (v) => 760 - (v - yc) * 40;
    for (let i = Math.max(0, n - 40); i <= n && i < IN.length; i++) { let k = IN[i]; if (i === n) k = formed(mkPath([[0, k.o], [.4, k.l], [.7, k.h], [1, k.c]], .25, i), frac); s += cndl(base + i * sp - frac * sp + sp, w, k, Yc, { op: lerp(.15, .9, (i - (n - 40)) / 40) }); }
    (o.bubbles || []).forEach(([b, d, txt, col], j) => { const k = pr(t, at(c, [b, d]), .4) * (1 - pr(t, at(c, [b, d + 2.4]), .4)); const i = n - 4 - j * 11; if (i < 0 || k <= 0) return; const x = base + i * sp - frac * sp + sp, y = Yc(IN[i].h) - 40;
      s += `<g opacity="${k}" transform="translate(0,${8 * (1 - eo(k))})">${tag(x, y - 30, txt, col, { al: 'c', fs: 24 })}</g>`; });
    svgOf(el).innerHTML = s; svgOf(el).style.opacity = pr(t, 0, 1) * (o.chart === false ? 0 : 1);
    const h = htOf(el); show(h.querySelector('.tk'), pr(t, .2, .6), 14);
    const words = o.title; const full = words.join(''), m = Math.floor(pr(t, .4, 1.0) * full.length); let idx = 0;
    h.querySelector('.tt').innerHTML = words.map((wd, wi) => wd.split('').map((ch) => { const i = idx++; return `<span style="display:inline-block;opacity:${i < m ? 1 : 0};transform:translateY(${i < m ? 0 : 30}px);color:${wi % 2 ? GOLD : INK}">${ch === ' ' ? '&nbsp;' : ch}</span>`; }).join('')).join('');
    show(h.querySelector('.ts'), pr(t, 1.5, .7), 20);
  };
};

// cards: a row (or two) of cards, each appearing on its beat
T.cards = (o) => (t, c, el) => {
  const n = o.cards.length, per = o.perRow || (n <= 4 ? n : Math.ceil(n / 2)), W = Math.floor((1620 - (per - 1) * 30) / per), tall = n > 4 ? 300 : (o.height || 470);
  const h = once(el, `${kickHtml(o.kick)}${o.head ? `<div class="abs big hd" style="left:150px;top:${o.kick ? 210 : 190}px;font-size:${o.headSize || 100}px">${o.head}</div>` : ''}
    <div class="abs" style="left:150px;top:${o.top || (o.head ? 350 : 240)}px;display:flex;flex-wrap:wrap;gap:26px 30px;width:1650px">${o.cards.map((cd, i) => `<div class="card cd" style="width:${W}px;min-height:${tall}px;padding:${n > 4 ? '26px 30px' : '36px 38px'}">
      <div>${icon(cd.icon || 'check', cd.col || GOLD, n > 4 ? 52 : 72)}</div><div style="font:700 ${n > 4 ? 34 : 40}px/1.15 Plex;margin:${n > 4 ? 14 : 24}px 0 10px">${cd.h}</div>
      <div style="font:400 ${n > 4 ? 25 : 28}px/1.45 Plex;color:var(--text)">${cd.p || ''}</div>${cd.foot ? `<div style="font:600 26px/1.3 Plex;color:${cd.col || GOLD};margin-top:16px">${cd.foot}</div>` : ''}</div>`).join('')}</div>`);
  if (o.head) show(h.querySelector('.hd'), pr(t, .15, .6), 24);
  h.querySelectorAll('.cd').forEach((d, i) => { const cd = o.cards[i]; const k = pr(t, at(c, cd.at == null ? i : cd.at) - .15, .55); d.style.opacity = k; d.style.transform = `translateY(${50 * (1 - eo(k))}px) scale(${lerp(.96, 1, eo(k))})`;
    const hl = o.highlight !== false && k > 0 && cd.at != null ? (t < at(c, [typeof cd.at === 'number' ? cd.at : cd.at[0], 'end']) + .4) : false; d.style.borderColor = hl ? (cd.col || GOLD) : ''; });
};

// bars: animated vertical bars with counters
T.bars = (o) => (t, c, el) => {
  const notes = o.notes || (o.note ? [{ ...o.note, top: o.noteTop }] : []);
  once(el, kickHtml(o.kick) + notes.map((nt) => `<div class="abs nt" style="left:150px;top:${nt.top || 830}px;font:500 30px/1.4 Plex;color:var(--text)">${nt.html}</div>`).join(''));
  const items = o.items, n = items.length, X0 = 160, X1 = 1600, bw = Math.min(220, (X1 - X0) / n * .55), base = 560, top = 120, mx = o.max || Math.max(...items.map((d) => d.v));
  const H = (v) => (v / mx) * (base - top); let s = DEFS + `<line x1="${X0 - 40}" x2="${X1 + 40}" y1="${base + 200}" y2="${base + 200}" stroke="${LINE}" stroke-width="3"/>`;
  items.forEach((d, i) => { const x = X0 + (i + .5) * (X1 - X0) / n; const k = eio(pr(t, at(c, d.at == null ? 0 : d.at) + (d.delay || 0), d.dur || 1.4)); const v = (d.from || 0) + (d.v - (d.from || 0)) * k; const hh = H(v);
    s += `<rect x="${x - bw / 2}" y="${base + 200 - hh}" width="${bw}" height="${Math.max(0, hh)}" rx="12" fill="${d.col || GOLD}" opacity="${k > 0 ? 1 : 0}"/>`;
    s += `<text x="${x}" y="${base + 200 - hh - 22}" text-anchor="middle" font-family="Mono" font-size="${o.vfs || 40}" font-weight="600" fill="${INK}" opacity="${pr(t, at(c, d.at == null ? 0 : d.at) + (d.delay || 0), .3)}">${(d.fmt || o.fmt || money)(v)}</text>`;
    s += `<text x="${x}" y="${base + 250}" text-anchor="middle" font-size="28" font-weight="600" fill="${d.lc || TXT}" opacity="${pr(t, at(c, d.at == null ? 0 : d.at), .4)}">${d.label}</text>`;
    if (d.sub) s += `<text x="${x}" y="${base + 288}" text-anchor="middle" font-size="24" fill="${MUT}" opacity="${pr(t, at(c, d.at == null ? 0 : d.at), .4)}">${d.sub}</text>`; });
  svgOf(el).innerHTML = `<g transform="translate(0,${-40})">${s}</g>`;
  htOf(el).querySelectorAll('.nt').forEach((d, i) => show(d, pr(t, at(c, notes[i].at), .6) * (notes[i].until != null ? 1 - pr(t, at(c, notes[i].until), .4) : 1), 16));
};

// line: a chart of one or more functions, drawn as the narration reaches them
T.line = (o) => (t, c, el) => {
  once(el, kickHtml(o.kick) + (o.note ? `<div class="abs" style="right:150px;top:166px;font:500 20px/1 Plex;color:var(--muted)">${o.note}</div>` : '') + (o.msg ? `<div class="abs big mg" style="left:${o.msg.x || 330}px;top:${o.msg.y || 290}px;font-size:${o.msg.size || 80}px;white-space:nowrap">${o.msg.html}</div>` : ''));
  const [x0, x1] = o.x, [y0, y1] = o.y, L = 220, R = 1700, B = 720, Tp = 270;
  const X = (v) => L + (v - x0) / (x1 - x0) * (R - L), Y = (v) => B - (v - y0) / (y1 - y0) * (B - Tp);
  let s = DEFS; const ka = pr(t, .1, .6);
  s += `<g opacity="${ka}"><line x1="${L}" y1="${B}" x2="${R}" y2="${B}" stroke="#2a3550" stroke-width="3"/><line x1="${L}" y1="${B}" x2="${L}" y2="${Tp}" stroke="#2a3550" stroke-width="3"/>`;
  (o.xt || []).forEach((v) => { s += `<text x="${X(v)}" y="${B + 40}" text-anchor="middle" font-family="Mono" font-size="24" fill="${MUT}">${(o.xfmt || String)(v)}</text>`; });
  (o.yt || []).forEach((v) => { s += `<line x1="${L}" x2="${R}" y1="${Y(v)}" y2="${Y(v)}" stroke="#1a2336" stroke-width="2"/><text x="${L - 16}" y="${Y(v) + 8}" text-anchor="end" font-family="Mono" font-size="24" fill="${MUT}">${(o.yfmt || String)(v)}</text>`; });
  if (o.xl) s += `<text x="${R}" y="${B + 80}" text-anchor="end" font-size="24" fill="${MUT}" font-weight="600" letter-spacing="2">${o.xl}</text>`;
  if (o.yl) s += `<text x="${L + 14}" y="${Tp - 18}" font-size="24" fill="${MUT}" font-weight="600" letter-spacing="2">${o.yl}</text>`;
  s += '</g>';
  o.series.forEach((sr, si) => { const k = eio(pr(t, at(c, sr.at == null ? 0 : sr.at), sr.dur || 2.2)); if (k <= 0) return; const [sa, sb] = sr.x || [x0, x1]; const xe = lerp(sa, sb, k); const pts = [];
    for (let i = 0; i <= 200; i++) { const xv = lerp(sa, xe, i / 200); const yv = clamp(sr.f(xv), y0 - (y1 - y0) * .02, y1 + (y1 - y0) * .05); pts.push([X(xv), Y(yv)]); }
    const d = 'M' + pts.map((p) => p.map((v) => v.toFixed(1)).join(' ')).join(' L');
    if (sr.fill) s += `<path d="${d} L${pts[pts.length - 1][0]} ${B} L${X(sa)} ${B} Z" fill="url(#${sr.fill})"/>`;
    s += `<path d="${d}" fill="none" stroke="${sr.col || GOLD}" stroke-width="${sr.w || 6}" stroke-linecap="round" ${sr.dash ? 'stroke-dasharray="12 10"' : ''}/>`;
    const lp = pts[pts.length - 1]; if (sr.label) s += tag(lp[0] + 18, lp[1] + (sr.ly || 0), sr.label(xe, sr.f(xe)), sr.col || GOLD, { fs: 24, mono: true, op: k < 1 ? 1 : 1 });
  });
  (o.marks || []).forEach((m) => { const k = pr(t, at(c, m.at), .4); if (k <= 0) return; const sr = o.series[m.s || 0]; const xv = m.x, yv = m.y != null ? m.y : sr.f(xv);
    s += `<g opacity="${k}"><line x1="${X(xv)}" x2="${X(xv)}" y1="${B}" y2="${Y(yv)}" stroke="${m.col || GOLD}" stroke-opacity=".4" stroke-width="2" stroke-dasharray="6 8"/><circle cx="${X(xv)}" cy="${Y(yv)}" r="${lerp(4, 12, back(k))}" fill="#0b0f19" stroke="${m.col || GOLD}" stroke-width="5"/>
      ${tag(X(xv) + (m.dx || 0), Y(yv) + (m.dy == null ? -46 : m.dy), m.label, m.col || GOLD, { al: m.al || 'c', fs: 26, mono: true })}</g>`; });
  svgOf(el).innerHTML = s; if (o.msg) show(htOf(el).querySelector('.mg'), pr(t, at(c, o.msg.at), .7), 20);
};

// formula: a card that writes a formula, then worked lines
T.formula = (o) => (t, c, el) => {
  const h = once(el, `${kickHtml(o.kick)}<div class="abs card fc" style="left:${o.left || 150}px;top:${o.top || 250}px;width:${o.width || 1620}px;padding:46px 56px">
    ${o.label ? `<div style="font:600 22px/1 Plex;letter-spacing:.14em;color:var(--muted);text-transform:uppercase;margin-bottom:26px">${o.label}</div>` : ''}
    <div class="ff" style="font:400 ${o.fsize || 110}px/1 Bebas;letter-spacing:.02em;color:var(--ink)">${o.formula}</div>
    ${(o.lines || []).map((ln) => `<div class="fl" style="font:500 ${o.lsize || 40}px/1.55 Mono;color:var(--text);margin-top:10px;white-space:nowrap">${ln.html}</div>`).join('')}
    ${o.big ? `<div class="fb big" style="font-size:${o.bsize || 120}px;color:${o.big.col || UP};margin-top:24px;transform-origin:left center">${o.big.html}</div>` : ''}</div>`);
  show(h.querySelector('.fc'), pr(t, at(c, o.at || 0) - .3, .6), 0, 40);
  const ff = h.querySelector('.ff'); const kf = pr(t, at(c, o.at || 0) + .2, 1.2); ff.style.clipPath = `inset(0 ${100 - 100 * eo(kf)}% 0 0)`;
  h.querySelectorAll('.fl').forEach((d, i) => show(d, pr(t, at(c, o.lines[i].at), .5), 14));
  if (o.big) { const kb = pr(t, at(c, o.big.at), .5); const b = h.querySelector('.fb'); b.style.opacity = kb; b.style.transform = `scale(${lerp(.85, 1, back(kb))})`; }
};

// chart: a candlestick chart replayed with levels, EMAs, VWAP, volume, markers and a trade
T.chart = (o) => {
  const K = o.candles || genCandles(o.gen);
  const closes = K.map((k) => k.c);
  const EM = (o.ema || []).map((e) => e.vals || (e.sma ? sma : ema)(closes, e.n));
  let VW = null; if (o.vwap) { let pv = 0, vv = 0; VW = K.map((k) => { const tp = (k.h + k.l + k.c) / 3; pv += tp * k.v; vv += k.v; return pv / vv; }); }
  const lo = Math.min(...K.map((k) => k.l)), hi = Math.max(...K.map((k) => k.h)); const yr = o.yr || [lo - (hi - lo) * .08, hi + (hi - lo) * .08];
  return (t, c, el) => {
    once(el, kickHtml(o.kick) + (o.note ? `<div class="abs" style="right:150px;top:166px;font:500 20px/1 Plex;color:var(--muted)">${o.note}</div>` : ''));
    const L = 120, R = o.right || 1560, B = (o.volume || o.pane) ? 660 : 760, Tp = 230, n = K.length, sp = (R - L) / n, w = Math.min(o.cw || 34, sp * .62);
    const X = (i) => L + (i + .5) * sp, Y = (v) => B - (v - yr[0]) / (yr[1] - yr[0]) * (B - Tp);
    let s = DEFS;
    const step = o.ystep || niceStep((yr[1] - yr[0]) / 6);
    for (let p = Math.ceil(yr[0] / step) * step; p <= yr[1]; p += step) s += `<line x1="${L - 20}" x2="${R + 10}" y1="${Y(p)}" y2="${Y(p)}" stroke="#151d2e" stroke-width="2"/><text x="${o.axisX || 1660}" y="${Y(p) + 8}" text-anchor="end" font-family="Mono" font-size="22" fill="${MUT}">${(o.yfmt || ((v) => v.toFixed(step < 1 ? 2 : 0)))(p)}</text>`;
    // how many candles are on screen
    const rv = o.reveal ? (o.reveal.steps ? o.reveal.steps.reduce((v, st) => lerp(v, st.to == null ? n : st.to, eio(pr(t, at(c, st.at), st.dur || 3))), o.reveal.from || 0) : lerp(o.reveal.from || 0, n, eio(pr(t, at(c, o.reveal.at || 0), o.reveal.dur || 3)))) : n;
    (o.zones || []).forEach((z) => { const k = pr(t, at(c, z.at), .6); if (k <= 0) return; s += `<rect x="${L - 20}" y="${Y(Math.max(z.p0, z.p1))}" width="${(R - L + 30) * eo(k)}" height="${Math.abs(Y(z.p0) - Y(z.p1))}" fill="${z.col || GOLD}" fill-opacity="${z.op || .12}"/>${z.label ? tag(L, Y(Math.max(z.p0, z.p1)) + 24, z.label, z.col || GOLD, { fs: 22, op: k }) : ''}`; });
    (o.levels || []).forEach((lv) => { const k = pr(t, at(c, lv.at), .8); if (k <= 0) return; const x2 = lerp(L - 20, R + 10, eo(k));
      s += `<line x1="${L - 20}" x2="${x2}" y1="${Y(lv.p)}" y2="${Y(lv.p)}" stroke="${lv.col || GOLD}" stroke-width="3" ${lv.solid ? '' : 'stroke-dasharray="14 10"'}/>`;
      if (lv.label) s += tag(lv.lx != null ? lv.lx : L, Y(lv.p) + (lv.below ? 34 : -30), lv.label, lv.col || GOLD, { fs: 22, op: pr(t, at(c, lv.at) + .4, .4), al: lv.al || 'l' }); });
    if (o.volume) { const vk = pr(t, at(c, o.volume.at || 0), .6); const vm = Math.max(...K.map((k) => k.v)); for (let i = 0; i < Math.floor(rv); i++) { const k = K[i]; const hh = (k.v / vm) * 110; s += `<rect x="${X(i) - w / 2}" y="${B + 140 - hh}" width="${w}" height="${hh}" fill="${k.c >= k.o ? UP : DN}" opacity="${.45 * vk}" rx="3"/>`; }
      s += `<text x="${L - 20}" y="${B + 30}" font-size="20" fill="${MUT}" font-weight="600" letter-spacing="2" opacity="${vk}">VOLUME</text>`; }
    for (let i = 0; i < n; i++) { const k = clamp(rv - i); if (k <= 0) break; const live = o.live && i === o.live.i;
      let kk = K[i]; if (live) { const u = pr(t, at(c, o.live.at), o.live.dur || 3); if (u <= 0) continue; kk = formed(mkPath(o.live.path || [[0, kk.o], [.35, kk.l], [.7, kk.h], [1, kk.c]], (yr[1] - yr[0]) * .004, i), u); }
      const dim = (o.dim && t > at(c, o.dim.at) && !(o.dim.keep || []).includes(i)) ? .3 : 1;
      s += cndl(X(i), w, kk, Y, { op: (live ? 1 : k) * dim * (o.cop || .92), ww: Math.max(2, w * .12), glow: (o.glow || []).some((g) => g.i === i && t > at(c, g.at)) }); }
    const line = (vals, col, k, wd = 4, dash) => { const m = Math.max(2, Math.floor(Math.min(rv, n) * k)); const pts = vals.slice(0, m).map((v, i) => `${X(i).toFixed(1)},${Y(v).toFixed(1)}`).join(' '); return `<polyline points="${pts}" fill="none" stroke="${col}" stroke-width="${wd}" stroke-linejoin="round" ${dash ? 'stroke-dasharray="10 8"' : ''} opacity=".95"/>`; };
    (o.ema || []).forEach((e, j) => { const k = eio(pr(t, at(c, e.at), e.dur || 1.8)); if (k <= 0) return; s += line(EM[j], e.col, k, 4); if (e.label && k >= 1) { const i = Math.min(Math.floor(rv), n) - 1; s += tag(X(i) + 22, Y(EM[j][i]) + (e.dy || 0), e.label, e.col, { fs: 21 }); } });
    if (VW) { const k = eio(pr(t, at(c, o.vwap.at), o.vwap.dur || 1.8)); if (k > 0) { s += line(VW, o.vwap.col || VIOLET, k, 4, true); if (k >= 1) { const i = Math.min(Math.floor(rv), n) - 1; const li = o.vwap.li != null ? Math.min(o.vwap.li, i) : i; s += tag(o.vwap.li != null ? X(li) : X(i) + 22, Y(VW[li]) + (o.vwap.dy || 0), 'VWAP', o.vwap.col || VIOLET, { fs: 21, al: o.vwap.li != null ? 'c' : undefined }); } } }
    (o.marks || []).forEach((m) => { const k = pr(t, at(c, m.at), .45) * (m.until != null ? 1 - pr(t, at(c, m.until), .4) : 1); if (k <= 0) return; const kk = K[m.i]; const above = m.pos !== 'below'; const y = above ? Y(kk.h) - 26 : Y(kk.l) + 26;
      s += `<g opacity="${k}">${m.ring ? `<circle cx="${X(m.i)}" cy="${Y((kk.h + kk.l) / 2)}" r="${lerp(20, m.ring, back(k))}" fill="none" stroke="${m.col || GOLD}" stroke-width="4"/>` : ''}
        <path d="M${X(m.i) - 9} ${above ? y - 12 : y + 12} L${X(m.i)} ${y} L${X(m.i) + 9} ${above ? y - 12 : y + 12}" fill="${m.col || GOLD}"/>${tag(X(m.i) + (m.dx || 0), above ? y - 42 : y + 42, m.label, m.col || GOLD, { al: m.al || 'c', fs: 22 })}</g>`; });
    if (o.trade) { const tr = o.trade, k = eo(pr(t, at(c, tr.at), 1)); if (k > 0) { const bx = X(tr.i) + w, bw = (o.tradeW || 300) * k;
      s += `<rect x="${bx}" y="${Y(tr.target)}" width="${bw}" height="${Y(tr.entry) - Y(tr.target)}" fill="${UP}" fill-opacity=".15" stroke="${UP}" stroke-opacity=".6"/><rect x="${bx}" y="${Y(tr.entry)}" width="${bw}" height="${Y(tr.stop) - Y(tr.entry)}" fill="${DN}" fill-opacity=".15" stroke="${DN}" stroke-opacity=".6"/><line x1="${bx}" x2="${bx + bw}" y1="${Y(tr.entry)}" y2="${Y(tr.entry)}" stroke="${GOLD}" stroke-width="4"/>`;
      const lx = bx + (o.tradeW || 300) + 16; const d = tr.fmt || f2;
      s += tag(lx, Y(tr.entry), (tr.entryLabel || 'BUY ') + d(tr.entry), GOLD, { fs: 22, mono: true, op: pr(t, at(c, tr.at) + .5, .4) }) + tag(lx, Y(tr.stop), 'STOP ' + d(tr.stop), DN, { fs: 22, mono: true, op: pr(t, at(c, tr.stopAt || tr.at) + .8, .4) }) + tag(lx, Y(tr.target), (tr.targetLabel || 'TARGET ') + d(tr.target), UP, { fs: 22, mono: true, op: pr(t, at(c, tr.targetAt || tr.at) + 1.1, .4) }); } }
    if (o.extra) s += o.extra(t, c, { X, Y, K, sp, w, L, R, B, Tp, rv });
    svgOf(el).innerHTML = s;
  };
};
function niceStep(x) { const p = Math.pow(10, Math.floor(Math.log10(x))); const m = x / p; return (m < 1.5 ? 1 : m < 3 ? 2 : m < 7 ? 5 : 10) * p; }

// timeline: steps along a line
T.timeline = (o) => (t, c, el) => {
  const n = o.steps.length, gap = 1620 / n;
  const h = once(el, `${kickHtml(o.kick)}${o.head ? `<div class="abs big hd" style="left:150px;top:200px;font-size:96px">${o.head}</div>` : ''}<div class="abs" style="left:150px;top:${o.head ? 470 : 400}px;width:1620px;display:flex">${o.steps.map((st, i) => `<div class="st" style="width:${gap}px;padding-right:30px"><div style="font:400 64px/1 Bebas;color:${st.col || GOLD}">${st.n || String(i + 1).padStart(2, '0')}</div><div style="font:700 ${n > 4 ? 32 : 38}px/1.2 Plex;margin-top:14px">${st.h}</div><div style="font:400 ${n > 4 ? 24 : 27}px/1.45 Plex;color:var(--text);margin-top:10px">${st.p || ''}</div></div>`).join('')}</div>`);
  if (o.head) show(h.querySelector('.hd'), pr(t, .1, .6), 24);
  const y = o.head ? 440 : 370; let s = `<line x1="150" x2="1770" y1="${y}" y2="${y}" stroke="#1f2a3d" stroke-width="4"/>`; let reach = 0;
  h.querySelectorAll('.st').forEach((d, i) => { const k = pr(t, at(c, o.steps[i].at == null ? i : o.steps[i].at) - .1, .55); show(d, k, 26); if (k > 0) reach = Math.max(reach, i + eo(k)); s += `<circle cx="${150 + i * gap + 12}" cy="${y}" r="${12 * eo(k)}" fill="${o.steps[i].col || GOLD}"/>`; });
  s = `<line x1="150" x2="${150 + Math.min(1620, (reach - 1) * gap + 12)}" y1="${y}" y2="${y}" stroke="${GOLD}" stroke-width="4" opacity="${reach > 1 ? 1 : 0}"/>` + s;
  svgOf(el).innerHTML = s;
};

// versus: two columns compared point by point
T.versus = (o) => (t, c, el) => {
  const col = (side, x) => `<div class="abs card vs-${side}" style="left:${x}px;top:${o.top || 250}px;width:790px;padding:38px 44px;min-height:${o.height || 520}px">
    <div style="display:flex;align-items:center;gap:18px">${icon(o[side].icon || 'check', o[side].col, 56)}<div style="font:700 44px/1.1 Plex;color:${o[side].col}">${o[side].h}</div></div>
    ${o[side].sub ? `<div style="font:500 26px/1.4 Plex;color:var(--muted);margin-top:8px">${o[side].sub}</div>` : ''}
    <div style="margin-top:22px">${o[side].items.map((it) => `<div class="vi" style="display:flex;gap:14px;font:400 30px/1.4 Plex;color:var(--text);margin:14px 0"><span style="color:${o[side].col}">•</span><span>${it.t || it}</span></div>`).join('')}</div></div>`;
  const h = once(el, kickHtml(o.kick) + col('left', 150) + col('right', 980));
  ['left', 'right'].forEach((side) => { const sd = o[side]; show(h.querySelector('.vs-' + side), pr(t, at(c, sd.at) - .2, .55), 40); h.querySelectorAll(`.vs-${side} .vi`).forEach((d, i) => { const it = sd.items[i]; const own = typeof it === 'object' && it.at != null; show(d, pr(t, at(c, own ? it.at : sd.at) + (own ? 0 : .4 + i * .5), .4), 10); }); });
};

// donut: parts of a whole
T.donut = (o) => (t, c, el) => {
  const h = once(el, kickHtml(o.kick) + `<div class="abs" style="left:950px;top:${o.top || 300}px;width:820px">${o.parts.map((p) => `<div class="dl" style="display:flex;align-items:center;gap:22px;margin:0 0 26px"><span style="width:26px;height:26px;border-radius:7px;background:${p.col};flex:0 0 auto"></span><div><div style="font:700 36px/1.2 Plex">${p.label} <span class="mono" style="color:${p.col};font-size:32px">${p.show || (p.v + '%')}</span></div>${p.p ? `<div style="font:400 26px/1.4 Plex;color:var(--text)">${p.p}</div>` : ''}</div></div>`).join('')}</div>`);
  const tot = o.parts.reduce((a, p) => a + p.v, 0); let a0 = -Math.PI / 2; const cx = 520, cy = o.cy || 560, R = 250, r = 150; let s = '';
  o.parts.forEach((p, i) => { const k = eio(pr(t, at(c, p.at == null ? 0 : p.at), 1.1)); const a1 = a0 + (p.v / tot) * 2 * Math.PI * k; if (k > 0) { const lg = a1 - a0 > Math.PI ? 1 : 0; const P = (rr, a) => `${cx + rr * Math.cos(a)} ${cy + rr * Math.sin(a)}`;
      s += `<path d="M${P(R, a0)} A${R} ${R} 0 ${lg} 1 ${P(R, a1)} L${P(r, a1)} A${r} ${r} 0 ${lg} 0 ${P(r, a0)} Z" fill="${p.col}" stroke="#0b0f19" stroke-width="4"/>`; }
    a0 += (p.v / tot) * 2 * Math.PI; show(h.querySelectorAll('.dl')[i], pr(t, at(c, p.at == null ? 0 : p.at), .5), 0, 30); });
  if (o.center) s += `<text x="${cx}" y="${cy + 14}" text-anchor="middle" font-family="Bebas" font-size="64" fill="${INK}" opacity="${pr(t, .6, .6)}">${o.center}</text>`;
  svgOf(el).innerHTML = s;
};

// payoff: profit or loss at expiration for a simple option position
T.payoff = (o) => (t, c, el) => {
  once(el, kickHtml(o.kick) + (o.note ? `<div class="abs" style="right:150px;top:166px;font:500 20px/1 Plex;color:var(--muted)">${o.note}</div>` : ''));
  const [x0, x1] = o.x, [y0, y1] = o.y, L = 220, R = 1640, B = 720, Tp = 240; const X = (v) => L + (v - x0) / (x1 - x0) * (R - L), Y = (v) => B - (v - y0) / (y1 - y0) * (B - Tp);
  const f = o.f; let s = DEFS + `<g opacity="${pr(t, .1, .5)}"><line x1="${L}" x2="${R}" y1="${Y(0)}" y2="${Y(0)}" stroke="#3a4766" stroke-width="3"/><text x="${L - 16}" y="${Y(0) + 8}" text-anchor="end" font-family="Mono" font-size="24" fill="${MUT}">$0</text>`;
  (o.xt || []).forEach((v) => { s += `<text x="${X(v)}" y="${B + 44}" text-anchor="middle" font-family="Mono" font-size="24" fill="${MUT}">$${v}</text>`; });
  (o.yt || []).forEach((v) => { if (v) s += `<text x="${L - 16}" y="${Y(v) + 8}" text-anchor="end" font-family="Mono" font-size="24" fill="${MUT}">${money(v)}</text><line x1="${L}" x2="${R}" y1="${Y(v)}" y2="${Y(v)}" stroke="#151d2e" stroke-width="2"/>`; });
  s += `<text x="${R}" y="${B + 86}" text-anchor="end" font-size="24" fill="${MUT}" font-weight="600" letter-spacing="2">STOCK PRICE AT EXPIRATION →</text><text x="${L + 10}" y="${Tp - 20}" font-size="24" fill="${MUT}" font-weight="600" letter-spacing="2">PROFIT / LOSS</text></g>`;
  const k = eio(pr(t, at(c, o.at || 0), 2.4)); if (k > 0) { const xe = lerp(x0, x1, k); const pts = []; for (let i = 0; i <= 300; i++) { const xv = lerp(x0, xe, i / 300); pts.push([X(xv), Y(clamp(f(xv), y0, y1))]); }
    const d = 'M' + pts.map((p) => p.map((v) => v.toFixed(1)).join(' ')).join(' L');
    s += `<clipPath id="cpU"><rect x="0" y="0" width="1920" height="${Y(0)}"/></clipPath><clipPath id="cpD"><rect x="0" y="${Y(0)}" width="1920" height="1080"/></clipPath>`;
    s += `<path d="${d} L${pts[pts.length - 1][0]} ${Y(0)} L${X(x0)} ${Y(0)} Z" fill="${UP}" fill-opacity=".18" clip-path="url(#cpU)"/><path d="${d} L${pts[pts.length - 1][0]} ${Y(0)} L${X(x0)} ${Y(0)} Z" fill="${DN}" fill-opacity=".18" clip-path="url(#cpD)"/>`;
    s += `<path d="${d}" fill="none" stroke="${GOLD}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`; }
  if (o.today) { const kt = eio(pr(t, at(c, o.today.at), 2)); if (kt > 0) { const xe = lerp(x0, x1, kt); const pts = []; for (let i = 0; i <= 200; i++) { const xv = lerp(x0, xe, i / 200); pts.push([X(xv), Y(clamp(o.today.f(xv), y0, y1))]); }
    s += `<path d="M${pts.map((p) => p.map((v) => v.toFixed(1)).join(' ')).join(' L')}" fill="none" stroke="${o.today.col || INFO}" stroke-width="4" stroke-dasharray="12 10"/>`; if (kt >= 1 && o.today.label) s += tag(X(o.today.lx), Y(o.today.f(o.today.lx)) + (o.today.dy || -40), o.today.label, o.today.col || INFO, { fs: 22, al: 'c' }); } }
  (o.marks || []).forEach((m) => { const kk = pr(t, at(c, m.at), .4); if (kk <= 0) return; const yv = m.y != null ? m.y : f(m.x);
    s += `<g opacity="${kk}"><line x1="${X(m.x)}" x2="${X(m.x)}" y1="${B}" y2="${Y(yv)}" stroke="${m.col || GOLD}" stroke-opacity=".5" stroke-width="2" stroke-dasharray="6 8"/><circle cx="${X(m.x)}" cy="${Y(yv)}" r="${lerp(4, 11, back(kk))}" fill="#0b0f19" stroke="${m.col || GOLD}" stroke-width="5"/>${tag(X(m.x) + (m.dx || 0), Y(yv) + (m.dy == null ? -46 : m.dy), m.label, m.col || GOLD, { al: m.al || 'c', fs: 24 })}</g>`; });
  (o.zones || []).forEach((z) => { const kk = pr(t, at(c, z.at), .5); if (kk > 0) s += tag(X(z.x), Y(z.y), z.label, z.col, { al: 'c', fs: 26, op: kk }); });
  svgOf(el).innerHTML = s;
};

// recap: one card per beat, with a check
T.recap = (o) => (t, c, el) => {
  const h = once(el, `<div class="abs big hd" style="left:150px;top:180px;font-size:108px">${o.head || 'REMEMBER'}</div><div class="abs" style="left:150px;top:340px;width:1620px">${o.items.map((it) => `<div class="card rc" style="display:flex;align-items:center;gap:34px;padding:24px 40px;margin-bottom:18px">${icon(it.icon || 'check', it.col || UP, 70, 1.9)}<div><div style="font:700 ${o.hs || 40}px/1.2 Plex">${it.h}</div>${it.p ? `<div style="font:400 28px/1.45 Plex;color:var(--text);margin-top:6px">${it.p}</div>` : ''}</div></div>`).join('')}</div>`);
  show(h.querySelector('.hd'), pr(t, .1, .6), 24);
  h.querySelectorAll('.rc').forEach((d, i) => { const k = pr(t, at(c, o.items[i].at == null ? i : o.items[i].at) - .2, .6); d.style.opacity = k; d.style.transform = `translateX(${-70 * (1 - eo(k))}px)`; });
};

// statement: stacked blocks that must balance (assets = liabilities + equity, income → profit, ...)
T.stack = (o) => (t, c, el) => {
  once(el, kickHtml(o.kick)); let s = DEFS; const B = 780, unit = o.unit || 4;
  o.cols.forEach((col, ci) => { let y = B; const x = col.x, w = col.w || 360;
    s += `<text x="${x + w / 2}" y="${B + 50}" text-anchor="middle" font-size="30" font-weight="700" fill="${INK}" opacity="${pr(t, at(c, col.at || 0), .4)}">${col.label}</text>`;
    col.parts.forEach((p) => { const k = eio(pr(t, at(c, p.at == null ? (col.at || 0) : p.at), .9)); const hh = p.v * unit * k; y -= hh;
      if (k > 0) s += `<rect x="${x}" y="${y}" width="${w}" height="${Math.max(0, hh - 4)}" rx="10" fill="${p.col}" opacity=".9"/><text x="${x + w / 2}" y="${y + hh / 2 + 4}" text-anchor="middle" font-size="26" font-weight="700" fill="#0b0f19" opacity="${k}">${p.label}</text><text x="${x + w / 2}" y="${y + hh / 2 + 36}" text-anchor="middle" font-family="Mono" font-size="24" font-weight="600" fill="#0b0f19" opacity="${k * .8}">${p.show || ''}</text>`; });
    if (col.sign) s += `<text x="${x - 60}" y="${B - 200}" text-anchor="middle" font-family="Bebas" font-size="110" fill="${GOLD}" opacity="${pr(t, at(c, col.at || 0), .4)}">${col.sign}</text>`; });
  if (o.extra) s += o.extra(t, c);
  svgOf(el).innerHTML = s;
};

// ================= stage =================
let SPEC = null, TIM = null, TOTAL = 0, DRAW = {};
window.VIDEO = (spec) => { SPEC = spec; };
window.specBeats = () => SPEC.scenes.map((s) => ({ id: s.id, beats: s.beats || [] }));
window.setup = (tim, mark) => {
  TIM = tim; TOTAL = tim.reduce((a, s) => a + s.dur, 0);
  $('mk').innerHTML = mark; $('bl').textContent = SPEC.label || '';
  const st = $('stage');
  SPEC.scenes.concat([{ id: 'end', end: true }]).forEach((sc) => {
    const el = document.createElement('section'); el.className = 'scene'; el.id = 's-' + sc.id;
    el.innerHTML = `<svg class="sv abs" width="1920" height="1080" style="left:0;top:0"></svg><div class="ht abs" style="inset:0"></div>`; st.insertBefore(el, $('cap'));
    DRAW[sc.id] = sc.end ? endDraw : ((sc.draw && sc.draw.bind(sc)) || (T[sc.type] && T[sc.type](sc)) || (() => {}));
  });
};
function endDraw(t, c, el) {
  const h = once(el, `<img class="abs ea" src="bunny-neon.png" style="left:660px;top:130px;width:600px"><div class="abs" style="left:0;right:0;top:560px;text-align:center">
    <div class="e1" style="font:500 38px/1.5 Plex;color:var(--text)">${SPEC.endLine || 'Read the full lesson, free'}</div><div class="e2 mono" style="font:600 40px/1.5 Mono;color:var(--gold)">${SPEC.url}</div>
    <div class="e3" style="font:500 24px/1.5 Plex;color:var(--muted);margin-top:46px;letter-spacing:.14em;text-transform:uppercase">Education, not advice</div></div>`);
  const k = pr(t, .1, .9); const a = h.querySelector('.ea'); a.style.opacity = k; a.style.transform = `scale(${lerp(.92, 1, eo(k))})`; show(h.querySelector('.e1'), pr(t, .8, .6), 16); show(h.querySelector('.e2'), pr(t, 1.1, .6), 16); show(h.querySelector('.e3'), pr(t, 1.6, .6), 10);
}
window.draw = (id, t) => {
  document.querySelectorAll('.scene').forEach((s) => (s.style.display = s.id === 's-' + id ? 'block' : 'none'));
  const sc = TIM.find((s) => s.id === id); const c = sc.cues; const spec = SPEC.scenes.find((s) => s.id === id) || {};
  let before = 0; for (const s of TIM) { if (s.id === id) break; before += s.dur; }
  const gt = before + t; drawBg(gt, .055);
  const el = $('s-' + id); const kin = pr(t, 0, .55), kout = pr(t, sc.dur - .5, .5);
  el.style.opacity = Math.min(kin, 1 - kout); el.style.transform = `translateY(${24 * (1 - eo(kin))}px) scale(${1 + .018 * (t / sc.dur) - .02 * kout})`;
  DRAW[id](t, c, el);
  const ci = SPEC.scenes.filter((s) => s.chap).findIndex((s) => s.id === id);
  $('chap').innerHTML = spec.chap ? `<em>${String(ci + 1).padStart(2, '0')}</em> · ${spec.chap}` : ''; $('chap').style.opacity = el.style.opacity;
  const beats = spec.beats || []; let cap = '', ck = 0;
  c.forEach(([a, d], i) => { if (t >= a - .05 && t < a + d + .35) { cap = beats[i]; ck = Math.min(pr(t, a - .05, .15), 1 - pr(t, a + d + .2, .15)); } });
  $('cap').textContent = cap; $('cap').style.opacity = cap ? ck : 0;
  $('prog').style.width = (100 * clamp(gt / TOTAL)) + '%';
  $('brand').style.opacity = id === 'end' ? 1 - pr(t, 0, .4) : 1;
};
