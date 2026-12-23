"""Halcyon Days 的曲子，全部原创。全岛共用一个小动机：sol do re mi — la sol（往上走四步，跳一下，落回来）。
白天是它本来的样子，夜里放慢，酒馆变三拍，水果棚变快，魔法屋和阁楼变小调，圆顶馆变波萨诺瓦。
    python3 tools/music/songs.py [曲名…]     # 渲染、配平、压成 assets/music/<曲名>.m4a"""
import sys, os, subprocess, json
from score import *
ROOT = os.path.join(HERE, '..', '..'); OUT = os.path.join(ROOT, 'assets', 'music')
def sheet(name, beats, **kw): return {k: line(v, beats, f'{name}.{k}') for k, v in kw.items()}
def put(s, inst, bar, notes, **k): s.tune(inst, bar * s.beats, notes, **k)

def day():
    s = Song('island-day', 102, 4, swing=.22, room=.8, wet=.16); A1 = 'Cmaj7 Am9 Dm9 G13 Em7 A7 '; ca, cz, cb = changes(A1 + 'Dm7 G7sus', 4), changes(A1 + 'Dm7/G7 C6', 4), changes('Fmaj7 Fm6 Em7 A7 Dm7 G7 Em7/A7 Dm7/G7', 4)
    head = '-:.5 G4:.5 C5:.5 D5:.5 E5:1 A5:1 | G5:1.5 E5:.5 -:2 | -:.5 A4:.5 D5:.5 E5:.5 F5:1 C6:1 | B5:1.5 G5:.5 -:1 E5:.5 F5:.5 | G5:1 E5:.5 B4:.5 D5:1 -:1 | C#5:.5 E5:.5 G5:1 F5:.5 E5:.5 -:1 | '
    m = sheet('day', 4, a=head + 'F5:1 D5:.5 A4:.5 C5:.5 D5:.5 F5:1 | E5:.5 D5:1.5 -:2', z=head + 'F5:.5 E5:.5 D5:.5 A4:.5 B4:1 D5:1 | C5:2 -:2',
        b='A5:1.5 G5:.5 E5:1 C5:1 | D5:1.5 C5:.5 Ab4:1 -:1 | G5:1.5 E5:.5 D5:1 B4:1 | C#5:1.5 E5:.5 -:2 | F5:.5 F5:.5 -:.5 D5:.5 A5:1 F5:1 | E5:.5 D5:.5 -:.5 B4:.5 F5:2 | G5:1 D5:1 E5:1 C#5:1 | F5:1 A5:1 G5:2',
        k='-:2 E5:.5 G5:.5 C6:1 | -:4 | -:2 A5:.5 F5:.5 D5:1 | -:4 | -:2 B4:.5 D5:.5 G5:1 | -:2 -:.5 C#5:.5 E5:1 | -:2 F5:.5 A5:.5 B5:1 | G5:1 E5:1 -:2')
    pick = [(0, 0, 1, 1), (.5, 2, .5, .7), (1, 'up', .45, .75), (1.5, 1, .5, .6), (2, 0, .5, .8), (2.5, 'up', .45, .85), (3, 1, .5, .6), (3.5, 'up', .4, .6)]; chop = [(1, 'all', .22, .8), (1.5, 'up', .18, .5), (3, 'all', .22, .85), (3.5, 'up', .2, .6)]; walk = [(0, '1', 1.2, 1), (1.5, '5', .5, .7), (2, '1', .9, .85), (3, '5', .6, .7), (3.5, '>', .4, .55)]
    for i, (sec, c) in enumerate([('a', ca), ('z', cz), ('b', cb), ('z', cz), ('k', ca)]):
        at = i * 32; s.comp('guitar', at, c, pick, 1.15, 50, 67, -.30); s.low(at, c, walk if sec != 'k' else [(0, '1', 1.8, .9), (2, '5', 1.4, .7)], .62)
        if i: s.comp('uke', at, c, chop, .85, 60, 76, .38, strum=.016)
        s.hits('shaker', at, 8, [(x / 2, .9 if x % 2 else .5) for x in range(8)], .42, .25)
        if i in (1, 2, 3): s.hits('kick', at, 8, [(0, 1), (2.5, .5)], .22); s.hits('block', at, 8, [(1.5, .5), (3, .8)], .30, -.45)
    put(s, 'marimba', 0, m['a'], v=.66, pan=.08); put(s, 'whistle', 8, m['z'], v=.62, pan=.05, up=12 * 0); put(s, 'marimba', 8, m['z'], v=.28, pan=.2); put(s, 'ocarina', 16, m['b'], v=.60, pan=-.05)
    put(s, 'marimba', 24, m['z'], v=.6, pan=.1); put(s, 'glock', 24, m['z'], v=.16, pan=.3, up=12); put(s, 'whistle', 24, m['k'], v=.30, pan=-.3); put(s, 'kalimba', 32, m['k'], v=.6, pan=.1); return s, 40

