# Poteca — dikhutno taj ispravinutno e GPX droma

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · **Romani čhib** · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versia:** 2.4.3 · **Palutni nevipe:** 2026-11-22

**Stari:** stabilo · **Bi rețeaki (offline):** sa; trobul internet numa baši e opcionalo kartake OpenStreetMap (sar lokhi na si phandlo)

Čhiba e interfaceske: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Poteca putrel e GPX, GeoJSON, KML taj CSV droma, sikavel len pe jekh lokalno karta (bi karta tale sar lokhi), kerel statistika (dur, dolipe/tuvipe, vremea sar phirel taj sar terdjol, sigipe, pašipe, ture pe kilometro/milja), sikavel jekh interaktivno profil e učipeske, sinkronizime e kartasa, taj muklel tut te ispravines e droma (te čhines, te ladeš, te thodes khetane, te pherdes pale, te šukares, te ladeš e GPS xurdipen, manuale punkturi, waypoints) taj te eksportines len. Sa ćerdol ando browser, bi rețeaki.

![screenshot](screenshot.en.png)

O screenshot sikavel sintetika demo data ("Load example"), kerde lokalno; naj chachune droma.

**Aplikacia pe rețeaki:** https://chiuta.github.io/apps/Poteca/

## Sar te xasnaris la

1. **Putr e fajluria** (vaj ladeš len pe e strana): buteder fajluria jekhetane. O import log phenel so sas pročitime, so sas ignorime taj sose.
2. Tab **Droma**: dikhipe, rang, nav, našavipe. **Statistika**: e vrednosti, diferenca maškar o šukardo taj o xamo dolipe, e tabela e turenge (km vaj milje) taj e tabela e segmentenge. E parametri (šukaripe, prago e dolipeske, prago e terdjolipeske) šaj te paruvnen.
3. **Karta**: e rotaka e mišoske / pinch / `+` `−` te bareres vaj te cinares, ladeš vaj e shageti te mišines, `0` te pherdes. Režimi: dikhipe, thov punkturi, ladeš punkturi, našav punkturi, waypoint.
4. **Profil**: kliknis vaj e shageti (Shift = baro krok) ladel o cursor, sinkronizime e kartasa; rangosardo pala pašipe, sigipe vaj pala o ilesko ladipe; markin A taj B te čhines/te ikales/te ladeš.
5. Tab **Ispravinipe**: te čhines ando interval, te ladeš, te thodes khetane, te phirdes pale, Douglas–Peucker šukaripe (le numero e punkturengo kaj avela dikhlo angleder), GPS xurdipen te našaves, paruvipe e vremeske, te hasnaris duj droma.
6. Tab **Slojuri**: ćire GeoJSON slojuri taj georeferencime imaži (imaž + 2 kontrolnone punkturi vaj manualo bounding box).
7. Tab **Eksport**: GPX 1.1, GeoJSON, KML, CSV; SVG/PNG e kartake taj e profileske; printinipe e legendasa; zona e privatnimaske (čhinel o angluno/palutno N metri kana eksportines).
8. Tab **Sesia**: `.fff.json` backup, import, "Delete all".

## So NA kerel, taj o limiti

