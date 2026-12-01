// What a stock is (Market Basics · lesson 1). Script follows the lesson text: idea, body, example, mistakes, points.
VIDEO({
  id: 'l-stocks', label: 'Market Basics · Lesson 1', url: 'firedbunny.com/lessons/what-a-stock-is',
  endLine: 'Try the ownership lab in the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Market Basics · lesson 1', title: ['WHAT A ', 'STOCK', ' IS'], size: 190,
      sub: 'Owning a share means owning<br>a small slice of a <span style="color:var(--gold)">real business</span>',
      beats: ['When you buy a stock, you are not buying a symbol on a screen.', 'You are buying a small slice of a real business.'] },

    { id: 'slices', chap: 'Shares', kick: 'A company, cut into equal pieces',
      beats: ['Companies split their ownership into many equal pieces, called shares.', 'Buy one, and you own a small part of the business: its profits, and its future.', 'The more shares you own, the bigger your slice.'],
      draw(t, c, el) {
        let s = DEFS; const cols = 20, rows = 10, sz = 38, gap = 6, x0 = 840, y0 = 320;
        const kb = pr(t, .3, .8);
        s += `<g opacity="${kb}" transform="translate(300,${300 + 20 * (1 - eo(kb))})">${icon('building', INK, 300, 1.2).replace('<svg', '<svg x="0" y="0"')}</g>`;
        s += `<text x="450" y="680" text-anchor="middle" font-size="34" font-weight="700" fill="${INK}" opacity="${kb}">One company</text>`;
        s += `<g opacity="${pr(t, at(c, 0) + .6, .5)}">${arrow(660, 480, 820, 480, GOLD, 6, eo(pr(t, at(c, 0) + .6, .6)))}</g>`;
        const fill = pr(t, at(c, 0) + 1.0, 2.6) * cols * rows; const mine = t > at(c, 2) ? lerp(1, 12, eo(pr(t, at(c, 2) + .5, 1.6))) : 1;
        for (let r = 0; r < rows; r++) for (let q = 0; q < cols; q++) { const i = r * cols + q; if (i >= fill) continue; const you = i < mine && t > at(c, 1) + .2;
          s += `<rect x="${x0 + q * (sz + gap)}" y="${y0 + r * (sz + gap)}" width="${sz}" height="${sz}" rx="6" fill="${you ? GOLD : '#2a3550'}" opacity="${clamp(fill - i)}"${you ? ' filter="url(#glow)"' : ''}/>`; }
        s += tag(x0, y0 - 50, `${cols * rows} EQUAL SHARES`, MUT, { fs: 24, op: pr(t, at(c, 0) + 2.4, .5) });
        const ky = pr(t, at(c, 1) + .4, .5);
        s += `<g opacity="${ky}">${tag(x0 + 40, y0 + rows * (sz + gap) + 50, mine < 2 ? 'YOU OWN 1 SLICE' : `YOU OWN ${Math.round(mine)} SLICES`, GOLD, { fs: 26 })}</g>`;
        s += `<g opacity="${pr(t, at(c, 1) + 1.2, .5)}">${tag(x0 + 420, y0 + rows * (sz + gap) + 50, 'a share of the profits and the future', INK, { fs: 24 })}</g>`;
        svgOf(el).innerHTML = s;
      } },

    { id: 'earn', chap: 'Two ways to earn', kick: 'Two ways to make money',
      beats: ['You can make money in two ways.', 'First, the price can rise, because people expect the company to earn more.', 'Second, some companies pay a dividend: a slice of the profits, sent to owners in cash.'],
      draw(t, c, el) {
        let s = DEFS;
        const card = (x, k, title, col) => `<g opacity="${k}" transform="translate(${x},${250 + 30 * (1 - eo(k))})"><rect width="780" height="560" rx="24" fill="#131b2c" stroke="${LINE}"/><text x="40" y="70" font-size="40" font-weight="700" fill="${col}">${title}</text></g>`;
        const k1 = pr(t, at(c, 1) - .2, .5), k2 = pr(t, at(c, 2) - .2, .5);
        s += card(150, k1, '1 · The price rises', UP) + card(990, k2, '2 · Dividends', GOLD);
        // price line
        const u = eio(pr(t, at(c, 1) + .4, 3.2)); if (u > 0) { const P = mkPath([[0, 40], [.3, 41.5], [.5, 40.6], [.8, 44.5], [1, 46]], .5, 3); const pts = [];
          for (let i = 0; i <= 120 * u; i++) { const v = P(i / 120); pts.push([200 + i / 120 * 600, 740 - (v - 38) * 50]); }
          s += `<polyline points="${pts.map((p) => p.join(',')).join(' ')}" fill="none" stroke="${UP}" stroke-width="6" stroke-linejoin="round"/>`;
          const lp = pts[pts.length - 1]; s += `<circle cx="${lp[0]}" cy="${lp[1]}" r="10" fill="${UP}"/>` + tag(lp[0] - 10, lp[1] - 44, money(P(u), 2), UP, { al: 'r', fs: 26, mono: true });
          s += `<text x="190" y="390" font-size="28" fill="${TXT}" opacity="${pr(t, at(c, 1) + 1.5, .5)}">More expected profit → buyers pay more</text>`; }
        // dividend coins drop into a wallet
        if (k2 > 0) { const n = 6; let got = 0;
          for (let i = 0; i < n; i++) { const st = at(c, 2) + 1.0 + i * .55, k = pr(t, st, .7); if (k <= 0) continue; if (k >= 1) { got++; continue; }
            const y = lerp(380, 690, eio(k)); s += `<g transform="translate(${1380 + (i % 3 - 1) * 60},${y})"><circle r="26" fill="${GOLD}"/><text y="10" text-anchor="middle" font-family="Mono" font-size="28" font-weight="700" fill="#0b0f19">$</text></g>`; }
          s += `<rect x="1230" y="700" width="300" height="80" rx="16" fill="#1d2840" stroke="${GOLD}" stroke-width="3"/><text x="1380" y="752" text-anchor="middle" font-size="28" font-weight="700" letter-spacing="2" fill="${GOLD}">CASH TO YOU</text>`;
          for (let j = 0; j < got; j++) s += `<circle cx="${1262 + j * 47}" cy="${682}" r="16" fill="${GOLD}" opacity=".9"/>`;
          s += `<text x="1030" y="390" font-size="28" fill="${TXT}" opacity="${pr(t, at(c, 2) + .6, .5)}">Profit paid to owners in cash</text>`; }
        svgOf(el).innerHTML = s;
      } },

    { id: 'fall', chap: 'Prices fall too', type: 'chart', kick: 'Prices can fall too',
      gen: { n: 42, wp: [[0, 40], [8, 42], [16, 34], [26, 22], [34, 9], [41, .6]], vol: 1.2, seed: 11, wick: .4 }, yr: [-2, 46], ystep: 10, yfmt: (v) => '$' + v,
      reveal: { at: [0, .3], dur: 7 }, cw: 24,
      levels: [{ p: 0, label: 'THE FLOOR: $0', col: GOLD, at: [2, .4], solid: true, below: true, lx: 1040 }],
      marks: [{ i: 16, label: 'the business struggles', col: DN, at: [0, 3.5], pos: 'above' }, { i: 39, label: 'the company fails', col: DN, at: 1, pos: 'above', al: 'r' }],
      beats: ['Prices can fall too. If the business struggles, buyers will only pay less for each slice.', 'And if a company fails, its shares can become worthless.', 'But on shares you own, the most you can lose is what you paid. The price cannot go below zero.'] },

    { id: 'example', chap: 'Example', kick: 'Example · 10 shares of DEMO, a made-up company',
      beats: ['Here is an example. A made-up company, DEMO, has two million shares at forty dollars each. So the whole company is valued at eighty million dollars.',
        'You buy ten shares for four hundred dollars. That is a tiny slice of the business.',
        'DEMO pays a fifty cent dividend per share each year, so you collect five dollars in cash.',
        'A year later the price is forty-six dollars. Your shares are worth four hundred and sixty: a sixty dollar gain, plus five dollars of dividends.',
        'That is sixty-five dollars on four hundred, a sixteen point two five percent return. If the price had fallen to thirty-four, you would be down sixty dollars, before dividends.'],
      draw(t, c, el) {
        const h = once(el, `${kickHtml(this.kick)}<div class="abs card ec" style="left:150px;top:240px;width:880px;padding:40px 46px">
          ${['2,000,000 shares × $40 = <b style="color:var(--ink)">$80 million</b>', 'You buy 10 × $40 = <b style="color:var(--ink)">$400</b> <span style="color:var(--muted)">(0.0005%)</span>', 'Dividend 10 × $0.50 = <b style="color:var(--gold)">$5</b> a year', 'Price $46: 10 × $46 = <b style="color:var(--up)">$460</b>', '$60 + $5 = <b style="color:var(--up)">$65 · +16.25%</b>'].map((x) => `<div class="el" style="font:500 36px/1.75 Mono;color:var(--text);white-space:nowrap">${x}</div>`).join('')}
          <div class="ed" style="font:500 28px/1.4 Plex;color:var(--muted);margin-top:16px">At $34 instead: <b style="color:var(--down)">−$60</b> before dividends</div></div>`);
        show(h.querySelector('.ec'), pr(t, .2, .6), 0, -40);
        h.querySelectorAll('.el').forEach((d, i) => show(d, pr(t, at(c, i) + .6, .5), 12)); show(h.querySelector('.ed'), pr(t, at(c, [4, 5.5]), .5), 10);
        // the position as bars
        let s = DEFS; const B = 790, Hs = (v) => v * .95, x1 = 1230, x2 = 1500, w = 190;
        const k1 = eio(pr(t, at(c, 1) + .5, 1)); s += `<rect x="${x1}" y="${B - Hs(400) * k1}" width="${w}" height="${Hs(400) * k1}" rx="12" fill="#3a4766"/>`;
        s += `<text x="${x1 + w / 2}" y="${B - Hs(400) * k1 - 20}" text-anchor="middle" font-family="Mono" font-size="34" font-weight="600" fill="${INK}" opacity="${k1}">$400</text><text x="${x1 + w / 2}" y="${B + 44}" text-anchor="middle" font-size="26" fill="${MUT}" opacity="${k1}">you paid</text>`;
        const k2 = eio(pr(t, at(c, 3) + .5, 1.4)); const v = lerp(400, 460, k2); const kd = eio(pr(t, at(c, 2) + 1, .8));
        if (t > at(c, 2) + .8) { s += `<rect x="${x2}" y="${B - Hs(v)}" width="${w}" height="${Hs(v)}" rx="12" fill="${UP}"/><rect x="${x2}" y="${B - Hs(v) - Hs(5) * 4 * kd - 4}" width="${w}" height="${Hs(5) * 4 * kd}" rx="6" fill="${GOLD}"/>`;
          s += `<text x="${x2 + w / 2}" y="${B - Hs(v) - 40}" text-anchor="middle" font-family="Mono" font-size="34" font-weight="600" fill="${INK}">${money(v)}</text><text x="${x2 + w / 2}" y="${B + 44}" text-anchor="middle" font-size="26" fill="${MUT}">a year later</text>`;
          s += tag(x2 + w + 16, B - Hs(v) - 10, '+ $5 dividend', GOLD, { fs: 22, op: kd }); }
        svgOf(el).innerHTML = s;
      } },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '3 MISTAKES <span style="color:var(--down)">TO AVOID</span>',
      cards: [{ icon: 'scale', h: '"A $5 share is cheaper"', p: 'What matters is the value of the whole company, not the price of one slice.', col: DN, at: 1 },
        { icon: 'search', h: 'Buying what you can\'t explain', p: 'If you can\'t say what the company does in one sentence, a moving price is not a reason to buy.', col: DN, at: 2 },
        { icon: 'warn', h: 'One stock, most of your money', p: 'If that company fails, so does your account. Spread it out.', col: DN, at: 3 }],
      beats: ['Three mistakes to avoid.', 'Thinking a five dollar share is cheaper than a five hundred dollar share. What matters is the value of the whole company, not the price of one slice.', 'Buying a company you cannot explain in one sentence, just because its price is moving.', 'And putting most of your money into one stock. If that company fails, so does your account.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'WHAT A <span style="color:var(--gold)">STOCK</span> IS',
      items: [{ icon: 'pie', h: 'A share is a slice of a real business', p: 'You own a part of its profits and its future.', col: GOLD },
        { icon: 'up', h: 'You earn from a rising price, and sometimes dividends', p: 'The price reflects what buyers expect the company to earn.' },
        { icon: 'shield', h: 'The most you can lose is what you paid', p: 'On shares you own outright, the floor is zero.', col: INFO }],
      beats: ['So, remember. A share is a slice of ownership in a real business.', 'You earn from a rising price and, sometimes, dividends. And the price reflects what buyers expect the company to earn.', 'On shares you own, the most you can lose is what you paid.'] },
  ],
});
