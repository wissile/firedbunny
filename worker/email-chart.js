/* The charts of an emailed earnings report. The page's own functions draw them (worker/email-earn.js, made from
   src/mod-z-earn-ui.js) as SVG text, which mail apps do not show, so this file turns that SVG into
   - PDF drawing commands (pdfChart), for the attached PDF, and
   - a PNG (chartPNG), for the email. A PNG is drawn when the mail app asks for it, at /api/email/chart.png?d=...&s=...:
     d holds the numbers and s is our signature, so only charts we made ourselves are ever drawn, nothing is stored, and
     each picture costs one short request. The address says nothing about who the email went to. */
import { drawBars, drawLines, drawPrice, drawLens, emptySVG, spark, axMoney, axPct, axUsd, shares, P, isN } from './email-earn.js';
import { GLYPHS } from './email-font.js';

/* ---------------- what to draw, without drawing it ---------------- */
const FMT = { axMoney, axPct, axUsd, shares, P: (v) => P(v) };
const fmtName = (f) => (!f ? undefined : Object.keys(FMT).find((k) => FMT[k] === f) || (f(1.5) === '1.5%' ? 'P' : f(1500) === shares(1500) ? 'shares' : 'axMoney'));
const r4 = (v) => (isN(v) ? Number(v.toPrecision(5)) : null);
/** The drawer to pass to figures(): it answers with a spec, { k, W, ... }, of plain numbers and labels. n = how many quarters. */
export const taker = (n) => ({
  n: () => n,
  bars: (W, c) => ({ aria: c.aria, spec: { k: 'bars', W, c: { H: c.H, labels: c.labels, fmt: fmtName(c.fmt), series: c.series.map((s) => ({ v: s.vals.map(r4), c: s.vals.map((v, i) => (isN(v) ? s.cls(v, i) : '')) })), ghost: c.ghost && { vals: c.ghost.vals.map(r4), cls: c.ghost.cls },
    line: c.line && { vals: c.line.vals.map(r4), cls: c.line.cls, dot: c.line.dot }, refs: c.refs && c.refs.map((r) => ({ v: r4(r.v), label: r.label })), strip: c.strip && { label: c.strip.label, vals: c.strip.vals.map(r4) }, arc: c.arc || undefined, marks: c.marks && c.marks.length ? c.marks : undefined, maxBar: c.maxBar, empty: c.empty } } }),
  lines: (W, c) => ({ aria: c.aria, spec: { k: 'lines', W, c: { H: c.H, labels: c.labels, fmt: fmtName(c.fmt), fmt2: fmtName(c.fmt2), zero: c.zero, bridge: c.bridge, empty: c.empty, series: c.series.map((s) => ({ vals: s.vals.map(r4), cls: s.cls, dot: s.dot, tcls: s.tcls })) } } }),
  price: (W, c) => {
    const n0 = c.ser.length, step = Math.max(1, Math.ceil(n0 / 135)), d0 = n0 ? c.ser[0].d : 0;
    return { aria: `Share price over about five years with ${c.marks.length} earnings reports marked.`, spec: { k: 'price', W, d0, p: c.ser.filter((_, i) => (n0 - 1 - i) % step === 0 || i === 0).map((p) => [p.d - d0, Number(p.c.toPrecision(4))]).flat(), m: c.marks.map((m) => [m.d - d0, Number(m.p.toPrecision(4)), m.r ? r4(m.r.pct) : null]) } };
  },
  empty: (W, H, msg) => ({ k: 'empty', W, H, msg }),
});
/** The SVG text for a spec. */
export function specSVG(s) {
  if (s.k === 'bars') return drawBars(s.W, Object.assign({}, s.c, { fmt: FMT[s.c.fmt], series: s.c.series.map((x) => ({ vals: x.v, cls: (v, i) => x.c[i] })) })).svg;
  if (s.k === 'lines') return drawLines(s.W, Object.assign({}, s.c, { fmt: FMT[s.c.fmt], fmt2: s.c.fmt2 && FMT[s.c.fmt2] })).svg;
  if (s.k === 'price') { const ser = []; for (let i = 0; i < s.p.length; i += 2) ser.push({ d: s.d0 + s.p[i], c: s.p[i + 1] }); return drawPrice(s.W, { ser, marks: s.m.map((m) => ({ d: s.d0 + m[0], p: m[1], r: m[2] == null ? null : { pct: m[2] } })) }).svg; }
  if (s.k === 'lens') return drawLens(s.W, s.res).svg;
  if (s.k === 'spark') return spark(s.v, s.z);
  return emptySVG(s.W, s.H, s.msg);
}

