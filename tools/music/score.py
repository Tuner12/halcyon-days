"""把谱子变成立体声：和弦配器、人手的轻重快慢、房间混响、首尾相接的循环。"""
import re, numpy as np
from band import *
N = {'C': 0, 'D': 2, 'E': 4, 'F': 5, 'G': 7, 'A': 9, 'B': 11}
def pitch(s): m = re.fullmatch(r'([A-G])(#|b)?(\d)', s); return N[m[1]] + {'#': 1, 'b': -1, None: 0}[m[2]] + 12 * (int(m[3]) + 1)
KIND = {'': (0, 4, 7), '6': (0, 4, 7, 9), 'maj7': (0, 4, 7, 11), 'maj9': (0, 4, 11, 14), 'm': (0, 3, 7), 'm6': (0, 3, 7, 9), 'm7': (0, 3, 7, 10), 'm9': (0, 3, 10, 14), '7': (0, 4, 7, 10), '9': (0, 4, 10, 14), '13': (0, 4, 10, 21), '7sus': (0, 5, 7, 10), 'm7b5': (0, 3, 6, 10), 'add9': (0, 4, 7, 14), 'madd9': (0, 3, 7, 14)}
def chord(s): m = re.fullmatch(r'([A-G][#b]?)(.*)', s); return pitch(m[1] + '4') % 12, KIND[m[2]]
def line(s, beats, name=''):
    """'G4:.5 -:1 | …' → [(拍, 音, 时值)]；每小节拍数不对就报错。"""
    out, at = [], 0.
    for i, b in enumerate(s.strip().split('|')):
        n = 0
        for w in b.split(): p, d = w.split(':'); d = float(d); (p != '-') and out.append((at + n, pitch(p), d)); n += d
        assert abs(n - beats) < 1e-6, f'{name} 第 {i + 1} 小节是 {n} 拍'; at += beats
    return out
def changes(s, beats):
    out = []
    for i, b in enumerate(s.split()): c = b.split('/'); out += [(i * beats + j * beats / len(c), beats / len(c), *chord(x)) for j, x in enumerate(c)]
    return out
