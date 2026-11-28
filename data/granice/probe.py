import urllib.request, os
UA = {'User-Agent': 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/124 Safari/537.36', 'Accept-Language': 'sr,hu;q=0.8,en;q=0.6'}
os.makedirs('data/granice/raw', exist_ok=True)
for name, u in [('mup.html', 'https://www.mup.gov.rs/wps/portal/sr/kamer%D0%B5/kamer%D0%B5GP'), ('amss.html', 'https://kamere.amss.org.rs/'), ('police.html', 'https://www.police.hu/hu/hirek-es-informaciok/hatarinfo')]:
    try: open('data/granice/raw/' + name, 'wb').write(urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=40).read())
    except Exception as e: open('data/granice/raw/' + name + '.err', 'w').write(repr(e))
print('ok')