/* ---------------- SVG text -> shapes ----------------
   Only what src/mod-z-earn-ui.js writes: rect, line, circle, polyline, polygon, the one curved arrow, text. Colors come
   from its class names, as in src/style.css. */
const DARK = { bg: '#0b0f19', paper: '#0f1420', ink: '#e8edf5', mut: '#8b95a8', up: '#5fc28d', dn: '#e2685c', acc: '#e8ad4f', info: '#7c93f2', vio: '#b48cf2', line: '#2a3650', grid: '#1c2230', bar: '#3e4b77', bya: '#5c6cb1' };
const LIGHT = { bg: '#ffffff', paper: '#ffffff', ink: '#171c29', mut: '#5b6577', up: '#23895a', dn: '#c2412f', acc: '#c07a0a', info: '#4a63d6', vio: '#7d4fd0', line: '#b9c1cf', grid: '#e3e7ee', bar: '#b4bfef', bya: '#8294e4' };
export const THEME = { dark: DARK, light: LIGHT };
const AT = /([a-z\-0-9]+)="([^"]*)"/gi;
const un = (s) => s.replace(/&(amp|lt|gt|quot|#39);/g, (_, k) => ({ amp: '&', lt: '<', gt: '>', quot: '"', '#39': "'" }[k])).replace(/\u2060/g, '');
export function shapes(svg, T, tone) {
  const out = [], el = /<(svg|rect|line|circle|polyline|polygon|path|text)\b([^>]*?)\/?>(?:([^<]*)<\/text>)?/g; let m, W = 0, H = 0, isSpark = false;
  const mixed = (hex, over, a) => { const p = (h, i) => parseInt(h.slice(i, i + 2), 16); return '#' + [1, 3, 5].map((i) => Math.round(p(hex, i) * a + p(over, i) * (1 - a)).toString(16).padStart(2, '0')).join(''); };
  while ((m = el.exec(svg))) {
    const a = {}; let t; AT.lastIndex = 0; while ((t = AT.exec(m[2]))) a[t[1]] = t[2];
    const cl = (a.class || '').split(' '), has = (c) => cl.indexOf(c) >= 0, n = (k) => +a[k] || 0, tag = m[1];
    if (tag === 'svg') { W = n('width'); H = n('height'); isSpark = has('ern-spark'); continue; }
    if (tag === 'text') { const c = ['ink', 'up', 'dn', 'acc', 'info', 'vio'].find(has); out.push({ t: 'text', x: n('x'), y: n('y'), s: un(m[3] || ''), size: has('xs') ? 10 : has('sm') ? 11.5 : has('md') ? 13 : 12, bold: has('b'), col: T[c || 'mut'], at: a['text-anchor'] || 'start' }); continue; }
    let fill = null, stroke = null, sw = 1, dash = null;
    cl.forEach((c) => {
      if (/^f-/.test(c)) fill = T[c.slice(2)]; else if (/^s-/.test(c)) stroke = T[c.slice(2)];
      else if (c === 'w15') sw = 1.6; else if (c === 'w2') sw = 2; else if (c === 'w25') sw = 2.5; else if (c === 'dash') dash = [7, 6]; else if (c === 'dash2') dash = [3, 3];
      else if (c === 'ern-bar') fill = T.bar; else if (c === 'ern-bya') { fill = T.bya; stroke = T.acc; sw = 1.5; dash = [3, 2]; }
      else if (c === 'ern-ghost') { fill = mixed(T.info, T.paper, 0.16); stroke = mixed(T.info, T.paper, 0.7); } else if (c === 'ern-ttm') { fill = mixed(T.acc, T.paper, 0.22); stroke = T.acc; sw = 1.4; dash = [4, 3]; }
      else if (c === 'ern-na') { stroke = T.mut; dash = [2, 2]; } else if (c === 'ern-gl') { stroke = T.mut; dash = [3, 3]; } else if (c === 'ern-mk') { stroke = T.bg; sw = 1.5; } else if (c === 'ern-ring') { stroke = T.acc; sw = 2; }
    });
    if (has('o70')) fill = mixed(fill, T.paper, 0.7);
    if (isSpark) { if (tag === 'line') stroke = T.line; else if (tag === 'circle') fill = T[tone] || T.info; else { stroke = T[tone] || T.info; sw = 1.8; } }
    let grad = false; if (/^url/.test(a.fill || '')) { fill = T.info; grad = true; }
    const o = { fill, stroke, sw, dash, grad };
    if (tag === 'rect') { const x = n('x'), y = n('y'), w = n('width'), h = n('height'); if (has('ern-hlr')) continue; Object.assign(o, { t: 'poly', close: true, pts: [x, y, x + w, y, x + w, y + h, x, y + h] }); }
    else if (tag === 'line') Object.assign(o, { t: 'poly', close: false, pts: [n('x1'), n('y1'), n('x2'), n('y2')] });
    else if (tag === 'circle') Object.assign(o, { t: 'circle', x: n('cx'), y: n('cy'), r: n('r') });
    else if (tag === 'path') { const q = a.d.match(/-?[\d.]+/g).map(Number), pts = []; for (let i = 0; i <= 16; i++) { const t1 = i / 16, u = 1 - t1, k = [u * u * u, 3 * u * u * t1, 3 * u * t1 * t1, t1 * t1 * t1]; pts.push(k.reduce((s, v, j) => s + v * q[j * 2], 0), k.reduce((s, v, j) => s + v * q[j * 2 + 1], 0)); } Object.assign(o, { t: 'poly', close: false, pts }); }
    else Object.assign(o, { t: 'poly', close: tag === 'polygon', pts: (a.points || '').split(/[ ,]+/).map(Number) });
    out.push(o);
  }
  return { W, H, list: out };
}

/* ---------------- PDF ---------------- */
const col = (h) => [1, 3, 5].map((i) => (parseInt(h.slice(i, i + 2), 16) / 255).toFixed(2)).join(' ');
/** Drawing commands for a chart whose top left corner is at x, y (points from the page's bottom left), k points per unit.
    text(x, y, string, size, bold, color) writes a line; x is where it starts. width(string, size, bold) measures it. */
export function pdfChart(d, x, y, k, text, width) {
  const f = (v) => (Math.round(v * 100) / 100).toString(), X = (v) => f(x + v * k), Y = (v) => f(y - v * k), out = [];
  d.list.forEach((o) => {
    if (o.t === 'text') { const size = o.size * k, w = width(o.s, size, o.bold); out.push(text(x + o.x * k - (o.at === 'middle' ? w / 2 : o.at === 'end' ? w : 0), y - o.y * k, o.s, size, o.bold, col(o.col))); return; }
    let c = `${f(o.sw * k)} w [${(o.dash || []).map((v) => f(v * k)).join(' ')}] 0 d `;
    if (o.fill) c += (o.grad ? col(LIGHT.info).split(' ').map((v) => (1 - (1 - v) * 0.13).toFixed(2)).join(' ') : col(o.fill)) + ' rg ';
    if (o.stroke) c += col(o.stroke) + ' RG ';
    if (o.t === 'circle') { const r = o.r, q = r * 0.5523, p = (a, b) => X(o.x + a) + ' ' + Y(o.y + b); c += `${p(r, 0)} m ${p(r, q)} ${p(q, r)} ${p(0, r)} c ${p(-q, r)} ${p(-r, q)} ${p(-r, 0)} c ${p(-r, -q)} ${p(-q, -r)} ${p(0, -r)} c ${p(q, -r)} ${p(r, -q)} ${p(r, 0)} c h `; }
    else { for (let i = 0; i < o.pts.length; i += 2) c += `${X(o.pts[i])} ${Y(o.pts[i + 1])} ${i ? 'l' : 'm'} `; if (o.close) c += 'h '; }
    out.push(c + (o.fill && o.stroke ? 'B' : o.fill ? 'f' : 'S'));
  });
  return out;
}

/* ---------------- PNG ---------------- */
const packed = (h) => parseInt(h.slice(1), 16);
/* Anti-aliased polygons: each edge adds its signed area to the cells it crosses; a running sum along a row is the
   coverage (the method of font-rs). Letters, bars and lines all go through it. */
function canvas(W, H, bg) {
  const px = new Uint32Array(W * H).fill(bg), acc = new Float32Array(W * H + 2);
  function edge(x0, y0, x1, y1, bx, by, bw, bh) {
    if (y0 === y1) return; let dir = 1; if (y0 > y1) { dir = -1; let t = x0; x0 = x1; x1 = t; t = y0; y0 = y1; y1 = t; }
    const dx = (x1 - x0) / (y1 - y0); let x = x0; if (y0 < by) { x += (by - y0) * dx; y0 = by; }
    for (let yy = Math.floor(y0); yy < Math.min(by + bh, Math.ceil(y1)); yy++) {
      const dy = Math.min(yy + 1, y1) - Math.max(yy, y0), nx = x + dx * dy, d = dy * dir, row = (yy - by) * (bw + 1);
      let a = x < nx ? x : nx, b = x < nx ? nx : x; a = Math.max(0, a - bx); b = Math.max(0, b - bx); if (a > bw) a = bw; if (b > bw) b = bw;
      const a0 = Math.floor(a), b1 = Math.ceil(b);
      if (b1 <= a0 + 1) { const xm = 0.5 * (a + b) - a0; acc[row + a0] += d - d * xm; if (a0 < bw) acc[row + a0 + 1] += d * xm; }
      else {
        const s = 1 / (b - a), xf = a - a0, u = 0.5 * s * (1 - xf) * (1 - xf), v = b - b1 + 1, am = 0.5 * s * v * v; acc[row + a0] += d * u;
        if (b1 === a0 + 2) acc[row + a0 + 1] += d * (1 - u - am);
        else { const a1 = s * (1.5 - xf); acc[row + a0 + 1] += d * (a1 - u); for (let xi = a0 + 2; xi < b1 - 1; xi++) acc[row + xi] += d * s; const a2 = a1 + (b1 - a0 - 3) * s; acc[row + b1 - 1] += d * (1 - a2 - am); }
        if (b1 <= bw) acc[row + b1] += d * am;
      }
      x = nx;
    }
  }
  /* cs = closed contours [x, y, ...]; shade(row) = opacity from 0 to 1 */
  function fill(cs, color, shade) {
    let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
    for (const c of cs) for (let i = 0; i < c.length; i += 2) { if (c[i] < x0) x0 = c[i]; if (c[i] > x1) x1 = c[i]; if (c[i + 1] < y0) y0 = c[i + 1]; if (c[i + 1] > y1) y1 = c[i + 1]; }
    const bx = Math.max(0, Math.floor(x0)), by = Math.max(0, Math.floor(y0)), bw = Math.min(W, Math.ceil(x1)) - bx, bh = Math.min(H, Math.ceil(y1)) - by; if (!(bw > 0 && bh > 0)) return;
    if ((bw + 1) * bh > acc.length) return;
    acc.fill(0, 0, (bw + 1) * bh);
    for (const c of cs) for (let i = 0, n = c.length; i < n; i += 2) { const j = (i + 2) % n; edge(c[i], c[i + 1], c[j], c[j + 1], bx, by, bw, bh); }
    const R = color >> 16, G = (color >> 8) & 255, B = color & 255;
    for (let y = 0; y < bh; y++) {
      const k = shade ? shade(by + y) : 1; let sum = 0, p = (by + y) * W + bx, q = y * (bw + 1);
      for (let x = 0; x < bw; x++, p++, q++) {
        sum += acc[q]; let a = sum < 0 ? -sum : sum; if (a < 0.03) continue; if (a > 0.97) a = 1; a *= k;
        if (a === 1) { px[p] = color; continue; }
        if (!shade) a = Math.round(a * 16) / 16; const o = px[p], r = o >> 16, g = (o >> 8) & 255, b = o & 255;
        px[p] = (Math.round(r + (R - r) * a) << 16) | (Math.round(g + (G - g) * a) << 8) | Math.round(b + (B - b) * a);
      }
    }
  }
  return { px, fill, W, H };
}
const disc = (x, y, r) => { const c = [], n = 20; for (let i = 0; i < n; i++) { const a = (i / n) * 2 * Math.PI; c.push(x + r * Math.cos(a), y + r * Math.sin(a)); } return c; };
function strokeLine(cv, pts, close, w, color, dash) {
  const h = w / 2, seg = (x0, y0, x1, y1) => { const L = Math.hypot(x1 - x0, y1 - y0); if (L < 1e-6) return; const nx = (-(y1 - y0) / L) * h, ny = ((x1 - x0) / L) * h; cv.fill([[x0 + nx, y0 + ny, x1 + nx, y1 + ny, x1 - nx, y1 - ny, x0 - nx, y0 - ny]], color); };
  const n = pts.length / 2, last = close ? n : n - 1; let di = 0, left = dash ? dash[0] : 0;
  for (let i = 0; i < last; i++) {
    const j = (i + 1) % n; let x0 = pts[i * 2], y0 = pts[i * 2 + 1]; const x1 = pts[j * 2], y1 = pts[j * 2 + 1];
    if (!dash) { seg(x0, y0, x1, y1); if (n > 2 && w > 2.5 && i) cv.fill([disc(x0, y0, h)], color); continue; }
    let L = Math.hypot(x1 - x0, y1 - y0); const ux = (x1 - x0) / (L || 1), uy = (y1 - y0) / (L || 1);
    while (L > 1e-6) { const t = Math.min(L, left); if (di % 2 === 0) seg(x0, y0, x0 + ux * t, y0 + uy * t); x0 += ux * t; y0 += uy * t; L -= t; left -= t; if (left < 1e-6) { di++; left = dash[di % dash.length]; } }
  }
}
function draw(d, k, T) {
  const W = Math.round(d.W * k), H = Math.round(d.H * k), cv = canvas(W, H, packed(T.paper));
  d.list.forEach((o) => {
    if (o.t === 'text') {
      const g = GLYPHS[o.bold ? 1 : 0], s = (o.size * k) / 1000, w = o.s.length * 600 * s, c = packed(o.col); let x = o.x * k - (o.at === 'middle' ? w / 2 : o.at === 'end' ? w : 0); const y = Math.round(o.y * k);
      for (const ch of o.s) { const G = g[ch]; if (G) cv.fill(G.map((q) => q.map((v, i) => (i % 2 ? y - v * s : x + v * s))), c); x += 600 * s; }
      return;
    }
    const pts = o.t === 'circle' ? disc(o.x * k, o.y * k, o.r * k) : o.pts.map((v) => v * k);
    if (o.fill) { const top = d.H * k * 0.08, span = d.H * k * 0.84; cv.fill([pts], packed(o.fill), o.grad ? (y) => Math.round(Math.max(0, 0.32 * (1 - (y - top) / span)) * 64) / 64 : null); }
    if (o.stroke) strokeLine(cv, pts, o.close || o.t === 'circle', o.sw * k, packed(o.stroke), o.dash && o.dash.map((v) => v * k));
  });
  return cv;
}
let CRC = null;
function crc(b) { if (!CRC) { CRC = new Int32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let i = 0; i < 8; i++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; CRC[n] = c; } } let c = -1; for (let i = 0; i < b.length; i++) c = CRC[(c ^ b[i]) & 255] ^ (c >>> 8); return (c ^ -1) >>> 0; }
const through = async (bytes, stream) => new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(stream)).arrayBuffer());
/** The chart as a PNG with a palette of up to 256 colors, k pixels per unit. */
export async function chartPNG(spec, k) {
  const { px, W, H } = draw(shapes(specSVG(spec), DARK, spec.t), k || 1.75, DARK);
  // each row as runs of one color; a row like the one above it (most of a bar chart) is only marked as such
  const runs = [], rowAt = new Int32Array(H), count = new Map();
  for (let y = 0; y < H; y++) {
    const s = y * W, e = s + W; let p = s;
    if (y) { while (p < e && px[p] === px[p - W]) p++; if (p === e) { rowAt[y] = -1; continue; } p = s; }
    rowAt[y] = runs.length;
    while (p < e) { const c = px[p], f = p; while (++p < e && px[p] === c); runs.push(c, p - f); count.set(c, (count.get(c) || 0) + p - f); }
  }
  // the 256 most used colors; the few shades left over (edges of letters) take the nearest
  const all = [...count].sort((x, y) => y[1] - x[1]).map((x) => x[0]), pal = all.slice(0, 256), at = new Map(pal.map((c, i) => [c, i]));
  all.slice(256).forEach((c) => { let bd = 1e9, n = 0; for (let j = 0; j < 256; j++) { const e = Math.abs((pal[j] >> 16) - (c >> 16)) + Math.abs(((pal[j] >> 8) & 255) - ((c >> 8) & 255)) + Math.abs((pal[j] & 255) - (c & 255)); if (e < bd) { bd = e; n = j; } } at.set(c, n); });
  const raw = new Uint8Array((W + 1) * H);
  for (let y = 0; y < H; y++) { let q = y * (W + 1), r = rowAt[y]; if (r < 0) { raw[q] = 2; continue; } const e = q + 1 + W; q++; while (q < e) { const n = runs[r + 1]; raw.fill(at.get(runs[r]), q, q + n); q += n; r += 2; } } // PNG filter 2: "same as above, plus zeros"
  const z = await through(raw, new CompressionStream('deflate')), parts = [new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10])];
  const chunk = (name, data) => { const b = new Uint8Array(data.length + 12), v = new DataView(b.buffer); v.setUint32(0, data.length); for (let i = 0; i < 4; i++) b[4 + i] = name.charCodeAt(i); b.set(data, 8); v.setUint32(8 + data.length, crc(b.subarray(4, 8 + data.length))); parts.push(b); };
  const h = new Uint8Array(13), hv = new DataView(h.buffer); hv.setUint32(0, W); hv.setUint32(4, H); h[8] = 8; h[9] = 3; chunk('IHDR', h);
  chunk('PLTE', new Uint8Array(pal.flatMap((c) => [c >> 16, (c >> 8) & 255, c & 255]))); chunk('IDAT', z); chunk('IEND', new Uint8Array(0));
  const out = new Uint8Array(parts.reduce((n, b) => n + b.length, 0)); let o = 0; parts.forEach((b) => { out.set(b, o); o += b.length; }); return out;
}

/* ---------------- a chart's address ---------------- */
const b64u = (u) => { let s = ''; for (let i = 0; i < u.length; i++) s += String.fromCharCode(u[i]); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); };
export const pack = async (spec) => b64u(await through(new TextEncoder().encode(JSON.stringify(spec)), new CompressionStream('deflate-raw')));
export async function unpack(s) { const b = atob(s.replace(/-/g, '+').replace(/_/g, '/')); return JSON.parse(new TextDecoder().decode(await through(Uint8Array.from(b, (c) => c.charCodeAt(0)), new DecompressionStream('deflate-raw')))); }
