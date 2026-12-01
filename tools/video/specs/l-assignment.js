// Assignment and early exercise (Options & the Wheel · lesson 11). Example from the lesson: 100 DEMO at $31, short $30 call,
// 10 days left, call $1.05: $1.00 in the money, $0.05 time value; ex-dividend in 3 days, $0.50 dividend > $0.05 time value, so
// exercise is likely; you sell 100 at $30 = $3,000 and miss the $50 dividend. Dividend table from the deep section (Fidelity's
// rule): $1.00 ITM at $1.05 (TV $0.05) likely; $1.00 ITM at $1.80 (TV $0.80) less likely; OTM at $0.40 unlikely.
VIDEO({
  id: 'l-assignment', label: 'Options & the Wheel · Lesson 11', url: 'firedbunny.com/lessons/option-assignment',
  endLine: 'Check the dividend risk yourself in the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Options & the Wheel · lesson 11', title: ['ASSIGNMENT & ', 'EARLY EXERCISE'], size: 150,
      sub: 'When the buyer exercises, the seller must deliver.<br>How to <span style="color:var(--gold)">see it coming</span>',
      beats: ['Any short option on a US stock can be assigned, on any trading day.', 'Time value, and dividends, tell you how likely it is.'] },

    { id: 'what', chap: 'What assignment means', type: 'versus', kick: 'US stock options are American-style: exercisable any trading day',
      left: { h: 'Short put assigned', icon: 'pie', col: GOLD, at: 0, items: ['You must buy 100 shares per contract', 'At the strike, whatever the stock trades at', 'Real cost = strike − premium'] },
      right: { h: 'Short call assigned', icon: 'coin', col: UP, at: 1, items: ['You must sell 100 shares per contract', 'At the strike', 'Sale price = strike + premium'] },
      beats: ['Options on US stocks are American-style: the owner can exercise on any trading day, up to expiration. When someone exercises, the clearing house, the OCC, assigns the obligation to a seller.', 'If that is you, a short put means you must buy one hundred shares per contract at the strike. A short call means you must sell one hundred shares at the strike. You usually find out the next morning.'] },

    { id: 'rare', chap: 'Why it is rare', type: 'stack', kick: 'An owner\'s choice · a call $1.00 in the money, priced at $1.80', unit: 140,
      cols: [{ x: 420, w: 380, label: 'Sell the option', at: [0, 3], parts: [{ v: 1, col: UP, label: 'Intrinsic $1.00', at: [0, 3.4] }, { v: .8, col: GOLD, label: 'Time $0.80', at: [0, 4.4] }] },
        { x: 1120, w: 380, label: 'Exercise it early', at: [1, .2], parts: [{ v: 1, col: UP, label: 'Intrinsic $1.00', at: [1, .6] }] }],
      extra: (t, c) => tag(1310, 560, 'the $0.80 of time value is thrown away', DN, { fs: 24, al: 'c', op: pr(t, at(c, 1) + 2, .5) }),
      beats: ['Short options can be assigned at any time up to expiration. But in practice, an owner rarely exercises early, because an option\'s price includes time value.', 'Exercising throws that time value away. Selling the option usually gets the owner more.'] },

    { id: 'signs', chap: 'Warning signs', type: 'cards', head: 'WHEN EARLY ASSIGNMENT <span style="color:var(--down)">GETS LIKELY</span>',
      cards: [{ icon: 'check', h: 'In the money', p: 'Using it now is worth something.', col: GOLD, at: [0, 2.4] },
        { icon: 'hourglass', h: 'Little time value left', p: 'Nothing much to throw away by exercising.', col: GOLD, at: [0, 4.4] },
        { icon: 'cal', h: 'Calls: a dividend bigger than the time value', p: 'Usually exercised the day before the ex-dividend date.', col: DN, at: [1, .3] }],
      beats: ['That gives the main warning signs. Early assignment is more likely when the option is in the money, and most of its time value is gone.', 'For calls there is one more. If the dividend is bigger than the call\'s remaining time value, the owner has a reason to exercise, usually on the day before the ex-dividend date, to collect the dividend.'] },

    { id: 'example', chap: 'Example', type: 'formula', kick: 'Example · a covered call before the dividend · DEMO is a made-up stock', label: 'DEMO $31 · short $30 call · 10 days left · call $1.05',
      formula: 'DIVIDEND $0.50 > TIME VALUE $0.05', fsize: 92,
      lines: [{ html: '$1.00 in the money · time value $1.05 − $1.00 = <b style="color:var(--gold)">$0.05</b>', at: [1, .3] }, { html: 'Ex-dividend in 3 days · dividend <b style="color:var(--gold)">$0.50</b>', at: [2, .3] }, { html: 'Owner exercises the day before: <span style="color:var(--up)">+$0.50</span>, <span style="color:var(--down)">−$0.05</span>', at: [3, .3] }],
      big: { html: 'EXPECT ASSIGNMENT', col: DN, at: [4, .3] }, bsize: 90,
      beats: ['Here is an example. You own one hundred shares of DEMO at thirty-one dollars, and sold a thirty dollar call. It expires in ten days, and trades at one oh five.', 'The call is one dollar in the money, so its time value is only five cents.', 'DEMO goes ex-dividend in three days, with a fifty cent dividend.', 'An owner who exercises the day before collects fifty cents, and gives up five cents of time value. So exercise is likely.', 'You would sell your hundred shares at thirty dollars, for three thousand, and not receive the fifty dollar dividend. When the dividend is bigger than the time value left, expect assignment before the ex-date.'] },

    { id: 'check', chap: 'The dividend check', kick: 'The dividend check for covered calls · $0.50 dividend',
      beats: ['Here is the check. A call one dollar in the money, priced at one oh five, has five cents of time value. Less than the dividend: early exercise is likely.', 'Priced at one eighty, it has eighty cents of time value, more than the dividend: less likely. And an out-of-the-money call has nothing to gain from exercising.'],
      draw(t, c, el) {
        const R = [['$1.00 in the money', '$1.05', '$0.05', 'Likely', DN], ['$1.00 in the money', '$1.80', '$0.80', 'Less likely', GOLD], ['Out of the money', '$0.40', '$0.40', 'Unlikely', UP]];
        const cell = (v, i, hd, col) => `<div style="flex:${i === 0 ? 1.5 : 1};text-align:${i === 0 ? 'left' : 'right'};${hd ? 'font:600 22px/1.2 Plex;letter-spacing:.1em;text-transform:uppercase;color:var(--muted)' : `font:500 34px/1 Mono;color:${col || 'var(--text)'}`}">${v}</div>`;
        const h = once(el, `${kickHtml('The dividend check for covered calls · $0.50 dividend')}<div class="abs card" style="left:150px;top:250px;width:1620px;padding:34px 50px">
          <div style="display:flex;gap:30px;padding-bottom:20px;border-bottom:2px solid #24304a">${['Call', 'Call price', 'Time value', 'Early exercise?'].map((v, i) => cell(v, i, 1)).join('')}</div>
          ${R.map((r) => `<div class="tr" style="display:flex;gap:30px;padding:26px 0;border-bottom:1px solid #1c2537">${r.slice(0, 4).map((v, i) => cell(v, i, 0, i === 3 ? r[4] : i === 2 ? 'var(--gold)' : null)).join('')}</div>`).join('')}</div>`);
        h.querySelectorAll('.tr').forEach((d, i) => show(d, pr(t, i === 0 ? at(c, 0) + 1 : at(c, 1) + (i === 1 ? .3 : 4.4), .5), 14));
      } },

    { id: 'expiry', chap: 'At expiration', type: 'cards', head: 'AT <span style="color:var(--gold)">EXPIRATION</span>',
      cards: [{ icon: 'check', h: 'Automatic at 1 cent', p: 'OCC exercises options $0.01 or more in the money, unless told otherwise.', col: GOLD, at: [0, 0.3] },
        { icon: 'clock', h: 'After-hours surprises', p: 'An option that looked out of the money at the close can still be assigned.', col: DN, at: [0, 4.6] },
        { icon: 'shield', h: 'Only a buy-back is sure', p: 'Close the option to remove the risk. Or have the cash or shares ready.', col: UP, at: [2, 0.3] }],
      beats: ['At expiration, the OCC exercises options that close a cent or more in the money automatically, unless the owner says otherwise.', 'And owners can still decide after moves in after-hours trading, so a short option that looks out of the money at the close can still be assigned.', 'The only sure way to avoid assignment is to buy the option back. If assignment is fine with you, as in the wheel, make sure the cash or shares are there.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'cal', h: '"Only at expiration"', p: 'You can be assigned any trading day.', col: DN, at: 1 },
        { icon: 'coin', h: 'Ignoring the ex-dividend date', p: 'On an in-the-money covered call.', col: DN, at: 2 },
        { icon: 'clock', h: 'Just out of the money', p: 'Into expiration, then an after-hours move.', col: DN, at: 3 },
        { icon: 'cash', h: 'No cash for the shares', p: 'Selling puts you cannot take.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Assuming you can only be assigned at expiration.', 'Ignoring the ex-dividend date on an in-the-money covered call.', 'Leaving a short option just out of the money into expiration, and being surprised by an after-hours move.', 'And selling puts without the cash to take the shares.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'SEE IT <span style="color:var(--gold)">COMING</span>',
      items: [{ icon: 'cal', h: 'US stock options can be exercised on any trading day', p: 'Risk rises in the money with little time value.', col: GOLD },
        { icon: 'coin', h: 'Calls: watch for a dividend larger than the time value left', col: DN },
        { icon: 'shield', h: 'Only buying the option back removes the risk', p: 'At expiry, 1 cent or more in the money is exercised automatically.', col: UP }],
      beats: ['So, remember. US stock options can be exercised on any trading day, and the risk rises when the option is in the money, with little time value.', 'For calls, watch for a dividend larger than the time value left.', 'And only buying the option back removes the risk. At expiry, options a cent or more in the money are exercised automatically.'] },
  ],
});
