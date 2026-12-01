// Index funds & ETFs (Market Basics · lesson 3). Example from the lesson: $10,000 in one stock vs 500 equal holdings,
// one company halves: −$5,000 vs −$10 ($20 holding × 50%).
VIDEO({
  id: 'l-etfs', label: 'Market Basics · Lesson 3', url: 'firedbunny.com/lessons/index-funds-and-etfs',
  endLine: 'Crash a company yourself in the diversification lab',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Market Basics · lesson 3', title: ['INDEX FUNDS', ' & ETFS'], size: 170,
      sub: 'One purchase, hundreds of companies,<br>and why <span style="color:var(--gold)">spreading out</span> protects you',
      beats: ['What if you could buy hundreds of companies, in a single purchase?', 'That is what an index fund does. It is why index funds sit at the core of most long-term portfolios.'] },

    { id: 'basket', chap: 'The basket', kick: 'One fund, hundreds of companies',
      beats: ['An index fund buys every company on a list, such as the S and P 500: about five hundred large US companies.', 'An ETF is a fund that trades on the exchange like a stock. So you can buy the whole basket in one order.'],
      draw(t, c, el) {
        let s = DEFS; const n = 500, cols = 25, sz = 18, gap = 6, gx = 170, gy = 300;
        const fly = eio(pr(t, at(c, 0) + 3.2, 2.2)); const kb = pr(t, at(c, 0) + 3.0, .6);
        s += `<g opacity="${kb}"><path d="M1080 500 h440 l-40 240 h-360 z" fill="#131b2c" fill-opacity=".6" stroke="${GOLD}" stroke-width="4"/><path d="M1180 500 l120 -120 l120 120" fill="none" stroke="${GOLD}" stroke-width="4"/>
          <text x="1300" y="800" text-anchor="middle" font-size="32" font-weight="700" fill="${INK}">THE FUND · 1 ticker</text></g>`;
        for (let i = 0; i < n; i++) { const k = clamp(pr(t, at(c, 0) + .2, 2.4) * n - i); if (k <= 0) break;
          const r = Math.floor(i / cols), q = i % cols; const x0 = gx + q * (sz + gap), y0 = gy + r * (sz + gap);
          const bx = 1300 + (hash(i) - .5) * 320, by = 610 + (hash(i * 3) - .5) * 160; const x = lerp(x0, bx, fly), y = lerp(y0, by, fly);
          s += `<rect x="${x}" y="${y}" width="${sz}" height="${sz}" rx="4" fill="${i % 7 === 0 ? GOLD : i % 3 ? '#3a4766' : INFO}" opacity="${k * (1 - fly * .25)}"/>`; }
        s += tag(gx, gy - 46, '≈ 500 LARGE US COMPANIES', MUT, { fs: 24, op: pr(t, at(c, 0) + 1.5, .5) * (1 - fly) });
        const kt = pr(t, at(c, 1) + .8, .6);
        s += `<g opacity="${kt}" transform="translate(240,${700 + 20 * (1 - back(kt))})"><rect width="560" height="120" rx="20" fill="#131b2c" stroke="${UP}"/><text x="40" y="52" font-family="Mono" font-size="30" font-weight="600" fill="${UP}">BUY · 1 order</text><text x="40" y="94" font-size="26" fill="${TXT}">the whole basket, during market hours</text></g>`;
        svgOf(el).innerHTML = s;
      } },

    { id: 'crash', chap: 'Diversification', kick: 'Example · same bad news, two portfolios',
      beats: ['Spreading money across many companies is called diversification. Here is why it matters.', 'Say you have ten thousand dollars. Choice A puts it all in one company. Choice B spreads it across five hundred, in equal amounts.', 'Then one company loses half its value, in a single day.', 'In choice A, that company is your whole account. You lose five thousand dollars.', 'In choice B, it is one five-hundredth of your money, just twenty dollars. You lose about ten.'],
      draw(t, c, el) {
        let s = DEFS; const kA = pr(t, at(c, 1) + .2, .6), kB = pr(t, at(c, 1) + 3.2, .6), crash = eio(pr(t, at(c, 2) + 1.2, 1.0));
        const panel = (x, k, title, col) => `<g opacity="${k}" transform="translate(${x},${250 + 30 * (1 - eo(k))})"><rect width="780" height="590" rx="24" fill="#131b2c" stroke="${LINE}"/><text x="40" y="66" font-size="36" font-weight="700" fill="${col}">${title}</text></g>`;
        s += panel(150, kA, 'A · one company', INK) + panel(990, kB, 'B · 500 companies', INK);
        if (kA > 0) { const h = lerp(380, 190, crash * (t > at(c, 3) - 1 ? 1 : 1)); s += `<rect x="390" y="${770 - h}" width="300" height="${h}" rx="16" fill="${crash > 0 ? DN : GOLD}" opacity="${kA}"/>`;
          const v = lerp(10000, 5000, crash); s += `<text x="540" y="${740 - h}" text-anchor="middle" font-family="Mono" font-size="42" font-weight="600" fill="${INK}" opacity="${kA}">${money(v)}</text>`;
          s += tag(540, 400, 'LOST $5,000', DN, { al: 'c', fs: 30, op: pr(t, at(c, 3) + .4, .5) }); }
        if (kB > 0) { const cols = 25, sz = 16, gap = 4, gx = 1130, gy = 400;
          for (let i = 0; i < 500; i++) { const r = Math.floor(i / cols), q = i % cols; const bad = i === 212; const sh = bad ? lerp(sz, sz * .5, crash) : sz;
            s += `<rect x="${gx + q * (sz + gap)}" y="${gy + r * (sz + gap) + (sz - sh)}" width="${sz}" height="${sh}" rx="4" fill="${bad && crash > 0 ? DN : GOLD}" opacity="${bad ? 1 : .75}"${bad && crash > 0 ? ' filter="url(#glow)"' : ''}/>`; }
          const v = 10000 - 10 * crash; s += `<text x="1380" y="372" text-anchor="middle" font-family="Mono" font-size="42" font-weight="600" fill="${INK}">${money(v)}</text>`;
          s += tag(1380, 812, 'LOST ABOUT $10', UP, { al: 'c', fs: 30, op: pr(t, at(c, 4) + 2.0, .5) }); }
        svgOf(el).innerHTML = s;
      } },

    { id: 'limits', chap: 'What it can\'t do', type: 'chart', kick: 'What diversification can\'t do',
      gen: { n: 44, wp: [[0, 100], [14, 105], [22, 101], [32, 86], [43, 82]], vol: 1.4, seed: 21, wick: .45 }, cw: 24, yfmt: (v) => v.toFixed(0),
      reveal: { at: [0, .3], dur: 5 },
      marks: [{ i: 32, label: 'the whole market falls together', col: DN, at: [0, 3.6], pos: 'below', al: 'r' }],
      zones: [{ p0: 80, p1: 90, col: DN, op: .08, at: [1, .5], label: 'a broad drop hits every holding' }],
      beats: ['But diversification does not stop the whole market from falling together.', 'What it removes is the risk of one company sinking you. That is why it is the core of most long-term plans, not a shield against every drop.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '3 MISTAKES <span style="color:var(--down)">TO AVOID</span>',
      cards: [{ icon: 'layers', h: 'Five funds, same companies', p: 'Owning five funds that hold the same big names is not real diversification.', col: DN, at: 1 },
        { icon: 'receipt', h: 'Ignoring the expense ratio', p: 'A fund charging 1% a year costs ten times more than one charging 0.1%.', col: DN, at: 2 },
        { icon: 'down', h: 'Selling in a market drop', p: 'The whole market can fall together. Diversification does not prevent that.', col: DN, at: 3 }],
      beats: ['Three mistakes to avoid.', 'Owning five funds that all hold the same big companies, and calling it diversified.', 'Ignoring the expense ratio. A fund that charges one percent a year costs ten times more than one that charges point one percent.', 'And selling an index fund during a market drop. The whole market can fall together, and diversification does not prevent that.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'INDEX FUNDS <span style="color:var(--gold)">& ETFS</span>',
      items: [{ icon: 'basket', h: 'Many companies in one purchase', p: 'ETFs trade like stocks during market hours.', col: GOLD },
        { icon: 'pie', h: 'More holdings, smaller damage from any one failure', col: INFO },
        { icon: 'warn', h: 'The whole market can still fall', p: 'Diversification limits single-company risk, not market risk.', col: DN }],
      beats: ['So, remember. An index fund is many companies in one purchase, and ETFs trade like stocks.', 'The more holdings you have, the less any one failure matters.', 'But the whole market can still fall. Diversification limits single-company risk, not market risk.'] },
  ],
});
