// The wheel strategy (Options & the Wheel · lesson 7). Example from the lesson: DEMO $40, $3,800 cash, sell one $38 put for
// $0.90 (+$90); DEMO closes $36.50 at expiration, assigned at $38, basis $37.10; sell a $38 call for $0.80 (+$80), basis
// $36.30; DEMO $39 at expiration, called away at $38; profit = premiums $170 on $3,800 = 4.47% (about 4.5%) in two months.
// A fall to $30 instead: 100 × ($30 − $38) + $170 = −$630. Price path below is illustrative, matching those prices.
const WC = [40, 39.8, 39.5, 39.7, 39.2, 38.8, 39.0, 38.5, 38.1, 38.4, 37.9, 37.5, 37.8, 37.3, 37.0, 37.4, 36.9, 36.6, 36.9, 36.7, 36.5,
  36.8, 37.1, 36.9, 37.4, 37.7, 37.5, 37.9, 38.2, 37.8, 38.3, 38.6, 38.3, 38.7, 38.9, 38.6, 38.95, 39.2, 38.9, 39.1, 39.0];
const WK = fromCloses(WC, { open: 40.1, wick: .25, seed: 61 });
const E1 = 20, E2 = 40;
const node = (x, y, ic, title, sub, col, k, on) => `<g opacity="${.25 + .75 * k}" transform="translate(${x},${y})"><circle r="${on ? 92 : 84}" fill="#131b2c" stroke="${col}" stroke-width="${on ? 6 : 3}"${on ? ' filter="url(#glow)"' : ''}/><g transform="translate(-40,-40)">${icon(ic, col, 80)}</g><text y="${125}" text-anchor="middle" font-size="26" font-weight="700" fill="${INK}">${title}</text><text y="${158}" text-anchor="middle" font-size="22" fill="${TXT}">${sub}</text></g>`;
const arc = (cx, cy, r, a0, a1, col, k, lab, lx, ly) => { if (k <= 0) return ''; const a = a0 + (a1 - a0) * eo(k); const P = (t) => `${cx + r * Math.cos(t)} ${cy + r * Math.sin(t)}`; const lg = Math.abs(a - a0) > Math.PI ? 1 : 0;
  const ex = cx + r * Math.cos(a), ey = cy + r * Math.sin(a), tx = -Math.sin(a), ty = Math.cos(a);
  return `<path d="M${P(a0)} A${r} ${r} 0 ${lg} 1 ${P(a)}" fill="none" stroke="${col}" stroke-width="5"/><path d="M${ex + tx * 16} ${ey + ty * 16} L${ex - ty * 11} ${ey + tx * 11} L${ex + ty * 11} ${ey - tx * 11} Z" fill="${col}"/>` + (k >= 1 && lab ? tag(lx, ly, lab, col, { fs: 22, al: 'c' }) : ''); };
