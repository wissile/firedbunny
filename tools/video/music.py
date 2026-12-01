# Light ambient bed, written in code: soft pad chords, a sparse piano-like arpeggio, a quiet bass. 72 bpm.
import numpy as np, soundfile as sf, sys
from scipy.signal import lfilter, butter
SR = 44100; DUR = float(sys.argv[1]); OUT = sys.argv[2]; SEED = int(sys.argv[3]) if len(sys.argv) > 3 else 7
BPM = 72; beat = 60 / BPM; bar = 4 * beat
N = int(DUR * SR); t = np.arange(N) / SR
rng = np.random.default_rng(SEED)
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
# Fmaj9, Am7, Cmaj7/E, G6sus  (MIDI notes)
CH = [[53, 57, 60, 64, 67], [57, 60, 64, 67, 72], [52, 55, 59, 64, 67], [55, 60, 62, 64, 69]]
BASS = [41, 45, 40, 43]
pad = np.zeros(N); keys = np.zeros(N); bass = np.zeros(N)
def env(n, a, r):
    e = np.ones(n); a = min(int(a * SR), n // 2); r = min(int(r * SR), n // 2)
    e[:a] = np.linspace(0, 1, a) ** 2; e[n - r:] *= np.linspace(1, 0, r) ** 2; return e
nb = int(np.ceil(DUR / bar)) + 1
for b in range(nb):
    s0 = int(b * bar * SR); n = int(bar * 1.35 * SR); s1 = min(N, s0 + n)
    if s0 >= N: break
    ch = CH[b % 4]; tt = np.arange(s1 - s0) / SR; e = env(s1 - s0, 1.6, 1.8)
    for m in ch:
        f = hz(m)
        for det in (-0.12, 0.0, 0.11):   # soft detuned triangle-ish voices
            ph = 2 * np.pi * f * (1 + det / 100) * tt + rng.uniform(0, 6.28)
            pad[s0:s1] += e * (np.sin(ph) + 0.18 * np.sin(2 * ph) + 0.06 * np.sin(3 * ph)) / 3
    fb = hz(BASS[b % 4]); bass[s0:s1] += env(s1 - s0, 0.4, 1.5) * np.sin(2 * np.pi * fb * tt) * 0.9
    # arpeggio: 8th notes, sparse and varied
    pattern = [0, 2, 4, 3, 1, 3, 4, 2]
    for k in range(8):
        if rng.random() < 0.38: continue
        st = s0 + int(k * beat / 2 * SR); ln = int(1.8 * SR); se = min(N, st + ln)
        if st >= N: continue
        m = ch[pattern[k]] + 12; f = hz(m); tt2 = np.arange(se - st) / SR
        dec = np.exp(-tt2 * 2.6) * np.minimum(1, tt2 / 0.006)
        keys[st:se] += dec * (np.sin(2 * np.pi * f * tt2) + 0.25 * np.sin(4 * np.pi * f * tt2) * np.exp(-tt2 * 5)) * rng.uniform(.55, .9)
b_, a_ = butter(2, 1400 / (SR / 2)); pad = lfilter(b_, a_, pad)
b_, a_ = butter(2, 3200 / (SR / 2)); keys = lfilter(b_, a_, keys)
mix = 0.30 * pad / np.max(np.abs(pad)) + 0.22 * keys / np.max(np.abs(keys)) + 0.09 * bass / np.max(np.abs(bass))
# simple stereo room: a few feedback delays per side
def room(x, ds, g):
    y = x.copy()
    for d in ds:
        D = int(d * SR); buf = np.zeros_like(x)
        buf[D:] = x[:-D]
        y += g * lfilter([1], np.r_[1, np.zeros(D - 1), -0.45], buf) * 0.35
    return y
L = room(mix, [0.031, 0.047, 0.083], 0.5); R = room(mix, [0.037, 0.053, 0.091], 0.5)
st = np.stack([L, R], 1); st /= np.max(np.abs(st)) * 1.05
fade = np.ones(N); fi = int(3 * SR); fo = int(5 * SR); fade[:fi] = np.linspace(0, 1, fi); fade[-fo:] = np.linspace(1, 0, fo)
st *= fade[:, None]
sf.write(OUT, st.astype(np.float32), SR)

