"""小岛乐队：每样乐器都是 (音高, 秒, 力度) → 单声道波形。
有真录音（tools/music/samples/<名字>/<midi>.flac，CC0）就用真录音，没有就现场合成；曲子不用改。"""
import os, zlib, functools, numpy as np
from scipy.signal import lfilter, butter, sosfilt
SR = 44100; HERE = os.path.dirname(os.path.abspath(__file__)); TAU = 2 * np.pi
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
def rng(*k): return np.random.default_rng(zlib.crc32(repr(k).encode()))
def band(x, lo=None, hi=None, n=2): return sosfilt(butter(n, [lo, hi] if lo and hi else lo or hi, 'band' if lo and hi else 'high' if lo else 'low', fs=SR, output='sos'), x)
def T(d): return np.arange(int(d * SR)) / SR
def fade(x, a=.002, r=.02): n, m = max(1, int(a * SR)), max(1, int(r * SR)); x = x.copy(); x[:n] *= np.linspace(0, 1, n); x[-m:] *= np.linspace(1, 0, m); return x

def string(m, d, v, bright, hold, pick, body, mute=0, seed=''):
    """拨弦：噪声在一根弦长里来回跑，每跑一趟高频少一点；拨的位置决定音色，琴箱给几个共鸣。"""
    f = hz(m); ring = d + (.10 if mute else .35); n = int(ring * SR); per = SR / f - .5; N = int(per); fr = per - N
    x = rng(seed, m, round(v, 1)).uniform(-1, 1, N); x = band(np.tile(x, 3), hi=min(16000, 900 + bright * (.45 + v) * 5200), n=1)[N:2 * N]; k = max(1, int(N * pick)); x = x - np.roll(x, k); x -= x.mean(); x /= np.abs(x).max() + 1e-9
    g = 10 ** (-3 / (hold * (110 / f) ** .35 * f)); c = -np.array([-g * .5 * (1 - fr), -g * .5, -g * .5 * fr]); y = np.zeros(n + N + 2); o = N + 2; y[o:o + N] = x
    for i in range(N, n, N): j = min(N, n - i); z = o + i - N; y[z + N:z + N + j] = c[0] * y[z:z + j] + c[1] * y[z - 1:z - 1 + j] + c[2] * y[z - 2:z - 2 + j]   # 一次算一整根弦长
    y = y[o:]; dry = y.copy()
    for bf, bg in body: y += bg * band(dry, bf * .86, bf * 1.16, 1)
    env = np.ones(n); s = int(d * SR); env[s:] = np.exp(-np.arange(n - s) / SR / (.03 if mute else .11)); 
    if mute: env *= np.exp(-T(ring)[:n] / mute)
    return fade(y * env, .0015, .03) * v * .5
GUITAR = [(104, .9), (208, .6), (410, .35), (2600, -.25)]; UKE = [(290, .8), (560, .5), (1100, .3)]
def guitar(m, d, v): return string(m, d, v, .75, 3.2, .19, GUITAR, seed='g')
def uke(m, d, v): return string(m, d, v, .9, 1.1, .24, UKE, seed='u')
def muted(m, d, v): return string(m, min(d, .16), v, .55, .8, .3, GUITAR, mute=.07, seed='m')
def pizz(m, d, v): return string(m, min(d, .3), v, .5, .55, .35, [(280, .9), (460, .6), (900, .3)], mute=.16, seed='p')
def bass(m, d, v):
    y = string(m, d, v, .22, 2.6, .28, [(70, .8), (130, .7), (260, .3)], seed='b'); t = np.arange(len(y)) / SR
    return y * .9 + v * .30 * np.sin(TAU * hz(m) * t) * np.exp(-t / .55) * np.minimum(1, t / .006) * np.where(t > d, np.exp(-(t - d) / .05), 1)

def bars(m, v, modes, thump=.0, hit=2500, d=1.6):
    """敲击：几个不成整数倍的振动，各自衰减，再加槌子碰上去的一下。"""
    f = hz(m); t = T(d); y = sum(a * np.sin(TAU * f * r * t + i) * np.exp(-t / tau) for i, (r, a, tau) in enumerate(modes) if f * r < 15000)
    y += thump * band(rng('hit', m).normal(size=len(t)), hit * .6, hit * 1.6, 1) * np.exp(-t / .006); return fade(y, .001, .05) * v * .42
