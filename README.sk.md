# Poteca — prehliadač a editor stôp GPX

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · **Slovenčina** · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzia:** 2.4.3 · **Posledná aktualizácia:** 2026-11-22

**Stav:** stabilná · **Offline:** úplne; internet je potrebný iba pre voliteľnú mapu OpenStreetMap (predvolene vypnutá)

Jazyky rozhrania: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Poteca otvára stopy GPX, GeoJSON, KML a CSV, zobrazuje ich na lokálnej mape (predvolene bez podkladovej mapy), počíta štatistiky (vzdialenosť, stúpanie/klesanie, čas pohybu a státia, rýchlosti, sklony, kolá na kilometer/míľu), zobrazuje interaktívny výškový profil synchronizovaný s mapou a umožňuje stopy upravovať (orezanie, rozdelenie, zlúčenie, obrátenie, zjednodušenie, odstránenie skokov GPS, ručné body, trasové body) a exportovať. Všetko beží v prehliadači, offline.

![snímka obrazovky](screenshot.en.png)

Snímka obrazovky zobrazuje syntetické demonštračné údaje („Load example“) vytvorené lokálne; nie sú to skutočné stopy.

**Aplikácia online:** https://chiuta.github.io/apps/Poteca/

## Ako používať

1. **Otvorte súbory** (alebo ich presuňte na stránku): viac súborov naraz. Protokol importu hovorí, čo sa prečítalo, čo sa ignorovalo a prečo.
2. Karta **Stopy**: viditeľnosť, farba, názov, odstránenie. **Štatistiky**: hodnoty, rozdiel medzi vyhladeným a surovým stúpaním, tabuľka kôl (km alebo míle) a tabuľka segmentov. Parametre (vyhladzovanie, prah stúpania, prah státia) sa dajú meniť.
3. **Mapa**: koliesko myši / štipnutie / `+` `−` na priblíženie, ťahanie alebo šípky na posun, `0` na prispôsobenie. Režimy: prehliadanie, pridať bod, presunúť bod, odstrániť bod, trasový bod.
4. **Profil**: kliknutie alebo šípky (Shift = veľký krok) posúvajú kurzor synchronizovane s mapou; farebné rozlíšenie podľa sklonu, rýchlosti alebo tepovej frekvencie; označte A a B na orezanie/vyňatie/rozdelenie.
5. Karta **Úpravy**: orezanie na rozsah, rozdelenie, zlúčenie, obrátenie, zjednodušenie Douglasom–Peuckerom (s vopred zobrazeným výsledným počtom bodov), odstránenie skokov GPS, posun času, porovnanie dvoch stôp.
6. Karta **Vrstvy**: vaše vlastné vrstvy GeoJSON a georeferencované obrázky (obrázok + 2 kontrolné body alebo ručný ohraničujúci rámec).
7. Karta **Export**: GPX 1.1, GeoJSON, KML, CSV; SVG/PNG pre mapu a profil; tlač s legendou; zóna súkromia (pri exporte odreže prvých/posledných N metrov).
8. Karta **Relácia**: záloha `.fff.json`, import, „Delete all“.

## Čo NEROBÍ, a obmedzenia

