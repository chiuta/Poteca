# Poteca — GPX izlerini kösterüv ve tüzetüv programı

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · **Qırımtatarca** · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versiya:** 2.4.3 · **Soñki yañartuv:** 2026-11-22

**Hal:** sabit · **Oflayn:** tam; internet yalnız ihtiyariy OpenStreetMap haritası içün kerek (standart olaraq açıq degil)

Interfeys tilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Poteca GPX, GeoJSON, KML ve CSV izlerini açar, olarnı yerli bir haritada kösterir (standart olaraq tüp haritası yoq), statistikanı esaplay (mesafe, köterilüv/töbenlev, areket ve toqtav vaqıtı, tezlikler, meyil, her kilometre/mil içün aylanmalar), harita ile bir vaqıtta çalışqan interaktiv yükseklik profilini kösterir ve izlerni tüzetmege (kesmek, bölmek, birleştirmek, tersine çevirmek, yañıltmaq, GPS sıçramalarını çıqarmaq, qol ile noqtalar, yol noqtaları) ve eksport etmege imkân bere. Er şey brauzerde, oflayn çalışa.

![ekran körünişi](screenshot.en.png)

Ekran körünişi yerli olaraq yaratılğan sintetik demo malümatını ("Load example") kösterir; olar real izler degil.

**Canlı ilova:** https://chiuta.github.io/apps/Poteca/

## Nasıl qullanmalı

1. **Dosyalarnı açıñız** (yahut saifege sürüñiz): bir vaqıtta birçoq dosya. Import jurnalı neler oqulğanını, neler közden qaçırılğanını ve nege olğanını aytır.
2. **İzler** sekmesi: körünüv, renk, at, silüv. **Statistika**: qıymetler, yumuşatılğan ve çiy köterilüv arasındaki ferq, aylanma cedveli (km yahut mil) ve segment cedveli. Parametrler (yumuşatuv, köterilüv eşigi, toqtav eşigi) deñiştirilebilir.
3. **Harita**: yaqınlaştırmaq içün sıçan tekerleği / çimdik / `+` `−`, süürmek içün sürüv yahut ok tuşları, sığdırmaq içün `0`. Rejimler: közden keçirüv, noqta ilâve etmek, noqtanı taşımaq, noqtanı silmek, yol noqtası.
4. **Profil**: basuv yahut ok tuşları (Shift = büyük adım) kursorni harita ile bir vaqıtta ariket ettire; meyil, tezlik yahut yürek urışına köre boyav; kesmek/çıqarmaq/bölmek içün A ve B'ni işaretleñiz.
5. **Tüzetüv** sekmesi: aralıqqa köre kesmek, bölmek, birleştirmek, tersine çevirmek, Douglas–Peucker yañıltuvı (çıqacaq noqta sayısı evelden kösterile), GPS sıçramasını çıqarmaq, vaqıt sürüşi, eki izni taqqoslamaq.
6. **Qatlamlar** sekmesi: öz GeoJSON qatlamlarıñız ve coğrafiy bağlı resimler (resim + 2 nezaret noqtası yahut qol ile çerçeve).
7. **Eksport** sekmesi: GPX 1.1, GeoJSON, KML, CSV; harita ve profil içün SVG/PNG; legendalı basma; mahremiyet zonası (eksportta ilk/soñki N metrni keser).
8. **Seans** sekmesi: `.fff.json` zapas nusha, import, "Delete all".

## Neni YAPMAY ve çekler