def night():
    s = Song('island-night', 70, 4, room=1.5, wet=.34); ca, cb = changes('Fmaj9 Dm9 Bbmaj7 C7sus Am7 D7 Gm9 C7sus', 4), changes('Bbmaj7 Bbm6 Am7 Dm7 Gm7 C7 Fmaj7 C7sus', 4)
    m = sheet('night', 4, a='-:1 C5:.5 F5:.5 G5:.5 A5:1.5 | D6:1 C6:2 -:1 | -:1 D5:.5 F5:.5 A5:1 G5:1 | F5:1 G5:2 -:1 | E5:1 G5:1 C6:2 | A5:1.5 F#5:.5 D5:1 -:1 | Bb5:1 A5:1 F5:1 D5:1 | C5:2 -:2', b='D5:2 F5:1 A5:1 | G5:2 F5:1 Db5:1 | C5:2 E5:1 G5:1 | F5:3 -:1 | D5:1 F5:1 Bb5:1 A5:1 | G5:2 E5:2 | A5:3 -:1 | -:2 G5:1 C5:1', e='-:3 C6:.5 F6:.5 | -:4 | -:3 A5:.5 D6:.5 | -:4 | -:3 G5:.5 C6:.5 | -:4 | -:3 D6:.5 F6:.5 | -:4')
    arp = [(0, 0, 1.5, 1), (.5, 1, 1.4, .7), (1, 2, 1.3, .8), (1.5, 3, 1.5, .75), (2.5, 2, 1, .65), (3, 1, 1, .6), (3.5, 3, .6, .5)]; soft = [(0, 'all', 3.8, 1)]
    for i, (sec, c) in enumerate([('a', ca), ('b', cb), ('a', ca)]):
        at = i * 32; s.comp('guitar', at, c, arp, 1.0, 50, 69, -.22, long=1.1); s.comp('rhodes', at, c, soft, .30, 53, 69, .25, strum=.03); s.comp('pad', at, c, soft, .42, 57, 72, 0, strum=0); s.low(at, c, [(0, '1', 2.6, 1), (3, '5', .9, .5)], .46); s.hits('swish', at, 8, [(1, .8), (3, .8)], .35, .2)
        put(s, 'celesta', i * 8, m['e'], v=.26, pan=.4)
    put(s, 'kalimba', 0, m['a'], v=.62, pan=.05); put(s, 'ocarina', 8, m['b'], v=.48, pan=-.05, up=0); put(s, 'vibes', 16, m['a'], v=.50, pan=.08); return s, 24

