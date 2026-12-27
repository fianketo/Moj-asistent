# Moj Asistent

Lični asistent kao web aplikacija (PWA) — jedan HTML fajl, bez servera, potpuno besplatan.

- **Obaveze** – naziv, datum, vreme, podsetnik (u trenutku / 5 min … 1 dan ranije), ponavljanje (dnevno, nedeljno, mesečno, godišnje) i napomena. Grupisano na *Kasni / Danas / Sutra / Kasnije / Bez datuma / Završeno*. Kod ponavljajuće obaveze klik na ✓ je pomera na sledeći termin.
- **Brojevi** – važni brojevi po kategorijama (Parking, Hitno, Porodica…), poziv jednim klikom. Za *Parking* brojeve postoji 💬 dugme koje otvara SMS sa tvojom registarskom tablicom (upiši je u *Podešavanja*).
- **Obaveštenja** – podsetnik stiže kao obaveštenje na telefonu dok je aplikacija otvorena ili u pozadini. Za obaveze koje ne smeš da propustiš: *📅 Dodaj u kalendar* (ili *Google kalendar*) — alarm onda daje kalendar telefona i radi i kad je aplikacija ugašena.
- **Podaci** se čuvaju samo na uređaju (`localStorage`); u *Podešavanja* postoji izvoz/uvoz rezervne kopije (JSON).

Otvara se na `https://fianketo.github.io/Moj-asistent/` (kad se uključi GitHub Pages: Settings → Pages → Deploy from branch → main / root). Instalacija: Android Chrome → ⋮ → *Instaliraj aplikaciju*; iPhone Safari → Podeli → *Dodaj na početni ekran* (obaveštenja na iPhone-u rade samo tako, iOS 16.4+).

## Moj voćnjak (posebna aplikacija, `vocnjak/`)

Orezivanje i prskanje za trešnju, krušku viljamovku i šljivu. Adresa kad se spoji u `main`:
`https://fianketo.github.io/Moj-asistent/vocnjak/`, instalira se kao posebna aplikacija.

- **Danas**: šta je sada na redu, u kojoj su fazi voćke, prognoza za prskanje (Open-Meteo, samo ako se izabere mesto), poslovi za mesec i zabrana berbe dok traje karenca.
- **Prskanje**: sve faze sa fotografijama, okvirnim datumima, sredstvom, aktivnom materijom i uputstvom. „Potvrdi fazu” pomera sve naredne datume; pomera ih i nadmorska visina.
- **Orezivanje**: kada, koja je grana rodna (crteži i fotografije pupoljaka), šta se seče, gde se seče, greške.
- **Bolesti**: slike, prepoznavanje, šta raditi, kada se prska.
- **Dnevnik**: upis prskanja, karenca, kalkulator količine sredstva.
- **Podsetnici**: 3 dana ranije, na dan i pred istek roka (obaveštenje pregledača), kao i izvoz svih termina u kalendar telefona (`.ics`), koji zvoni i kad je aplikacija zatvorena.

Stručni sadržaj je u `vocnjak/podaci.js`, program u `vocnjak/app.js`. Kad se promeni bilo koja fotografija, povećati broj u `CACHE_NAME` u `vocnjak/sw.js`.
Fotografije su sa Wikimedia Commons; autori i licence su u `vocnjak/slike/slike.js` i u aplikaciji (Podešavanja → Autori fotografija).
