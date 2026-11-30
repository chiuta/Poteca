# Poteca — spektilo kaj redaktilo de GPX-spuroj

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · **Esperanto** · [Latina](README.la.md)

**Versio:** 2.4.3 · **Laste ĝisdatigita:** 2026-11-22

**Stato:** stabila · **Senrete:** plene; interreton ĝi bezonas nur por la laŭvola mapo de OpenStreetMap (defaŭlte malŝaltita)

Interfacaj lingvoj: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Poteca malfermas spurojn en la formatoj GPX, GeoJSON, KML kaj CSV, montras ilin sur loka mapo (defaŭlte sen fonmapo), kalkulas statistikojn (distanco, supreniro/malsupreniro, movada kaj haltada tempo, rapidoj, deklivoj, rondoj po kilometro/mejlo), montras interagan altecan profilon sinkronigitan kun la mapo, kaj lasas vin redakti spurojn (tondi, dividi, kunfandi, inversigi, simpligi, forigi GPS-saltojn, manaj punktoj, vojpunktoj) kaj eksporti ilin. Ĉio funkcias en la retumilo, senrete.

![screenshot](screenshot.en.png)

La ekrankopio montras sintezajn demonstrajn datumojn ("Load example"), generitajn loke; ili ne estas veraj spuroj.

**Retaplikaĵo:** https://chiuta.github.io/apps/Poteca/

## Kiel uzi

1. **Malfermu dosierojn** (aŭ trenu ilin sur la paĝon): pluraj dosieroj samtempe. La enporta protokolo diras al vi, kio estis legita, kio estis ignorita kaj kial.
2. Langeto **Tracks**: videbleco, koloro, nomo, forigo. **Statistics**: la valoroj, la diferenco inter glatigita kaj kruda supreniro, la tabelo de rondoj (km aŭ mejloj) kaj la tabelo de segmentoj. La parametrojn (glatigo, sojlo de supreniro, sojlo de halto) eblas ŝanĝi.
3. **Mapo**: musrado / pinĉo / `+` `−` por zomi, treni aŭ sagoklavoj por ŝovi, `0` por adapti. Reĝimoj: foliumi, aldoni punkton, movi punkton, forigi punkton, vojpunkto.
4. **Profilo**: klako aŭ sagoklavoj (Shift = granda paŝo) movas la kursoron, sinkrone kun la mapo; kolorigo laŭ deklivo, rapido aŭ korfrekvenco; markado de A kaj B por tondi/eltiri/dividi.
5. Langeto **Edit**: tondi laŭ intervalo, dividi, kunfandi, inversigi, simpligo de Douglas–Peucker (kun la rezulta nombro de punktoj montrata antaŭe), forigo de GPS-saltoj, tempoŝovo, komparo de du spuroj.
6. Langeto **Layers**: viaj propraj tavoloj GeoJSON kaj georeferencitaj bildoj (bildo + 2 kontrolpunktoj aŭ mana limkesto).
7. Langeto **Export**: GPX 1.1, GeoJSON, KML, CSV; SVG/PNG por la mapo kaj la profilo; presado kun klarigo; privateca zono (detranĉas la unuajn/lastajn N metrojn dum eksporto).
8. Langeto **Session**: sekurkopio `.fff.json`, importo, "Delete all".

## Kion ĝi NE faras, kaj limoj

