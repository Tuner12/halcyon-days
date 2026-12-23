"""看 kit.bin 里各件的点数、面数。python3 tools/kitinfo.py [前几名]"""
import gzip, struct, json, sys
b = gzip.decompress(open('assets/v2/kit.bin', 'rb').read()); n = struct.unpack('<I', b[:4])[0]; H = json.loads(b[4:4 + n])
for h in sorted(H, key=lambda h: -h['v'])[:int(sys.argv[1]) if len(sys.argv) > 1 else 40]: print(h['n'], h['v'], h['i'] // 3, end=' | ')
print('\n合计', len(H), sum(h['v'] for h in H), sum(h['i'] for h in H) // 3)
