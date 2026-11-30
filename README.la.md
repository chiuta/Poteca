# Poteca — spectator et editor vestigiorum GPX

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · **Latina**

**Versio:** 2.4.3 · **Ultima renovatio:** 2026-11-22

**Status:** stabilis · **Sine retiaculo:** plene; interretiaculum tantum ad tabulam OpenStreetMap non necessariam requirit (ex condicione deactivatam)

Linguae interfaciei: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Poteca vestigia formarum GPX, GeoJSON, KML et CSV aperit, in tabula locali ostendit (ex condicione sine tabula fundamentali), statistica computat (spatium, ascensum/descensum, tempus motus et quietis, celeritates, clivos, circuitus per chiliometrum/milliare), profilum altitudinis interactivum cum tabula synchronizatum exhibet, et vestigia emendare sinit (resecare, dividere, coniungere, invertere, simplificare, saltus GPS removere, puncta manualia, puncta itineris) atque exportare. Omnia in navigatro, sine retiaculo, aguntur.

![screenshot](screenshot.en.png)

Imago tabulae data demonstrativa synthetica ("Load example") localiter genita ostendit; vestigia vera non sunt.

**Applicatio in rete:** https://chiuta.github.io/apps/Poteca/

## Quomodo utaris

1. **Fasciculos aperi** (aut in paginam trahe): plures simul. Acta importationis dicunt quid lectum sit, quid neglectum et cur.
2. Tabella **Tracks**: visibilitas, color, nomen, deletio. **Statistics**: valores, differentia inter ascensum lenitum et crudum, tabula circuituum (km aut milliaria) et tabula segmentorum. Parametri (lenitio, limen ascensus, limen quietis) mutari possunt.
3. **Tabula**: rota muris / pressio digitorum / `+` `−` ad amplificandum, tractus aut claves sagittarum ad movendum, `0` ad aptandum. Modi: perlustrare, punctum addere, punctum movere, punctum delere, punctum itineris.
4. **Profilum**: pressio aut claves sagittarum (Shift = gradus magnus) cursorem movent, cum tabula synchrone; color secundum clivum, celeritatem aut frequentiam cordis; A et B notantur ad resecandum/extrahendum/dividendum.
5. Tabella **Edit**: ad intervallum resecare, dividere, coniungere, invertere, simplificatio Douglas–Peucker (numero punctorum inde orto antea ostenso), remotio saltuum GPS, translatio temporis, comparatio duorum vestigiorum.
6. Tabella **Layers**: tuae ipsius tabulae GeoJSON et imagines georeferentiae (imago + 2 puncta moderantia aut quadrum limitans manuale).
7. Tabella **Export**: GPX 1.1, GeoJSON, KML, CSV; SVG/PNG pro tabula et profilo; impressio cum legenda; zona privata (primos/ultimos N metros in exportatione abscindit).
8. Tabella **Session**: exemplar subsidiarium `.fff.json`, importatio, "Delete all".

## Quae NON facit, et limites

- **Nulla tabula fundamentalis ex condicione.** Nullas tesserulas deponit, nisi tabulam OpenStreetMap non necessariam activaveris (vide infra). Solum vestigia, cancellos adaptivos, regulam scalae et tabulas a te ipso impositas vides.
- Imagines fundamentales: PNG/JPEG/WebP cum duobus punctis moderantibus aut quadro limitante manuali, in proiectione Web Mercator; GeoTIFF **non** legitur, rotatio non corrigitur.
- Statistica ascensus a lenitione et limine pendent; valores aestimationes sunt (altitudo GPS strepitum habet). Poteca etiam valorem crudum ad comparandum ostendit.
- Spatium per haversine computatur (sphaera R = 6 371 008,8 m); Vincenty (WGS84) optionale est et usque ad ~0,3% differre potest.
- Remotio saltuum heuristica est: effectum in tabula inspice antequam servas.
- Comparatio duorum vestigiorum in partibus communibus tantum operatur (propinquitas spatialis); differentiae temporis requirunt ut ambo vestigia tempus habeant.
- Fasciculi permagni: 200 000 puncta (~21 MB GPX) intra paucas secundas importantur (in nostro experimento ≈3 s in applicatione), sed interfacies in operationibus gravibus breviter haerere potest (usque ad ~2 s). Fasciculi GPX supra ~4 MB non iam de bona forma XML examinantur; indulgenter leguntur.
- Memoria navigatri numerum totalem punctorum limitat; sessio magna compressa in IndexedDB servatur (localStorage tantum pro sessionibus parvis). Si servatio deficit, status "non servatum" ostenditur.
- Nulla conversio datorum geodeticorum (datum), MGRS/UTM, itinerum viarum computatio, nec synchronizatio cum instrumentis GPS.
- Translationes automaticae sunt (vide infra).

## Secretum

Localiter operatur et nihil mittit. CSP omnem nexum retiaculi vetat (`connect-src 'none'`); sola exceptio est `img-src` pro tile.openstreetmap.org, TANTUM adhibitum si tabulam OpenStreetMap non necessariam manu activas (ex condicione deactivatam). Fasciculi tui numquam instrumentum relinquunt. Solum sessio (localStorage/IndexedDB, claves praefixo `fff.poteca.`) et optiones (lingua, thema) localiter servantur. "Delete all" omnia removet. Zona privata initium et finem vestigii in exportatione abscindit (ut e.g. domicilium tuum non patefiat).

## Formae adiutae