def tavern():
    s = Song('tavern', 134, 3, room=.7, wet=.15); ca, cb = changes('G G Em Em C C D7 D7 G B7 Em A7 C D7 G G/D7', 3), changes('Em Em Bm Bm C G Am D7 Em Em C G Am D7 G D7', 3)
    ca = changes('G G Em Em C C D7 D7 G B7 Em A7 C D7 G G', 3)
    m = sheet('tavern', 3, a='D5:1 G5:1 A5:1 | B5:2 D6:1 | B5:1.5 A5:.5 G5:1 | E5:3 | E5:1 G5:1 A5:1 | C6:2 E6:1 | D6:1.5 C6:.5 A5:1 | F#5:2 -:1 | D5:1 G5:1 A5:1 | B5:2 A5:1 | G5:1 B5:1 E6:1 | C#6:2 A5:1 | E6:1 D6:1 C6:1 | A5:1 B5:1 C6:1 | B5:1 G5:1 D5:1 | G5:2 -:1',
        b='B5:2 G5:1 | E5:2 F#5:1 | D6:2 B5:1 | F#5:3 | C6:2 G5:1 | B5:2 D5:1 | A5:1 C6:1 B5:1 | A5:3 | B5:2 G5:1 | E5:1 G5:1 B5:1 | E6:2 C6:1 | D6:2 B5:1 | C6:1 B5:1 A5:1 | F#5:1 A5:1 D6:1 | B5:3 | -:1 C6:.5 B5:.5 A5:1', c='-:1 B5:1 D6:1 | -:3 | -:1 G5:1 B5:1 | -:3 | -:1 E5:1 G5:1 | -:3 | -:1 F#5:1 A5:1 | -:3 | -:1 B5:1 D6:1 | -:3 | -:1 G5:1 B5:1 | -:3 | -:1 E5:1 G5:1 | -:3 | -:3 | -:3')
    um = [(1, 'all', .35, .9), (2, 'all', .3, .75)]; roll = [(0, 0, .9, .8), (.5, 2, .5, .5), (1, 'up', .5, .8), (1.5, 1, .5, .5), (2, 'up', .5, .7), (2.5, 2, .4, .45)]
    for i, (sec, c) in enumerate([('a', ca), ('a', ca), ('b', cb), ('a', ca)]):
        at = i * 48; s.comp('guitar', at, c, roll if i % 2 == 0 else um, 1.15, 50, 67, -.32); s.comp('uke', at, c, um, .75, 60, 76, .36); s.low(at, c, [(0, '1', 1.6, 1)] if i != 3 else [(0, '1', 1, 1), (2, '5', .7, .6)], .62)
        if i: s.hits('brush', at, 16, [(1, .8), (2, .7)], .55, .2); s.hits('kick', at, 16, [(0, 1)], .24)
        if i in (1, 3): s.comp('accordion', at, c, [(0, 'all', 2.8, 1)], .13, 57, 71, .15, strum=0)
    put(s, 'accordion', 0, m['a'], v=.50, pan=.05, up=-12); put(s, 'whistle', 16, m['a'], v=.55, pan=-.05); put(s, 'clarinet', 32, m['b'], v=.58, pan=.1, up=-12); put(s, 'accordion', 48, m['a'], v=.44, pan=.1); put(s, 'marimba', 48, m['a'], v=.36, pan=-.15); put(s, 'glock', 16, m['c'], v=.12, pan=.4); return s, 64

def fruit():
    s = Song('bell', 124, 4, swing=.10, room=.6, wet=.13); ca, cb = changes('D D G A7 Bm7 E7 Em7/A7 D6', 4), changes('Gmaj7 F#m7 Em7 A7 Gmaj7 F#7 Bm7/E7 A7', 4)
    m = sheet('bell', 4, a='A4:.5 D5:.5 E5:.5 F#5:1 B5:.5 A5:1 | F#5:.5 A5:.5 -:.5 F#5:.5 -:2 | G5:.5 B5:.5 -:.5 G5:.5 D5:1 E5:1 | E5:.5 C#5:.5 -:1 A4:.5 B4:.5 C#5:1 | D5:.5 F#5:.5 B5:1 A5:.5 F#5:.5 D5:1 | G#5:.5 B5:.5 -:.5 G#5:.5 E5:1 -:1 | G5:.5 F#5:.5 E5:.5 D5:.5 C#5:.5 E5:.5 G5:1 | F#5:.5 D5:.5 -:1 D5:1 -:1',
        b='B5:1 A5:.5 F#5:1 D5:.5 -:1 | A5:1 F#5:.5 E5:1 C#5:.5 -:1 | G5:1 E5:.5 D5:1 B4:.5 -:1 | C#5:.5 D5:.5 E5:.5 G5:.5 A5:1 -:1 | B5:1 A5:.5 F#5:1 D5:.5 -:1 | A#5:1 F#5:.5 E5:1 C#5:.5 -:1 | D5:.5 F#5:.5 A5:1 G#5:.5 E5:.5 B4:1 | A4:.5 C#5:.5 E5:.5 G5:.5 A5:2', d='-:4 | -:2 A6:1 -:1 | -:4 | -:4 | -:4 | -:2 E6:1 -:1 | -:4 | -:2 D6:1 -:1')
    chop = [(.5, 'up', .2, .7), (1, 'all', .22, 1), (1.5, 'up', .18, .5), (2.5, 'up', .2, .75), (3, 'all', .22, 1), (3.5, 'up', .2, .6)]; pz = [(0, 0, .3, 1), (1, 2, .3, .7), (2, 1, .3, .85), (3, 2, .3, .7)]; lo = [(0, '1', .7, 1), (1.5, '1', .4, .6), (2, '5', .7, .9), (3.5, '>', .4, .55)]
    for i, (sec, c) in enumerate([('a', ca), ('a', ca), ('b', cb), ('a', ca), ('p', cb)]):
        at = i * 32; s.comp('uke', at, c, chop, .95, 61, 77, .32); s.comp('pizz' if i != 2 else 'muted', at, c, pz, 1.0, 54, 71, -.35); s.low(at, c, lo, .62); s.hits('shaker', at, 8, [(x / 2, .95 if x % 2 else .5) for x in range(8)], .45, -.2)
        if i: s.hits('kick', at, 8, [(0, 1), (1.5, .45), (2, .8)], .26); s.hits('clap', at, 8, [(1, .8), (3, 1)], .42, .1)
        if sec == 'a': put(s, 'glock', i * 8, m['d'], v=.32, pan=.25)
    put(s, 'marimba', 0, m['a'], v=.66, pan=.05); put(s, 'whistle', 8, m['a'], v=.50, pan=0); put(s, 'xylo', 8, m['a'], v=.32, pan=.2, up=12); put(s, 'clarinet', 16, m['b'], v=.55, pan=-.08); put(s, 'marimba', 24, m['a'], v=.62, pan=.05); put(s, 'accordion', 24, m['a'], v=.26, pan=-.2, up=-12)
    put(s, 'xylo', 32, [n for n in m['b'] if n[0] % 1 == 0], v=.5, pan=.1); return s, 40

