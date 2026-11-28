import urllib.request
out = []
for u in ['https://kamere.mup.gov.rs:4443/SremskaRaca/sremskaraca1.m3u8', 'https://kamere.mup.gov.rs:4443/Horgos/horgos1.m3u8', 'https://kamere.amss.org.rs/horgos1/horgos1.m3u8']:
    for origin in ['https://localhost', 'https://www.mup.gov.rs']:
        try:
            r = urllib.request.urlopen(urllib.request.Request(u, headers={'User-Agent': 'Mozilla/5.0', 'Origin': origin}), timeout=30)
            b = r.read(600).decode('utf-8', 'replace')
            out.append(f'{u} [{origin}] {r.status} ACAO={r.headers.get("Access-Control-Allow-Origin")} CT={r.headers.get("Content-Type")}\n{b[:300]}')
        except Exception as e: out.append(f'{u} [{origin}] GREŠKA {e!r}')
open('data/granice/probe.txt', 'w').write('\n\n'.join(out)); print('ok')
