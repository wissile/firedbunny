#!/usr/bin/env python3
"""Make one FiredBunny lesson video: python3 tools/video/make.py <lesson-id> [--stills] [--at scene@sec ...] [--render]

  --stills   draw a contact sheet of every scene's busiest moment (out/<id>/sheet*.jpg) to check the layout
  --at       draw only these moments, e.g. --at build@12 example@30
  --render   record any new narration, draw every frame, add the music and write out/<id>.mp4
Narration is recorded once per sentence and cached by its text (out/cache), so editing one beat re-records one beat.
"""
import hashlib, json, os, subprocess, sys, time, urllib.request
import numpy as np, soundfile as sf
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(os.path.dirname(HERE))
OUT = os.path.join(HERE, 'out'); CACHE = os.path.join(OUT, 'cache')
VOICE = os.environ.get('FB_VOICE', 'af_heart'); SPEED = 0.98; SR = 24000
LEAD, GAP, TAIL, END = 0.8, 0.55, 1.2, 5.0
ENC = ['-c:v', 'libx264', '-crf', '18', '-preset', 'veryfast', '-pix_fmt', 'yuv420p', '-r', '30']

def kokoro():
    d = os.environ.get('KOKORO_DIR') or os.path.expanduser('~/.cache/kokoro'); os.makedirs(d, exist_ok=True)
    base = 'https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/'
    for f in ('kokoro-v1.0.onnx', 'voices-v1.0.bin'):
        if not os.path.exists(os.path.join(d, f)):
            print('downloading', f); urllib.request.urlretrieve(base + f, os.path.join(d, f) + '.part'); os.rename(os.path.join(d, f) + '.part', os.path.join(d, f))
    from kokoro_onnx import Kokoro
    return Kokoro(os.path.join(d, 'kokoro-v1.0.onnx'), os.path.join(d, 'voices-v1.0.bin'))

def mark_svg():
    js = "global.window={SML:{css(){}}};global.SML=window.SML;require('./src/brand.js');process.stdout.write(window.SML.bunnyMark(44))"
    return subprocess.run(['node', '-e', js], cwd=ROOT, capture_output=True, text=True, check=True).stdout

def page(p, lid):
    pg = p.chromium.launch().new_page(viewport={'width': 1920, 'height': 1080})
    errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.goto('file://' + os.path.join(HERE, 'engine.html'))
    pg.add_script_tag(path=os.path.join(HERE, 'lib.js')); pg.add_script_tag(path=os.path.join(HERE, 'specs', lid + '.js'))
    pg.evaluate('document.fonts.ready'); return pg, errs

def voice(lid, scenes):
    d = os.path.join(OUT, lid); os.makedirs(d, exist_ok=True); os.makedirs(CACHE, exist_ok=True); k = None; tim = []
    for sc in scenes:
        parts = [np.zeros(int(LEAD * SR), np.float32)]; t = LEAD; cues = []
        for b in sc['beats']:
            f = os.path.join(CACHE, hashlib.sha1(f'{VOICE}|{SPEED}|{b}'.encode()).hexdigest()[:16] + '.wav')
            if not os.path.exists(f):
                k = k or kokoro(); a, sr = k.create(b, voice=VOICE, speed=SPEED, lang='en-us'); sf.write(f, a, sr)
            a, _ = sf.read(f, dtype='float32')
            cues.append([round(t, 3), round(len(a) / SR, 3)]); parts += [a, np.zeros(int(GAP * SR), np.float32)]; t += len(a) / SR + GAP
        t += TAIL - GAP; n = int(round(t * 30)); dur = n / 30
        audio = np.concatenate(parts); audio = np.pad(audio, (0, max(0, int(dur * SR) - len(audio))))[:int(dur * SR)]
        sf.write(os.path.join(d, f"a-{sc['id']}.wav"), audio, SR); tim.append({'id': sc['id'], 'dur': dur, 'frames': n, 'cues': cues})
    tim.append({'id': 'end', 'dur': END, 'frames': int(END * 30), 'cues': []})
    json.dump(tim, open(os.path.join(d, 'timing.json'), 'w'), indent=1); return tim