- **GPX 1.0 et 1.1**: `trk`/`trkseg`, `rte`, `wpt`; extensiones Garmin TrackPointExtension (`hr`, `cad`, `atemp`); praefixa spatii nominum; sine `time`/`ele`; XML truncatum (quidquid recuperari potest recuperatur).
- **GeoJSON** (Point, LineString, MultiLineString, Polygon → tabula), **KML** (Placemark cum LineString/Point/gx:Track), **CSV** (separator et caput detecta, comma decimalis, congregatio per vestigium).
- Exportatio: GPX 1.1 (in experimentis analytro independenti comprobatum), GeoJSON, KML, CSV, SVG, PNG.

## Notae technicae

Unus fasciculus `index.html`, sine bibliothecis externis. Proiectiones locales Web Mercator et aequirectangulares; pictura per canvas, eadem via picturae pro exportatione SVG/PNG et impressione. Profilum SVG accessibile (munus `slider`). Lenitio altitudinis in fenestra spatii, ascensus/descensus cum hysteresi, celeritas maxima in fenestra 5 s, Douglas–Peucker iterativum. Sessio in deltas integras compacta et gzip compressa. CSP stricta: `script-src` cum hash sha256, sine `eval`, sine tractatoribus inlinis, `connect-src 'none'`; nulla laxatio necessaria fuit (`worker-src blob:` et `img-src data: blob:` ex exemplari communi veniunt). Experimenta (`tests/test.mjs`, Playwright, retiaculum clausum, CSP imposita) statistica cum valoribus analyticis, circuitus GPX/GeoJSON/KML, tolerantiam simplificationis, accessibilitatem (axe-core, 0 violationes) et celeritatem in 200 000 punctis examinant.

## Tertiae partes

Nullum codicem tertiae partis.

## Translationes

Interfacies octo linguas habet: Romenicam (ex condicione) et Anglicam, ab auctore scriptas; Francogallica, Italica, Hispanica, Lusitana, Hungarica et Germanica translationes automaticae sunt, a locutoribus nativis non comprobatae.

## Licentia

MIT — vide fasciculum `LICENSE` in radice repositorii.

## Tabula fundamentalis OpenStreetMap non necessaria

In tabella **Layers** est cella electionis **Show the OpenStreetMap map**.

- **Ex condicione deactivata** et **non servata**: quotiens applicationem aperis, iterum deactivata est. Activatio expressam confirmationem requirit.
- **Monitum retiaculi:** dum activata est, Poteca tesserulas PNG 256×256 px a `https://tile.openstreetmap.org/{z}/{x}/{y}.png` petit. Servitor OpenStreetMap videt tuum locum IP, navigatrum tuum, paginam unde petitio venit (Referer) et coordinatas tesserularum (fere aream et gradum amplificationis). **Vestigia, puncta itineris et fasciculi tui non mittuntur.**
- CSP: `connect-src 'none'` immutatum manet; solum `img-src` accipit `https://tile.openstreetmap.org` (etiam in `fff-info`/`app.json`, `egress`, declaratum). Nisi activas, applicatio nullam petitionem facit.
- Solum in proiectione **Web Mercator** et solum in tabula ostenditur: **in exportationibus SVG/PNG aut in impressione non apparet**. Adtributio in tabula: © OpenStreetMap contributors; data © OpenStreetMap contributors (ODbL). Usus tesserularum [OSM Tile Usage Policy](https://operations.osmfoundation.org/policies/tiles/) sequitur: solum tesserulae areae visibilis (maxime 64), nulla copiosa praedepositio; servitor publicus petitiones sine Referer vetare potest (e.g. cum ex `file://` aperitur).
- Retiaculo clauso aut sine nexu, tesserulae non apparent (nuntius erroris ostenditur); reliqua applicatio immutata operatur.

## Altitudo ex DEM, fasciculis .hgt a te datis (2.2.0)

In tabella **Edit**, fieldset "Elevation from a DEM (.hgt files you provide)": fasciculos **SRTM `.hgt`** (3″ = 2 884 802 B aut 1″ = 25 934 402 B; nomina ut `N45E026.hgt`) seorsum depositos imponis. Localiter leguntur, **non servantur**, et nihil usquam mittitur. "Correct the track's elevation" altitudinem punctorum contectorum valore DEM bilineariter interpolato substituit (cellae vacuae et puncta extra tesserulas immutata manent), per Ctrl+Z revocari potest, et differentiam mediam DEM − GPS refert.

**Limites (non simulati):** Poteca **data terrae non includit** (decem MB usque ad GB essent; nulla data compacta inserta comprobari potuerunt). Accuratio verticalis est eius exemplaris quod praebes; hic garantiri non potest. Solum cum tesserulis **syntheticis** probatum (`tests/dem.test.mjs`: planum inclinatum, interpolatio, vacua, revocatio, 8 linguae), non cum tesserulis SRTM veris. GeoTIFF, Copernicus in aliis formis, nec alias resolutiones legit. Novae inscriptiones fr/it/es/pt/hu/de translationes machinales sunt.

## Historia
- **2.2.0 — 2026-10-27:** altitudo ex DEM per fasciculos SRTM `.hgt` ab usore praebitos (nihil insertum; solum cum tesserulis syntheticis probatum); nova experimenta `tests/dem.test.mjs`.
- **2.1.0 — 2026-10-27:** tabula fundamentalis **OpenStreetMap non necessaria** (ex condicione deactivata, non servata, cum confirmatione et monito retiaculi; solum `img-src` ad tile.openstreetmap.org); correctio altitudinis per DEM: destinata; lineae Status/Offline; CHANGELOG.md (antea: v2.0.0).

- 1.0.0 — 2026-10-14: prima editio.
