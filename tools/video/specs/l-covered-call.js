// Covered calls (Options & the Wheel · lesson 8). Example from the lesson: 100 DEMO bought at $50, trading $50; sell one $52.50
// call (30 days) for $0.80 = $80. Below $52.50: keep shares + $80 = 1.6%. Above: sold at $52.50, $2.50 + $0.80 = $3.30 = $330
// = 6.6%. At $45: −$5 + $0.80 = −$4.20 = −$420; breakeven $49.20. Strike table (model prices from the lesson's deep section,
// $50 stock, 30 days, 30% vol): $50 ≈ $1.80 / 3.6% / ~50%; $52.50 ≈ $0.80 / 6.6% / ~28%; $55 ≈ $0.33 / 10.7% / ~13%.
VIDEO({
  id: 'l-covered-call', label: 'Options & the Wheel · Lesson 8', url: 'firedbunny.com/lessons/covered-calls',
  endLine: 'Try different strikes in the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Options & the Wheel · lesson 8', title: ['COVERED ', 'CALLS'], size: 200,
      sub: 'Sell someone the right to buy your shares<br>at a higher price, and get <span style="color:var(--gold)">paid now</span>',
      beats: ['A covered call turns some of a stock\'s future upside into cash today.', 'You keep the downside.'] },

    { id: 'what', chap: 'The trade', type: 'formula', kick: 'What "covered" means', label: 'A covered call',
      formula: '100 SHARES + 1 SHORT CALL', fsize: 116,
      lines: [{ html: 'The buyer pays you a <b style="color:var(--gold)">premium</b> today', at: [0, 2.4] }, { html: 'for the right to buy your shares at the <b style="color:var(--gold)">strike</b>', at: [0, 4.4] }, { html: 'You already own the shares, so the call is <b style="color:var(--up)">covered</b>', at: [1, .3] }],
      beats: ['When you own at least one hundred shares, you can sell a call option against them. The buyer pays you a premium today, for the right to buy your shares at the strike price until the option expires.', 'Because you already own the shares you might have to deliver, the call is covered.'] },

    { id: 'outcomes', chap: 'Two outcomes', type: 'versus', kick: 'At expiration',
      left: { h: 'Below the strike', icon: 'check', col: UP, at: 0, items: ['The call usually expires worthless', 'You keep the shares and the premium', 'You can sell another call'] },
      right: { h: 'Above the strike', icon: 'coin', col: GOLD, at: 1, items: ['Your shares are likely called away', 'You sell them at the strike', 'You keep the premium'] },
      beats: ['At expiration there are two outcomes. If the stock is below the strike, the call usually expires worthless. You keep the shares and the premium, and can sell another call.', 'If the stock is above the strike, your shares are likely to be called away. You sell them at the strike, and keep the premium.'] },

    { id: 'example', chap: 'Example', type: 'payoff', kick: 'Example · 100 DEMO at $50, sell a $52.50 call for $0.80', note: 'DEMO is a made-up stock. Hypothetical example, not a recommendation.',
      f: (x) => (Math.min(x, 52.5) - 50 + .8) * 100, x: [42, 58], y: [-800, 500], xt: [42, 46, 50, 54, 58], yt: [-600, -400, -200, 0, 200, 400], at: [0, .3],
      marks: [{ x: 50, label: 'flat: +$80 · 1.6%', col: GOLD, at: [1, .6], dy: -50 }, { x: 54, label: 'called away: +$330 · 6.6%', col: UP, at: [2, .6], dy: -50 }, { x: 49.2, y: 0, label: 'breakeven $49.20', col: GOLD, at: [3, 3], dy: 50, al: 'r', dx: -10 }, { x: 45, label: '−$420 at $45', col: DN, at: [3, .6], dy: 50 }],
      zones: [{ x: 55.3, y: -250, label: 'gains above $52.50 go to the buyer', col: MUT, at: [4, .6] }],
      beats: ['Here is an example. You own one hundred shares of DEMO, bought at fifty dollars. You sell one fifty-two fifty call, expiring in thirty days, for eighty cents, and collect eighty dollars.', 'If DEMO ends below fifty-two fifty, the call expires. You keep the shares and the eighty dollars: one point six percent in a month.', 'If DEMO ends above fifty-two fifty, your shares are sold at fifty-two fifty. Your profit is two fifty plus eighty cents: three thirty a share, or six point six percent.', 'If DEMO falls to forty-five, you lose five dollars a share on the shares, and keep eighty cents. You are down four hundred twenty dollars. Your breakeven is forty-nine twenty.', 'You traded the gain above fifty-two fifty for eighty dollars now. And the cushion on the downside is only that eighty dollars.'] },

    { id: 'strike', chap: 'Choosing the strike', kick: '$50 stock · 30 days · 30% volatility · model prices',
      beats: ['The strike is the price you are agreeing to sell at. At the money, the call pays about a dollar eighty, but you are called away about half the time.', 'Further out, at fifty-five, it pays about thirty-three cents, with only about a thirteen percent chance of being called. A closer strike pays more now, but caps you sooner. And keep the strike above what you paid for the shares.'],
      draw(t, c, el) {
        const R = [['$50 (at the money)', '≈ $1.80', '3.6%', '≈ 50%'], ['$52.50', '≈ $0.80', '6.6%', '≈ 28%'], ['$55', '≈ $0.33', '10.7%', '≈ 13%']];
        const cell = (v, i, hd) => `<div style="flex:${i === 0 ? 1.4 : 1};text-align:${i === 0 ? 'left' : 'right'};${hd ? 'font:600 22px/1.2 Plex;letter-spacing:.1em;text-transform:uppercase;color:var(--muted)' : 'font:500 36px/1 Mono;color:var(--text)'}">${v}</div>`;
        const h = once(el, `${kickHtml('$50 stock · 30 days · 30% volatility · model prices')}<div class="abs card" style="left:150px;top:250px;width:1620px;padding:34px 50px">
          <div style="display:flex;gap:30px;padding-bottom:20px;border-bottom:2px solid #24304a">${['Strike', 'Premium', 'Return if called', 'Chance of being called'].map((v, i) => cell(v, i, 1)).join('')}</div>
          ${R.map((r) => `<div class="tr" style="display:flex;gap:30px;padding:26px 0;border-bottom:1px solid #1c2537">${r.map((v, i) => cell(v, i)).join('')}</div>`).join('')}</div>
          <div class="abs ar" style="left:150px;top:720px;font:500 30px/1.4 Plex;color:var(--text)">Closer strike: <b style="color:var(--gold)">more premium</b>, capped sooner, called away more often</div>`);
        h.querySelectorAll('.tr').forEach((d, i) => show(d, pr(t, i === 0 ? at(c, 0) + 1 : at(c, 1) + (i === 1 ? .3 : 1.6), .5), 14));
        show(h.querySelector('.ar'), pr(t, at(c, 1) + 6, .5), 14);
      } },

    { id: 'fit', chap: 'When it fits', type: 'cards', head: 'WHEN IT <span style="color:var(--gold)">FITS</span>', perRow: 4, height: 400,
      cards: [{ icon: 'up', h: 'Flat to slowly rising', p: 'A neutral to moderately bullish view.', col: UP, at: [0, .4] },
        { icon: 'rocket', h: 'Not a big rally', p: 'The gain above the strike goes to the buyer.', col: DN, at: [0, 4] },
        { icon: 'down', h: 'Not a big fall', p: 'The premium is a small cushion.', col: DN, at: [0, 7] },
        { icon: 'hourglass', h: 'Time helps you', p: 'Each day the call is worth a little less.', col: INFO, at: [1, .3] }],
      beats: ['A covered call fits a neutral to moderately bullish view. It is a poor fit if you expect a big rally, because the gain above the strike goes to the buyer, or a big fall, because the premium is a small cushion.', 'Time decay works for you: each day the call is worth a little less. Rising volatility works against you, if you want to buy the call back.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'down', h: 'A strike below cost', p: 'A rally then locks in a loss.', col: DN, at: 1 },
        { icon: 'shield', h: 'Premium as protection', p: 'It only covers a fall as large as itself.', col: DN, at: 2 },
        { icon: 'cal', h: 'The ex-dividend date', p: 'An in-the-money call can be exercised early.', col: DN, at: 3 },
        { icon: 'heart', h: 'Shares you\'d hate to sell', p: 'Then paying up to buy the call back.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Selling a call below what you paid, so a rally locks in a loss.', 'Treating the premium as protection. It only covers a fall as large as the premium.', 'Forgetting the ex-dividend date. An in-the-money call can be exercised early, and you miss the dividend.', 'And selling calls on a stock you would hate to sell, then paying up to buy them back after a rally.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'UPSIDE FOR <span style="color:var(--gold)">CASH NOW</span>',
      items: [{ icon: 'layers', h: '100 shares plus one short call', p: 'Best case = strike − cost + premium. Breakeven = cost − premium.', col: GOLD },
        { icon: 'up', h: 'It suits a flat to slowly rising stock', col: UP },
        { icon: 'scale', h: 'You keep the downside and give up the upside above the strike', col: DN }],
      beats: ['So, remember. A covered call is one hundred shares plus one short call. The best case is the strike, minus your cost, plus the premium.', 'It suits a flat to slowly rising stock.', 'You keep the downside, and give up the upside above the strike.'] },
  ],
});
