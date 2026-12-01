// Bonds & interest rates (Market Basics · lesson 2). Bond prices below are computed: 4% coupon, $1,000 face value,
// annual coupons, repriced to a 6% yield (4 years left: $930.70; maturities 2/5/10/30 years: −3.7/−8.4/−14.7/−27.5%).
const BP = (n, y = .06) => { let p = 0; for (let k = 1; k <= n; k++) p += 40 / Math.pow(1 + y, k); return p + 1000 / Math.pow(1 + y, n); };
VIDEO({
  id: 'l-bonds', label: 'Market Basics · Lesson 2', url: 'firedbunny.com/lessons/bonds-and-interest-rates',
  endLine: 'Tip the bond seesaw yourself in the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Market Basics · lesson 2', title: ['BONDS & ', 'INTEREST RATES'], size: 150,
      sub: 'Lend money, earn fixed interest,<br>and why prices <span style="color:var(--down)">fall</span> when rates <span style="color:var(--up)">rise</span>',
      beats: ['A bond is a loan that you make.', 'It pays you fixed interest, and its price moves opposite to interest rates.'] },

    { id: 'loan', chap: 'The loan', kick: 'How a bond works',
      beats: ['When you buy a bond, you lend money to a government, or a company.', 'They pay you fixed interest every year. That payment is called the coupon.', 'And at the end, they hand back the face value, usually one thousand dollars.'],
      draw(t, c, el) {
        let s = DEFS; const k0 = pr(t, .2, .6);
        const box = (x, y, ic, lab, col, k) => `<g opacity="${k}" transform="translate(${x},${y + 20 * (1 - eo(k))})"><rect x="-150" y="-110" width="300" height="220" rx="24" fill="#131b2c" stroke="${col}" stroke-opacity=".6"/><g transform="translate(-40,-90)">${icon(ic, col, 80)}</g><text y="60" text-anchor="middle" font-size="32" font-weight="700" fill="${INK}">${lab}</text></g>`;
        s += box(330, 420, 'user', 'You', GOLD, k0) + box(1590, 420, 'bank', 'Borrower', INFO, pr(t, at(c, 0) + .8, .6));
        s += `<text x="1590" y="580" text-anchor="middle" font-size="24" fill="${MUT}" opacity="${pr(t, at(c, 0) + 1.4, .5)}">a government or a company</text>`;
        // the loan goes out
        const kl = eio(pr(t, at(c, 0) + 1.6, 1.4));
        if (kl > 0 && kl < 1) s += `<g transform="translate(${lerp(500, 1420, kl)},380)"><rect x="-90" y="-34" width="180" height="68" rx="14" fill="${GOLD}"/><text y="12" text-anchor="middle" font-family="Mono" font-size="32" font-weight="700" fill="#0b0f19">$1,000</text></g>`;
        s += tag(960, 330, 'you lend $1,000', GOLD, { al: 'c', fs: 24, op: pr(t, at(c, 0) + 1.6, .4) * (1 - pr(t, at(c, 1), .4)) });
        // timeline of years with coupons
        const Y0 = 720, X = (yr) => 430 + yr * 212;
        s += `<g opacity="${pr(t, at(c, 1) - .2, .5)}"><line x1="${X(0)}" x2="${X(5)}" y1="${Y0}" y2="${Y0}" stroke="#2a3550" stroke-width="4"/>`;
        for (let yr = 0; yr <= 5; yr++) s += `<circle cx="${X(yr)}" cy="${Y0}" r="7" fill="#3a4766"/><text x="${X(yr)}" y="${Y0 + 46}" text-anchor="middle" font-family="Mono" font-size="24" fill="${MUT}">yr ${yr}</text>`;
        s += '</g>';
        let paid = 0;
        for (let yr = 1; yr <= 5; yr++) { const k = pr(t, at(c, 1) + 1.2 + (yr - 1) * .55, .5); if (k <= 0) continue; paid += 40;
          s += `<g opacity="${k}" transform="translate(${X(yr)},${Y0 - 70 - 30 * (1 - eo(k))})"><circle r="34" fill="${UP}"/><text y="10" text-anchor="middle" font-family="Mono" font-size="24" font-weight="700" fill="#0b0f19">$40</text></g>`; }
        s += tag(X(0) - 40, Y0 - 150, `coupons received: ${money(paid)}`, UP, { fs: 26, op: pr(t, at(c, 1) + 1.2, .4) });
        const kf = pr(t, at(c, 2) + .4, .6);
        s += `<g opacity="${kf}" transform="translate(${X(5)},${Y0 + 110 - 20 * (1 - back(kf))})"><rect x="-100" y="-36" width="200" height="72" rx="14" fill="${GOLD}"/><text y="12" text-anchor="middle" font-family="Mono" font-size="30" font-weight="700" fill="#0b0f19">$1,000</text></g>`;
        s += tag(X(5) - 120, Y0 + 110, 'face value back', GOLD, { al: 'r', fs: 24, op: kf });
        svgOf(el).innerHTML = s;
      } },

    { id: 'seesaw', chap: 'The seesaw', kick: 'Rates and prices: a seesaw',
      beats: ['Now the key idea. Bond prices and interest rates move like a seesaw.', 'If new bonds start paying more, nobody will pay full price for your older, lower-paying bond. So its price drops, until its yield matches the market.', 'When rates fall, the opposite happens, and your bond\'s price rises.'],
      draw(t, c, el) {
        let s = DEFS; const k0 = pr(t, .3, .6);
        const tilt = lerp(0, 1, eio(pr(t, at(c, 1) + .5, 1.2))) - 2 * eio(pr(t, at(c, 2) + .3, 1.4)); // 1: rates up, -1: rates down
        const ang = -14 * tilt, cx = 960, cy = 600, Lb = 560;
        s += `<g opacity="${k0}"><path d="M${cx - 70} ${cy + 160} L${cx} ${cy + 10} L${cx + 70} ${cy + 160} Z" fill="#2a3550"/>
          <g transform="rotate(${ang} ${cx} ${cy})"><rect x="${cx - Lb}" y="${cy - 12}" width="${Lb * 2}" height="24" rx="12" fill="#3a4766"/>
          <g transform="translate(${cx - Lb + 120},${cy - 90}) rotate(${-ang})"><rect x="-130" y="-60" width="260" height="120" rx="20" fill="#131b2c" stroke="${INFO}"/><text y="-10" text-anchor="middle" font-size="26" font-weight="600" fill="${MUT}" letter-spacing="2">INTEREST RATES</text><text y="36" text-anchor="middle" font-family="Bebas" font-size="52" fill="${tilt > .2 ? UP : tilt < -.2 ? DN : INK}">${tilt > .2 ? 'UP ▲' : tilt < -.2 ? 'DOWN ▼' : '—'}</text></g>
          <g transform="translate(${cx + Lb - 120},${cy - 90}) rotate(${-ang})"><rect x="-130" y="-60" width="260" height="120" rx="20" fill="#131b2c" stroke="${GOLD}"/><text y="-10" text-anchor="middle" font-size="26" font-weight="600" fill="${MUT}" letter-spacing="2">BOND PRICES</text><text y="36" text-anchor="middle" font-family="Bebas" font-size="52" fill="${tilt > .2 ? DN : tilt < -.2 ? UP : INK}">${tilt > .2 ? 'DOWN ▼' : tilt < -.2 ? 'UP ▲' : '—'}</text></g></g></g>`;
        const k1 = pr(t, at(c, 1) + 2.4, .5) * (1 - pr(t, at(c, 2), .4));
        s += `<g opacity="${k1}">${tag(560, 260, 'new bonds pay 6%', UP, { al: 'c', fs: 26 })}${tag(1360, 260, 'your old 4% bond: worth less', DN, { al: 'c', fs: 26 })}</g>`;
        const k2 = pr(t, at(c, 2) + 1.2, .5);
        s += `<g opacity="${k2}">${tag(560, 260, 'new bonds pay less', DN, { al: 'c', fs: 26 })}${tag(1360, 260, 'your bond: worth more', UP, { al: 'c', fs: 26 })}</g>`;
        svgOf(el).innerHTML = s;
      } },

    { id: 'longer', chap: 'Longer swings more', type: 'bars', kick: 'Longer bonds swing more · a 4% bond when rates rise to 6%',
      items: [2, 5, 10, 30].map((n, i) => ({ label: `${n} years left`, v: (1 - BP(n) / 1000) * 100, col: DN, at: [1, .8 + i * .7], fmt: (v) => '−' + v.toFixed(1) + '%' })),
      max: 30, note: { html: 'Held to the end, you still get the <b style="color:var(--gold)">$1,000</b> back, unless the borrower defaults.', at: 2 }, 
      beats: ['Longer bonds swing more, because you are locked into the old rate for more years.', 'Take a four percent bond when rates jump to six. With two years left, its price drops about four percent. With thirty years left, more than twenty-five percent.', 'But hold a bond to the end, and you still get your thousand dollars back, as long as the borrower does not default.'] },

    { id: 'example', chap: 'Example', type: 'line', kick: 'Example · a 5-year, 4% bond when rates rise',
      x: [0, 5], y: [880, 1030], xt: [0, 1, 2, 3, 4, 5], xfmt: (v) => 'yr ' + v, yt: [900, 950, 1000], yfmt: (v) => '$' + v, xl: 'YEARS', yl: 'BOND PRICE',
      series: [
        { f: (x) => x < 1 ? 1000 : lerp(1000, BP(4), eio((x - 1) / .2)), x: [0, 1.2], at: [1, .5], dur: 3.4, col: GOLD },
        { f: (x) => { const yl = 5 - x, lo = Math.floor(yl), hi = Math.ceil(yl); return lo === hi ? BP(lo) : lerp(BP(hi), BP(lo), hi - yl); }, x: [1.2, 5], at: [3, .8], dur: 4.5, col: UP },
      ],
      marks: [{ x: 1.2, y: BP(4), label: '≈ $931', col: DN, at: [2, 1.5], dy: 50 }, { x: 5, y: 1000, label: '$1,000 back', col: UP, at: [3, 5.6], al: 'r', dx: -10 }],
      beats: ['Here is an example. You buy a one thousand dollar bond with a four percent coupon. It pays you forty dollars a year, for five years.', 'A year later, new bonds pay six percent. A buyer can now get sixty dollars a year elsewhere.', 'To give a new buyer a six percent yield, your bond\'s price falls to about nine hundred and thirty one dollars. A paper loss of about sixty nine dollars.', 'But if you hold to maturity, you still collect every forty dollar coupon, and get the thousand dollars back. The loss disappears, unless you sell early.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '3 MISTAKES <span style="color:var(--down)">TO AVOID</span>',
      cards: [{ icon: 'hourglass', h: 'Long bonds "for safety"', p: 'Their prices can fall a lot when rates rise.', col: DN, at: 1 },
        { icon: 'percent', h: 'Chasing the highest yield', p: 'Check who is borrowing. A higher yield usually means a higher risk of default.', col: DN, at: 2 },
        { icon: 'warn', h: 'Panic-selling a sound bond', p: 'Selling when rates rise locks in a loss you could have waited out.', col: DN, at: 3 }],
      beats: ['Three mistakes to avoid.', 'Buying long-term bonds for safety, without realizing their prices can fall a lot when rates rise.', 'Chasing the highest yield without checking who is borrowing. A higher yield usually means a higher risk of default.', 'And selling a sound bond in a panic when rates rise, locking in a loss you could have waited out.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'BONDS IN <span style="color:var(--gold)">ONE MINUTE</span>',
      items: [{ icon: 'bond', h: 'A bond is a loan with fixed interest payments', col: GOLD },
        { icon: 'scale', h: 'Rates up, existing bond prices down, and the reverse', p: 'Longer maturities mean bigger price swings.', col: INFO },
        { icon: 'shield', h: 'Held to maturity, you get the face value back', p: 'Unless the borrower defaults.' }],
      beats: ['So, remember. A bond is a loan, with fixed interest payments.', 'When rates go up, existing bond prices go down, and the reverse. And longer bonds swing more.', 'Held to maturity, you get the face value back, unless the borrower defaults.'] },
  ],
});