- **Standart olaraq tüp haritası yoq.** İhtiyariy OpenStreetMap haritasını açmağanıñızğa qadar (aşağıya baqıñız) hiç bir plitka yüklemey. Yalnız izlerni, uyğunlaşqan torğa, ölçek çizğısını ve özüñiz yükleğen qatlamlarnı köresiñiz.
- Arqa fon resimleri: eki nezaret noqtalı yahut qol ile çerçeveli PNG/JPEG/WebP, Web Mercator proyeksiyasında; GeoTIFF **oqulmay**, aylandırma tüzetilmey.
- Köterilüv statistikası yumuşatuvğa ve eşikke bağlı; qıymetler tahmindir (GPS yüksekligi gürültülidir). Poteca taqqoslamaq içün çiy qıymetni de kösterir.
- Mesafe haversine ile esaplanır (küre R = 6.371.008,8 m); Vincenty (WGS84) ihtiyariydır ve ~%0,3'ke qadar ferq ete bilir.
- Sıçramanı çıqarmaq evristikadır: saqlamazdan evel neticeni haritada teşkeriñiz.
- Eki izni taqqoslamaq yalnız ortaq qısımlarda işley (mekân yaqınlığı); vaqıt ferqleri içün eki izde de vaqıt olmalı.
- Pek büyük dosyalar: 200.000 noqta (~21 MB GPX) bir qaç saniyede import etile (bizim sınavda ilovada ≈3 san.), amma ağır amellerde interfeys qısqa vaqıtqa (~2 san.ğa qadar) toqtap qala bilir. ~4 MB'tan büyük GPX dosyaları artıq XML doğrulığı içün teşkerilmey; olar töleranlı oqulalar.
- Brauzer ğafızası noqtalarnıñ umumiy sayısını çekler; büyük seans IndexedDB'de sıqılğan şekilde saqlanır (localStorage yalnız kiçik seanslar içün). Saqlav muvafaqiyetsiz olsa, "saqlanmadı" hali kösterile.
- Datum çevirmesi, MGRS/UTM, yol marşrutı yahut GPS cihazları ile sinhronizatsiya yoq.
- Tercimeler avtomatikdir (aşağıya baqıñız).

## Mahremiyet

Yerli çalışa ve hiç bir şey yibermey. CSP er bir tarmaq bağlanuvını bloklay (`connect-src 'none'`); yegâne istisna tile.openstreetmap.org içün `img-src` olıp, yalnız ihtiyariy OpenStreetMap haritasını qol ile açqanıñızda qullanıla (standart olaraq açıq degil). Dosyalarıñız cihazdan asla çıqmay. Yalnız seans (localStorage/IndexedDB, `fff.poteca.` ögünlikli açarlar) ve tercihler (til, tema) yerli olaraq saqlanır. "Delete all" er şeyni sile. Mahremiyet zonası eksportta izniñ başını ve soñunı keser (meselâ, ev adresiñizni açmamaq içün).

## Desteklengen formatlar

- **GPX 1.0 ve 1.1**: `trk`/`trkseg`, `rte`, `wpt`; Garmin TrackPointExtension keñeytüvleri (`hr`, `cad`, `atemp`); ad alanı ögünlikleri; `time`/`ele` olmadan; kesilgen XML (tiklenebilgen er şey tiklenir).
- **GeoJSON** (Point, LineString, MultiLineString, Polygon → qatlam), **KML** (LineString/Point/gx:Track ile Placemark), **CSV** (ayırıcı ve başlıq añıqlanır, ondalıq virgül, izlerge köre toparlav).
- Eksport: GPX 1.1 (sınavlarda serbest bir parser ile teşkerilgen), GeoJSON, KML, CSV, SVG, PNG.

## Tehnik qayıtlar

Bir `index.html` dosyası, tış kitaphanesiz. Yerli Web Mercator ve equirectangular proyeksiyalar; canvas çizüvi, SVG/PNG eksport ve basma içün bir kendi çizüv yolu. Kirilebilir SVG profili (`slider` rolü). Mesafe penceresinde yüksekligi yumuşatuv, histerezisli köterilüv/töbenlev, 5 san.lik pencerede azamiy tezlik, iteratsiyalı Douglas–Peucker. Seans bütün deltalarğa paketlene ve gzip ile sıqıla. Qatı CSP: sha256 hashlı `script-src`, `eval` yoq, içki işleyiciler yoq, `connect-src 'none'`; yumuşatuv kerek olmadı (`worker-src blob:` ve `img-src data: blob:` ortaq şablondan kele). Sınavlar (`tests/test.mjs`, Playwright, tarmaq bloklanğan, CSP tatbiq etilgen) statistikanı analitik qıymetlerge köre, GPX/GeoJSON/KML aylanışlarını, yañıltuv toleransını, kirilebilirlikni (axe-core, 0 bozuv) ve 200.000 noqtada ürünlilikni teşkere.

## Üçünci taraflar

Üçünci taraf kodu yoq.

## Tercimeler

Interfeysniñ 8 tili bar: romanca (standart) ve inglizce, müelliften yazılğan; fransuzca, italyanca, ispanca, portugalca, macarca ve nemsece avtomatik tercimelerdir, ana tili olğanlar tarafından teşkerilmegen.

## Lisenziya

MIT — deponıñ kök paptasındaki `LICENSE` dosyasına baqıñız.