def marimba(m, d, v): k = (72 / m) ** 2; return bars(m, v, [(1, 1, .34 * k), (3.98, .22 * v, .07 * k), (9.9, .10 * v, .025)], .5, 1400, 1.4)
def xylo(m, d, v): return bars(m, v, [(1, .9, .16), (3, .4 * v, .07), (6.1, .2 * v, .03)], .8, 3200, .7)
def kalimba(m, d, v): return bars(m, v, [(1, 1, .75), (1.004, .25, .5), (5.6, .12 * v, .09), (.5, .10, .06)], .35, 2000, 2.2)
def glock(m, d, v): return bars(m, v * .6, [(1, 1, 1.1), (2.76, .35, .5), (5.4, .16, .2)], .12, 6000, 2.8)
def celesta(m, d, v): return bars(m, v * .85, [(1, 1, .9), (2.0, .16, .5), (3.98, .18 * v, .22), (.5, .12, .3)], .22, 3000, 2.4)
def vibes(m, d, v):
    d2 = d + .5; t = T(d2); f = hz(m); y = (np.sin(TAU * f * t) * np.exp(-t / 1.7) + .16 * v * np.sin(TAU * 4 * f * t) * np.exp(-t / .5) + .05 * np.sin(TAU * 10 * f * t) * np.exp(-t / .08)) * (1 + .16 * np.sin(TAU * 4.6 * t)); y *= np.where(t > d, np.exp(-(t - d) / .14), 1)
    return fade(y, .002, .05) * v * .42
def rhodes(m, d, v):
    d2 = d + .5; t = T(d2); f = hz(m); i = 1.1 * v * np.exp(-t / .5) + .12; y = np.sin(TAU * f * t + i * np.sin(TAU * f * t)) * np.exp(-t / 1.9) + .10 * v * np.sin(TAU * f * 7 * t) * np.exp(-t / .12)
    return fade(y * np.where(t > d, np.exp(-(t - d) / .16), 1), .004, .05) * v * .36

def air(m, d, v, partials, breath, vib, at=.05, rel=.09, slide=0, seed=''):
    """吹的、拉的：先有一口气，颤音慢慢进来；slide 是从前一个音滑过来几个半音。"""
    L = d + rel; t = T(L); r = rng(seed, m, round(d, 2)); wob = band(r.normal(size=len(t)), hi=5, n=1); wob /= np.abs(wob).max() + 1e-9
    cents = vib * np.clip((t - .22) / .35, 0, 1) * np.sin(TAU * 5.1 * t + r.uniform(0, 6)) + 5 * wob - slide * 100 * np.exp(-t / .035) - 18 * np.exp(-t / .03); ph = TAU * np.cumsum(hz(m) * 2 ** (cents / 1200)) / SR
    y = sum(a * np.sin(k * ph) for k, a in partials if hz(m) * k < 14000); n = band(r.normal(size=len(t)), hz(m) * .8, min(18000, hz(m) * 2.6), 1); env = np.minimum(1, t / at) ** 1.3 * (.86 + .14 * np.exp(-t / .3)); env *= np.where(t > d - .02, np.exp(-np.maximum(0, t - d + .02) / (rel * .38)), 1)
    return fade((y + breath * n * (1 + 2.5 * np.exp(-t / .04))) * env, .004, .03) * v * .34
def whistle(m, d, v, slide=0): return air(m, d, v, [(1, 1), (2, .035), (3, .015)], .06, 22, .05, .10, slide, 'w')
def ocarina(m, d, v, slide=0): return air(m, d, v, [(1, 1), (2, .10), (3, .13), (5, .02)], .09, 12, .04, .08, slide * .4, 'o')
def clarinet(m, d, v, slide=0): return air(m, d, v * .8, [(1, 1), (2, .05), (3, .42 * v + .1), (4, .05), (5, .20 * v), (7, .10 * v), (9, .04)], .018, 7, .035, .07, slide * .3, 'c')
def accordion(m, d, v, slide=0):
    p = [(k, (1 / k) * (1.25 if k % 2 else .75) * np.exp(-k * .10)) for k in range(1, 15)]; a = air(m, d, v, p, .004, 0, .045, .08, 0, 'a1'); b = air(m + .09, d, v, p, .004, 0, .05, .08, 0, 'a2'); return band((a + b[:len(a)]) * .42, hi=3800, n=1)
