// Contracts & moneyness (Options & the Wheel · lesson 2). Example from the lesson: DEMO $103; $100 call $4.20 = $3.00
// intrinsic (103 − 100) + $1.20 time value; $105 call $1.10, all time value, $110 per contract. On expiration day at $103
// the $100 call is worth $3.00 and the $105 call nothing. Moneyness table at $103 from the lesson's deep section.
VIDEO({
  id: 'l-contracts', label: 'Options & the Wheel · Lesson 2', url: 'firedbunny.com/lessons/contracts-and-moneyness',
  endLine: 'Split any strike\'s price in the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Options & the Wheel · lesson 2', title: ['CONTRACTS & ', 'MONEYNESS'], size: 160,
      sub: '100 shares per contract, and what<br><span style="color:var(--gold)">in, at and out of the money</span> mean',
      beats: ['One option contract covers one hundred shares.', 'And an option is in the money when using it right now would be worth something.'] },

    { id: 'x100', chap: '× 100', type: 'formula', kick: 'Quotes are per share. Contracts are 100 shares.', label: 'Always multiply',
      formula: 'QUOTE × 100 = ONE CONTRACT', fsize: 110,
      lines: [{ html: '$2.50 quote → <b style="color:var(--gold)">$250</b> per contract', at: [0, 1.6] }, { html: '$0.40 × 10 contracts → <b style="color:var(--gold)">$400</b>, controlling 1,000 shares', at: [1, .4] }, { html: 'Sell one $50 put → agree to buy <b style="color:var(--down)">$5,000</b> of stock', at: [1, 4] }],
      beats: ['Option prices are quoted per share, but one contract controls one hundred shares. A quote of two fifty costs two hundred fifty dollars.', 'Small-looking quotes add up. Ten forty-cent contracts cost four hundred dollars, and control a thousand shares. And a seller of one fifty dollar put has agreed to buy five thousand dollars of stock.'] },

    { id: 'money', chap: 'Moneyness', kick: 'With DEMO at $103 · DEMO is a made-up stock',
      beats: ['A call is in the money when the stock is above its strike. A put is in the money when the stock is below its strike.', 'A strike right at the stock price is at the money. Everything else is out of the money.', 'Here is DEMO at one hundred three. The ninety-five call is in the money by eight dollars. The one hundred ten put is in the money by seven.'],
      draw(t, c, el) {
        const R = [[95, 'In by $8', 'Out', UP, MUT], [100, 'In by $3', 'Out', UP, MUT], [103, 'At the money', 'At the money', GOLD, GOLD], [105, 'Out', 'In by $2', MUT, UP], [110, 'Out', 'In by $7', MUT, UP]];
        const h = once(el, `${kickHtml('With DEMO at $103 · DEMO is a made-up stock')}<div class="abs card" style="left:330px;top:240px;width:1260px;padding:30px 50px">
          <div style="display:flex;padding-bottom:18px;border-bottom:2px solid #24304a;font:600 22px/1 Plex;letter-spacing:.12em;color:var(--muted)"><div style="flex:.8">STRIKE</div><div style="flex:1;text-align:center">CALL</div><div style="flex:1;text-align:center">PUT</div></div>
          ${R.map((r) => `<div class="tr" style="display:flex;align-items:center;padding:18px 0;border-bottom:1px solid #1c2537;font:500 36px/1 Mono"><div style="flex:.8;color:var(--ink)">$${r[0]}</div><div class="cc" style="flex:1;text-align:center;color:${r[3]}">${r[1]}</div><div class="pc" style="flex:1;text-align:center;color:${r[4]}">${r[2]}</div></div>`).join('')}</div>`);
        h.querySelectorAll('.tr').forEach((d, i) => show(d, pr(t, .3 + i * .15, .5), 12));
        h.querySelectorAll('.cc').forEach((d) => { d.style.opacity = .25 + .75 * pr(t, at(c, 0) + .6, .5); });
        h.querySelectorAll('.pc').forEach((d) => { d.style.opacity = .25 + .75 * pr(t, at(c, 0) + 3.4, .5); });
        const tr = h.querySelectorAll('.tr'); const kh = pr(t, at(c, 2) + 2.2, .5), kp = pr(t, at(c, 2) + 4.6, .5);
        tr[0].style.background = `rgba(77,184,128,${.12 * kh})`; tr[4].style.background = `rgba(77,184,128,${.12 * kp})`; tr[2].style.background = `rgba(255,182,39,${.10 * pr(t, at(c, 1) + .3, .5)})`;
      } },

    { id: 'split', chap: 'Two parts of a price', type: 'stack', kick: 'Price = intrinsic value + time value', unit: 100,
      cols: [{ x: 420, w: 380, label: '$100 call · $4.20', at: [0, 0.2], parts: [{ v: 3, col: UP, label: 'Intrinsic $3.00', at: [0, 2.4] }, { v: 1.2, col: GOLD, label: 'Time $1.20', at: [0, 5.4] }] },
        { x: 1120, w: 380, label: '$105 call · $1.10', at: [2, 0.2], parts: [{ v: 1.1, col: GOLD, label: 'Time $1.10', at: [2, 2.2] }] }],
      extra: (t, c) => tag(1310, 600, 'out of the money: no intrinsic value', MUT, { fs: 22, al: 'c', op: pr(t, at(c, 2) + 3.4, .5) }) + tag(610, 300, 'at expiry, DEMO $103: worth $3.00', UP, { fs: 24, al: 'c', op: pr(t, at(c, 3) + 3, .5) }) + tag(1310, 540, 'at expiry: worth $0', DN, { fs: 24, al: 'c', op: pr(t, at(c, 3) + 4.6, .5) }),
      beats: ['An option\'s price has two parts. With DEMO at one hundred three, the one hundred call costs four twenty.', 'Its intrinsic value is one hundred three minus one hundred: three dollars, real right now. The other one twenty is time value: what you pay for the chance of a bigger move.', 'The one oh five call costs one ten. It is out of the money, so all of it is time value. One contract costs one hundred ten dollars.', 'If DEMO is still at one hundred three on expiration day, the one hundred call ends worth three dollars, and the one oh five call ends worth nothing.'] },

    { id: 'time', chap: 'Time value', type: 'cards', head: 'WHAT MAKES TIME VALUE <span style="color:var(--gold)">BIGGER</span>',
      cards: [{ icon: 'cal', h: 'More time left', p: 'The stock has longer to move.', col: GOLD, at: [0, .2] },
        { icon: 'target', h: 'A strike near the price', p: 'At the money, the outcome is most uncertain.', col: GOLD, at: [0, 2.2] },
        { icon: 'bolt', h: 'High implied volatility', p: 'A bigger move is expected.', col: GOLD, at: [0, 4.6] }],
      beats: ['Time value is larger when more time is left, when the strike is near the stock price, and when implied volatility is high.', 'It shrinks to zero by expiration. On the last day, an option is worth only its intrinsic value.'] },

    { id: 'expiry', chap: 'At expiration', type: 'cards', head: 'ON THE <span style="color:var(--gold)">LAST DAY</span>',
      cards: [{ icon: 'check', h: 'In the money by $0.01+', p: 'Usually exercised automatically, unless you tell your broker not to.', col: UP, at: [0, .2] },
        { icon: 'x', h: 'Out of the money', p: 'Expires worthless.', col: MUT, at: [0, 4] },
        { icon: 'clock', h: 'After the 4 p.m. close', p: 'Prices can still move. Close or roll anything near the strike.', col: DN, at: [1, .2] }],
      beats: ['Expiring options that close a cent or more in the money are usually exercised automatically. Options that finish out of the money expire worthless.', 'And prices can still move after the four p.m. close. So close or roll anything near the strike before the final bell, if you don\'t want to buy or sell the shares.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '3 MISTAKES <span style="color:var(--down)">TO AVOID</span>',
      cards: [{ icon: 'scale', h: 'Mixing up calls and puts', p: 'Calls are ITM below the stock price, puts above it.', col: DN, at: 1 },
        { icon: 'hourglass', h: 'Paying for time that isn\'t there', p: 'Lots of time value on options with a few days left.', col: DN, at: 2 },
        { icon: 'sliders', h: 'Ignoring the spread', p: 'A $0.30 spread on a $1.00 option costs about 30% in and out.', col: DN, at: 3 }],
      beats: ['Three mistakes to avoid.', 'Mixing up calls and puts. A call is in the money at strikes below the stock price, a put at strikes above it.', 'Paying for a lot of time value on options that expire in a few days.', 'And ignoring a wide bid-ask spread. A thirty cent spread on a one dollar option costs about thirty percent to get in, and back out.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'INTRINSIC <span style="color:var(--gold)">+ TIME</span>',
      items: [{ icon: 'x', h: 'Quote × 100 = the cost of one contract', col: GOLD },
        { icon: 'scale', h: 'Calls are ITM at strikes below the price, puts above it', col: INFO },
        { icon: 'hourglass', h: 'Price = intrinsic value + time value', p: 'Out-of-the-money options are cheap because they are all time value.', col: UP }],
      beats: ['So, remember. The quote times one hundred is the cost of one contract.', 'Calls are in the money at strikes below the stock price, puts at strikes above it.', 'And price is intrinsic value plus time value. Out-of-the-money options are cheap, because they are all time value.'] },
  ],
});