- **Bi karta tale sar lokhi.** Na ladel plokice dži kaj na phares e opcionalo OpenStreetMap karta (dikh tale). Dikhes numa e droma, e adaptivno rețea, e skala taj e slojuri save ladines korkoro.
- Imaži pe pozadina: PNG/JPEG/WebP duj kontrolnone punkturenca vaj manualo bounding box, ando Web Mercator projekcia; GeoTIFF **na** si pročito, e rotacia na si korektime.
- E statistika e dolipeske zavisinel katar o šukaripe taj o prago; e vrednosti si procenke (o GPS učipe si zurlo). Poteca sikavel vi e xamo vrednost te hasnares sar sikavipe.
- O dur si haversine (sfera R = 6.371.008,8 m); Vincenty (WGS84) si opcionalo taj šaj te avel diferenca dži ko ~0,3%.
- O xurdipen-našavipe si euristiko: dikh o rezultato pe karta angle te ikalos.
- E duje droma te hasnaris jekhetane butil numa pe e jekhetane kotora (pašipe ando than); e diferenci e vremeske trobun te avel vremea pe duj droma.
- Fajluria but bare: 200.000 punkturi (~21 MB GPX) importinen ande nekobor sekundi (ando amaro test, ≈3 s ando aplikacia), ali e interface šaj te ačhel kotar o vakti (dži ko ~2 s) kana si bare operaciji. GPX fajluria maj bare katar ~4 MB na si but dikhle te si XML korekto; si pročite tolerantno.
- O browser memoria limitinel o sa numero e punkturengo; jekh bari sesia si ikalde stisnime ando IndexedDB (localStorage numa baši cikne sesii). Te nasul o ikalipe, sikavel pe o stari "na ikalde".
- Naj konverzia e datumengi, MGRS/UTM, rutiranje pe droma, vaj sinkronizacia e GPS aparatenca.
- E prevodi si automatike (dikh tale).

## Privatnipe

Ćerdol lokalno taj ni khanči na bičhalel. O CSP phandel sa e rețeake kontakti (`connect-src 'none'`); jekh exceptia si `img-src` e tile.openstreetmap.org, hasnime NUMA te phares korkoro e opcionalo OpenStreetMap karta (sar lokhi na si phandlo). Ćire fajluria khanikana na džan avri katar o aparat. Numa e sesia (localStorage/IndexedDB, klidi e prefixosa `fff.poteca.`) taj e preferenci (čhib, tema) si ikalde lokalno. "Delete all" našavel sa. E zona e privatnimaske čhinel o angluno taj o palutno kotor e dromeske kana eksportines (sar misal te na sikaves ćiri kher).

## Suporto formati

- **GPX 1.0 taj 1.1**: `trk`/`trkseg`, `rte`, `wpt`; Garmin TrackPointExtension (`hr`, `cad`, `atemp`); namespace prefixi; bi `time`/`ele`; čhindo XML (so šaj te pherdel pale, pherdel).
- **GeoJSON** (Point, LineString, MultiLineString, Polygon → sloj), **KML** (Placemark e LineString/Point/gx:Track), **CSV** (delimitator taj header pinžardo korkoro, decimalno vergula, grupisaripe pala drom).
- Eksport: GPX 1.1 (verifikime ande testi jekh nezavisimo parserosa), GeoJSON, KML, CSV, SVG, PNG.

## Tehnike notici

Jekh `index.html` fajlo, bi avrutne biblioteki. Lokalo Web Mercator taj equirectangular projekcii; canvas crtinipe, e rig drom e crtinipeske vaj pala SVG/PNG eksport taj printinipe. Pristupačno SVG profil (`slider` rola). Šukaripe e učipeske pe jekh window e durestar, dolipe/tuvipe histerezasa, maksimalno sigipe pe jekh 5 s window, iterativno Douglas–Peucker. E sesia si pakime ande integer delti taj stisnime e gzip. Zurlo CSP: `script-src` e sha256 hashosa, bi `eval`, bi inline handleri, `connect-src 'none'`; na sas trebuj te ćerel pes maj lokhes (`worker-src blob:` taj `img-src data: blob:` aven katar o jekhetano šablon). E testi (`tests/test.mjs`, Playwright, rețea phandli, CSP aplikime) kontrolin e statistika pe analitike vrednosti, GPX/GeoJSON/KML round-trips, e tolerancia e šukaripeske, pristupačnipe (axe-core, 0 violacie) taj performansa pe 200.000 punkturi.

## Trito rigake kodi

Naj trito rigako kodo.

## Prevodi

E interface si pe 8 čhibe: romani (sar lokhi) taj anglikani, ćerde katar o autoro; francuziko, italiko, španjolko, portugaliko, ungriko taj nemcko si automatike prevodi, na verifikime katar e vorbitorura.

## Licenca