def pad(m, d, v): t = T(d + .8); f = hz(m); y = sum(np.sin(TAU * f * k * c * t + k) / k ** 1.8 for k in (1, 2, 3) for c in (.9985, 1.0015)); return fade(band(y, hi=1400, n=1), .5, .8) * v * .12

def shaker(m, d, v): t = T(.12); a = .018 if v > .6 else .03; return band(rng('sh', round(v, 2)).normal(size=len(t)), 5200, 13000, 1) * np.minimum(1, t / a) * np.exp(-np.maximum(0, t - a) / .022) * v * .22
def brush(m, d, v): t = T(.22); return band(rng('br', round(v, 2)).normal(size=len(t)), 1800, 9000, 1) * np.minimum(1, t / .008) * np.exp(-t / .055) * v * .20
def swish(m, d, v): t = T(.45); return fade(band(rng('sw').normal(size=len(t)), 2500, 8000, 1) * np.sin(np.pi * t / .45) ** 2, .02, .05) * v * .10
def kick(m, d, v): t = T(.28); return fade(np.sin(TAU * (58 * t + 2.6 * (1 - np.exp(-t / .022)))) * np.exp(-t / .09), .002, .05) * v * .75
def block(m, d, v): t = T(.12); f = 780 if m < 60 else 1080; return fade((np.sin(TAU * f * t) + .4 * np.sin(TAU * f * 1.52 * t)) * np.exp(-t / .016), .0008, .02) * v * .35
def snap(m, d, v): t = T(.16); n = rng('sn').normal(size=len(t)); return fade(band(n, 1500, 3800, 2) * (np.exp(-t / .010) + .4 * np.exp(-np.maximum(0, t - .012) / .02) * (t > .012)), .001, .03) * v * .75
def clap(m, d, v): t = T(.2); n = rng('cl').normal(size=len(t)); return fade(band(n, 900, 3400, 1) * sum(np.exp(-np.maximum(0, t - s) / .009) * (t >= s) * g for s, g in ((0, .6), (.011, .7), (.023, 1))), .001, .03) * v * .30
def tri(m, d, v): t = T(1.4); return fade(sum(a * np.sin(TAU * f * t) * np.exp(-t / tau) for f, a, tau in ((4180, .6, .5), (6120, .5, .35), (9300, .3, .2))), .001, .1) * v * .10
SYNTH = {f.__name__: f for f in (guitar, uke, muted, pizz, bass, marimba, xylo, kalimba, glock, celesta, vibes, rhodes, whistle, ocarina, clarinet, accordion, pad, shaker, brush, swish, kick, block, snap, clap, tri)}
SLIDE = {'whistle', 'ocarina', 'clarinet', 'accordion'}

@functools.lru_cache(None)
def takes(name):
    d = os.path.join(HERE, 'samples', name)
    if not os.path.isdir(d): return None
    import subprocess; rd = lambda f: np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', os.path.join(d, f), '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'], capture_output=True, check=True).stdout, 'f4')
    return {float(f[:-5]): rd(f) for f in os.listdir(d) if f.endswith('.flac')}
@functools.lru_cache(6000)
def play(name, m, d, v, slide=0):
    tk = takes(name)
    if not tk: return (SYNTH[name](m, d, v, slide) if name in SLIDE else SYNTH[name](m, d, v)).astype('f4')
    r = min(tk, key=lambda x: abs(x - m)); s = tk[r]; q = 2 ** ((m - r) / 12); n = min(int(len(s) / q) - 1, int((d + (.12 if name in SLIDE else 1.2)) * SR)); y = np.interp(np.arange(n) * q, np.arange(len(s)), s); t = np.arange(n) / SR
    return fade(y * np.where(t > d, np.exp(-(t - d) / (.05 if name in SLIDE else .35)), 1), .003, .04).astype('f4') * v
