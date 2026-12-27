# Moj Asistent

Lični asistent kao web aplikacija (PWA) — jedan HTML fajl, bez servera, potpuno besplatan.

- **Obaveze** – naziv, datum, vreme, podsetnik (u trenutku / 5 min … 1 dan ranije), ponavljanje (dnevno, nedeljno, mesečno, godišnje) i napomena. Grupisano na *Kasni / Danas / Sutra / Kasnije / Bez datuma / Završeno*. Kod ponavljajuće obaveze klik na ✓ je pomera na sledeći termin.
- **Brojevi** – važni brojevi po kategorijama (Parking, Hitno, Porodica…), poziv jednim klikom. Za *Parking* brojeve postoji 💬 dugme koje otvara SMS sa tvojom registarskom tablicom (upiši je u *Podešavanja*).
- **Obaveštenja** – podsetnik stiže kao obaveštenje na telefonu dok je aplikacija otvorena ili u pozadini. Za obaveze koje ne smeš da propustiš: *📅 Dodaj u kalendar* (ili *Google kalendar*) — alarm onda daje kalendar telefona i radi i kad je aplikacija ugašena.
- **Podaci** se čuvaju samo na uređaju (`localStorage`); u *Podešavanja* postoji izvoz/uvoz rezervne kopije (JSON).

Otvara se na `https://fianketo.github.io/Moj-asistent/` (kad se uključi GitHub Pages: Settings → Pages → Deploy from branch → main / root). Instalacija: Android Chrome → ⋮ → *Instaliraj aplikaciju*; iPhone Safari → Podeli → *Dodaj na početni ekran* (obaveštenja na iPhone-u rade samo tako, iOS 16.4+).

## Moj voćnjak (posebna aplikacija, `vocnjak/`)

Orezivanje i prskanje za trešnju, krušku viljamovku i šljivu. Android aplikacija, napravljena kao Moj Asistent:
preuzmi [moj-vocnjak.apk](https://github.com/fianketo/Moj-asistent/releases/download/vocnjak/moj-vocnjak.apk), otvori ga i dozvoli instalaciju iz tog izvora.
Nova verzija se instalira preko stare, podaci ostaju.

- **Danas**: šta je sada na redu, u kojoj su fazi voćke, preporuke po prognozi, poslovi za mesec i zabrana berbe dok traje karenca.
- **Prskanje**: sve faze sa fotografijama, okvirnim datumima, sredstvom, aktivnom materijom i uputstvom. „Potvrdi fazu” pomera sve naredne datume; pomera ih i nadmorska visina.
- **Orezivanje**: kada, koja je grana rodna (crteži i fotografije pupoljaka), šta se seče, gde se seče, greške.
- **Prognoza** (Open-Meteo, za izabrani grad ili približnu lokaciju): najbolji termin za svako prskanje i orezivanje, mraz u cvetanju, kiša pred berbu, ispran fungicid, zalivanje, krečenje. Telefon je proverava na 3 sata i javlja i kad je aplikacija zatvorena. Računanje je na dva mesta, `dogadjaji()` u `app.js` i `PrognozaWorker.java`; test na emulatoru proverava da daju isto.
- **Bolesti**: slike, prepoznavanje, šta raditi, kada se prska.
- **Dnevnik**: upis prskanja, karenca, kalkulator količine sredstva.
- **Podsetnici**: 3 dana ranije, na dan i pred istek roka. Zakazuje ih Android, pa stižu i kad je aplikacija zatvorena i posle restarta. Termini mogu i u kalendar telefona (`.ics`).

Stručni sadržaj je u `vocnjak/www/podaci.js`, program u `vocnjak/www/app.js`. Kad se promeni bilo koja fotografija, povećati broj u `CACHE_NAME` u `vocnjak/www/sw.js`.
Fotografije su sa Wikimedia Commons; autori i licence su u `vocnjak/www/slike/slike.js` i u aplikaciji (Podešavanja → Autori fotografija).
APK pravi i objavljuje `.github/workflows/vocnjak.yml` na svaku izmenu u `vocnjak/`, tek kad prođe test na emulatoru (`vocnjak/ci/`).
