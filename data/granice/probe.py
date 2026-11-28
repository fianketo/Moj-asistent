import urllib.request, re
UA = {'User-Agent': 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/124 Safari/537.36', 'Accept-Language': 'sr,hu;q=0.8,en;q=0.6'}
URLS = ['https://www.police.hu/hu/hirek-es-informaciok/hatarinfo', 'https://www.police.hu/hirek-es-informaciok/hatarinfo', 'https://www.police.hu/en/news-and-information/border-info',
  'https://www.amss.org.rs/', 'https://www.amss.org.rs/stanje-na-granicnim-prelazima', 'https://www.amss.org.rs/kamere', 'https://www.mup.gov.rs/wps/portal/sr/gp/',
  'https://granica.gov.rs/', 'https://www.putevi-srbije.rs/index.php/sr/kamere', 'https://www.hak.hr/info/stanje-na-granicnim-prijelazima/', 'https://www.hak.hr/info/kamere/']
out = []
for u in URLS:
    try:
        r = urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=40); b = r.read().decode('utf-8', 'replace')
        imgs = re.findall(r'<img[^>]+src="([^"]+)"', b)
        cams = [x for x in imgs if re.search(r'kamer|camera|webcam|cam|jpg', x, re.I)][:25]
        txt = re.sub(r'\s+', ' ', re.sub(r'<script.*?</script>|<style.*?</style>|<[^>]+>', ' ', b, flags=re.S))
        hits = [m.group(0) for m in re.finditer(r'.{0,80}(Röszke|Tompa|Kelebia|Horgo|Kelebij|Batrov|Bajakovo|Hercegszánt|Ásotthalom|Tiszasziget|Kübekháza|perc|óra|čeka|zadrža).{0,120}', txt)][:40]
        out.append(f'=== {u}\nstatus {r.status} len {len(b)}\nIMGS: {cams}\nHITS:\n' + '\n'.join('  ' + h for h in hits) + '\nLINKS: ' + ' '.join(sorted(set(re.findall(r'href="([^"]*(?:kamer|camera|webcam|hatar|granic|json|api)[^"]*)"', b, re.I)))[:40]))
    except Exception as e:
        out.append(f'=== {u}\nGREŠKA {e!r}')
open('data/granice/probe.txt', 'w').write('\n\n'.join(out)); print('ok')
