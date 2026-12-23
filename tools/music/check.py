"""不出声也能查的事：旋律重拍是不是和弦里的音、跳得大不大、音域、每首多密。"""
import sys; from songs import *
NAMES = 'C Db D Eb E F Gb G Ab A Bb B'.split(); rec = {}
import score
ot, oc = Song.tune, score.changes
def tune(s, inst, at, notes, **k): rec.setdefault('t', []).append((inst, at, notes, k.get('up', 0))); return ot(s, inst, at, notes, **k)
Song.tune = tune; olow = Song.low
def low(s, at, ch, *a, **k): rec.setdefault('c', []).append((at, ch)); return olow(s, at, ch, *a, **k)
Song.low = low
for name in sys.argv[1:] or SONGS:
    rec.clear(); s, n = SONGS[name](); bad = []; leaps = 0; tot = 0
    for inst, at, notes, up in rec['t']:
        for i, (b, m, d) in enumerate(notes):
            x = at + b; c = next((c for a, ch in rec['c'] for c in ch if a + c[0] <= x < a + c[0] + c[1]), None); tot += 1
            if c is None: continue
            iv = {q % 12 for q in c[3]}; r = (m + up - c[2]) % 12
            if d >= 1 and r not in iv and any((r - q) % 12 == 1 for q in iv) and not (r == 11 and 10 in iv): bad.append((int(x // s.beats) + 1, inst, NAMES[m % 12], '在', NAMES[c[2]], c[3]))
            leaps += i > 0 and abs(m - notes[i - 1][1]) > 9
    print(f'{name:13}{n * s.beats * s.q:6.1f} 秒 {len(s.ev):5} 音，旋律 {tot} 个，大跳 {leaps}，长音贴半音 {len(bad)}', sorted(set(bad), key=lambda z: z[0])[:9])
