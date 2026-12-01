// Trading psychology (Execution & Habits · lesson 3). Restates the lesson. Example: DEMO premarket high $40.20; $10,000
// account, 1% = $100; entry $40.25, stop $39.95, target $40.85. Checked: 40.25 − 39.95 = 0.30; 40.85 − 40.25 = 0.60 = 2R;
// 100 ÷ 0.30 = 333; chase at 40.70: risk 40.70 − 39.95 = 0.75, reward 40.85 − 40.70 = 0.15; 0.75 ÷ 0.15 = 5.
VIDEO({
  id: 'l-psychology', label: 'Execution & Habits · Lesson 3', url: 'firedbunny.com/lessons/trading-psychology',
  endLine: 'Print the pre-trade checklist from the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Execution & Habits · lesson 3', title: ['TRADING ', 'PSYCHOLOGY'], size: 200,
      sub: 'A strategy only works <span style="color:var(--gold)">if you follow it</span>',
      beats: ['A strategy only works if you follow it.', 'Most account damage comes from broken rules, so build habits that protect you from yourself.'] },

    { id: 'fear', chap: 'Fear and greed', type: 'versus', kick: 'Same strategy, opposite results: it is what you do with money on the line',
      left: { h: 'Greed', icon: 'up', col: GOLD, at: 0, items: ['Sizing up', 'Chasing a stock that already ran', 'Holding a winner past your target'] },
      right: { h: 'Fear', icon: 'down', col: DN, at: 1, items: ['Skipping good setups after a loss', 'Dumping a good trade at the first wiggle', 'Both feel smart in the moment'] },
      beats: ['Two traders can use the same strategy and get opposite results. Greed makes you size up, chase a stock that already ran, or hold a winner past your target, hoping for more.', 'Fear makes you skip good setups after a loss, or dump a good trade at the first wiggle. Both feel like smart decisions in the moment.'] },

    { id: 'traps1', chap: 'The thinking traps', type: 'cards', head: 'THE THINKING <span style="color:var(--gold)">TRAPS</span>',
      cards: [{ icon: 'scale', h: 'Loss aversion', p: 'A loss hurts about twice as much as a gain feels good.', col: DN, at: [0, .3] },
        { icon: 'rocket', h: 'FOMO', p: 'Buying late, far from any level, with no place for a stop.', col: GOLD, at: [1, .3] },
        { icon: 'fire', h: 'Revenge trading', p: 'A worse setup at a bigger size, to win it back now.', col: DN, at: [2, .3] }],
      beats: ['Loss aversion: a loss hurts roughly twice as much as an equal gain feels good. So you hold losers to avoid making the loss real, and sell winners early.', 'FOMO, fear of missing out: a stock is flying, everyone is talking about it, and you buy late, far from any level, with no sensible place for a stop.', 'Revenge trading: after a loss, you want the money back right now, so you take a worse setup at a bigger size.'] },

    { id: 'traps2', chap: 'The thinking traps', type: 'cards', head: 'THREE <span style="color:var(--gold)">MORE</span>',
      cards: [{ icon: 'up', h: 'Overconfidence', p: 'Five winners feel like skill. Size goes up before the normal losing run.', col: GOLD, at: [0, .3] },
        { icon: 'search', h: 'Confirmation bias', p: 'Reading only what agrees with your trade.', col: INFO, at: [1, .3] },
        { icon: 'clock', h: 'Recency bias', p: 'Dropping a strategy after three losses.', col: VIOLET, at: [2, .3] }],
      beats: ['Overconfidence after a streak: five winners in a row feel like pure skill. You raise size and loosen your rules, right before the normal losing run arrives.', 'Confirmation bias: you read only the news and posts that agree with your trade, and ignore the chart telling you that you are wrong.', 'Recency bias: the last few trades feel like the whole story. Three losses, and you drop a strategy that works over a hundred trades.'] },

    { id: 'checklist', chap: 'Rules do the hard part', type: 'timeline', kick: 'A pre-trade checklist · decide before the emotions show up', head: 'ANY "NO" <span style="color:var(--down)">MEANS SKIP</span>',
      steps: [{ n: '01', h: 'My setup?', p: 'At a level I marked before the open.', col: INFO, at: [1, .3] },
        { n: '02', h: 'Stop and target?', p: 'Target at least 2R away.', col: GOLD, at: [1, 2.6] },
        { n: '03', h: 'Size?', p: 'Risk 1% of the account or less.', col: UP, at: [1, 4.4] },
        { n: '04', h: 'Limit and calm?', p: 'Under my daily loss limit, and calm.', col: VIOLET, at: [1, 6.4] }],
      beats: ['You can\'t switch emotions off, but you can make your decisions before they show up. Write your entry, stop, target and size before you click. And when you feel an urge, name it: saying "this is FOMO" is often enough to slow you down.', 'Then run a checklist. Is this one of my setups, at a level I marked before the open? Where is my stop, and is the target at least two R away? Does my size risk one percent or less? Am I under my daily loss limit, and calm?', 'Any no means skip the trade. There is always another one.'] },

    { id: 'plan', chap: 'Example', type: 'timeline', kick: 'Example · DEMO, a made-up stock · $10,000 account, 1% = $100 a trade',
      steps: [{ n: 'SETUP', h: 'Retest of $40.20', p: 'The premarket high, marked before the open.', col: INFO, at: [0, .3] },
        { n: 'PLAN', h: 'Entry $40.25', p: 'Stop $39.95 (30¢). Target $40.85: 60¢, or 2R.', col: GOLD, at: [1, .3] },
        { n: 'SIZE', h: '$100 ÷ 30¢ = 333', p: 'Under the daily limit, calm. Every box checked.', col: UP, at: [2, .3] }],
      beats: ['Here is the checklist on one trade. You marked DEMO\'s premarket high at forty twenty. DEMO breaks above it on strong volume, pulls back, and holds the level. That retest is one of your setups.', 'Entry forty twenty-five, stop thirty-nine ninety-five under the level, so you risk thirty cents a share. The target of forty eighty-five is sixty cents away: two R.', 'A hundred dollars divided by thirty cents is three hundred thirty-three shares. You are under your daily limit and calm, so every box is checked.'] },

    { id: 'chase', lsize: 38, chap: 'Example', type: 'formula', kick: 'Before your limit fills, DEMO spikes to $40.70', label: 'Buying now, at market, with the same stop and target',
      formula: 'RISK 75¢ TO MAKE 15¢', fsize: 130,
      lines: [{ html: 'The checklist fails: cancel, and wait for the next retest', at: [0, 4] }, { html: 'Skipping cost nothing. The chase risked <b style="color:var(--down)">5×</b> the possible reward.', at: [1, .3] }],
      beats: ['Then, before your limit order fills, DEMO spikes to forty seventy. FOMO says buy now, at market. But with the same stop, you would risk seventy-five cents to make fifteen. The checklist fails, so you cancel and wait.', 'Skipping the chase cost nothing. Taking it would have risked five times the possible reward.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'up', h: 'Sizing up after a streak', p: 'The next normal losing run costs twice as much.', col: DN, at: 1 },
        { icon: 'shield', h: 'Moving the stop', p: 'A small planned loss becomes a large one.', col: DN, at: 2 },
        { icon: 'search', h: 'Only bullish posts', p: 'They hide the warning signs.', col: DN, at: 3 },
        { icon: 'clock', h: 'Quitting after 3 losses', p: 'Judge a method over 30+ trades.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Raising size after a winning streak. Part of the streak was luck, and the next normal losing run now costs twice as much.', 'Moving the stop just a little, to give the trade room. A small planned loss becomes a large unplanned one.', 'Reading only bullish posts about a stock you own. Confirmation bias hides the warning signs on the chart.', 'And dropping a tested strategy after three losses. Judge a method over thirty or more trades.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'FOLLOW <span style="color:var(--gold)">THE PLAN</span>',
      items: [{ icon: 'book', h: 'Follow the plan you wrote with a clear head', col: GOLD },
        { icon: 'eye', h: 'Name the urge: FOMO, revenge, overconfidence', col: INFO },
        { icon: 'check', h: 'Run the checklist on every trade. Any "no" means skip.', col: UP },
        { icon: 'heart', h: 'Never move a stop further away. Trade a size you can sleep with.', col: DN }],
      beats: ['So, remember. Most account damage comes from broken rules, so follow the plan you wrote with a clear head.', 'Name the urge: FOMO, revenge, overconfidence. Naming it slows you down.', 'Run a pre-trade checklist on every trade. Any no means skip.', 'Never move a stop further away, stop for the day at your loss limit, and trade a size you can sleep with.'] },
  ],
});
