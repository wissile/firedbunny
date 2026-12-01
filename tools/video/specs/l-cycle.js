// The business cycle, sectors and recessions (Economic Data & the Calendar · lesson 6). Restates the lesson (readings as of
// October 2026; sector tendencies from Fidelity's study as the lesson cites it). Example: $100,000 at 68/32, target 60/40.
// Checked: 68% − 60% = 8% of 100,000 = 8,000.
VIDEO({
  id: 'l-cycle', label: 'Economic Data & the Calendar · Lesson 6', url: 'firedbunny.com/lessons/business-cycle-sectors-and-recessions',
  endLine: 'Read the whole dashboard in the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Economic Data & the Calendar · lesson 6', title: ['THE BUSINESS ', 'CYCLE'], size: 200,
      sub: 'Sectors and recessions:<br>stocks usually <span style="color:var(--gold)">turn first</span>',
      beats: ['Economies move in cycles.', 'A few leading indicators hint at the phase, and different sectors have tended to lead in each one.'] },

    { id: 'phases', chap: 'Four phases', type: 'timeline', kick: 'From 1945 to 2020, expansions averaged about 64 months; contractions about 10', head: 'FOUR <span style="color:var(--gold)">PHASES</span>',
      steps: [{ n: 'EARLY', h: 'Climbing out', p: 'Low rates, profits rebound fast.', col: UP, at: [0, 0.3] },
        { n: 'MID', h: 'Steady growth', p: 'Usually the longest phase.', col: INFO, at: [0, 2.6] },
        { n: 'LATE', h: 'Slowing', p: 'High inflation and rates. Margins squeezed.', col: GOLD, at: [0, 4.4] },
        { n: 'RECESSION', h: 'Falling', p: 'Output and jobs fall. The Fed cuts.', col: DN, at: [0, 7] }],
      beats: ['Early cycle: the economy climbs out of a recession, rates are low, and profits rebound fast. Mid cycle: steady growth, usually the longest phase.', 'Late cycle: growth slows, inflation and rates are high, and margins get squeezed. Recession: output and jobs fall, and the Fed cuts rates.', 'The National Bureau of Economic Research dates US recessions, usually many months after they start. From 1945 to 2020, the average expansion lasted about sixty-four months, and the average contraction about ten.'] },

    { id: 'leading', chap: 'Leading indicators', type: 'cards', head: 'LEADING INDICATORS · <span style="color:var(--gold)">OCTOBER 2026</span>', perRow: 4, height: 420,
      cards: [{ icon: 'percent', h: 'Yield curve', p: '10-year 0.33 above the 2-year: positive, but flat.', col: GOLD, at: [0, 0.3] },
        { icon: 'user', h: 'Jobless claims', p: 'About 199,000 a week. A steady rise is the warning.', col: INFO, at: [0, 3.4] },
        { icon: 'building', h: 'ISM PMI', p: '54.5 in September. Below 50 is shrinking.', col: UP, at: [1, 0.3] },
        { icon: 'flag', h: 'The Sahm rule', p: '0.00. Recessions usually began by 0.5.', col: VIOLET, at: [1, 3] }],
      beats: ['Leading indicators worth watching: the yield curve, where inversions came before most past recessions, though the long 2022 inversion has been a false alarm so far. And weekly jobless claims, where a steady rise means layoffs are spreading.', 'The ISM PMI and new orders, where below fifty means shrinking.', 'And the Sahm rule: when the three-month average unemployment rate rises half a point above its low of the past year, past recessions had usually begun. In October 2026 it read zero. No single signal is perfect.'] },

    { id: 'sectors', chap: 'Sector rotation', type: 'timeline', kick: 'Fidelity\'s study of US cycles since 1962 · seven full cycles · a tendency, not a rule',
      steps: [{ n: 'EARLY', h: 'Cyclicals', p: 'Discretionary, real estate, industrials, financials, tech, materials.', col: UP, at: [0, .3] },
        { n: 'MID', h: 'Technology', p: '', col: INFO, at: [0, 5] },
        { n: 'LATE', h: 'Energy first', p: 'Materials, health care, staples, utilities.', col: GOLD, at: [1, .3] },
        { n: 'RECESSION', h: 'Defensives', p: 'Staples, utilities, health care.', col: DN, at: [1, 4] }],
      beats: ['Fidelity\'s study of US cycles since 1962 found these tendencies. Early cycle: consumer discretionary, real estate, industrials, financials, technology and materials led. Mid cycle: technology.', 'Late cycle: energy, the most consistent, plus materials, health care, staples and utilities. And in recession: staples, utilities and health care. The study covers only seven full cycles, so it is a tendency, not a rule.'] },

    { id: 'first', chap: 'Stocks move first', type: 'timeline', kick: 'The market looks ahead, so it usually turns before the data',
      steps: [{ n: '2007–09', h: 'Peak Oct 2007', p: 'Bottom March 2009, 3 months before the end.', col: INFO, at: [0, .3] },
        { n: '2020', h: 'Bottom in March', p: 'Recession: February to April.', col: UP, at: [1, .3] },
        { n: '1990–91', h: 'Bottom Oct 1990', p: 'Recession ended March 1991.', col: VIOLET, at: [1, 3] },
        { n: '2001', h: 'The exception', p: 'Stocks fell until October 2002.', col: DN, at: [2, .3] }],
      beats: ['Stocks usually turn before the economy. In 2007, stocks peaked two months before the recession began, and bottomed in March 2009, three months before it ended.', 'In 2020, the recession ran from February to April, and stocks bottomed in March. In 1990, stocks bottomed in October, and the recession ended the following March.', 'The exception was 2001: the recession ended in November, but the dot-com bear market kept falling until October 2002. Waiting for the economy to look healthy has often meant buying back much higher.'] },

    { id: 'example', chap: 'Example', type: 'timeline', kick: 'Example · a late-cycle dashboard · illustrative readings, not today\'s data',
      steps: [{ n: 'CURVE', h: '−0.4 → +0.6', p: 'Turning positive after an inversion.', col: GOLD, at: [0, .3] },
        { n: 'CLAIMS', h: '210K → 260K', p: 'And the ISM PMI slips to 48.', col: DN, at: [1, .3] },
        { n: 'SAHM', h: '0.4', p: 'Close to the 0.5 trigger.', col: DN, at: [2, .3] },
        { n: 'SAM', h: 'Rebalances', p: '68/32 back to 60/40: sell $8,000 of stocks.', col: UP, at: [3, .3] }],
      beats: ['Over three months, the yield curve goes from minus point four to plus point six, as short-term rates fall: after being inverted, it is turning positive again.', 'Weekly jobless claims climb from two hundred ten thousand to two hundred sixty thousand, and the ISM PMI slips to forty-eight: factories are shrinking.', 'The Sahm rule reads point four, close to the trigger. Three of four lights are amber or red, pointing to late cycle.', 'Sam\'s hundred thousand dollar portfolio has drifted to sixty-eight percent stocks. Instead of guessing, Sam rebalances to sixty-forty: sell eight thousand of stocks, buy eight thousand of bonds. No forecast needed.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'warn', h: 'One signal, sell all', p: 'The 2022–24 inversion was a false alarm.', col: DN, at: 1 },
        { icon: 'clock', h: 'Waiting for the call', p: 'It comes after stocks bottom.', col: DN, at: 2 },
        { icon: 'up', h: 'Last cycle\'s winners', p: 'Check conditions still match.', col: DN, at: 3 },
        { icon: 'book', h: 'Rotation as a law', p: 'A tendency. Some cycles break it.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Selling everything on one recession signal. Single signals, like the 2022 to 2024 inversion, have given false alarms.', 'Waiting for the official recession call. It comes months later, often after stocks have already bottomed.', 'Chasing the last cycle\'s winners, without checking whether conditions still match.', 'And treating sector rotation as a law. It is a tendency, and some cycles break it.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'BE <span style="color:var(--gold)">READY</span>',
      items: [{ icon: 'layers', h: 'Early, mid, late, recession. Expansions last far longer.', col: GOLD },
        { icon: 'search', h: 'Watch several indicators together', col: INFO },
        { icon: 'shield', h: 'Cyclicals tend to lead early, defensives late', col: UP },
        { icon: 'up', h: 'Stocks usually turn before the economy does', col: DN }],
      beats: ['So, remember. The cycle runs early, mid, late and recession, and expansions have lasted far longer than contractions.', 'Watch several leading indicators together: the yield curve, jobless claims, the PMI and the Sahm rule.', 'Different sectors have tended to lead in different phases, from cyclical early on to defensive late.', 'And stocks usually turn before the economy does, so waiting for good news often means buying higher.'] },
  ],
});
