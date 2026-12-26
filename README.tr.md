# Poteca — GPX iz görüntüleyici ve düzenleyicisi

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · **Türkçe** · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Sürüm:** 2.4.3 · **Son güncelleme:** 2026-11-22

**Durum:** kararlı · **Çevrimdışı:** tam; internet yalnızca isteğe bağlı OpenStreetMap haritası için gerekir (varsayılan olarak kapalı)

Arayüz dilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Poteca; GPX, GeoJSON, KML ve CSV izlerini açar, bunları yerel bir harita üzerinde gösterir (varsayılan olarak altlık harita yok), istatistikleri hesaplar (mesafe, yükseliş/alçalış, hareket ve duruş süresi, hızlar, eğimler, kilometre/mil başına turlar), haritayla eşzamanlı etkileşimli bir yükseklik profili gösterir ve izleri düzenlemenize (kırpma, bölme, birleştirme, ters çevirme, sadeleştirme, GPS sıçramalarını kaldırma, elle nokta, yol noktaları) ve dışa aktarmanıza olanak tanır. Her şey tarayıcıda, çevrimdışı çalışır.

![ekran görüntüsü](screenshot.en.png)

Ekran görüntüsü, yerel olarak üretilmiş yapay demo verilerini ("Load example") gösterir; bunlar gerçek izler değildir.

**Canlı uygulama:** https://chiuta.github.io/apps/Poteca/

## Nasıl kullanılır

1. **Dosyaları açın** (veya sayfaya sürükleyin): aynı anda birden fazla dosya. İçe aktarma günlüğü nelerin okunduğunu, nelerin yok sayıldığını ve nedenini söyler.
2. **İzler** sekmesi: görünürlük, renk, ad, silme. **İstatistikler**: değerler, yumuşatılmış ve ham yükseliş arasındaki fark, tur tablosu (km veya mil) ve bölüm tablosu. Parametreler (yumuşatma, yükseliş eşiği, duruş eşiği) değiştirilebilir.
3. **Harita**: yakınlaştırmak için fare tekerleği / çimdikleme / `+` `−`, kaydırmak için sürükleme veya ok tuşları, sığdırmak için `0`. Modlar: gezinme, nokta ekleme, nokta taşıma, nokta silme, yol noktası.
4. **Profil**: tıklama veya ok tuşları (Shift = büyük adım) imleci haritayla eşzamanlı olarak hareket ettirir; eğime, hıza veya kalp atış hızına göre renklendirme; kırpma/ayıklama/bölme için A ve B'yi işaretleyin.
5. **Düzenle** sekmesi: bir aralığa kırpma, bölme, birleştirme, ters çevirme, Douglas–Peucker sadeleştirmesi (ortaya çıkacak nokta sayısı önceden gösterilir), GPS sıçramasını kaldırma, zaman kaydırma, iki izin karşılaştırılması.
6. **Katmanlar** sekmesi: kendi GeoJSON katmanlarınız ve coğrafi referanslı görüntüler (görüntü + 2 kontrol noktası veya elle sınırlayıcı kutu).
7. **Dışa aktar** sekmesi: GPX 1.1, GeoJSON, KML, CSV; harita ve profil için SVG/PNG; lejantlı yazdırma; gizlilik bölgesi (dışa aktarırken ilk/son N metreyi keser).
8. **Oturum** sekmesi: `.fff.json` yedeği, içe aktarma, "Delete all".

## Neler YAPMAZ ve sınırlar

