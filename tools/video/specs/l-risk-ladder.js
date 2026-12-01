// The risk ladder (Market Basics · lesson 4). Example from the lesson: $20,000 split across the ladder, a bad year:
// bonds −10% ($400), index fund −30% ($3,000), one $750 stock −60% ($450), options −100% ($500) = $4,350, about 22%.
const RUNGS = [['Cash', 'barely moves', INFO, .04], ['Bonds', 'move a little', UP, .12], ['Index fund', 'can fall by a third in a bad year', GOLD, .35], ['Single stock', 'can go to zero', FLAME, .7], ['Options', 'can lose everything in days', DN, 1]];
VIDEO({
  id: 'l-risk-ladder', label: 'Market Basics · Lesson 4', url: 'firedbunny.com/lessons/risk-ladder',
  endLine: 'Try a good year and a bad year on the ladder',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Market Basics · lesson 4', title: ['THE RISK ', 'LADDER'], size: 200,
      sub: 'Cash, bonds, funds, stocks and options,<br>ranked from <span style="color:var(--info)">calm</span> to <span style="color:var(--down)">wild</span>',
      beats: ['Every investment sits somewhere on a ladder.', 'Each step up offers more possible reward, and asks you to accept bigger, faster losses.'] },

    { id: 'ladder', chap: 'The rungs', kick: 'From calm to wild',
      beats: ['Cash in a savings account barely moves.', 'Bonds move a little.', 'A broad index fund can fall by a third in a bad year.', 'A single company can go to zero.', 'And an option can lose everything in days.'],
      draw(t, c, el) {
        let s = DEFS; const k0 = pr(t, .1, .6);
        s += `<g opacity="${k0}"><line x1="230" x2="230" y1="180" y2="860" stroke="#3a4766" stroke-width="10" stroke-linecap="round"/><line x1="560" x2="560" y1="180" y2="860" stroke="#3a4766" stroke-width="10" stroke-linecap="round"/></g>`;
        RUNGS.forEach(([name, desc, col, amp], i) => { const y = 790 - i * 140, k = pr(t, at(c, i) - .1, .5); const lit = k > 0;
          s += `<rect x="215" y="${y - 10}" width="360" height="20" rx="10" fill="${lit ? col : '#2a3550'}" opacity="${lit ? 1 : .6}"/>`;
          if (!lit) return;
          s += `<g opacity="${k}" transform="translate(${30 * (1 - eo(k))},0)"><text x="640" y="${y - 12}" font-size="40" font-weight="700" fill="${INK}">${name}</text><text x="640" y="${y + 30}" font-size="28" fill="${TXT}">${desc}</text>`;
          const pts = []; const drop = i >= 3 ? eio(pr(t, at(c, i) + 1.2, 1.6)) : 0;
          for (let j = 0; j <= 160; j++) { const u = j / 160; let v = Math.sin(u * 22 + t * 3 + i) * .5 + noise(u * 14 + t * 1.5, i + 1) * .8; v *= amp * 48;
            if (i === 2) v += eio(clamp((u - .4) * 2.5)) * 34 * eio(pr(t, at(c, 2) + 1, 1.4)); if (i >= 3) v += clamp((u - .45) * 2.2) * 80 * drop * (i === 4 ? 1.3 : 1);
            pts.push([1180 + u * 520, y + v]); }
          s += `<polyline points="${pts.map((p) => p.map((n) => n.toFixed(1)).join(',')).join(' ')}" fill="none" stroke="${col}" stroke-width="4" stroke-linejoin="round"/></g>`; });
        s += tag(230, 905, 'CALM', INFO, { fs: 22, op: k0 }) + tag(230, 140, 'WILD', DN, { fs: 22, op: pr(t, at(c, 4), .5) });
        svgOf(el).innerHTML = s;
      } },

    { id: 'tradeoff', chap: 'Risk and reward', type: 'line', kick: 'Risk and reward rise together',
      x: [0, 5.4], y: [0, 10], xt: [1, 2, 3, 4, 5], xfmt: (v) => ['', 'Cash', 'Bonds', 'Index fund', 'Stock', 'Options'][v], xl: 'RISK →', yl: 'POSSIBLE REWARD ↑',
      series: [{ f: (x) => .25 * x * x + .3 * x, at: [0, .3], dur: 2.6, col: GOLD, fill: 'gGold' }],
      marks: [1, 2, 3, 4, 5].map((x, i) => ({ x, label: ['calm', 'steady', 'swings', 'big swings', 'wild'][i], col: RUNGS[i][2], at: [0, .6 + i * .45] })),
      msg: { html: 'LONG-TERM MONEY: <span style="color:var(--info)">LOWER RUNGS</span><br>A SMALL SLICE <span style="color:var(--down)">UP TOP</span>', at: 1, x: 300, y: 300, size: 70 },
      beats: ['Higher possible reward always comes with higher risk. Nobody gets the upside without accepting the downside.', 'That is why most people keep their long-term money on the lower rungs, and use only a small slice for the top ones.'] },

    { id: 'split', chap: 'Example', type: 'donut', kick: 'Example · spreading $20,000 across the ladder', center: '$20,000',
      parts: [{ label: 'Cash', v: 4000, show: '$4,000', col: INFO, at: [0, 2.6] }, { label: 'Bonds', v: 4000, show: '$4,000', col: UP, at: [0, 4.2] }, { label: 'Index fund', v: 10000, show: '$10,000', col: GOLD, at: [0, 5.6] }, { label: 'Two stocks', v: 1500, show: '$1,500', col: FLAME, at: [0, 7.6] }, { label: 'Options', v: 500, show: '$500', col: DN, at: [0, 9.4] }],
      beats: ['Here is an example. You split twenty thousand dollars: four thousand in cash, four thousand in bonds, ten thousand in an index fund, fifteen hundred across two stocks, and five hundred for options.'] },

    { id: 'badyear', chap: 'A bad year', type: 'bars', kick: 'Then a bad year hits · what each rung loses', max: 3200, fmt: (v) => '−' + money(v),
      items: [{ label: 'Cash', sub: 'untouched', v: 0, col: INFO, at: [1, .4], fmt: () => '$0' }, { label: 'Bonds', sub: '−10%', v: 400, col: UP, at: [1, 1.6] }, { label: 'Index fund', sub: '−30%', v: 3000, col: GOLD, at: [1, 3.4] }, { label: 'One stock', sub: '−60% of $750', v: 450, col: FLAME, at: [1, 6.4] }, { label: 'Options', sub: 'expire worthless', v: 500, col: DN, at: [1, 8.4] }],
      notes: [{ html: 'Total <b style="color:var(--down)">−$4,350</b> · about <b style="color:var(--down)">−22%</b> · your $4,000 of cash is ready to buy at lower prices', at: 2, until: 3 }, { html: 'The same $20,000 all in options: <b style="color:var(--down)">−$20,000</b>. All of it.', at: 3 }],
      beats: ['Then a bad year hits. Bonds fall ten percent, the index fund falls thirty, one of the two stocks falls sixty, and the options expire worthless.', 'Your losses: four hundred on bonds, three thousand on the index fund, four hundred and fifty on the stock, and five hundred on the options. Four thousand three hundred and fifty, in total.', 'You are down about twenty-two percent. It hurts. But your four thousand in cash is untouched, and ready to buy at lower prices.', 'Put the same twenty thousand entirely into options, and that bad year would have taken all of it.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '3 MISTAKES <span style="color:var(--down)">TO AVOID</span>',
      cards: [{ icon: 'cal', h: 'Next year\'s money, top rungs', p: 'Money you need within a year does not belong on the top of the ladder.', col: DN, at: 1 },
        { icon: 'eye', h: 'Judging by last year', p: 'A calm year says little about the next bad one.', col: DN, at: 2 },
        { icon: 'pie', h: 'One winner takes over', p: 'Letting one winning position grow until it dominates the account.', col: DN, at: 3 }],
      beats: ['Three mistakes to avoid.', 'Putting money you need within a year on the top rungs of the ladder.', 'Judging risk by last year\'s returns. A calm year says little about the next bad one.', 'And letting one winning position grow, until it dominates the whole account.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'THE RISK <span style="color:var(--gold)">LADDER</span>',
      items: [{ icon: 'ladder', h: 'Risk and reward rise together', col: GOLD },
        { icon: 'down', h: 'Index funds have fallen more than 30% in bad years', p: 'Single stocks and bought options can go to zero.', col: DN },
        { icon: 'shield', h: 'Size each rung so a bad year cannot wreck you', col: UP }],
      beats: ['So, remember. Risk and reward rise together.', 'Index funds have fallen more than thirty percent in bad years. Single stocks and bought options can go to zero.', 'So size each rung, so that a bad year cannot wreck you.'] },
  ],
});
