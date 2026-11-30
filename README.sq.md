# Poteca — shikues dhe redaktues gjurmësh GPX

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · **Shqip** · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versioni:** 2.4.3 · **Përditësimi i fundit:** 22.11.2026

**Statusi:** i qëndrueshëm · **Jashtë linje:** plotësisht; kërkon internet vetëm për hartën opsionale OpenStreetMap (e çaktivizuar si parazgjedhje)

Gjuhët e ndërfaqes: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Poteca hap gjurmë GPX, GeoJSON, KML dhe CSV, i shfaq në një hartë lokale (pa hartë bazë si parazgjedhje), llogarit statistika (largësi, ngjitje/zbritje, kohë lëvizjeje dhe qëndrimi, shpejtësi, pjerrësi, xhiro për kilometër/milje), shfaq një profil interaktiv lartësie të sinkronizuar me hartën dhe ju lejon të redaktoni gjurmët (prerje, ndarje, bashkim, përmbysje, thjeshtim, heqje të kërcimeve GPS, pika manuale, pika rruge) dhe t'i eksportoni. Gjithçka funksionon në shfletues, jashtë linje.

![screenshot](screenshot.en.png)

Pamja e ekranit tregon të dhëna demonstruese sintetike („Load example"), të gjeneruara lokalisht; nuk janë gjurmë reale.

**Aplikacioni drejtpërdrejt:** https://chiuta.github.io/apps/Poteca/

## Si përdoret

1. **Hapni skedarë** (ose tërhiqini mbi faqe): disa skedarë njëherësh. Regjistri i importit ju tregon çfarë u lexua, çfarë u shpërfill dhe pse.
2. Skeda **Tracks**: dukshmëria, ngjyra, emri, fshirja. **Statistics**: vlerat, diferenca midis ngjitjes së zbutur dhe asaj të papërpunuar, tabela e xhiros (km ose milje) dhe tabela e segmenteve. Parametrat (zbutja, pragu i ngjitjes, pragu i ndalimit) mund të ndryshohen.
3. **Harta**: rrotëza e miut / kapja me gishta / `+` `−` për zmadhim, tërheqje ose tastet me shigjeta për zhvendosje, `0` për përshtatje. Mënyrat: shfletim, shtim pike, lëvizje pike, fshirje pike, pikë rruge.
4. **Profili**: klikimi ose tastet me shigjeta (Shift = hap i madh) e lëvizin kursorin, të sinkronizuar me hartën; ngjyrosje sipas pjerrësisë, shpejtësisë ose ritmit të zemrës; shënoni A dhe B për prerje/nxjerrje/ndarje.
5. Skeda **Edit**: prerje në një interval, ndarje, bashkim, përmbysje, thjeshtim Douglas–Peucker (me shfaqjen paraprake të numrit që rezulton të pikave), heqje të kërcimeve GPS, zhvendosje kohe, krahasim i dy gjurmëve.
6. Skeda **Layers**: shtresat tuaja GeoJSON dhe imazhet e georeferencuara (imazh + 2 pika kontrolli ose një kuti kufizuese manuale).
7. Skeda **Export**: GPX 1.1, GeoJSON, KML, CSV; SVG/PNG për hartën dhe profilin; shtypje me legjendë; zonë privatësie (pret N metrat e parë/të fundit gjatë eksportit).
8. Skeda **Session**: kopje rezervë `.fff.json`, import, „Delete all".

## Çfarë NUK bën, dhe kufizimet

- **Pa hartë bazë si parazgjedhje.** Nuk shkarkon asnjë pllakë, përveç nëse aktivizoni hartën opsionale OpenStreetMap (shihni më poshtë). Shihni vetëm gjurmët, rrjetin adaptiv, shiritin e shkallës dhe shtresat që ngarkoni vetë.
- Imazhet e sfondit: PNG/JPEG/WebP me dy pika kontrolli ose një kuti kufizuese manuale, në projeksionin Web Mercator; GeoTIFF **nuk** lexohet, rrotullimi nuk korrigjohet.
- Statistikat e ngjitjes varen nga zbutja dhe pragu; vlerat janë vlerësime (lartësia GPS ka zhurmë). Poteca shfaq edhe vlerën e papërpunuar për krahasim.
- Largësia llogaritet me haversine (sferë R = 6.371.008,8 m); Vincenty (WGS84) është opsional dhe mund të ndryshojë deri në ~0,3%.
- Heqja e kërcimeve është heuristike: kontrolloni rezultatin në hartë përpara se të ruani.
- Krahasimi i dy gjurmëve funksionon vetëm në pjesët e përbashkëta (afërsi hapësinore); diferencat kohore kërkojnë që të dyja gjurmët të kenë kohë.
- Skedarë shumë të mëdhenj: 200.000 pika (~21 MB GPX) importohen për disa sekonda (në testin tonë, ≈3 s në aplikacion), por ndërfaqja mund të ngrijë shkurtimisht (deri ~2 s) gjatë operacioneve të rënda. Skedarët GPX mbi ~4 MB nuk kontrollohen më për korrektësinë e XML-it; lexohen me tolerancë.
- Memoria e shfletuesit kufizon numrin total të pikave; një sesion i madh ruhet i ngjeshur në IndexedDB (localStorage vetëm për sesione të vogla). Nëse ruajtja dështon, shfaqet gjendja „e paruajtur".
- Pa konvertim datumi, MGRS/UTM, rrugëzim rrugor ose sinkronizim me pajisje GPS.
- Përkthimet janë automatike (shihni më poshtë).

## Privatësia

Funksionon lokalisht dhe nuk dërgon asgjë. CSP bllokon çdo lidhje rrjeti (`connect-src 'none'`); e vetmja përjashtim është `img-src` për tile.openstreetmap.org, i përdorur VETËM nëse aktivizoni manualisht hartën opsionale OpenStreetMap (e çaktivizuar si parazgjedhje). Skedarët tuaj nuk e lënë kurrë pajisjen. Vetëm sesioni (localStorage/IndexedDB, çelësa me parashtesën `fff.poteca.`) dhe preferencat (gjuha, tema) ruhen lokalisht. „Delete all" heq gjithçka. Zona e privatësisë pret fillimin dhe fundin e gjurmës gjatë eksportit (p.sh. që të mos zbulohet adresa e shtëpisë suaj).

## Formatet e mbështetura

- **GPX 1.0 dhe 1.1**: `trk`/`trkseg`, `rte`, `wpt`; zgjerimet Garmin TrackPointExtension (`hr`, `cad`, `atemp`); parashtesa hapësirash emrash; pa `time`/`ele`; XML i cunguar (rikuperohet gjithçka që mund të rikuperohet).
- **GeoJSON** (Point, LineString, MultiLineString, Polygon → shtresë), **KML** (Placemark me LineString/Point/gx:Track), **CSV** (zbulohen ndarësi dhe titulli, presje dhjetore, grupim sipas gjurme).
- Eksport: GPX 1.1 (verifikuar në teste me një parser të pavarur), GeoJSON, KML, CSV, SVG, PNG.

## Shënime teknike

Një skedar i vetëm `index.html`, pa biblioteka të jashtme. Projeksione lokale Web Mercator dhe ekuirektangulare; vizatim në canvas, me të njëjtën rrugë vizatimi për eksportin SVG/PNG dhe shtypjen. Profil SVG i aksesueshëm (roli `slider`). Zbutje e lartësisë mbi një dritare largësie, ngjitje/zbritje me histerezë, shpejtësi maksimale mbi një dritare 5 s, Douglas–Peucker iterativ. Sesioni paketohet në delta të plota dhe ngjishet me gzip. CSP strikt: `script-src` me hash sha256, pa `eval`, pa trajtues inline, `connect-src 'none'`; nuk u desh asnjë zbutje (`worker-src blob:` dhe `img-src data: blob:` vijnë nga shablloni i përbashkët). Testet (`tests/test.mjs`, Playwright, rrjeti i bllokuar, CSP i zbatuar) kontrollojnë statistikat kundrejt vlerave analitike, konvertimet vajtje-ardhje GPX/GeoJSON/KML, tolerancën e thjeshtimit, aksesueshmërinë (axe-core, 0 shkelje) dhe performancën me 200.000 pika.

## Palë të treta

Pa kod nga palë të treta.

## Përkthimet

Ndërfaqja ka 8 gjuhë: rumanishtja (parazgjedhje) dhe anglishtja, të shkruara nga autori; frëngjishtja, italishtja, spanjishtja, portugalishtja, hungarishtja dhe gjermanishtja janë përkthime automatike, të paverifikuara nga folës amtarë.

## Licenca

MIT — shihni skedarin `LICENSE` në rrënjën e depozitës.

## Harta bazë opsionale OpenStreetMap

Në skedën **Layers** ka kutinë e zgjedhjes **Show the OpenStreetMap map**.

- **E çaktivizuar si parazgjedhje** dhe **nuk ruhet**: sa herë që hapni aplikacionin, është sërish e çaktivizuar. Aktivizimi kërkon konfirmim të shprehur.
- **Paralajmërim rrjeti:** për sa kohë është e aktivizuar, Poteca kërkon pllaka PNG 256×256 px nga `https://tile.openstreetmap.org/{z}/{x}/{y}.png`. Serveri i OpenStreetMap sheh adresën tuaj IP, shfletuesin tuaj, faqen nga e cila erdhi kërkesa (Referer) dhe koordinatat e pllakave (përafërsisht zona dhe niveli i zmadhimit). **Gjurmët, pikat e rrugës dhe skedarët tuaj nuk dërgohen.**
- CSP: `connect-src 'none'` mbetet i pandryshuar; vetëm `img-src` shton `https://tile.openstreetmap.org` (e deklaruar edhe në `fff-info`/`app.json`, `egress`). Nëse nuk e aktivizoni, aplikacioni nuk bën asnjë kërkesë.
- Shfaqet vetëm në projeksionin **Web Mercator** dhe vetëm në ekran: **nuk shfaqet në eksportet SVG/PNG ose në shtypje**. Atribuimi në hartë: © OpenStreetMap contributors; të dhënat © OpenStreetMap contributors (ODbL). Përdorimi i pllakave ndjek [OSM Tile Usage Policy](https://operations.osmfoundation.org/policies/tiles/): vetëm pllaka të zonës së dukshme (më së shumti 64), pa parangarkim masiv; serveri publik mund të bllokojë kërkesat pa Referer (p.sh. kur hapet nga `file://`).
- Me rrjetin të bllokuar ose jashtë linje, pllakat nuk shfaqen (shfaqet një mesazh gabimi); pjesa tjetër e aplikacionit funksionon pa ndryshim.

## Lartësia nga një DEM, me skedarë .hgt që ofroni ju (2.2.0)

Në skedën **Edit**, grupi i fushave „Elevation from a DEM (.hgt files you provide)": ngarkoni skedarë **SRTM `.hgt`** (3″ = 2.884.802 B ose 1″ = 25.934.402 B; emra si `N45E026.hgt`) të shkarkuar veçmas. Lexohen lokalisht, **nuk ruhen** dhe asgjë nuk dërgohet askund. „Correct the track's elevation" zëvendëson lartësinë e pikave të mbuluara me vlerën DEM të interpoluar në mënyrë bilineare (qelizat boshe dhe pikat jashtë pllakave mbeten të pandryshuara), mund të zhbëhet me Ctrl+Z dhe raporton diferencën mesatare DEM − GPS.

**Kufizime (të pasimuluara):** Poteca **nuk përfshin të dhëna terreni** (do të ishin dhjetëra MB deri në GB; nuk u verifikua asnjë e dhënë kompakte e ngulitur). Saktësia vertikale është ajo e modelit që ofroni; nuk mund të garantohet këtu. Testuar vetëm me pllaka **sintetike** (`tests/dem.test.mjs`: plan i pjerrët, interpolim, zbrazëti, zhbërje, 8 gjuhë), jo me pllaka reale SRTM. Nuk lexon GeoTIFF, Copernicus në formate të tjera ose rezolucione të tjera. Etiketat e reja fr/it/es/pt/hu/de janë përkthime automatike nga makina.

## Historiku
- **2.2.0 — 2026-10-27:** lartësia nga një DEM me skedarë SRTM `.hgt` të ofruar nga përdoruesi (asgjë e ngulitur; testuar vetëm me pllaka sintetike); teste të reja `tests/dem.test.mjs`.
- **2.1.0 — 2026-10-27:** hartë bazë **opsionale** OpenStreetMap (e çaktivizuar si parazgjedhje, nuk ruhet, me konfirmim dhe paralajmërim rrjeti; vetëm `img-src` drejt tile.openstreetmap.org); korrigjimi i lartësisë me DEM: i planifikuar; rreshtat Status/Offline; CHANGELOG.md (e mëparshmja: v2.0.0).

- 1.0.0 — 2026-10-14: botimi i parë.