class Song:
    def __init__(s, name, bpm, beats, swing=0, room=.9, wet=.18, seed=0): s.name, s.q, s.beats, s.swing, s.room, s.wet, s.ev, s.lead, s.r = name, 60 / bpm, beats, swing, room, wet, [], set(), np.random.default_rng(seed or zlib.crc32(name.encode()))
    def t(s, b): f = b % 1; k = np.floor(b); return (k + (f if not s.swing else (f * (1 + s.swing) if f <= .5 else .5 * (1 + s.swing) + (f - .5) * (1 - s.swing)))) * s.q
    def note(s, inst, b, m, d, v, pan=0, send=1, slide=0, loose=.006): s.ev.append((inst, max(0, s.t(b) + s.r.normal() * loose), m, max(.05, s.t(b + d) - s.t(b)), float(np.clip(v * (1 + s.r.normal() * .06), .05, 1)), pan, send, slide))
    def tune(s, inst, at, notes, v=.7, pan=0, send=1, up=0, legato=.94, loose=.008):
        """旋律：句子中间稍强，长音稍强，级进的地方给吹奏乐器一点滑音。"""
        pm, pe, n0 = None, -9, len(s.ev)
        for i, (b, m, d) in enumerate(notes):
            w = 1 + .10 * np.sin(np.pi * ((b % (4 * s.beats)) / (4 * s.beats))) + (.06 if b % s.beats == 0 else -.05 if b % 1 else 0) + min(.08, d * .03)
            sl = (m - pm) if inst in SLIDE and pm is not None and b - pe < .02 and abs(m - pm) <= 4 and s.r.random() < .5 else 0; s.note(inst, at + b, m + up, d * legato, v * w, pan, send, sl, loose); pm, pe = m, b + d
        if v >= .4: s.lead |= set(range(n0, len(s.ev)))   # 够响的才算主旋律，轻的是点缀
    def voicing(s, root, iv, lo, hi, last):
        c = [p for p in range(lo, hi + 1) if (p - root) % 12 in {i % 12 for i in iv}]; need = [i % 12 for i in iv[1:]]; best = None
        for k in range(len(c)):
            for w in (3, 4):
                v = c[k:k + w]
                if len(v) < 3: continue
                miss = sum(n not in {(p - root) % 12 for p in v} for n in need); tight = sum(b - a == 1 for a, b in zip(v, v[1:])); q = miss * 5 + tight * 3 + (abs(np.mean(v) - np.mean(last)) if last else abs(np.mean(v) - (lo + hi) / 2)) + (w == 3) * .5
                if best is None or q < best[0]: best = (q, v)
        return best[1]
    def comp(s, inst, at, ch, pat, v=.5, lo=52, hi=69, pan=0, send=.8, strum=.012, long=1):
        """伴奏：pat 是一小节里的 [(拍, 第几根弦或 'all'/'up', 时值, 轻重)]。"""
        last = None
        for b, L, root, iv in ch:
            vo = last = s.voicing(root, iv, lo, hi, last)
            for p, w, d, g in pat:
                if not (b % s.beats) <= p < (b % s.beats) + L - 1e-6: continue
                ns = vo if w == 'all' else vo[::-1][:3] if w == 'up' else [vo[w % len(vo)] + (12 if isinstance(w, int) and w >= len(vo) else 0)]; x = at + b - (b % s.beats) + p
                for i, m in enumerate(ns): s.note(inst, x + i * strum / s.q, m, d * long, v * g * (1 - .05 * i), pan, send)
    def low(s, at, ch, pat, v=.6, inst='bass', send=.25):
        """贝斯：'1' 根音，'5' 五音，'8' 高八度，'3' 三音，'>' 半音滑到下一个根音。"""
        for i, (b, L, root, iv) in enumerate(ch):
            r0 = 28 + (root - 4) % 12; nx = 28 + (ch[(i + 1) % len(ch)][2] - 4) % 12
            for p, w, d, g in pat:
                if not (b % s.beats) <= p < (b % s.beats) + L - 1e-6: continue
                five = iv[2] if len(iv) > 2 and iv[2] in (6, 7) else 7; m = {'1': r0, '5': r0 + five - (12 if r0 + five > 43 else 0), '8': r0 + 12, '3': r0 + iv[1] if iv[1] < 5 else r0, '>': nx + (1 if nx <= r0 else -1)}[w]; s.note(inst, at + b - (b % s.beats) + p, m, d, v * g, 0, send, 0, .004)
    def hits(s, inst, at, bars_, pat, v=.5, pan=0, send=.6, m=60):
        for k in range(bars_):
            for p, g in pat: s.note(inst, at + k * s.beats + p, m, .2, v * g, pan, send, 0, .005)
    def render(s, bars_, loop=True):
        n = int(round(bars_ * s.beats * s.q * SR)); size = n if loop else n + int(2.6 * SR); dry = np.zeros((2, 2, size)); wet = np.zeros((2, 2, size))
        for j, (inst, t, m, d, v, pan, send, sl) in enumerate(s.ev):
            q = max(.1, round(v, 1)); y = play(inst, m, max(.05, round(d * 16) / 16), q, sl) * (v / q); i = np.arange(len(y)) + int(t * SR); ok = slice(None) if loop else i < size; i = i[ok] % size; y = y[ok]; a = (pan + 1) * np.pi / 4; b = int(j in s.lead)
            for c, g in ((0, np.cos(a) * 1.2), (1, np.sin(a) * 1.2)): np.add.at(dry[b, c], i, y * g); np.add.at(wet[b, c], i, y * g * send)
        # 每 8 小节量一次，把主旋律稳在伴奏之上（300–4000 Hz 高 2.5 dB），变化慢慢过渡
        w = int(8 * s.beats * s.q * SR); k = max(1, round(n / w)); mid = [band(x.sum(0)[:n], 300, 4000) for x in dry]; db = [10 * np.log10(((mid[1][i * w:(i + 1) * w] ** 2).mean() + 1e-9) / ((mid[0][i * w:(i + 1) * w] ** 2).mean() + 1e-9)) for i in range(k)]
        fix = np.clip(2.5 - np.array(db), -5, 7); s.db = np.round(db, 1); at = np.array([p for i in range(k) for p in (i * w + .3 * SR, (i + 1) * w - .3 * SR)]); g = 10 ** (np.interp(np.arange(size), at, np.repeat(fix, 2)) / 20); dry = dry[0] + dry[1] * g; wet = wet[0] + wet[1] * g
        t = np.arange(int(s.room * 1.6 * SR)) / SR; out = dry
        for c in (0, 1):
            h = band(np.random.default_rng(7 + c).normal(size=len(t)), 260, 5200, 1) * np.exp(-t * 6.9 / (s.room * 1.5)) * np.minimum(1, t / .012); h /= np.sqrt((h ** 2).sum()); k = np.fft.rfft(np.pad(h, (0, max(0, size - len(h))))[:size]); out[c] = dry[c] + s.wet * np.fft.irfft(np.fft.rfft(wet[c]) * k, size)
        return out, n