- **Varsayılan olarak altlık harita yok.** İsteğe bağlı OpenStreetMap haritasını açmadığınız sürece (aşağıya bakın) hiçbir karo indirmez. Yalnızca izleri, uyarlanabilir ızgarayı, ölçek çubuğunu ve kendinizin yüklediği katmanları görürsünüz.
- Arka plan görüntüleri: iki kontrol noktalı veya elle sınırlayıcı kutulu PNG/JPEG/WebP, Web Mercator projeksiyonunda; GeoTIFF **okunmaz**, dönüklük düzeltilmez.
- Yükseliş istatistikleri yumuşatmaya ve eşiğe bağlıdır; değerler tahmindir (GPS yüksekliği gürültülüdür). Poteca karşılaştırma için ham değeri de gösterir.
- Mesafe haversine ile hesaplanır (küre R = 6.371.008,8 m); Vincenty (WGS84) isteğe bağlıdır ve ~%0,3'e kadar fark edebilir.
- Sıçrama kaldırma sezgiseldir: kaydetmeden önce sonucu haritada kontrol edin.
- İki izin karşılaştırılması yalnızca ortak bölümlerde çalışır (uzamsal yakınlık); zaman farkları için her iki izin de zaman bilgisi içermelidir.
- Çok büyük dosyalar: 200.000 nokta (~21 MB GPX) birkaç saniyede içe aktarılır (testimizde uygulamada ≈3 sn), ancak ağır işlemler sırasında arayüz kısa süreliğine (~2 sn'ye kadar) donabilir. ~4 MB üzerindeki GPX dosyalarında XML'in iyi biçimlendirilmiş olup olmadığı artık denetlenmez; hoşgörülü biçimde okunurlar.
- Tarayıcı belleği toplam nokta sayısını sınırlar; büyük bir oturum IndexedDB'de sıkıştırılmış olarak kaydedilir (localStorage yalnızca küçük oturumlar için). Kaydetme başarısız olursa "kaydedilmedi" durumu gösterilir.
- Datum dönüşümü, MGRS/UTM, yol rotalama veya GPS cihazlarıyla eşitleme yoktur.
- Çeviriler otomatiktir (aşağıya bakın).

## Gizlilik

Yerel olarak çalışır ve hiçbir şey göndermez. CSP her ağ bağlantısını engeller (`connect-src 'none'`); tek istisna, tile.openstreetmap.org için `img-src` olup yalnızca isteğe bağlı OpenStreetMap haritasını elle açarsanız kullanılır (varsayılan olarak kapalı). Dosyalarınız cihazdan asla çıkmaz. Yalnızca oturum (localStorage/IndexedDB, `fff.poteca.` önekli anahtarlar) ve tercihler (dil, tema) yerel olarak kaydedilir. "Delete all" her şeyi siler. Gizlilik bölgesi, dışa aktarırken izin başını ve sonunu keser (örneğin ev adresinizi ele vermemek için).

## Desteklenen biçimler

- **GPX 1.0 ve 1.1**: `trk`/`trkseg`, `rte`, `wpt`; Garmin TrackPointExtension uzantıları (`hr`, `cad`, `atemp`); ad alanı önekleri; `time`/`ele` olmadan; kesilmiş XML (kurtarılabilen her şey kurtarılır).
- **GeoJSON** (Point, LineString, MultiLineString, Polygon → katman), **KML** (LineString/Point/gx:Track içeren Placemark), **CSV** (ayırıcı ve başlık algılanır, ondalık virgül, ize göre gruplama).
- Dışa aktarma: GPX 1.1 (testlerde bağımsız bir ayrıştırıcıyla doğrulandı), GeoJSON, KML, CSV, SVG, PNG.

## Teknik notlar

Tek bir `index.html` dosyası, harici kütüphane yok. Yerel Web Mercator ve eşdikdörtgen (equirectangular) projeksiyonlar; canvas çizimi, SVG/PNG dışa aktarma ve yazdırma için aynı çizim yolu. Erişilebilir SVG profili (`slider` rolü). Mesafe penceresi üzerinde yükseklik yumuşatma, histerezisli yükseliş/alçalış, 5 sn'lik pencerede azami hız, yinelemeli Douglas–Peucker. Oturum tamsayı deltalarına paketlenir ve gzip ile sıkıştırılır. Sıkı CSP: sha256 özetli `script-src`, `eval` yok, satır içi işleyici yok, `connect-src 'none'`; gevşetme gerekmedi (`worker-src blob:` ve `img-src data: blob:` ortak şablondan gelir). Testler (`tests/test.mjs`, Playwright, ağ engelli, CSP uygulanıyor) istatistikleri analitik değerlere karşı, GPX/GeoJSON/KML gidiş-dönüşlerini, sadeleştirme toleransını, erişilebilirliği (axe-core, 0 ihlal) ve 200.000 noktada performansı denetler.

## Üçüncü taraflar

Üçüncü taraf kodu yok.

## Çeviriler

Arayüz 8 dildedir: Romence (varsayılan) ve İngilizce yazarın kendisi tarafından yazılmıştır; Fransızca, İtalyanca, İspanyolca, Portekizce, Macarca ve Almanca otomatik çevirilerdir, anadili konuşanlarca doğrulanmamıştır.

## Lisans

MIT — deponun kök dizinindeki `LICENSE` dosyasına bakın.

## İsteğe bağlı OpenStreetMap altlık haritası

**Katmanlar** sekmesinde **Show the OpenStreetMap map** onay kutusu bulunur.

- **Varsayılan olarak kapalıdır** ve **kaydedilmez**: uygulamayı her açtığınızda yeniden kapalıdır. Açmak için açık bir onay gerekir.
- **Ağ uyarısı:** açık olduğu sürece Poteca, `https://tile.openstreetmap.org/{z}/{x}/{y}.png` adresinden 256×256 px PNG karolar ister. OpenStreetMap sunucusu IP adresinizi, tarayıcınızı, isteğin geldiği sayfayı (Referer) ve karo koordinatlarını (yaklaşık olarak bölgeyi ve yakınlaştırma düzeyini) görür. **İzleriniz, yol noktalarınız ve dosyalarınız gönderilmez.**
- CSP: `connect-src 'none'` değişmemiştir; yalnızca `img-src` içine `https://tile.openstreetmap.org` eklenir (ayrıca `fff-info`/`app.json`, `egress` içinde bildirilir). Siz açmadıkça uygulama hiçbir istek yapmaz.
- Yalnızca **Web Mercator** projeksiyonunda ve yalnızca ekranda gösterilir: **SVG/PNG dışa aktarımlarında veya yazdırmada görünmez**. Haritadaki atıf: © OpenStreetMap contributors; veriler © OpenStreetMap contributors (ODbL). Karo kullanımı [OSM Tile Usage Policy](https://operations.osmfoundation.org/policies/tiles/) kuralına uyar: yalnızca görünen alanın karoları (en çok 64), toplu önceden getirme yok; herkese açık sunucu Referer içermeyen istekleri engelleyebilir (örneğin `file://` üzerinden açıldığında).
- Ağ engelliyken veya çevrimdışıyken karolar görünmez (bir hata iletisi gösterilir); uygulamanın geri kalanı değişmeden çalışır.

## Sizin sağladığınız .hgt dosyalarıyla DEM'den yükseklik (2.2.0)

**Düzenle** sekmesinde "Elevation from a DEM (.hgt files you provide)" alan grubu: ayrıca indirdiğiniz **SRTM `.hgt`** dosyalarını (3″ = 2.884.802 B veya 1″ = 25.934.402 B; `N45E026.hgt` gibi adlar) yüklersiniz. Yerel olarak okunurlar, **kaydedilmezler** ve hiçbir yere hiçbir şey gönderilmez. "Correct the track's elevation", kapsanan noktaların yüksekliğini çift doğrusal (bilinear) enterpole edilmiş DEM değeriyle değiştirir (boş hücreler ve karoların dışındaki noktalar değişmez), Ctrl+Z ile geri alınabilir ve ortalama DEM − GPS farkını bildirir.

**Sınırlar (benzetimi yapılmadı):** Poteca **arazi verisi içermez** (bu on MB'tan GB'lara kadar olurdu; doğrulanabilir kompakt gömülü veri bulunamadı). Dikey doğruluk, sağladığınız modelin doğruluğudur; burada garanti edilemez. Yalnızca **yapay** karolarla test edildi (`tests/dem.test.mjs`: eğimli düzlem, enterpolasyon, boşluklar, geri alma, 8 dil), gerçek SRTM karolarıyla değil. GeoTIFF'i, diğer biçimlerdeki Copernicus'u veya başka çözünürlükleri okumaz. Yeni fr/it/es/pt/hu/de etiketleri makine çevirisidir.

## Geçmiş
- **2.2.0 — 2026-10-27:** kullanıcının sağladığı SRTM `.hgt` dosyalarıyla DEM'den yükseklik (hiçbir şey gömülü değil; yalnızca yapay karolarla test edildi); yeni testler `tests/dem.test.mjs`.
- **2.1.0 — 2026-10-27:** **isteğe bağlı OpenStreetMap** altlık haritası (varsayılan olarak kapalı, kaydedilmez, onay ve ağ uyarısıyla; yalnızca tile.openstreetmap.org için `img-src`); DEM yükseklik düzeltmesi: planlandı; Durum/Çevrimdışı satırları; CHANGELOG.md (önceki: v2.0.0).

- 1.0.0 — 2026-10-14: ilk sürüm.