- **Predvolene bez podkladovej mapy.** Nesťahuje dlaždice, kým nezapnete voliteľnú mapu OpenStreetMap (pozri nižšie). Vidíte iba stopy, adaptívnu mriežku, mierku a vrstvy, ktoré si sami načítate.
- Obrázky na pozadí: PNG/JPEG/WebP s dvoma kontrolnými bodmi alebo ručným ohraničujúcim rámcom, v projekcii Web Mercator; GeoTIFF sa **nečíta**, rotácia sa neopravuje.
- Štatistiky stúpania závisia od vyhladzovania a prahu; hodnoty sú odhady (výška z GPS je zašumená). Poteca na porovnanie zobrazuje aj surovú hodnotu.
- Vzdialenosť sa počíta haversinovým vzorcom (guľa R = 6 371 008,8 m); Vincenty (WGS84) je voliteľný a môže sa líšiť až o ~0,3 %.
- Odstraňovanie skokov je heuristické: pred uložením skontrolujte výsledok na mape.
- Porovnanie dvoch stôp funguje iba na spoločných úsekoch (priestorová blízkosť); rozdiely v čase vyžadujú, aby mali čas obe stopy.
- Veľmi veľké súbory: 200 000 bodov (~21 MB GPX) sa importuje za pár sekúnd (v našom teste ≈3 s v aplikácii), ale rozhranie sa môže pri náročných operáciách nakrátko zaseknúť (až ~2 s). Súbory GPX nad ~4 MB sa už nekontrolujú na správnu štruktúru XML; čítajú sa tolerantne.
- Pamäť prehliadača obmedzuje celkový počet bodov; veľká relácia sa ukladá komprimovaná v IndexedDB (localStorage iba pre malé relácie). Ak uloženie zlyhá, zobrazí sa stav „neuložené“.
- Žiadna konverzia datumov, MGRS/UTM, trasovanie po cestách ani synchronizácia so zariadeniami GPS.
- Preklady sú automatické (pozri nižšie).

## Súkromie

Beží lokálne a nič neodosiela. CSP blokuje každé sieťové spojenie (`connect-src 'none'`); jedinou výnimkou je `img-src` pre tile.openstreetmap.org, používaný LEN vtedy, ak ručne zapnete voliteľnú mapu OpenStreetMap (predvolene vypnutá). Vaše súbory nikdy neopustia zariadenie. Lokálne sa ukladá iba relácia (localStorage/IndexedDB, kľúče s predponou `fff.poteca.`) a nastavenia (jazyk, motív). „Delete all“ odstráni všetko. Zóna súkromia pri exporte odreže začiatok a koniec stopy (napr. aby ste neprezradili adresu svojho domova).

## Podporované formáty

- **GPX 1.0 a 1.1**: `trk`/`trkseg`, `rte`, `wpt`; rozšírenia Garmin TrackPointExtension (`hr`, `cad`, `atemp`); predpony menných priestorov; bez `time`/`ele`; useknutý XML (obnoví sa všetko, čo sa dá obnoviť).
- **GeoJSON** (Point, LineString, MultiLineString, Polygon → vrstva), **KML** (Placemark s LineString/Point/gx:Track), **CSV** (oddeľovač a hlavička sa zisťujú automaticky, desatinná čiarka, zoskupenie podľa stôp).
- Export: GPX 1.1 (v testoch overené nezávislým parserom), GeoJSON, KML, CSV, SVG, PNG.

## Technické poznámky

Jediný súbor `index.html`, bez externých knižníc. Lokálne projekcie Web Mercator a rovnouhlá valcová (equirectangular); kreslenie na canvas, s rovnakou cestou kreslenia pre export SVG/PNG a tlač. Prístupný profil SVG (rola `slider`). Vyhladzovanie výšky v okne vzdialenosti, stúpanie/klesanie s hysteréziou, maximálna rýchlosť v 5 s okne, iteratívny Douglas–Peucker. Relácia je zabalená do celočíselných delt a komprimovaná gzipom. Prísne CSP: `script-src` s hašom sha256, bez `eval`, bez inline obslužných rutín, `connect-src 'none'`; uvoľnenie nebolo potrebné (`worker-src blob:` a `img-src data: blob:` pochádzajú zo spoločnej šablóny). Testy (`tests/test.mjs`, Playwright, sieť zablokovaná, CSP vynútené) overujú štatistiky voči analytickým hodnotám, spiatočné cesty GPX/GeoJSON/KML, toleranciu zjednodušenia, prístupnosť (axe-core, 0 porušení) a výkon pri 200 000 bodoch.

## Tretie strany

Žiadny kód tretích strán.

## Preklady

Rozhranie má 8 jazykov: rumunčinu (predvolená) a angličtinu, ktoré napísal autor; francúzština, taliančina, španielčina, portugalčina, maďarčina a nemčina sú automatické preklady, neoverené rodenými hovorcami.

## Licencia

MIT — pozri súbor `LICENSE` v koreňovom adresári repozitára.