MIT — dikh o fajlo `LICENSE` ando koren e repozitorieske.

## Opcionalo OpenStreetMap karta tale

Ando tab **Slojuri** si o checkbox **Show the OpenStreetMap map**.

- **Sar lokhi na si phandlo** taj **na ikalel pes**: sakova data kana putres e aplikacia si pale na phandlo. Te phares trobul sikado kana.
- **Rețeako vakeripe:** sar si phandlo, Poteca mangel 256×256 px PNG plokice katar `https://tile.openstreetmap.org/{z}/{x}/{y}.png`. O OpenStreetMap server dikhel ćiri IP adresa, ćiro browser, e strana katar aviljas e manglipe (Referer) taj e koordinati e plokicengi (apro e than taj e zoom nivelo). **Ćire droma, waypoints taj fajluria na si bičhade.**
- CSP: `connect-src 'none'` na paruvel; numa `img-src` lel `https://tile.openstreetmap.org` (vi phendo ando `fff-info`/`app.json`, `egress`). Te na phares la, e aplikacia ni jekh manglipe na kerel.
- Sikavel pes numa ando **Web Mercator** projekcia taj numa pe ekrano: **na avel ando SVG/PNG eksport vaj ando printinipe**. Atribucia pe karta: © OpenStreetMap contributors; data © OpenStreetMap contributors (ODbL). O xasnaripe e plokicengo ačhel pala [OSM Tile Usage Policy](https://operations.osmfoundation.org/policies/tiles/): numa plokice e dikhle than (maksimum 64), bi bare angleder ladipe; o publiko server šaj te phandel manglipe bi Referer (sar misal kana putrel pes katar `file://`).
- Kana e rețeaki si phandli vaj sjan offline, e plokice na aven (sikavel pes jekh greška-lav); o aver kotor e aplikaciako butil bi paruvipe.

## Učipe katar jekh DEM, e .hgt fajluria save dines tu (2.2.0)

Ando tab **Ispravinipe**, o fieldset "Elevation from a DEM (.hgt files you provide)": ladines **SRTM `.hgt`** fajluria (3″ = 2.884.802 B vaj 1″ = 25.934.402 B; nava sar `N45E026.hgt`) save ladines avri avere than. Si pročite lokalno, **na ikalen pes**, taj ni khanči na džal nikaj. "Correct the track's elevation" thovel o učipe e punkturengo save si pokrime e bilinearno interpolime DEM vrednostiha (e xoxale kelije taj e punkturi avri katar e plokice ačhen sar si), šaj te anel pes pale e Ctrl+Z, taj sikavel e maškarutni diferenca DEM − GPS.

**Limiti (na si simulime):** Poteca **na si lis terenoske datenca** (kodo avela deše MB dži ko GB; ni jekh kompaktno vgrađime data na šaj sas te verifikinel pes). O vertikalo tačnipe si o tačnipe e modelesko save dines; kathe na šaj te garantinel pes. Testime numa e **sintetika** plokicenca (`tests/dem.test.mjs`: pašlo plan, interpolacia, xoxale kelije, undo, 8 čhibe), na chachune SRTM plokicenca. Na pročinel GeoTIFF, Copernicus ande avere formati, vaj avere rezolucii. E nevi etiketi fr/it/es/pt/hu/de si mašinake prevodi.

## Istoria
- **2.2.0 — 2026-10-27:** učipe katar DEM e SRTM `.hgt` fajluria save den o xasnaritori (khanči na si vgrađime; testime numa e sintetika plokicenca); neve testi `tests/dem.test.mjs`.
- **2.1.0 — 2026-10-27:** **opcionalo** OpenStreetMap karta tale (sar lokhi na si phandlo, na ikalel pes, kana e sikavipe taj rețeako vakeripe; numa `img-src` kaj tile.openstreetmap.org); korektura e učipeske e DEM-estar: planirime; e rindi Stari/Bi rețeaki; CHANGELOG.md (angleder: v2.0.0).

- 1.0.0 — 2026-10-14: angluni ikalipe.