def main():
    a = sys.argv[1:]; lid = a[0]; d = os.path.join(OUT, lid)
    from playwright.sync_api import sync_playwright
    with sync_playwright() as p:
        pg, errs = page(p, lid); scenes = pg.evaluate('specBeats()')
        tim = voice(lid, scenes); total = sum(s['dur'] for s in tim)
        print(f'{lid}: {len(scenes)} scenes, {sum(len(s["beats"]) for s in scenes)} beats, {total:.1f} s')
        pg.evaluate('([a,m])=>setup(a,m)', [tim, mark_svg()])
        shots = []
        if '--at' in a: shots = [(x.split('@')[0], float(x.split('@')[1])) for x in a[a.index('--at') + 1:] if '@' in x]
        elif '--stills' in a:
            for s in tim:
                if s['cues']: shots.append((s['id'], s['cues'][len(s['cues']) // 2][0] + 1.5))
                shots.append((s['id'], s['dur'] - .8))
        if shots:
            from PIL import Image
            files = []
            for i, (sid, t) in enumerate(shots):
                pg.evaluate('([s,t])=>draw(s,t)', [sid, t]); f = os.path.join(d, f'still-{i:02d}.jpg'); pg.screenshot(path=f, type='jpeg', quality=85); files.append(f)
            for part in range(0, len(files), 6):
                sub = [Image.open(f) for f in files[part:part + 6]]; sheet = Image.new('RGB', (1920, 540 * ((len(sub) + 1) // 2)))
                for i, im in enumerate(sub): sheet.paste(im.resize((960, 540)), ((i % 2) * 960, (i // 2) * 540))
                sheet.save(os.path.join(d, f'sheet{part // 6}.jpg'), quality=86)
            print('sheets:', ' '.join(os.path.join(d, f'sheet{i}.jpg') for i in range((len(files) + 5) // 6)))
        if errs: print('PAGE ERRORS:', errs[:3])
        if '--render' not in a: return
        t0 = time.time()
        for s in tim:
            tmp = os.path.join(d, f"tmp-{s['id']}.mp4")
            ff = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', '30', '-c:v', 'mjpeg', '-i', '-', *ENC, tmp], stdin=subprocess.PIPE)
            for i in range(s['frames']):
                pg.evaluate('([s,t])=>draw(s,t)', [s['id'], i / 30]); ff.stdin.write(pg.screenshot(type='jpeg', quality=92))
            ff.stdin.close()
            if ff.wait() != 0: sys.exit('ffmpeg failed on ' + s['id'])
            os.replace(tmp, os.path.join(d, f"v-{s['id']}.mp4")); print(f"  {s['id']} {time.time() - t0:.0f}s", flush=True)
    parts = []
    for s in tim:
        f = os.path.join(d, f"a-{s['id']}.wav")
        parts.append(sf.read(f, dtype='float32')[0] if os.path.exists(f) else np.zeros(int(round(s['dur'] * SR)), np.float32))
    sf.write(os.path.join(d, 'narration.wav'), np.concatenate(parts), SR)
    open(os.path.join(d, 'list.txt'), 'w').write(''.join(f"file 'v-{s['id']}.mp4'\n" for s in tim))
    seed = int(hashlib.sha1(lid.encode()).hexdigest()[:6], 16) % 1000
    subprocess.run([sys.executable, os.path.join(HERE, 'music.py'), f'{total:.2f}', os.path.join(d, 'music.wav'), str(seed)], check=True)
    run = lambda *x: subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', *x], check=True)
    run('-f', 'concat', '-safe', '0', '-i', os.path.join(d, 'list.txt'), '-c', 'copy', os.path.join(d, 'video.mp4'))
    run('-i', os.path.join(d, 'video.mp4'), '-i', os.path.join(d, 'narration.wav'), '-i', os.path.join(d, 'music.wav'), '-filter_complex',
        '[1:a]aresample=48000,aformat=channel_layouts=stereo,asplit=2[v1][vsc];[2:a]aresample=48000,highpass=f=70,volume=-19dB[m];'
        '[m][vsc]sidechaincompress=threshold=0.03:ratio=4:attack=80:release=700[md];[v1][md]amix=inputs=2:duration=first:normalize=0,loudnorm=I=-16:TP=-1.5:LRA=11[a]',
        '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-movflags', '+faststart', os.path.join(OUT, lid + '.tmp.mp4'))
    os.replace(os.path.join(OUT, lid + '.tmp.mp4'), os.path.join(OUT, lid + '.mp4'))
    print('wrote', os.path.join(OUT, lid + '.mp4'), f'{total:.0f}s')

if __name__ == '__main__': main()