## İhtiyariy OpenStreetMap tüp haritası

**Qatlamlar** sekmesinde **Show the OpenStreetMap map** işaretleme qutusı bar.

- **Standart olaraq açıq degil** ve **saqlanmay**: ilovanı er açqanıñızda yañıdan açıq degil. Açmaq içün açıq tasdıq kerek.
- **Tarmaq ihtarı:** açıq olğan müddette Poteca `https://tile.openstreetmap.org/{z}/{x}/{y}.png` adresinden 256×256 px PNG plitkalarnı soray. OpenStreetMap serveri IP adresiñizni, brauzeriñizni, sorav kelgen saifeni (Referer) ve plitka koordinatlarını (taqriben mıntıqanı ve yaqınlaştıruv seviyesini) kore. **İzleriñiz, yol noqtalarıñız ve dosyalarıñız yiberilmey.**
- CSP: `connect-src 'none'` deñişmegen; yalnız `img-src` `https://tile.openstreetmap.org` alıp kele (ayrıca `fff-info`/`app.json`, `egress` içinde bildirilgen). Siz açmağanıñızğa qadar ilova hiç bir sorav yapmay.
- Yalnız **Web Mercator** proyeksiyasında ve yalnız ekranda kösterile: **SVG/PNG eksportlarında yahut basmada çıqmay**. Haritadaki añuv: © OpenStreetMap contributors; malümat © OpenStreetMap contributors (ODbL). Plitka qullanuvı [OSM Tile Usage Policy](https://operations.osmfoundation.org/policies/tiles/) qaidesine uya: yalnız körünğen mıntıqanıñ plitkaları (eñ çoqu 64), toplu ögünden yüklev yoq; açıq server Referer olmağan sorovlarnı bloklay bilir (meselâ `file://` ile açılğanda).
- Tarmaq bloklanğanda yahut oflayn olğanda plitkalar çıqmay (hata haberi kösterile); ilovanıñ qalğan qısmı deñişmeden çalışa.

## Siz bergen .hgt dosyaları ile DEM'den yükseklik (2.2.0)

**Tüzetüv** sekmesinde "Elevation from a DEM (.hgt files you provide)" saha toplamı: ayrı yüklengen **SRTM `.hgt`** dosyalarını (3″ = 2.884.802 B yahut 1″ = 25.934.402 B; `N45E026.hgt` kibi adlar) yükleysiñiz. Olar yerli oqulalar, **saqlanmaylar** ve hiç bir yerge hiç bir şey yibermeyler. "Correct the track's elevation" qaplanğan noqtalarnıñ yüksekligini bilineyar interpolatsiyalanğan DEM qıymeti ile deñiştire (boş hücreler ve plitkalardan tışarıdaki noqtalar deñişmey), Ctrl+Z ile keri alına ve ortaça DEM − GPS ferqini bildire.

**Çekler (simulatsiya etilmegen):** Poteca **rölyef malümatını ihtiva etmey** (bu on MB'tan GB'larğa qadar olır edi; teşkerilebilgen kompakt ornatılğan malümat tapılmadı). Dikey doğrulıq sizniñ bergen modeliñizniñ doğrulığıdır; bu yerde kafilet berilemey. Yalnız **sintetik** plitkalar ile sınaldı (`tests/dem.test.mjs`: eğik tüzlük, interpolatsiya, boşluqlar, keri alıv, 8 til), real SRTM plitkaları ile degil. GeoTIFF'ni, başqa formatlardaki Copernicus'nı yahut başqa çözünürlüklerni oqumay. Yañı fr/it/es/pt/hu/de yarlıqları maşina tercimesidir.

## Tarih
- **2.2.0 — 2026-10-27:** qullanıcı bergen SRTM `.hgt` dosyaları ile DEM'den yükseklik (hiç bir şey ornatılmağan; yalnız sintetik plitkalar ile sınalğan); yañı sınavlar `tests/dem.test.mjs`.
- **2.1.0 — 2026-10-27:** **ihtiyariy OpenStreetMap** tüp haritası (standart olaraq açıq degil, saqlanmay, tasdıq ve tarmaq ihtarı ile; yalnız tile.openstreetmap.org içün `img-src`); DEM ile yükseklik tüzetüvi: planlaştırılğan; Hal/Oflayn satırları; CHANGELOG.md (evelki: v2.0.0).

- 1.0.0 — 2026-10-14: ilk çıqarılış.