- **Neniu fonmapo defaŭlte.** Ĝi elŝutas neniujn kaheletojn, krom se vi ŝaltas la laŭvolan mapon de OpenStreetMap (vidu sube). Vi vidas nur la spurojn, la adaptan kradon, la skalbreton kaj la tavolojn, kiujn vi mem ŝargas.
- Fonaj bildoj: PNG/JPEG/WebP kun du kontrolpunktoj aŭ mana limkesto, en la projekcio Web Mercator; GeoTIFF **ne** estas legata, rotacio ne estas korektata.
- La statistikoj pri supreniro dependas de glatigo kaj sojlo; la valoroj estas taksoj (GPS-alteco estas brua). Poteca montras ankaŭ la krudan valoron por komparo.
- Distanco estas haversine (sfero R = 6 371 008,8 m); Vincenty (WGS84) estas laŭvola kaj povas diferenci ĝis ~0,3%.
- Forigo de saltoj estas heŭristika: kontrolu la rezulton sur la mapo antaŭ konservi.
- Komparo de du spuroj funkcias nur sur la komunaj partoj (spaca proksimeco); tempaj diferencoj postulas, ke ambaŭ spuroj havu tempon.
- Tre grandaj dosieroj: 200 000 punktoj (~21 MB GPX) importiĝas en kelkaj sekundoj (en nia testo, ≈3 s en la aplikaĵo), sed la interfaco povas mallonge frostiĝi (ĝis ~2 s) dum pezaj operacioj. GPX-dosieroj super ~4 MB ne plu estas kontrolataj pri XML-bonformiteco; ili estas legataj tolerante.
- La memorlimo de la retumilo limigas la tutan nombron de punktoj; granda sesio estas konservata densigita en IndexedDB (localStorage nur por malgrandaj sesioj). Se la konservo malsukcesas, montriĝas la stato "nekonservita".
- Neniu konverto de datumo (datum), MGRS/UTM, voja ruto, nek sinkronigo kun GPS-aparatoj.
- La tradukoj estas aŭtomataj (vidu sube).

## Privateco

Ĝi funkcias loke kaj nenion sendas. La CSP blokas ĉiun retan konekton (`connect-src 'none'`); la sola escepto estas `img-src` por tile.openstreetmap.org, uzata NUR se vi mane ŝaltas la laŭvolan mapon de OpenStreetMap (defaŭlte malŝaltita). Viaj dosieroj neniam forlasas la aparaton. Nur la sesio (localStorage/IndexedDB, ŝlosiloj kun prefikso `fff.poteca.`) kaj la preferoj (lingvo, etoso) estas konservataj loke. "Delete all" forigas ĉion. La privateca zono detranĉas la komencon kaj finon de la spuro dum eksporto (ekz. por ne malkaŝi vian hejman adreson).

## Subtenataj formatoj

- **GPX 1.0 kaj 1.1**: `trk`/`trkseg`, `rte`, `wpt`; etendoj Garmin TrackPointExtension (`hr`, `cad`, `atemp`); nomspacaj prefiksoj; sen `time`/`ele`; detranĉita XML (ĉio reakirebla estas reakirata).
- **GeoJSON** (Point, LineString, MultiLineString, Polygon → tavolo), **KML** (Placemark kun LineString/Point/gx:Track), **CSV** (disigilo kaj kaplinio detektitaj, decimala komo, grupigo laŭ spuro).
- Eksporto: GPX 1.1 (kontrolita en testoj per sendependa analizilo), GeoJSON, KML, CSV, SVG, PNG.

## Teknikaj notoj

Unu sola dosiero `index.html`, sen eksteraj bibliotekoj. Lokaj projekcioj Web Mercator kaj ekvirektangula; desegnado per canvas, kun la sama desegna vojo por eksporto SVG/PNG kaj por presado. Alirebla SVG-profilo (rolo `slider`). Glatigo de alteco sur distanca fenestro, supreniro/malsupreniro kun histerezo, maksimuma rapido sur 5 s fenestro, ripeta Douglas–Peucker. Sesio pakita en entjerajn deltojn kaj densigita per gzip. Strikta CSP: `script-src` kun sha256-haketo, sen `eval`, sen enliniaj traktiloj, `connect-src 'none'`; neniu mildigo estis necesa (`worker-src blob:` kaj `img-src data: blob:` venas el la komuna ŝablono). La testoj (`tests/test.mjs`, Playwright, reto blokita, CSP altrudita) kontrolas statistikojn kontraŭ analizaj valoroj, rondvojaĝojn GPX/GeoJSON/KML, toleremon de simpligo, alireblecon (axe-core, 0 malobservoj) kaj rendimenton ĉe 200 000 punktoj.

## Triaj partioj

Neniu kodo de tria partio.

## Tradukoj

La interfaco havas 8 lingvojn: la rumana (defaŭlta) kaj la angla, verkitaj de la aŭtoro; la franca, itala, hispana, portugala, hungara kaj germana estas aŭtomataj tradukoj, ne kontrolitaj de denaskaj parolantoj.

## Licenco

MIT — vidu la dosieron `LICENSE` en la radiko de la deponejo.

