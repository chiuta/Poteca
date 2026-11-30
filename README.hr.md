# Poteca — preglednik i uređivač GPX tragova

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · **Hrvatski** · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzija:** 2.4.3 · **Posljednje ažuriranje:** 22. 11. 2026.

**Status:** stabilno · **Izvan mreže:** potpuno; internet je potreban samo za neobaveznu OpenStreetMap kartu (zadano isključena)

Jezici sučelja: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Poteca otvara GPX, GeoJSON, KML i CSV tragove, prikazuje ih na lokalnoj karti (zadano bez podloge), izračunava statistiku (udaljenost, uspon/spust, vrijeme kretanja i stajanja, brzine, nagibe, dionice po kilometru/milji), prikazuje interaktivni visinski profil sinkroniziran s kartom te omogućuje uređivanje tragova (skraćivanje, dijeljenje, spajanje, obrtanje, pojednostavnjivanje, uklanjanje GPS skokova, ručne točke, putne točke) i njihov izvoz. Sve se izvodi u pregledniku, izvan mreže.

![screenshot](screenshot.en.png)

Snimka zaslona prikazuje sintetičke probne podatke („Load example"), generirane lokalno; to nisu stvarni tragovi.

**Aplikacija uživo:** https://chiuta.github.io/apps/Poteca/

## Kako se koristi

1. **Otvorite datoteke** (ili ih povucite na stranicu): više datoteka odjednom. Dnevnik uvoza govori što je pročitano, što je zanemareno i zašto.
2. Kartica **Tracks**: vidljivost, boja, naziv, brisanje. **Statistics**: vrijednosti, razlika između zaglađenog i neobrađenog uspona, tablica dionica (km ili milje) i tablica segmenata. Parametre (zaglađivanje, prag uspona, prag zaustavljanja) možete mijenjati.
3. **Karta**: kotačić miša / štipanje / `+` `−` za zumiranje, povlačenje ili tipke sa strelicama za pomicanje, `0` za prilagodbu prikaza. Načini: pregledavanje, dodavanje točke, pomicanje točke, brisanje točke, putna točka.
4. **Profil**: klik ili tipke sa strelicama (Shift = veliki korak) pomiču kursor, sinkronizirano s kartom; boja prema nagibu, brzini ili otkucajima srca; označite A i B za skraćivanje/izdvajanje/dijeljenje.
5. Kartica **Edit**: skraćivanje na raspon, dijeljenje, spajanje, obrtanje, pojednostavnjivanje Douglas–Peuckerovim algoritmom (uz prethodni prikaz dobivenog broja točaka), uklanjanje GPS skokova, vremenski pomak, usporedba dvaju tragova.
6. Kartica **Layers**: vaši vlastiti GeoJSON slojevi i georeferencirane slike (slika + 2 kontrolne točke ili ručni granični okvir).
7. Kartica **Export**: GPX 1.1, GeoJSON, KML, CSV; SVG/PNG za kartu i profil; ispis s legendom; zona privatnosti (pri izvozu odsijeca prvih/zadnjih N metara).
8. Kartica **Session**: sigurnosna kopija `.fff.json`, uvoz, „Delete all".

## Što NE radi i ograničenja

- **Zadano nema podloge.** Ne preuzima nikakve pločice osim ako uključite neobaveznu OpenStreetMap kartu (vidi dolje). Vidite samo tragove, prilagodljivu mrežu, mjerilo i slojeve koje sami učitate.
- Slike podloge: PNG/JPEG/WebP s dvije kontrolne točke ili ručnim graničnim okvirom, u Web Mercatorovoj projekciji; GeoTIFF se **ne** čita, rotacija se ne ispravlja.
- Statistika uspona ovisi o zaglađivanju i pragu; vrijednosti su procjene (GPS visina je šumovita). Poteca radi usporedbe prikazuje i neobrađenu vrijednost.
- Udaljenost se računa haversineovom formulom (sfera R = 6.371.008,8 m); Vincentyjeva (WGS84) je neobavezna i može se razlikovati do ~0,3 %.
- Uklanjanje skokova je heuristično: prije spremanja provjerite rezultat na karti.
- Usporedba dvaju tragova radi samo na zajedničkim dijelovima (prostorna blizina); za vremenske razlike oba traga moraju imati vrijeme.
- Vrlo velike datoteke: 200 000 točaka (~21 MB GPX) uvoze se u nekoliko sekundi (u našem testu ≈3 s u aplikaciji), ali se sučelje može nakratko zamrznuti (do ~2 s) tijekom zahtjevnih operacija. GPX datoteke veće od ~4 MB više se ne provjeravaju na ispravnost XML-a; čitaju se tolerantno.
- Memorija preglednika ograničava ukupan broj točaka; velika se sesija sprema sažeta u IndexedDB (localStorage samo za male sesije). Ako spremanje ne uspije, prikazuje se stanje „nespremljeno".
- Nema pretvorbe datuma, MGRS/UTM, usmjeravanja po cestama niti sinkronizacije s GPS uređajima.
- Prijevodi su automatski (vidi dolje).

## Privatnost

Radi lokalno i ništa ne šalje. CSP blokira svaku mrežnu vezu (`connect-src 'none'`); jedina iznimka je `img-src` za tile.openstreetmap.org, koji se koristi ISKLJUČIVO ako ručno uključite neobaveznu OpenStreetMap kartu (zadano isključena). Vaše datoteke nikada ne napuštaju uređaj. Lokalno se spremaju samo sesija (localStorage/IndexedDB, ključevi s prefiksom `fff.poteca.`) i postavke (jezik, tema). „Delete all" briše sve. Zona privatnosti odsijeca početak i kraj traga pri izvozu (npr. kako ne biste otkrili adresu svojeg doma).

## Podržani formati

- **GPX 1.0 i 1.1**: `trk`/`trkseg`, `rte`, `wpt`; Garminova proširenja TrackPointExtension (`hr`, `cad`, `atemp`); prefiksi imenskih prostora; bez `time`/`ele`; skraćeni XML (obnavlja se sve što se može povratiti).
- **GeoJSON** (Point, LineString, MultiLineString, Polygon → sloj), **KML** (Placemark s LineString/Point/gx:Track), **CSV** (prepoznaju se razdjelnik i zaglavlje, decimalni zarez, grupiranje po tragu).
- Izvoz: GPX 1.1 (u testovima provjeren neovisnim parserom), GeoJSON, KML, CSV, SVG, PNG.

## Tehničke napomene

Jedna datoteka `index.html`, bez vanjskih biblioteka. Lokalne projekcije Web Mercator i ekvirektangularna; crtanje na platnu (canvas), s istim putom crtanja za SVG/PNG izvoz i ispis. Pristupačan SVG profil (uloga `slider`). Zaglađivanje visine unutar prozora udaljenosti, uspon/spust s histerezom, najveća brzina unutar prozora od 5 s, iterativni Douglas–Peucker. Sesija je pakirana u cjelobrojne delte i sažeta gzipom. Strogi CSP: `script-src` s hashom sha256, bez `eval`, bez inline rukovatelja, `connect-src 'none'`; nikakvo popuštanje nije bilo potrebno (`worker-src blob:` i `img-src data: blob:` dolaze iz zajedničkog predloška). Testovi (`tests/test.mjs`, Playwright, mreža blokirana, CSP provođen) provjeravaju statistiku prema analitičkim vrijednostima, kružne pretvorbe GPX/GeoJSON/KML, toleranciju pojednostavnjivanja, pristupačnost (axe-core, 0 povreda) i performanse na 200 000 točaka.

## Treće strane

Nema koda trećih strana.

## Prijevodi

Sučelje ima 8 jezika: rumunjski (zadani) i engleski, koje je napisao autor; francuski, talijanski, španjolski, portugalski, mađarski i njemački automatski su prijevodi koje izvorni govornici nisu provjerili.

## Licenca

MIT — vidi datoteku `LICENSE` u korijenu repozitorija.

## Neobavezna OpenStreetMap podloga

U kartici **Layers** nalazi se potvrdni okvir **Show the OpenStreetMap map**.

- **Zadano isključena** i **ne sprema se**: svaki put kad otvorite aplikaciju ponovno je isključena. Za uključivanje potrebna je izričita potvrda.
- **Upozorenje o mreži:** dok je uključena, Poteca zahtijeva PNG pločice od 256×256 px s `https://tile.openstreetmap.org/{z}/{x}/{y}.png`. Poslužitelj OpenStreetMapa vidi vašu IP adresu, vaš preglednik, stranicu s koje je zahtjev došao (Referer) i koordinate pločica (otprilike područje i razinu zumiranja). **Vaši tragovi, putne točke i datoteke se ne šalju.**
- CSP: `connect-src 'none'` ostaje nepromijenjen; samo `img-src` dobiva `https://tile.openstreetmap.org` (deklarirano i u `fff-info`/`app.json`, `egress`). Ako je ne uključite, aplikacija ne šalje nikakve zahtjeve.
- Prikazuje se samo u projekciji **Web Mercator** i samo na zaslonu: **ne pojavljuje se u SVG/PNG izvozima niti u ispisu**. Atribucija na karti: © OpenStreetMap contributors; podaci © OpenStreetMap contributors (ODbL). Korištenje pločica slijedi [OSM Tile Usage Policy](https://operations.osmfoundation.org/policies/tiles/): samo pločice vidljivog područja (najviše 64), bez masovnog prethodnog dohvaćanja; javni poslužitelj može blokirati zahtjeve bez Referera (npr. pri otvaranju s `file://`).
- Uz blokiranu mrežu ili izvan mreže pločice se ne pojavljuju (prikazuje se poruka o pogrešci); ostatak aplikacije radi nepromijenjeno.

## Visina iz DEM-a, pomoću datoteka .hgt koje sami dostavite (2.2.0)

U kartici **Edit**, skup polja „Elevation from a DEM (.hgt files you provide)": učitavate datoteke **SRTM `.hgt`** (3″ = 2.884.802 B ili 1″ = 25.934.402 B; nazivi poput `N45E026.hgt`) preuzete zasebno. Čitaju se lokalno, **ne spremaju se** i ništa se nikamo ne šalje. „Correct the track's elevation" zamjenjuje visinu pokrivenih točaka bilinearno interpoliranom vrijednošću DEM-a (prazne ćelije i točke izvan pločica ostaju nepromijenjene), može se poništiti s Ctrl+Z i izvješćuje o srednjoj razlici DEM − GPS.

**Ograničenja (nije simulirano):** Poteca **ne uključuje podatke o terenu** (to bi bile desetine MB do GB; nije se mogao provjeriti nijedan kompaktni ugrađeni skup podataka). Okomita točnost je ona modela koji dostavite; ovdje se ne može jamčiti. Testirano samo sa **sintetičkim** pločicama (`tests/dem.test.mjs`: nagnuta ravnina, interpolacija, praznine, poništavanje, 8 jezika), a ne sa stvarnim SRTM pločicama. Ne čita GeoTIFF, Copernicus u drugim formatima niti druge razlučivosti. Nove oznake na fr/it/es/pt/hu/de strojni su prijevodi.

## Povijest
- **2.2.0 — 2026-10-27:** visina iz DEM-a pomoću SRTM `.hgt` datoteka koje dostavlja korisnik (ništa nije ugrađeno; testirano samo sa sintetičkim pločicama); novi testovi `tests/dem.test.mjs`.
- **2.1.0 — 2026-10-27:** **neobavezna OpenStreetMap** podloga (zadano isključena, ne sprema se, uz potvrdu i upozorenje o mreži; samo `img-src` prema tile.openstreetmap.org); ispravak visine prema DEM-u: planirano; retci Status/Offline; CHANGELOG.md (prethodna: v2.0.0).

- 1.0.0 — 2026-10-14: prvo izdanje.