def spell():
    s = Song('spell', 86, 4, room=1.3, wet=.28); ca, cb = changes('Am6 Fmaj7 D9 E7 Am7 Fmaj7 Dm7/E7 Am6', 4), changes('Cmaj7 G Am7 Em7 Fmaj7 Cmaj7 Dm7 E7', 4)
    m = sheet('spell', 4, a='E4:.5 A4:.5 B4:.5 C5:1 F#5:.5 E5:1 | C5:1.5 A4:.5 -:2 | A4:.5 C5:.5 E5:.5 F#5:1 A5:.5 F#5:1 | G#5:1 E5:1 B4:1 -:1 | A5:1 E5:.5 C5:.5 B4:.5 C5:.5 E5:1 | F5:1 C5:.5 A4:.5 C5:1 -:1 | D5:.5 F5:.5 A5:1 G#5:1 B5:1 | A5:2 -:2',
        b='G5:1.5 E5:.5 C5:1 D5:1 | D5:1.5 B4:.5 G4:1 -:1 | C5:1.5 E5:.5 A5:1 G5:1 | G5:1 E5:1 B4:1 -:1 | A5:1.5 F5:.5 C5:1 F5:1 | E5:1.5 G5:.5 C5:1 -:1 | F5:1 A5:1 D5:1 F5:1 | E5:1 G#5:1 B5:1 -:1', t='-:2.5 E6:.5 A6:.5 -:.5 | -:4 | -:2.5 D6:.5 F#6:.5 -:.5 | -:4 | -:2.5 C6:.5 E6:.5 -:.5 | -:4 | -:4 | -:1 E6:.25 A6:.25 B6:.25 C7:.25 E7:1 -:1')
    tip = [(0, 0, .3, 1), (.5, 2, .3, .55), (1, 1, .3, .7), (1.5, 2, .3, .5), (2, 0, .3, .85), (2.5, 3, .3, .55), (3, 1, .3, .7), (3.5, 2, .3, .5)]; arp = [(0, 0, 1.5, .9), (1, 2, 1, .7), (1.5, 3, 1.2, .7), (2.5, 1, 1, .6), (3, 2, .9, .65)]
    for i, (sec, c) in enumerate([('a', ca), ('a', ca), ('b', cb), ('a', ca)]):
        at = i * 32; s.comp('pizz', at, c, tip, 1.05, 52, 69, -.3) if sec == 'a' else s.comp('guitar', at, c, arp, 1.1, 50, 69, -.25); s.comp('pad', at, c, [(0, 'all', 3.9, 1)], .40, 57, 72, 0, strum=0); s.low(at, c, [(0, '1', 1.4, 1), (2, '5', .9, .7), (3.5, '>', .4, .4)], .54)
        if i: s.hits('block', at, 8, [(1, .7), (2.5, .5), (3, .8)], .22, .4); s.hits('shaker', at, 8, [(x / 2, .8 if x % 2 else .4) for x in range(8)], .26, .2); s.hits('kick', at, 8, [(0, 1), (2, .6)], .2)
        put(s, 'glock', i * 8, m['t'], v=.13, pan=.42)
    put(s, 'celesta', 0, m['a'], v=.55, pan=.06); put(s, 'clarinet', 8, m['a'], v=.55, pan=-.06); put(s, 'celesta', 8, m['a'], v=.18, pan=.3, up=12); put(s, 'ocarina', 16, m['b'], v=.52, pan=.05); put(s, 'celesta', 24, m['a'], v=.44, pan=.1); put(s, 'vibes', 24, m['a'], v=.28, pan=-.1); return s, 32