VIDEO({
  id: 'l-wheel', label: 'Options & the Wheel · Lesson 7', url: 'firedbunny.com/lessons/wheel-strategy',
  endLine: 'Play the wheel month by month in the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Options & the Wheel · lesson 7', title: ['THE ', 'WHEEL', ' STRATEGY'], size: 170,
      sub: 'Sell puts, maybe get shares, sell calls,<br>and <span style="color:var(--gold)">repeat</span>',
      beats: ['The wheel sells options on a stock you would happily own.', 'And it collects a premium at every turn.'] },

    { id: 'cycle', chap: 'Three steps', kick: 'One turn of the wheel',
      beats: ['Step one: with enough cash to buy one hundred shares, sell a cash-secured put. If the stock stays above the strike, you keep the premium, and do it again.', 'Step two: if the stock falls below the strike, you are assigned, and buy one hundred shares at the strike. Your real cost is lower, because you kept the premium.', 'Step three: sell a covered call above your cost. If the stock rises past the strike, your shares are sold, and you are back to cash. If not, keep the premium and sell another call.'],
      draw(t, c, el) { once(el, kickHtml('One turn of the wheel'));
        const cx = 700, cy = 560, r = 270; const A = [-Math.PI / 2, Math.PI / 6, 5 * Math.PI / 6]; const P = A.map((a) => [cx + r * Math.cos(a), cy + r * Math.sin(a)]);
        const k0 = pr(t, at(c, 0) + .3, .6), k1 = pr(t, at(c, 1) + .2, .6), k2 = pr(t, at(c, 2) + .2, .6);
        const cur = t > at(c, 2) ? 2 : t > at(c, 1) ? 1 : 0;
        let s = DEFS + `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#1f2a3d" stroke-width="3" stroke-dasharray="6 10"/>`;
        s += arc(cx, cy, r, A[0] + .38, A[1] - .38, DN, pr(t, at(c, 1), .9), 'assigned', cx + 330, cy - 160);
        s += arc(cx, cy, r, A[1] + .38, A[2] - .38, GOLD, pr(t, at(c, 2), .9), '', 0, 0);
        s += arc(cx, cy, r, A[2] + .38, A[0] + 2 * Math.PI - .38, UP, pr(t, at(c, 2) + 4.5, .9), 'called away: back to cash', cx - 360, cy - 160);
        s += node(P[0][0], P[0][1], 'cash', '1 · SELL A PUT', 'cash set aside', INFO, k0, cur === 0);
        s += node(P[1][0], P[1][1], 'pie', '2 · OWN 100', 'shares at the strike', GOLD, k1, cur === 1);
        s += node(P[2][0], P[2][1], 'coin', '3 · SELL A CALL', 'above your cost', UP, k2, cur === 2);
        const kp = pr(t, at(c, 0) + 4.5, .5); s += `<g opacity="${kp}">${tag(1180, 330, '+ premium every time you sell', GOLD, { fs: 26 })}${tag(1180, 390, 'not assigned? keep it, sell again', MUT, { fs: 24 })}</g>`;
        svgOf(el).innerHTML = s; } },

    { id: 'example', chap: 'Example', type: 'chart', kick: 'Example · one turn on DEMO, about two months', note: 'DEMO is a made-up stock. Hypothetical example, not a recommendation.',
      candles: WK, yr: [35.5, 41], ystep: 1, yfmt: (v) => '$' + v, cw: 20, right: 1460, reveal: { from: 1, steps: [{ at: [0, .2], dur: 1, to: 2 }, { at: [1, .2], dur: 4, to: E1 + 1 }, { at: [3, .2], dur: 4.5 }] },
      levels: [{ p: 38, label: 'STRIKE $38', col: GOLD, at: [0, 3], lx: 140 }],
      marks: [{ i: 0, label: 'sell $38 put · +$90', col: INFO, at: [0, 4.2], pos: 'above', al: 'l', dx: -20 }, { i: E1, label: 'closes $36.50 · assigned at $38', col: DN, at: [1, 3.6], pos: 'below' }, { i: E1 + 1, label: 'sell $38 call · +$80', col: UP, at: [2, .4], pos: 'above', al: 'l', dx: -20 }, { i: E2, label: '$39 · called away at $38', col: UP, at: [3, 4], pos: 'above', al: 'r', dx: 20 }],
      extra: (t, c, g) => { const k = pr(t, at(c, 0) + 5.5, .5); if (k <= 0) return ''; const st = t > at(c, 4) ? 3 : t > at(c, 2) + 1 ? 2 : t > at(c, 1) + 3.6 ? 1 : 0;
        const L = [['Premiums', ['$90', '$90', '$170', '$170'][st]], ['Cost basis', ['—', '$37.10', '$36.30', 'sold at $38'][st]]];
        let s = `<g opacity="${k}" transform="translate(140,600)"><rect width="440" height="${st === 3 ? 180 : 130}" rx="18" fill="#161f31" stroke="${LINE}"/>`;
        L.forEach(([a, b], i) => { s += `<text x="26" y="${50 + i * 46}" font-size="24" fill="${MUT}">${a}</text><text x="414" y="${50 + i * 46}" text-anchor="end" font-family="Mono" font-size="28" fill="${INK}">${b}</text>`; });
        if (st === 3) s += `<text x="26" y="158" font-family="Bebas" font-size="34" fill="${GOLD}">+$170 ON $3,800 ≈ 4.5%</text>`;
        return s + '</g>'; },
      beats: ['Here is an example. DEMO is at forty dollars. You hold three thousand eight hundred dollars in cash, and sell one thirty-eight put for ninety cents, collecting ninety dollars.', 'DEMO closes at thirty-six fifty on expiration. You are assigned one hundred shares at thirty-eight. Your cost basis is thirty-eight minus ninety cents: thirty-seven ten.', 'You sell a thirty-eight covered call for eighty cents, and collect eighty dollars. Your basis drops to thirty-six thirty.', 'DEMO rallies to thirty-nine by expiration, and your shares are called away at thirty-eight.', 'You bought and sold at thirty-eight, so the profit is the two premiums: one hundred seventy dollars on three thousand eight hundred, over two months. About four and a half percent.', 'But had DEMO kept falling to thirty, you would be down about six hundred thirty dollars, even after both premiums.'] },

    { id: 'strikes', chap: 'Choosing the strike', type: 'cards', head: 'THREE <span style="color:var(--gold)">STRIKE STYLES</span>',
      cards: [{ icon: 'shield', h: 'Safer · delta ≈ 0.15', p: 'Lowest premium. Lowest chance of buying the shares.', col: UP, at: [0, 3] },
        { icon: 'scale', h: 'Balanced · delta ≈ 0.25', p: 'Middle premium. About a one-in-four chance of assignment.', col: GOLD, at: [1, .2] },
        { icon: 'bolt', h: 'Aggressive · delta ≈ 0.35', p: 'Highest premium. Highest chance of buying the shares.', col: DN, at: [1, 3.6] }],
      beats: ['Every put you sell trades income against the chance of buying the shares. Delta is the usual yardstick.', 'A put near point one five delta pays less, and is assigned less often. One near point three five pays more, and hands you shares more often. Read loosely, point two five is about a one-in-four chance of assignment: an estimate, not a promise.', 'Many wheel traders sell options about a month from expiration, when time value melts fastest. That is common practice, not a rule. And keep the covered call\'s strike above your cost basis.'] },

    { id: 'fit', chap: 'Where it works', type: 'versus', kick: 'The trade-off',
      left: { h: 'Works best', icon: 'check', col: UP, at: 0, items: ['Steady companies you want to own', 'Sideways markets, where premiums add up'] },
      right: { h: 'Its risks', icon: 'warn', col: DN, at: 1, items: ['A crash leaves you holding a loser', 'A rocket past your call strike caps your gain'] },
      beats: ['The wheel works best on steady companies you want to own, and tends to do better when a stock moves sideways, because the premiums add up.', 'Its risks: a stock that crashes leaves you holding a loser, and a stock that rockets past your call strike caps your upside. Premium cushions losses, but cannot stop a crash.'] },

    { id: 'stocks', chap: 'Choosing stocks', type: 'cards', head: 'WHICH STOCKS <span style="color:var(--gold)">SUIT IT</span>', perRow: 4, height: 400,
      cards: [{ icon: 'heart', h: 'One you\'d hold for years', p: 'If you are assigned in a slump, you may own it a long time.', col: GOLD, at: [0, 1] },
        { icon: 'sliders', h: 'Busy options', p: 'Thin options have wide spreads you pay every time.', col: GOLD, at: [0, 4.2] },
        { icon: 'cash', h: 'A price you can carry', p: '$3,800 for a $38 strike. $20,000 for a $200 strike.', col: GOLD, at: [1, .2] },
        { icon: 'cal', h: 'No earnings inside', p: 'Unless you accept a possible gap.', col: GOLD, at: [1, 4.4] }],
      beats: ['These are FiredBunny\'s rules of thumb, not facts. Pick a company you would hold for years. And pick one whose options trade heavily, because thin options have a wide gap between the buying and selling price.', 'Pick a share price your account can carry: one put ties up one hundred times the strike in cash. And avoid an earnings report before expiration, unless you accept a possible gap.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '3 MISTAKES <span style="color:var(--down)">TO AVOID</span>',
      cards: [{ icon: 'coin', h: 'Chasing premium', p: 'Wheeling a stock you would not want to own.', col: DN, at: 1 },
        { icon: 'down', h: 'Calls below your cost', p: 'Being called away then locks in a loss.', col: DN, at: 2 },
        { icon: 'layers', h: 'One wheel, all your cash', p: 'One crash can tie up the whole account.', col: DN, at: 3 }],
      beats: ['Three mistakes to avoid.', 'Wheeling a stock you would not want to own, just because its premium is high.', 'Selling calls below your cost basis, and locking in a loss when the shares are called away.', 'And putting all your cash into one wheel. One crash can tie up the whole account.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'ROUND <span style="color:var(--gold)">AND ROUND</span>',
      items: [{ icon: 'heart', h: 'Only wheel stocks you would hold for years', col: GOLD },
        { icon: 'cash', h: 'For puts, keep the cash. For calls, sell above your cost.', col: INFO },
        { icon: 'shield', h: 'Premium cushions losses but cannot stop a crash', col: DN }],
      beats: ['So, remember. Only wheel stocks you would hold for years.', 'For puts, keep enough cash to buy the shares. For calls, sell strikes above your cost.', 'And premium cushions losses, but it cannot stop a crash.'] },
  ],
});
