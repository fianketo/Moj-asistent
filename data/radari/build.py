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
    ql = f'[out:json][timeout:150];area["ISO3166-1"="{cc}"][admin_level=2]->.a;(node["highway"="speed_camera"](area.a);node["enforcement"="maxspeed"](area.a););out body qt;'
    for i in range(3):
        for j in range(len(SERVERS)):
            s = SERVERS[(j + k) % len(SERVERS)]  # paralelni upiti kreću od različitih servera
            try:
                r = urllib.request.urlopen(urllib.request.Request(s, data=urllib.parse.urlencode({'data': ql}).encode(), headers={'User-Agent': 'moj-asistent/1.0 (licna aplikacija)'}), timeout=170)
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
def one(arg):
    k, cc = arg
    els = q(cc, k)
    if els is None: return cc, None
    pts = []
    for e in els:
        t = e.get('tags', {})
        # [lat*1e5, lon*1e5, ograničenje, smer kamere (°, -1 = nepoznat)]
        pts.append([round(e['lat'] * 1e5), round(e['lon'] * 1e5), num(t.get('maxspeed', 0)), ang(t.get('direction', t.get('camera:direction', '')))])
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
        else: out[cc] = pts; report.append(f'{cc}: {len(pts)}')
data = {'updated': time.strftime('%Y-%m-%d'), 'banned': BANNED, 'c': out,
        'src': '© OpenStreetMap saradnici (ODbL) – fiksne kamere za brzinu'}
raw = json.dumps(data, separators=(',', ':'))
open(sys.argv[1], 'w').write(raw)
print('\n'.join(report)); print('ukupno', sum(len(v) for v in out.values()), 'kB', len(raw) // 1024)
