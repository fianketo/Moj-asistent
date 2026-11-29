#!/usr/bin/env python3
"""Fiksne kamere za brzinu iz OpenStreetMap-a (ODbL) za evropske zemlje u kojima upozorenja NISU zabranjena."""
import urllib.request, urllib.parse, json, time, sys
# zemlje u kojima su upozorenja na kamere zabranjena – za njih se podaci ne preuzimaju
BANNED = {'CH': 'Švajcarska', 'LI': 'Lihtenštajn', 'DE': 'Nemačka', 'FR': 'Francuska', 'CY': 'Kipar', 'MK': 'Severna Makedonija', 'BE': 'Belgija'}
COUNTRIES = ['RS', 'HU', 'HR', 'BA', 'ME', 'XK', 'AL', 'BG', 'RO', 'SI', 'AT', 'SK', 'CZ', 'PL', 'IT', 'GR', 'TR', 'ES', 'PT', 'NL', 'LU',
             'GB', 'IE', 'DK', 'SE', 'NO', 'FI', 'EE', 'LV', 'LT', 'MD', 'UA', 'MT']
SERVERS = ['https://overpass-api.de/api/interpreter', 'https://overpass.kumi.systems/api/interpreter']
def q(cc):
    ql = f'[out:json][timeout:180];area["ISO3166-1"="{cc}"][admin_level=2]->.a;(node["highway"="speed_camera"](area.a);node["enforcement"="maxspeed"](area.a););out body qt;'
    for i in range(6):
        for s in SERVERS:
            try:
                r = urllib.request.urlopen(urllib.request.Request(s, data=urllib.parse.urlencode({'data': ql}).encode(), headers={'User-Agent': 'moj-asistent/1.0 (licna aplikacija)'}), timeout=240)
                return json.load(r)['elements']
            except Exception as e:
                print('  retry', cc, s, e, file=sys.stderr); time.sleep(10 + i * 10)
    return None
def num(v):
    try: return int(str(v).split()[0].split(';')[0])
    except Exception: return 0
def ang(v):
    try: return int(float(str(v).split(';')[0])) % 360
    except Exception: return -1
out, report = {}, []
for cc in COUNTRIES:
    els = q(cc)
    if els is None: report.append(f'{cc}: GREŠKA'); continue
    pts = []
    for e in els:
        t = e.get('tags', {})
        # [lat*1e5, lon*1e5, ograničenje, smer kamere (°, -1 = nepoznat)]
        pts.append([round(e['lat'] * 1e5), round(e['lon'] * 1e5), num(t.get('maxspeed', 0)), ang(t.get('direction', t.get('camera:direction', '')))])
    out[cc] = pts; report.append(f'{cc}: {len(pts)}'); print(cc, len(pts), flush=True); time.sleep(3)
data = {'updated': time.strftime('%Y-%m-%d'), 'banned': BANNED, 'c': out,
        'src': '© OpenStreetMap saradnici (ODbL) – fiksne kamere za brzinu'}
raw = json.dumps(data, separators=(',', ':'))
open(sys.argv[1], 'w').write(raw)
print('\n'.join(report)); print('ukupno', sum(len(v) for v in out.values()), 'kB', len(raw) // 1024)
