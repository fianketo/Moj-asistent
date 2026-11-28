import urllib.request, re, html
UA = {'User-Agent': 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/124 Safari/537.36', 'Accept-Language': 'sr,hu;q=0.8,en;q=0.6'}
def get(u): return urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=40).read().decode('utf-8', 'replace')
out = []
for u in ['https://www.mup.gov.rs/wps/portal/sr/kamer%D0%B5/kamer%D0%B5GP', 'https://kamere.amss.org.rs/']:
    try:
        b = get(u)
        imgs = re.findall(r'(?:src|data-src|href)="([^"]+\.(?:jpg|jpeg|png|webp)[^"]*)"', b, re.I)
        out.append(f'=== {u} len {len(b)}\nIMGS ({len(imgs)}):\n' + '\n'.join('  ' + x for x in imgs[:80]))
        out.append('TEXT: ' + re.sub(r'\s+', ' ', html.unescape(re.sub(r'<script.*?</script>|<style.*?</style>|<[^>]+>', ' | ', b, flags=re.S)))[:6000])
        out.append('SCRIPTS: ' + ' '.join(re.findall(r'(https?://[^"\'\s]+(?:json|api|cam|kamer)[^"\'\s]*)', b))[:3000])
    except Exception as e: out.append(f'=== {u}\nGREŠKA {e!r}')
# mađarska policija – srpski deo granice
try:
    b = get('https://www.police.hu/hu/hirek-es-informaciok/hatarinfo')
    t = re.sub(r'\s+', ' ', html.unescape(re.sub(r'<script.*?</script>|<style.*?</style>|<[^>]+>', ' | ', b, flags=re.S)))
    i = t.find('Szerb határszakasz'); out.append('=== POLICE.HU SRBIJA\n' + t[i:i + 7000])
    i = b.find('Szerb határszakasz'); out.append('=== POLICE.HU HTML\n' + b[i:i + 5000])
except Exception as e: out.append(f'police GREŠKA {e!r}')
open('data/granice/probe.txt', 'w').write('\n\n'.join(out)); print('ok')
