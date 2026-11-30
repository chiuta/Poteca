# Poteca — prohlížeč a editor stop GPX

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · **Čeština** · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verze:** 2.4.3 · **Naposledy aktualizováno:** 22. 11. 2026

**Stav:** stabilní · **Offline:** plně; internet je potřeba jen pro volitelnou mapu OpenStreetMap (ve výchozím stavu vypnuta)

Jazyky rozhraní: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Poteca otevírá stopy GPX, GeoJSON, KML a CSV, zobrazuje je na místní mapě (ve výchozím stavu bez podkladové mapy), počítá statistiky (vzdálenost, stoupání/klesání, čas pohybu a zastavení, rychlosti, sklony, úseky na kilometr/míli), zobrazuje interaktivní výškový profil synchronizovaný s mapou a umožňuje stopy upravovat (oříznout, rozdělit, sloučit, obrátit, zjednodušit, odstranit skoky GPS, ruční body, trasové body) a exportovat. Vše běží v prohlížeči, offline.

![screenshot](screenshot.en.png)

Snímek obrazovky ukazuje syntetická demonstrační data („Load example"), vytvořená lokálně; nejde o skutečné stopy.

**Živá aplikace:** https://chiuta.github.io/apps/Poteca/

## Jak používat

1. **Otevřete soubory** (nebo je přetáhněte na stránku): lze více souborů najednou. Protokol importu říká, co bylo načteno, co bylo ignorováno a proč.
2. Karta **Tracks**: viditelnost, barva, název, smazání. **Statistics**: hodnoty, rozdíl mezi vyhlazeným a surovým stoupáním, tabulka úseků (km nebo míle) a tabulka segmentů. Parametry (vyhlazení, práh stoupání, práh zastavení) lze měnit.
3. **Mapa**: kolečko myši / štípnutí / `+` `−` pro přiblížení, tažení nebo šipky pro posun, `0` pro přizpůsobení. Režimy: procházení, přidání bodu, přesunutí bodu, smazání bodu, trasový bod.
4. **Profil**: kliknutí nebo šipky (Shift = velký krok) posouvají kurzor, synchronizovaně s mapou; barvení podle sklonu, rychlosti nebo tepové frekvence; označte A a B pro oříznutí/vyjmutí/rozdělení.
5. Karta **Edit**: oříznutí na rozsah, rozdělení, sloučení, obrácení, zjednodušení Douglasovým–Peuckerovým algoritmem (s předchozím zobrazením výsledného počtu bodů), odstranění skoků GPS, časový posun, porovnání dvou stop.
6. Karta **Layers**: vaše vlastní vrstvy GeoJSON a georeferencované obrázky (obrázek + 2 kontrolní body nebo ruční ohraničující rámeček).
7. Karta **Export**: GPX 1.1, GeoJSON, KML, CSV; SVG/PNG pro mapu a profil; tisk s legendou; zóna soukromí (při exportu odřízne prvních/posledních N metrů).
8. Karta **Session**: záloha `.fff.json`, import, „Delete all".

## Co NEDĚLÁ, a omezení

- **Ve výchozím stavu žádná podkladová mapa.** Nestahuje žádné dlaždice, pokud nezapnete volitelnou mapu OpenStreetMap (viz níže). Vidíte jen stopy, adaptivní mřížku, měřítko a vrstvy, které si sami načtete.
- Obrázky na pozadí: PNG/JPEG/WebP se dvěma kontrolními body nebo ručním ohraničujícím rámečkem, v projekci Web Mercator; GeoTIFF se **nečte**, rotace se neopravuje.
- Statistiky stoupání závisejí na vyhlazení a prahu; hodnoty jsou odhady (výška z GPS je zašuměná). Poteca pro srovnání zobrazuje i surovou hodnotu.
- Vzdálenost se počítá haversinem (koule R = 6 371 008,8 m); Vincenty (WGS84) je volitelný a může se lišit až o ~0,3 %.
- Odstranění skoků je heuristické: před uložením zkontrolujte výsledek na mapě.
- Porovnání dvou stop funguje jen na společných částech (prostorová blízkost); časové rozdíly vyžadují, aby obě stopy měly čas.
- Velmi velké soubory: 200 000 bodů (~21 MB GPX) se importuje během několika sekund (v našem testu ≈3 s v aplikaci), ale rozhraní může při náročných operacích krátce zamrznout (až ~2 s). U souborů GPX nad ~4 MB se již nekontroluje správná formovanost XML; čtou se tolerantně.
- Paměť prohlížeče omezuje celkový počet bodů; velká relace se ukládá komprimovaně do IndexedDB (localStorage jen u malých relací). Pokud uložení selže, zobrazí se stav „neuloženo".
- Žádný převod datumů, MGRS/UTM, silniční navigace ani synchronizace se zařízeními GPS.
- Překlady jsou automatické (viz níže).

## Soukromí

Běží lokálně a nic neodesílá. CSP blokuje každé síťové spojení (`connect-src 'none'`); jedinou výjimkou je `img-src` pro tile.openstreetmap.org, používané POUZE tehdy, když ručně zapnete volitelnou mapu OpenStreetMap (ve výchozím stavu vypnuta). Vaše soubory zařízení nikdy neopustí. Lokálně se ukládá jen relace (localStorage/IndexedDB, klíče s předponou `fff.poteca.`) a předvolby (jazyk, motiv). „Delete all" odstraní vše. Zóna soukromí při exportu odřízne začátek a konec stopy (např. aby neprozradila adresu vašeho domova).

## Podporované formáty

- **GPX 1.0 a 1.1**: `trk`/`trkseg`, `rte`, `wpt`; rozšíření Garmin TrackPointExtension (`hr`, `cad`, `atemp`); předpony jmenných prostorů; bez `time`/`ele`; useknuté XML (obnoví se vše, co lze obnovit).
- **GeoJSON** (Point, LineString, MultiLineString, Polygon → vrstva), **KML** (Placemark s LineString/Point/gx:Track), **CSV** (zjišťuje se oddělovač a záhlaví, desetinná čárka, seskupení podle stopy).
- Export: GPX 1.1 (v testech ověřeno nezávislým parserem), GeoJSON, KML, CSV, SVG, PNG.

## Technické poznámky

Jediný soubor `index.html`, bez externích knihoven. Lokální projekce Web Mercator a ekvirektangulární; kreslení na canvas, se stejnou kreslicí cestou pro export SVG/PNG a tisk. Přístupný SVG profil (role `slider`). Vyhlazení výšky v okně vzdálenosti, stoupání/klesání s hysterezí, maximální rychlost v 5s okně, iterativní Douglas–Peucker. Relace zabalená do celočíselných delt a komprimovaná gzipem. Přísné CSP: `script-src` s hashem sha256, bez `eval`, bez inline obslužných rutin, `connect-src 'none'`; žádné uvolnění nebylo potřeba (`worker-src blob:` a `img-src data: blob:` pocházejí ze sdílené šablony). Testy (`tests/test.mjs`, Playwright, síť zablokována, CSP vynucováno) kontrolují statistiky proti analytickým hodnotám, převody tam a zpět GPX/GeoJSON/KML, toleranci zjednodušení, přístupnost (axe-core, 0 porušení) a výkon při 200 000 bodech.

## Třetí strany

Žádný kód třetích stran.

## Překlady

Rozhraní má 8 jazyků: rumunštinu (výchozí) a angličtinu, které napsal autor; francouzština, italština, španělština, portugalština, maďarština a němčina jsou automatické překlady, neověřené rodilými mluvčími.

## Licence

MIT — viz soubor `LICENSE` v kořenovém adresáři repozitáře.

## Volitelná podkladová mapa OpenStreetMap

Na kartě **Layers** je zaškrtávací políčko **Show the OpenStreetMap map**.

- **Ve výchozím stavu vypnuta** a **neukládá se**: při každém otevření aplikace je opět vypnutá. Zapnutí vyžaduje výslovné potvrzení.
- **Upozornění na síť:** dokud je zapnutá, Poteca žádá o dlaždice PNG o velikosti 256×256 px z `https://tile.openstreetmap.org/{z}/{x}/{y}.png`. Server OpenStreetMap vidí vaši IP adresu, váš prohlížeč, stránku, ze které požadavek přišel (Referer), a souřadnice dlaždic (zhruba oblast a úroveň přiblížení). **Vaše stopy, trasové body a soubory se neodesílají.**
- CSP: `connect-src 'none'` zůstává beze změny; jen `img-src` získává `https://tile.openstreetmap.org` (deklarováno také v `fff-info`/`app.json`, `egress`). Pokud ji nezapnete, aplikace neodešle žádný požadavek.
- Zobrazuje se jen v projekci **Web Mercator** a jen na obrazovce: **neobjeví se v exportech SVG/PNG ani v tisku**. Uvedení zdroje na mapě: © OpenStreetMap contributors; data © OpenStreetMap contributors (ODbL). Používání dlaždic se řídí [OSM Tile Usage Policy](https://operations.osmfoundation.org/policies/tiles/): jen dlaždice viditelné oblasti (nejvýše 64), žádné hromadné předběžné stahování; veřejný server může blokovat požadavky bez Referer (např. při otevření z `file://`).
- Při zablokované síti nebo offline se dlaždice nezobrazí (zobrazí se chybové hlášení); zbytek aplikace funguje beze změny.

## Výška z DEM pomocí souborů .hgt, které poskytnete (2.2.0)

Na kartě **Edit** sada polí „Elevation from a DEM (.hgt files you provide)": načtete soubory **SRTM `.hgt`** (3″ = 2 884 802 B nebo 1″ = 25 934 402 B; názvy jako `N45E026.hgt`) stažené zvlášť. Čtou se lokálně, **neukládají se** a nic se nikam neodesílá. „Correct the track's elevation" nahradí výšku pokrytých bodů bilineárně interpolovanou hodnotou DEM (prázdné buňky a body mimo dlaždice zůstanou beze změny), lze vrátit zpět pomocí Ctrl+Z a hlásí průměrný rozdíl DEM − GPS.

**Omezení (nesimulováno):** Poteca **neobsahuje data o terénu** (šlo by o desítky MB až GB; nepodařilo se ověřit žádná kompaktní vestavěná data). Svislá přesnost je přesností modelu, který poskytnete; zde ji nelze zaručit. Testováno jen se **syntetickými** dlaždicemi (`tests/dem.test.mjs`: nakloněná rovina, interpolace, prázdná místa, vrácení zpět, 8 jazyků), ne se skutečnými dlaždicemi SRTM. Nečte GeoTIFF, Copernicus v jiných formátech ani jiná rozlišení. Nové popisky fr/it/es/pt/hu/de jsou strojové překlady.

## Historie
- **2.2.0 — 2026-10-27:** výška z DEM pomocí souborů SRTM `.hgt` poskytnutých uživatelem (nic vestavěného; testováno jen se syntetickými dlaždicemi); nové testy `tests/dem.test.mjs`.
- **2.1.0 — 2026-10-27:** **volitelná** podkladová mapa OpenStreetMap (ve výchozím stavu vypnutá, neukládá se, s potvrzením a upozorněním na síť; jen `img-src` pro tile.openstreetmap.org); oprava výšky pomocí DEM: plánováno; řádky Status/Offline; CHANGELOG.md (předchozí: v2.0.0).

- 1.0.0 — 2026-10-14: první vydání.