## Voliteľná podkladová mapa OpenStreetMap

Na karte **Vrstvy** je začiarkavacie políčko **Show the OpenStreetMap map**.

- **Predvolene vypnutá** a **neukladá sa**: pri každom otvorení aplikácie je opäť vypnutá. Zapnutie vyžaduje výslovné potvrdenie.
- **Upozornenie na sieť:** kým je zapnutá, Poteca si pýta dlaždice PNG 256×256 px z `https://tile.openstreetmap.org/{z}/{x}/{y}.png`. Server OpenStreetMap vidí vašu adresu IP, váš prehliadač, stránku, z ktorej požiadavka prišla (Referer), a súradnice dlaždíc (približne oblasť a úroveň priblíženia). **Vaše stopy, trasové body ani súbory sa neodosielajú.**
- CSP: `connect-src 'none'` zostáva nezmenené; iba `img-src` získava `https://tile.openstreetmap.org` (deklarované aj v `fff-info`/`app.json`, `egress`). Kým ju nezapnete, aplikácia nevykoná žiadnu požiadavku.
- Zobrazuje sa iba v projekcii **Web Mercator** a iba na obrazovke: **nezobrazuje sa v exportoch SVG/PNG ani pri tlači**. Pripísanie autorstva na mape: © OpenStreetMap contributors; údaje © OpenStreetMap contributors (ODbL). Používanie dlaždíc sa riadi [OSM Tile Usage Policy](https://operations.osmfoundation.org/policies/tiles/): iba dlaždice viditeľnej oblasti (najviac 64), bez hromadného predbežného sťahovania; verejný server môže blokovať požiadavky bez Referer (napr. pri otvorení z `file://`).
- Pri zablokovanej sieti alebo offline sa dlaždice nezobrazia (zobrazí sa chybové hlásenie); zvyšok aplikácie funguje bez zmeny.

## Výška z DEM pomocou súborov .hgt, ktoré poskytnete (2.2.0)

Na karte **Úpravy** je skupina polí „Elevation from a DEM (.hgt files you provide)“: načítate samostatne stiahnuté súbory **SRTM `.hgt`** (3″ = 2 884 802 B alebo 1″ = 25 934 402 B; názvy ako `N45E026.hgt`). Čítajú sa lokálne, **neukladajú sa** a nič sa nikam neodosiela. „Correct the track's elevation“ nahradí výšku pokrytých bodov bilineárne interpolovanou hodnotou DEM (prázdne bunky a body mimo dlaždíc zostanú nezmenené), dá sa vrátiť späť pomocou Ctrl+Z a hlási priemerný rozdiel DEM − GPS.

**Obmedzenia (nesimulované):** Poteca **neobsahuje údaje o teréne** (išlo by o desiatky MB až GB; nepodarilo sa overiť žiadne kompaktné vstavané údaje). Vertikálna presnosť je presnosť modelu, ktorý poskytnete; tu ju nemožno zaručiť. Testované iba so **syntetickými** dlaždicami (`tests/dem.test.mjs`: naklonená rovina, interpolácia, prázdne miesta, vrátenie späť, 8 jazykov), nie so skutočnými dlaždicami SRTM. Nečíta GeoTIFF, Copernicus v iných formátoch ani iné rozlíšenia. Nové popisky fr/it/es/pt/hu/de sú strojové preklady.

## História
- **2.2.0 — 2026-10-27:** výška z DEM pomocou používateľom poskytnutých súborov SRTM `.hgt` (nič nie je vstavané; testované iba so syntetickými dlaždicami); nové testy `tests/dem.test.mjs`.
- **2.1.0 — 2026-10-27:** **voliteľná** podkladová mapa OpenStreetMap (predvolene vypnutá, neukladá sa, s potvrdením a upozornením na sieť; iba `img-src` na tile.openstreetmap.org); oprava nadmorskej výšky pomocou DEM: plánované; riadky Stav/Offline; CHANGELOG.md (predchádzajúca: v2.0.0).

- 1.0.0 — 2026-10-14: prvé vydanie.
