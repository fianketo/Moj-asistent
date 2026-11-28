#!/usr/bin/env python3
"""Vremena čekanja na srpsko-mađarskoj granici – zvanični podaci mađarske policije (police.hu, Határinfó)."""
import urllib.request, urllib.parse, re, html, json, sys, datetime as D
UA = {'User-Agent': 'Mozilla/5.0 (X11; Linux x86_64) moj-asistent/1.0 (licna aplikacija)', 'Accept-Language': 'hu,en;q=0.8'}
URL = 'https://www.police.hu/hu/hirek-es-informaciok/hatarinfo?' + urllib.parse.urlencode({'field_hat_rszakasz_value': 'szerb határszakasz'})
b = urllib.request.urlopen(urllib.request.Request(URL, headers=UA), timeout=60).read().decode('utf-8', 'replace')
t = re.sub(r'\s+', ' ', html.unescape(re.sub(r'<script.*?</script>|<style.*?</style>|<[^>]+>', ' | ', b, flags=re.S)))
t = re.sub(r'(\s*\|\s*)+', ' | ', t)
i = t.find('Határszakasz: Szerb'); t = t[i:] if i >= 0 else t
# srpski nazivi i približno vreme vožnje iz Novog Sada (min) – za predlog prelaza
RS = {'röszke': ('Horgoš', 75), 'tompa': ('Kelebija', 90), 'hercegszántó': ('Bački Breg', 105), 'ásotthalom': ('Bački Vinogradi', 95),
      'tiszasziget': ('Đala', 120), 'kübekháza': ('Rabe', 125), 'bácsszentgyörgy': ('Rasina', 100), 'bácsalmás': ('Bajmok', 90),
      'kelebia': ('Kelebija (železnica)', None), 'szeged': ('Subotica (železnica)', None)}
def minutes(s):
    s = s.lower()
    if 'nincs' in s and '15' in s: return 0
    if re.search(r'zárva|szünetel|nem üzemel', s): return None
    h = re.search(r'(\d+(?:[.,]\d+)?)\s*ór', s); m = re.search(r'(\d+)\s*perc', s)
    v = (float(h.group(1).replace(',', '.')) * 60 if h else 0) + (int(m.group(1)) if m else 0)
    return int(v) if (h or m) else None
out = []
for blk in re.split(r' \| (?=[A-ZÁÉÍÓÖŐÚÜŰ][\wáéíóöőúüű.() ]+ ?[-–] ?[A-ZŠĐČĆŽ\w(). ]+ ?- \| \d)', t)[1:]:
    head = re.match(r'([^|]+?)- \| ([^|]+) \|', blk)
    if not head or 'Várakozási' not in blk: continue
    name, hours = head.group(1).strip(' -–'), head.group(2).strip()
    ki = re.search(r'felől \(ki\): \| ([^|]+)', blk); be = re.search(r'felé \(be\): \| ([^|]+)', blk)
    typ = re.search(r'Forgalom típusa: \| ([^|]+)', blk); alt = re.search(r'Alternatív határátkelőhely: \| ([^|]+)', blk)
    hu = re.split(r'\s*[-–]\s*', name)[0].strip()
    rs, drive = next(((v[0], v[1]) for k, v in RS.items() if hu.lower().startswith(k)), (re.split(r'\s*[-–]\s*', name)[-1].strip(), None))
    if name.lower().startswith('röszke') and ('2' in name or 'autópálya' not in blk.lower() and 'm5' not in blk.lower() and out and any(x['rs'] == 'Horgoš' for x in out)):
        rs = rs + ' 2'
    typ_s = (typ.group(1).strip() if typ else '')
    out.append({'name': name, 'hu': hu, 'rs': rs, 'hours': hours, 'drive_ns': drive,
                'to_hu': {'text': be.group(1).strip() if be else '', 'min': minutes(be.group(1)) if be else None},   # Srbija → Mađarska
                'to_rs': {'text': ki.group(1).strip() if ki else '', 'min': minutes(ki.group(1)) if ki else None},   # Mađarska → Srbija
                'type': typ_s, 'cars': bool(re.search(r'személy', typ_s, re.I)), 'trucks': bool(re.search(r'teher', typ_s, re.I)),
                'alt': alt.group(1).strip() if alt else ''})
print(len(out), 'prelaza')
for x in out: print(f"  {x['name']:40.40} | {x['hours']:12.12} | ka HU {x['to_hu']['min']} ({x['to_hu']['text'][:30]}) | ka RS {x['to_rs']['min']} | auto {x['cars']} | {x['rs']}")
json.dump({'updated': D.datetime.utcnow().strftime('%Y-%m-%dT%H:%MZ'), 'crossings': out,
           'note': 'Vreme čekanja je za mađarsku stranu; na prelazima Horgoš, Bački Vinogradi, Rasina i Rabe kontrola je zajednička pa je to ukupno vreme.',
           'src': 'Mađarska policija – Határinfó (police.hu), zvanični podaci, informativnog karaktera'},
          open(sys.argv[1], 'w'), ensure_ascii=False, separators=(',', ':'))
