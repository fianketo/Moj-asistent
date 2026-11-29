#!/usr/bin/env python3
"""Fiksne kamere za brzinu iz OpenStreetMap-a (ODbL) za evropske zemlje u kojima upozorenja NISU zabranjena."""
import urllib.request, urllib.parse, json, time, sys
from concurrent.futures import ThreadPoolExecutor
# zemlje u kojima su upozorenja na kamere zabranjena – za njih se podaci ne preuzimaju
BANNED = {'CH': 'Švajcarska', 'LI': 'Lihtenštajn', 'DE': 'Nemačka', 'FR': 'Francuska', 'CY': 'Kipar', 'MK': 'Severna Makedonija', 'BE': 'Belgija'}
COUNTRIES = ['RS', 'HU', 'HR', 'BA', 'ME', 'XK', 'AL', 'BG', 'RO', 'SI', 'AT', 'SK', 'CZ', 'PL', 'IT', 'GR', 'TR', 'ES', 'PT', 'NL', 'LU',
             'GB', 'IE', 'DK', 'SE', 'NO', 'FI', 'EE', 'LV', 'LT', 'MD', 'UA', 'MT']
SERVERS = ['https://overpass-api.de/api/interpreter', 'https://overpass.private.coffee/api/interpreter', 'https://overpass.kumi.systems/api/interpreter']
OLD_URL = 'https://raw.githubusercontent.com/fianketo/Moj-asistent/radari-data/radari.json'
def q(cc, k=0):
    # kamere + putevi na kojima su (ili do 20 m od njih) – da bi aplikacija znala pravac puta kamere
    ql = (f'[out:json][timeout:300];area["ISO3166-1"="{cc}"][admin_level=2]->.a;'
          '(node["highway"="speed_camera"](area.a);node["enforcement"="maxspeed"](area.a);)->.c;.c out body qt;'
          'way(bn.c)[highway]->.w1;way(around.c:20)[highway][highway!~"^(footway|cycleway|path|steps|pedestrian|track|bridleway|corridor|platform|proposed|construction)$"]->.w2;'
          '(.w1;.w2;);out geom qt;')
    for i in range(3):
        for j in range(len(SERVERS)):
            s = SERVERS[(j + k) % len(SERVERS)]  # paralelni upiti kreću od različitih servera
            try:
                r = urllib.request.urlopen(urllib.request.Request(s, data=urllib.parse.urlencode({'data': ql}).encode(), headers={'User-Agent': 'moj-asistent/1.0 (licna aplikacija)'}), timeout=330)
                d = json.load(r)
                # Overpass na isteku vremena vrati PRAZAN rezultat sa „remark“ – to je greška, ne 0 kamera
                if d.get('remark') and not d.get('elements'): raise RuntimeError(d['remark'][:120])
                return d['elements']
            except Exception as e:
                print('  retry', cc, s, e, flush=True); time.sleep(5 + i * 10)
    return None
def num(v):
    try: return int(str(v).split()[0].split(';')[0])
    except Exception: return 0
def ang(v):
    try: return int(float(str(v).split(';')[0])) % 360
    except Exception: return -1
old = {}
try: old = json.load(urllib.request.urlopen(OLD_URL, timeout=60)).get('c', {})
except Exception: pass
import math
def seg_dist(la, lo, a, b):
    # rastojanje tačke od duži (m) u lokalnoj ravni
    kx = 111320 * math.cos(math.radians(la)); ky = 110574
    ax, ay = (a['lon'] - lo) * kx, (a['lat'] - la) * ky; bx, by = (b['lon'] - lo) * kx, (b['lat'] - la) * ky
    dx, dy = bx - ax, by - ay; L2 = dx * dx + dy * dy
    t = 0 if L2 == 0 else max(0, min(1, -(ax * dx + ay * dy) / L2))
    px, py = ax + t * dx, ay + t * dy
    return math.hypot(px, py), (math.degrees(math.atan2(dx, dy)) + 360) % 180
def road_bearings(els):
    # mreža duži puteva (ćelije 0,005°) → pravac najbližeg puta za svaku kameru (0–179°, -1 = nepoznat)
    grid = {}
    for e in els:
        if e.get('type') != 'way' or not e.get('geometry'): continue
        g = [x for x in e['geometry'] if x]
        for a, b in zip(g, g[1:]):
            n = int(max(abs(b['lat'] - a['lat']), abs(b['lon'] - a['lon'])) * 400) + 1  # i ćelije duž duge duži
            for c in {(int((a['lat'] + (b['lat'] - a['lat']) * i / n) * 200), int((a['lon'] + (b['lon'] - a['lon']) * i / n) * 200)) for i in range(n + 1)}:
                grid.setdefault(c, []).append((a, b))
    def best(la, lo):
        bd, bb = 25.0, -1
        cy, cx = int(la * 200), int(lo * 200)
        for y in (cy - 1, cy, cy + 1):
            for x in (cx - 1, cx, cx + 1):
                for a, b in grid.get((y, x), ()):
                    d, br = seg_dist(la, lo, a, b)
                    if d < bd: bd, bb = d, round(br)
        return bb
    return best
def one(arg):
    k, cc = arg
    els = q(cc, k)
    if els is None: return cc, None
    rb = road_bearings(els)
    pts = []
    for e in els:
        if e.get('type') != 'node': continue
        t = e.get('tags', {})
        # [lat*1e5, lon*1e5, ograničenje, smer kamere (°, -1 = nepoznat), pravac puta (0–179°, -1 = nepoznat)]
        pts.append([round(e['lat'] * 1e5), round(e['lon'] * 1e5), num(t.get('maxspeed', 0)), ang(t.get('direction', t.get('camera:direction', ''))), rb(e['lat'], e['lon'])])
    print(cc, len(pts), flush=True)
    return cc, pts
out, report = {}, []
with ThreadPoolExecutor(3) as ex:
    for cc, pts in ex.map(one, enumerate(COUNTRIES)):
        if pts is None:
            if cc in old: out[cc] = old[cc]; report.append(f'{cc}: {len(old[cc])} (stari podaci)')
            else: report.append(f'{cc}: GREŠKA')
        elif not pts and len(old.get(cc, [])) > 20:  # naglo 0 kamera = sumnjivo, zadrži stare
            out[cc] = old[cc]; report.append(f'{cc}: {len(old[cc])} (stari podaci, novi upit vratio 0)')
        else: out[cc] = pts; report.append(f'{cc}: {len(pts)} (pravac puta za {sum(1 for x in pts if x[4] >= 0)})')
data = {'updated': time.strftime('%Y-%m-%d'), 'banned': BANNED, 'c': out,
        'src': '© OpenStreetMap saradnici (ODbL) – fiksne kamere za brzinu'}
raw = json.dumps(data, separators=(',', ':'))
open(sys.argv[1], 'w').write(raw)
print('\n'.join(report)); print('ukupno', sum(len(v) for v in out.values()), 'kB', len(raw) // 1024)