## Laŭvola fonmapo de OpenStreetMap

En la langeto **Layers** estas la markobutono **Show the OpenStreetMap map**.

- **Defaŭlte malŝaltita** kaj **ne konservata**: ĉiufoje, kiam vi malfermas la aplikaĵon, ĝi denove estas malŝaltita. Ŝalti ĝin postulas eksplicitan konfirmon.
- **Reta averto:** dum ĝi estas ŝaltita, Poteca petas PNG-kaheletojn de 256×256 px de `https://tile.openstreetmap.org/{z}/{x}/{y}.png`. La servilo de OpenStreetMap vidas vian IP-adreson, vian retumilon, la paĝon, de kiu venis la peto (Referer) kaj la koordinatojn de la kaheletoj (proksimume la areon kaj zomnivelon). **Viaj spuroj, vojpunktoj kaj dosieroj ne estas senditaj.**
- CSP: `connect-src 'none'` restas senŝanĝa; nur `img-src` ricevas `https://tile.openstreetmap.org` (ankaŭ deklarita en `fff-info`/`app.json`, `egress`). Se vi ĝin ne ŝaltas, la aplikaĵo faras neniun peton.
- Montrata nur en la projekcio **Web Mercator** kaj nur sur ekrano: **ĝi ne aperas en eksportoj SVG/PNG nek en presaĵo**. Atribuo sur la mapo: © OpenStreetMap contributors; datumoj © OpenStreetMap contributors (ODbL). La uzo de kaheletoj sekvas la [OSM Tile Usage Policy](https://operations.osmfoundation.org/policies/tiles/): nur kaheletoj de la videbla areo (maksimume 64), neniu amasa antaŭŝargado; la publika servilo povas bloki petojn sen Referer (ekz. kiam malfermite el `file://`).
- Kun blokita reto aŭ senrete, kaheletoj ne aperas (montriĝas erarmesaĝo); la resto de la aplikaĵo funkcias senŝanĝe.

## Alteco el DEM, per dosieroj .hgt, kiujn vi provizas (2.2.0)

En la langeto **Edit**, la fieldset "Elevation from a DEM (.hgt files you provide)": vi ŝargas dosierojn **SRTM `.hgt`** (3″ = 2 884 802 B aŭ 1″ = 25 934 402 B; nomoj kiel `N45E026.hgt`) elŝutitajn aparte. Ili estas legataj loke, **ne konservataj**, kaj nenio estas sendata ien. "Correct the track's elevation" anstataŭigas la altecon de kovritaj punktoj per la bilinie interpolita valoro de la DEM (malplenaj ĉeloj kaj punktoj ekster la kaheletoj restas senŝanĝaj), eblas malfari per Ctrl+Z, kaj raportas la mezan diferencon DEM − GPS.

**Limoj (ne simulitaj):** Poteca **ne inkluzivas terenajn datumojn** (tio estus dekoj da MB ĝis GB; neniu kompakta enigita datumaro povis esti kontrolita). La vertikala precizeco estas tiu de la modelo, kiun vi provizas; ĝi ne povas esti garantiata ĉi tie. Testita nur per **sintezaj** kaheletoj (`tests/dem.test.mjs`: dekliva ebeno, interpolado, malplenaĵoj, malfaro, 8 lingvoj), ne per veraj SRTM-kaheletoj. Ĝi ne legas GeoTIFF, Copernicus en aliaj formatoj, nek aliajn distingivojn. Novaj etikedoj fr/it/es/pt/hu/de estas maŝinaj tradukoj.

## Historio
- **2.2.0 — 2026-10-27:** alteco el DEM per SRTM-dosieroj `.hgt` provizitaj de la uzanto (nenio enigita; testita nur per sintezaj kaheletoj); novaj testoj `tests/dem.test.mjs`.
- **2.1.0 — 2026-10-27:** **laŭvola OpenStreetMap** fonmapo (defaŭlte malŝaltita, ne konservata, kun konfirmo kaj reta averto; nur `img-src` al tile.openstreetmap.org); korekto de alteco per DEM: planita; linioj Status/Offline; CHANGELOG.md (antaŭe: v2.0.0).

- 1.0.0 — 2026-10-14: unua eldono.
