"""Small synthesised effects: pop, thud, whoosh, scratch, bell, chime, tick, wave, blip, ring, pluck, drum, roar, match, blow.
   An event is [second, kind, volume]. pluck needs a note: [second, 'pluck', volume, 62] is a D."""
import numpy as np, wave
from scipy.signal import butter, sosfilt
SR = 44100
def band(x, a, b): return sosfilt(butter(2, [a, b], 'band', fs=SR, output='sos'), x)
def tone(f, d, k, h=(1,)): t = np.arange(int(d * SR)) / SR; return sum(a * np.sin(2 * np.pi * f * (i + 1) * t) for i, a in enumerate(h)) * np.exp(-t * k) * np.minimum(1, t * 400)
def make(kind, g, note=60):
    N = lambda d: g.standard_normal(int(d * SR)); T = lambda d: np.arange(int(d * SR)) / SR; arc = lambda d: np.sin(np.pi * T(d) / d)
    if kind == 'pluck':   # a string: noise that goes round and round, softer each time
        p = SR / (440 * 2 ** ((note - 69) / 12)); n = int(p); b = g.uniform(-1, 1, n); b = (b + np.roll(b, 1)) / 2; y = []
        for _ in range(int(1.3 * SR / n)): y.append(b); b = .996 * (.5 * b + .5 * np.roll(b, 1))
        y = np.concatenate(y); t = np.arange(len(y)) / SR; return .55 * y * np.exp(-t * 2.2) * np.minimum(1, (t[-1] - t) * 20)
    if kind == 'drum': t = T(.4); return .9 * np.sin(2 * np.pi * np.cumsum(88 + 60 * np.exp(-t * 26)) / SR) * np.exp(-t * 10) + .16 * band(N(.4), 600, 2600) * np.exp(-t * 40)
    if kind == 'roar': t = T(1.); f = 70 + 34 * arc(1.) + 6 * np.sin(t * 60); y = np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * (.6 + .4 * np.sin(t * 160)); return .9 * band(y + .9 * N(1.), 110, 1100) * arc(1.) ** .6
    if kind == 'match': t = T(.7); return .8 * band(N(.7), 1800, 8000) * (np.exp(-t * 26) + .3 * np.exp(-((t - .16) / .1) ** 2))
    if kind == 'blow': return 1.1 * band(N(.6), 300, 2600) * arc(.6) ** 1.4
    if kind == 'thud': t = T(.3); return np.sin(2 * np.pi * np.cumsum(55 + 90 * np.exp(-t * 30)) / SR) * np.exp(-t * 16)
    if kind == 'whoosh': return 1.3 * band(N(.7), 250, 1400) * arc(.7) ** 2
    if kind == 'scratch': return .9 * band(N(.35), 1500, 5000) * arc(.35) * (.5 + .5 * np.sin(T(.35) * 150))
    if kind == 'bell': return .5 * tone(660, 1.4, 3.2, (1, .5, .2, .25))
    if kind == 'chime':
        y = np.zeros(int(1.6 * SR))
        for i, f in enumerate((523, 659, 784, 1047)): s = .3 * tone(f, 1., 4, (1, .3)); j = int(i * .11 * SR); y[j:j + len(s)] += s
        return y
    if kind == 'tick': return .5 * band(N(.05), 1800, 6000) * np.exp(-T(.05) * 90)
    if kind == 'wave': return 1.2 * band(N(2.2), 200, 1100) * arc(2.2) ** 2
    if kind == 'blip': t = T(.14); return .28 * np.sign(np.sin(2 * np.pi * np.where(t < .06, 880, 1320) * t)) * np.exp(-t * 12)
    if kind == 'ring': t = T(.8); return .4 * (np.sin(2 * np.pi * 880 * t) + np.sin(2 * np.pi * 1108 * t)) * (np.sin(2 * np.pi * 22 * t) > 0) * arc(.8)
    t = T(.12); return .6 * np.sin(2 * np.pi * np.cumsum(280 + 450 * t / .12) / SR) * np.exp(-t * 36) * np.minimum(1, t * 600)
def mix(events, dur, out, level=.8):
    g = np.random.default_rng(3); y = np.zeros(int(dur * SR))
    for e in events:
        s = make(e[1], g, *e[3:4]) * (e[2] if len(e) > 2 else 1); i = int(e[0] * SR); s = s[:max(0, len(y) - i)]; y[i:i + len(s)] += s
    y = y / max(1e-6, abs(y).max()) * level; k = int(.15 * SR); y[-k:] *= np.linspace(1, 0, k)
    with wave.open(out, 'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((y * 32767).astype('<i2').tobytes())
