# Lesson videos

Narrated, animated videos of the lessons, one per lesson, drawn in the site's look (dark chart background, FiredBunny
wordmark, live candles) with burnt-in captions and a light music bed. Nothing here is part of the website build; the
videos are handed to the owner as files (hosting not decided yet). Work happens on the `videos` branch.

## Make one

```bash
python3 tools/video/lesson_text.py l-stocks          # the lesson's text, to write the script from (needs dist/)
python3 tools/video/make.py l-stocks --stills        # record narration, draw a contact sheet per scene: check it
python3 tools/video/make.py l-stocks --at earn@12    # redraw single moments while fixing a layout
python3 tools/video/make.py l-stocks --render        # every frame, music, mix -> tools/video/out/l-stocks.mp4
bash tools/video/queue.sh l-bonds l-etfs             # render several, one after another, in the background
```

Needs Playwright (Chromium), ffmpeg, `pip install kokoro-onnx soundfile scipy`. The voice model (Kokoro v1.0, voice
`af_heart`, the same computer voice as the lesson audio) is downloaded to `~/.cache/kokoro` on first use. Narration is
cached per sentence in `out/cache`, so editing one sentence re-records only that sentence. A 2.5-minute video takes about
9 minutes to render on 2 CPUs.

## Write one

`specs/<lesson id>.js` calls `VIDEO({ id, label, url, endLine, scenes })`. Each scene has `beats` (the narration, one
sentence or two per beat; captions show the current beat) and either a template (`type`) or its own `draw(t, c, el)`.
`t` is seconds into the scene; `c[i] = [start, length]` of beat i, so `at(c, [2, 1.5])` is 1.5 s after beat 2 starts.
Everything is drawn from the clock alone, which is what lets any frame be rendered on its own.

Templates in `lib.js`: `title`, `cards`, `bars`, `line`, `formula`, `chart` (candles with levels, EMAs, VWAP, volume,
markers, zones, a live-forming candle and a trade box), `timeline`, `versus`, `donut`, `payoff`, `stack`, `recap`.
Helpers: `cndl`, `mkPath` + `formed` (a candle forming tick by tick), `genCandles`, `tag`, `arrow`, `icon`, `money`.

Rules, as for the lessons themselves: the script restates the lesson (idea, body, example, mistakes, points) and nothing
it doesn't say; any extra number is arithmetic shown on screen (and noted at the top of the spec); examples keep the
lesson's "made-up company" or "hypothetical" labels; no buy or sell calls. Check the contact sheet for overlaps before
rendering: content stays above y = 880 (captions sit below).