def holdem():
    s = Song('holdem', 116, 4, room=.9, wet=.2); A = 'Bbmaj9 Bbmaj9 C9 C9 Cm9 F13 '; ca, cz, cb = changes(A + 'Dm7/G7 Cm7/F7', 4), changes(A + 'Cm7/F7 Bb6', 4), changes('Ebmaj7 Ebm6 Dm7 G7 Cm7 F7 Bbmaj7/Gm7 C9/F7', 4)
    head = '-:.5 F4:.5 Bb4:.5 C5:.5 D5:1.5 G5:.5 | F5:2 -:2 | E5:1.5 D5:.5 Bb4:1 D5:1 | G5:1.5 E5:.5 -:2 | Eb5:1.5 D5:.5 C5:1 Bb4:1 | A4:.5 C5:.5 Eb5:.5 D5:1.5 -:1 | '
    m = sheet('holdem', 4, a=head + 'F5:1 C5:1 B4:1 D5:1 | Eb5:1 G5:1 F5:2', z=head + 'Eb5:.5 D5:.5 C5:1 A4:1 C5:1 | Bb4:3 -:1', b='G5:1.5 F5:.5 D5:1 Bb4:1 | Gb5:1.5 Eb5:.5 C5:1 -:1 | F5:1.5 D5:.5 A4:1 C5:1 | B4:1.5 D5:.5 F5:1 -:1 | Eb5:.5 G5:.5 Bb5:2 G5:1 | A5:1.5 G5:.5 Eb5:1 C5:1 | D5:2 Bb4:1 D5:1 | E5:1 D5:1 C5:1 Eb5:1', r='-:2.5 D5:.5 F5:.5 A5:.5 | -:4 | -:2.5 E5:.5 G5:.5 Bb5:.5 | -:4 | -:2.5 G5:.5 Bb5:.5 D6:.5 | -:4 | -:4 | -:4')
    bossa = [(0, 'all', .8, .9), (1.5, 'all', .4, .75), (2.5, 'all', .9, .85)]; b2 = [(0, 'all', .4, .7), (1, 'all', .4, .8), (2.5, 'all', .5, .85), (3.5, 'all', .5, .7)]; lo = [(0, '1', 1.3, 1), (1.5, '5', .5, .65), (2, '5', 1.3, .85), (3.5, '1', .5, .6)]
    for i, (sec, c) in enumerate([('a', ca), ('z', cz), ('b', cb), ('z', cz), ('r', ca)]):
        at = i * 32; [s.comp('guitar', at + (x // 8) * 0, [q for q in c if (int(q[0] // 4) % 2) == x], (bossa, b2)[x], 1.05, 51, 67, -.28, strum=.007) for x in (0, 1)]; s.low(at, c, lo, .60); s.hits('shaker', at, 8, [(x / 2, .8 if x % 2 else .5) for x in range(8)], .28, .3); s.hits('swish', at, 8, [(0, .7), (2, .7)], .45, .15)
        if i: s.hits('block', at, 8, [(0, .8), (1.5, .8), (3, .7)], .20, .45); s.hits('kick', at, 8, [(0, .8), (1.5, .4), (2, .7), (3.5, .4)], .18)
        if i in (2, 4): s.comp('rhodes', at, c, [(0, 'all', 3.6, 1)], .22, 55, 70, .25, strum=.02)
    put(s, 'vibes', 0, m['a'], v=.58, pan=.08); put(s, 'whistle', 8, m['z'], v=.50, pan=0); put(s, 'clarinet', 16, m['b'], v=.56, pan=-.05, up=0); put(s, 'vibes', 24, m['z'], v=.56, pan=.1); put(s, 'ocarina', 24, m['r'], v=.26, pan=-.3); put(s, 'vibes', 32, m['r'], v=.5, pan=.1); return s, 40

def spy():
    s = Song('spy', 108, 4, swing=.30, room=.6, wet=.15); ca, cb = changes('Gm6 Gm6 Cm7 D7 Gm6 Eb7 Am7b5/D7 Gm6', 4), changes('Bbmaj7 F7 Gm7 D7 Cm7 Gm6 A7 D7', 4)
    m = sheet('spy', 4, a='D4:.5 G4:.5 A4:.5 Bb4:.5 -:.5 E5:.5 D5:1 | Bb4:.5 G4:.5 -:3 | C5:.5 Eb5:.5 -:.5 C5:.5 G4:1 Bb4:1 | A4:.5 F#4:.5 -:1 D4:1 -:1 | D4:.5 G4:.5 A4:.5 Bb4:.5 -:.5 E5:.5 D5:1 | Db5:.5 Bb4:.5 G4:1 -:2 | C5:.5 A4:.5 Eb5:1 D5:.5 C5:.5 F#4:1 | G4:1 -:1 G4:.5 -:1.5',
        b='D5:1.5 C5:.5 Bb4:1 F4:1 | A4:1.5 C5:.5 Eb5:1 -:1 | D5:1.5 Bb4:.5 G4:1 F4:1 | F#4:1 A4:1 C5:1 -:1 | Eb5:1 C5:.5 G4:.5 Bb4:1 -:1 | D5:1 Bb4:.5 G4:.5 E4:1 -:1 | C#5:1 E5:1 G4:1 A4:1 | F#4:.5 A4:.5 C5:.5 Eb5:.5 D5:2', r='-:4 | -:1.5 G5:.5 -:.5 Bb5:.5 -:1 | -:4 | -:1.5 F#5:.5 -:.5 A5:.5 -:1 | -:4 | -:2 G5:.5 Bb5:.5 -:1 | -:4 | -:2.5 D5:.5 G5:.5 -:.5')
    walk = [(0, '1', .8, 1), (1, '3', .8, .8), (2, '5', .8, .9), (3, '>', .8, .75)]; stab = [(1.5, 'all', .14, .8), (3.5, 'all', .14, .6)]
    for i, (sec, c) in enumerate([('a', ca), ('a', ca), ('b', cb), ('a', ca), ('q', ca)]):
        at = i * 32; s.low(at, c, walk, .66); s.hits('snap', at, 8, [(1, .9), (3, 1)], .55, .18)
        if i: s.comp('muted', at, c, stab, 1.3, 55, 70, -.35, strum=.006); s.hits('brush', at, 8, [(0, .8), (1, .5), (1.5, .4), (2, .8), (3, .5), (3.5, .4)], .42, .3)
        if i in (2, 4): s.comp('rhodes', at, c, [(0, 'all', 1.4, 1), (2.5, 'all', 1, .7)], .26, 55, 70, .28)
        put(s, 'marimba', i * 8, m['r'], v=.32, pan=.35, up=0) if sec != 'b' else None
    put(s, 'pizz', 0, m['a'], v=1.25, pan=0); put(s, 'clarinet', 8, m['a'], v=.60, pan=.05); put(s, 'vibes', 16, m['b'], v=.52, pan=-.05); put(s, 'clarinet', 24, m['a'], v=.54, pan=.05); put(s, 'pizz', 24, m['a'], v=.7, pan=-.2, up=12); put(s, 'whistle', 32, [n for n in m['a'] ], v=.5, pan=-.1); return s, 40

def win():
    s = Song('win', 112, 4, room=1.1, wet=.24); c = changes('Fmaj7/G7sus Cadd9', 4); m = line('G4:.5 C5:.5 D5:.5 E5:.5 A5:1 G5:.5 B5:.5 | C6:3 -:1', 4)
    s.comp('guitar', 0, c, [(0, 'all', 1.8, 1), (2, 'all', 1.8, 1)], 1.3, 50, 69, -.25, strum=.03); s.comp('uke', 0, c, [(0, 'all', .4, .8), (1, 'up', .3, .6), (2, 'all', .4, .8), (3, 'up', .3, .7)], .8, 60, 77, .3); s.low(0, c, [(0, '1', 1.7, 1), (2, '1', 1.7, 1)], .6); s.hits('clap', 0, 1, [(3, .7), (3.5, 1)], .4); put(s, 'marimba', 0, m, v=.7); put(s, 'whistle', 0, m, v=.45); put(s, 'glock', 0, m, v=.18, up=12, pan=.3); s.hits('tri', 1, 1, [(3, 1)], .6); return s, 2
def lose():
    s = Song('lose', 92, 4, room=1.1, wet=.24); c = changes('Fm6/G7 Cmaj7', 4); m = line('C5:.5 D5:.5 Ab4:1 F4:.5 G4:.5 B4:1 | E4:3 -:1', 4)
    s.comp('guitar', 0, c, [(0, 'all', 1.8, 1), (2, 'all', 1.8, .9)], 1.1, 50, 67, -.2, strum=.035); s.low(0, c, [(0, '1', 1.7, 1), (2, '1', 1.7, .8)], .5); put(s, 'clarinet', 0, m, v=.55); put(s, 'kalimba', 1, line('-:1 G5:.5 E5:.5 B4:1 -:1', 4), v=.4, pan=.2); return s, 2
SONGS = {'island-day': day, 'island-night': night, 'tavern': tavern, 'bell': fruit, 'spell': spell, 'holdem': holdem, 'spy': spy, 'win': win, 'lose': lose}
PRE = .3 # 循环曲首尾各多录这么久：解码器多吃少吃几毫秒都不影响接缝

def lufs(x):
    """响度（BS.1770）：先按耳朵加权，再去掉安静的小段。"""
    y = lfilter([1.5308412300498355, -2.6509799951536985, 1.1690790799210682], [1, -1.6636551132560204, .7125954280732254], x); y = lfilter([1, -2, 1], [1, -1.9891696736297957, .9891990357870394], y); w, h = int(.4 * SR), int(.1 * SR); e = np.array([(y[:, i:i + w] ** 2).mean(1).sum() for i in range(0, max(1, y.shape[1] - w), h)]); L = lambda z: -.691 + 10 * np.log10(z.mean() + 1e-12); q = e[-.691 + 10 * np.log10(e + 1e-12) > -70]; return L(q[-.691 + 10 * np.log10(q) > L(q) - 10])
def master(x, loud=-19.5):
    x = band(x, 38, None, 1); x = x + .30 * band(x, 150, 320, 1) - .32 * band(x, 5200, None, 1)   # 暖一点，沙锤别刺
    x = x * 10 ** ((loud - lufs(x)) / 20); k = np.abs(x); over = k > .7; x[over] = np.sign(x[over]) * (.7 + .25 * np.tanh((k[over] - .7) / .25)); return x
if __name__ == '__main__':
    from scipy.io import wavfile; tmp = os.environ.get('TMP_WAV', '/tmp'); meta = {}
    for name in sys.argv[1:] or SONGS:
        s, n_bars = SONGS[name](); loop = name not in ('win', 'lose'); x, n = s.render(n_bars, loop); x = master(x)
        if loop: p = int(PRE * SR); x = np.concatenate([x[:, -p:], x, x[:, :p]], 1)
        w = f'{tmp}/{name}.wav'; wavfile.write(w, SR, (np.clip(x.T, -1, 1) * 32767).astype('i2')); o = os.path.join(OUT, name + '.m4a'); subprocess.run(['afconvert', '-f', 'm4af', '-d', 'aac', '-b', '80000' if loop else '96000', '-q', '127', '-s', '2', w, o], check=True)
        print(name, '主旋律原来高出', list(s.db), f'dB，{n / SR:.3f} 秒 {len(s.ev)} 音 {os.path.getsize(o) // 1024} KB', flush=True)
