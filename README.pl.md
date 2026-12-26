# Poteca — przeglądarka i edytor śladów GPX

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · **Polski** · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Wersja:** 2.4.3 · **Ostatnia aktualizacja:** 22.11.2026

**Status:** stabilna · **Offline:** w pełni; internet jest potrzebny tylko do opcjonalnej mapy OpenStreetMap (domyślnie wyłączonej)

Języki interfejsu: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Poteca otwiera ślady GPX, GeoJSON, KML i CSV, wyświetla je na lokalnej mapie (domyślnie bez mapy podkładowej), oblicza statystyki (dystans, podejścia/zejścia, czas ruchu i postoju, prędkości, nachylenia, okrążenia na kilometr/milę), pokazuje interaktywny profil wysokościowy zsynchronizowany z mapą oraz pozwala edytować ślady (przycinanie, dzielenie, łączenie, odwracanie, upraszczanie, usuwanie skoków GPS, punkty ręczne, punkty trasy) i je eksportować. Wszystko działa w przeglądarce, offline.

![screenshot](screenshot.en.png)

Zrzut ekranu przedstawia syntetyczne dane demonstracyjne („Load example"), wygenerowane lokalnie; nie są to prawdziwe ślady.

**Działająca aplikacja:** https://chiuta.github.io/apps/Poteca/

## Jak używać

1. **Otwórz pliki** (lub przeciągnij je na stronę): kilka plików naraz. Dziennik importu informuje, co zostało odczytane, co pominięto i dlaczego.
2. Karta **Tracks**: widoczność, kolor, nazwa, usuwanie. **Statistics**: wartości, różnica między podejściem wygładzonym a surowym, tabela okrążeń (km lub mile) i tabela odcinków. Parametry (wygładzanie, próg podejścia, próg postoju) można zmieniać.
3. **Mapa**: kółko myszy / szczypanie / `+` `−` do powiększania, przeciąganie lub klawisze strzałek do przesuwania, `0` do dopasowania widoku. Tryby: przeglądanie, dodawanie punktu, przesuwanie punktu, usuwanie punktu, punkt trasy.
4. **Profil**: kliknięcie lub klawisze strzałek (Shift = duży krok) przesuwają kursor, w synchronizacji z mapą; kolorowanie według nachylenia, prędkości lub tętna; zaznacz A i B, aby przyciąć/wyodrębnić/podzielić.
5. Karta **Edit**: przycięcie do zakresu, podział, łączenie, odwracanie, upraszczanie algorytmem Douglasa–Peuckera (z wcześniejszym pokazaniem wynikowej liczby punktów), usuwanie skoków GPS, przesunięcie czasu, porównanie dwóch śladów.
6. Karta **Layers**: własne warstwy GeoJSON i obrazy georeferencyjne (obraz + 2 punkty kontrolne lub ręczny prostokąt ograniczający).
7. Karta **Export**: GPX 1.1, GeoJSON, KML, CSV; SVG/PNG dla mapy i profilu; drukowanie z legendą; strefa prywatności (przy eksporcie obcina pierwsze/ostatnie N metrów).
8. Karta **Session**: kopia zapasowa `.fff.json`, import, „Delete all".

## Czego NIE robi, i ograniczenia

- **Domyślnie brak mapy podkładowej.** Nie pobiera żadnych kafelków, dopóki nie włączysz opcjonalnej mapy OpenStreetMap (patrz niżej). Widzisz tylko ślady, adaptacyjną siatkę, podziałkę i warstwy, które sam wczytasz.
- Obrazy tła: PNG/JPEG/WebP z dwoma punktami kontrolnymi lub ręcznym prostokątem ograniczającym, w odwzorowaniu Web Mercator; GeoTIFF **nie** jest odczytywany, obrót nie jest korygowany.
- Statystyki podejść zależą od wygładzania i progu; wartości są szacunkami (wysokość z GPS jest zaszumiona). Poteca pokazuje także wartość surową dla porównania.
- Dystans liczony jest wzorem haversine (kula R = 6 371 008,8 m); Vincenty (WGS84) jest opcjonalny i może się różnić do ~0,3%.
- Usuwanie skoków jest heurystyczne: sprawdź wynik na mapie przed zapisaniem.
- Porównanie dwóch śladów działa tylko na wspólnych fragmentach (bliskość przestrzenna); różnice czasowe wymagają, by oba ślady miały czas.
- Bardzo duże pliki: 200 000 punktów (~21 MB GPX) importuje się w kilka sekund (w naszym teście ≈3 s w aplikacji), ale interfejs może na krótko zawisnąć (do ~2 s) podczas ciężkich operacji. Pliki GPX powyżej ~4 MB nie są już sprawdzane pod kątem poprawności XML; są odczytywane tolerancyjnie.
- Pamięć przeglądarki ogranicza łączną liczbę punktów; duża sesja jest zapisywana w skompresowanej postaci w IndexedDB (localStorage tylko dla małych sesji). Jeśli zapis się nie powiedzie, wyświetlany jest stan „niezapisane".
- Brak konwersji układów odniesienia, MGRS/UTM, wyznaczania tras drogowych ani synchronizacji z urządzeniami GPS.
- Tłumaczenia są automatyczne (patrz niżej).

## Prywatność

Działa lokalnie i niczego nie wysyła. CSP blokuje każde połączenie sieciowe (`connect-src 'none'`); jedynym wyjątkiem jest `img-src` dla tile.openstreetmap.org, używane WYŁĄCZNIE, jeśli ręcznie włączysz opcjonalną mapę OpenStreetMap (domyślnie wyłączoną). Twoje pliki nigdy nie opuszczają urządzenia. Lokalnie zapisywane są tylko sesja (localStorage/IndexedDB, klucze z prefiksem `fff.poteca.`) i preferencje (język, motyw). „Delete all" usuwa wszystko. Strefa prywatności obcina początek i koniec śladu przy eksporcie (np. aby nie ujawnić adresu domowego).

## Obsługiwane formaty

- **GPX 1.0 i 1.1**: `trk`/`trkseg`, `rte`, `wpt`; rozszerzenia Garmin TrackPointExtension (`hr`, `cad`, `atemp`); prefiksy przestrzeni nazw; bez `time`/`ele`; ucięty XML (odzyskiwane jest wszystko, co się da).
- **GeoJSON** (Point, LineString, MultiLineString, Polygon → warstwa), **KML** (Placemark z LineString/Point/gx:Track), **CSV** (wykrywany jest separator i nagłówek, przecinek dziesiętny, grupowanie według śladu).
- Eksport: GPX 1.1 (zweryfikowany w testach niezależnym parserem), GeoJSON, KML, CSV, SVG, PNG.

## Uwagi techniczne

Pojedynczy plik `index.html`, bez zewnętrznych bibliotek. Lokalne odwzorowania Web Mercator i równoprostokątne; rysowanie na canvas, z tą samą ścieżką rysowania dla eksportu SVG/PNG i druku. Dostępny profil SVG (rola `slider`). Wygładzanie wysokości w oknie dystansu, podejście/zejście z histerezą, prędkość maksymalna w oknie 5 s, iteracyjny Douglas–Peucker. Sesja pakowana w całkowitoliczbowe delty i kompresowana gzipem. Ścisłe CSP: `script-src` z hashem sha256, bez `eval`, bez inline handlerów, `connect-src 'none'`; nie potrzeba było żadnego rozluźnienia (`worker-src blob:` i `img-src data: blob:` pochodzą ze wspólnego szablonu). Testy (`tests/test.mjs`, Playwright, sieć zablokowana, CSP egzekwowane) sprawdzają statystyki względem wartości analitycznych, konwersje tam i z powrotem GPX/GeoJSON/KML, tolerancję upraszczania, dostępność (axe-core, 0 naruszeń) i wydajność przy 200 000 punktów.

## Strony trzecie

Brak kodu stron trzecich.

## Tłumaczenia

Interfejs ma 8 języków: rumuński (domyślny) i angielski, napisane przez autora; francuski, włoski, hiszpański, portugalski, węgierski i niemiecki to tłumaczenia automatyczne, niezweryfikowane przez native speakerów.

## Licencja

MIT — zobacz plik `LICENSE` w katalogu głównym repozytorium.

## Opcjonalna mapa podkładowa OpenStreetMap

Na karcie **Layers** znajduje się pole wyboru **Show the OpenStreetMap map**.

- **Domyślnie wyłączona** i **niezapisywana**: przy każdym otwarciu aplikacji jest znów wyłączona. Włączenie wymaga wyraźnego potwierdzenia.
- **Ostrzeżenie o sieci:** gdy jest włączona, Poteca pobiera kafelki PNG 256×256 px z `https://tile.openstreetmap.org/{z}/{x}/{y}.png`. Serwer OpenStreetMap widzi Twój adres IP, Twoją przeglądarkę, stronę, z której wysłano żądanie (Referer), oraz współrzędne kafelków (z grubsza obszar i poziom powiększenia). **Twoje ślady, punkty trasy i pliki nie są wysyłane.**
- CSP: `connect-src 'none'` pozostaje bez zmian; tylko `img-src` zyskuje `https://tile.openstreetmap.org` (zadeklarowane także w `fff-info`/`app.json`, `egress`). Jeśli jej nie włączysz, aplikacja nie wykonuje żadnych żądań.
- Pokazywana wyłącznie w odwzorowaniu **Web Mercator** i tylko na ekranie: **nie pojawia się w eksportach SVG/PNG ani w druku**. Atrybucja na mapie: © OpenStreetMap contributors; dane © OpenStreetMap contributors (ODbL). Korzystanie z kafelków jest zgodne z [OSM Tile Usage Policy](https://operations.osmfoundation.org/policies/tiles/): tylko kafelki widocznego obszaru (najwyżej 64), bez masowego pobierania z wyprzedzeniem; serwer publiczny może blokować żądania bez Referer (np. przy otwarciu z `file://`).
- Przy zablokowanej sieci lub offline kafelki się nie pojawiają (wyświetlany jest komunikat o błędzie); reszta aplikacji działa bez zmian.

## Wysokość z DEM, z plików .hgt dostarczonych przez Ciebie (2.2.0)

Na karcie **Edit** zestaw pól „Elevation from a DEM (.hgt files you provide)": wczytujesz pliki **SRTM `.hgt`** (3″ = 2 884 802 B lub 1″ = 25 934 402 B; nazwy takie jak `N45E026.hgt`) pobrane osobno. Są odczytywane lokalnie, **nie są zapisywane** i nic nie jest nigdzie wysyłane. „Correct the track's elevation" zastępuje wysokość pokrytych punktów wartością DEM interpolowaną dwuliniowo (puste komórki i punkty poza kafelkami pozostają bez zmian), można to cofnąć skrótem Ctrl+Z i podawana jest średnia różnica DEM − GPS.

**Ograniczenia (nie symulowane):** Poteca **nie zawiera danych o terenie** (to dziesiątki MB do GB; nie dało się zweryfikować żadnych zwartych danych wbudowanych). Dokładność pionowa jest taka, jak modelu, który dostarczysz; nie można jej tu zagwarantować. Testowane tylko na **syntetycznych** kafelkach (`tests/dem.test.mjs`: pochyła płaszczyzna, interpolacja, luki, cofanie, 8 języków), nie na prawdziwych kafelkach SRTM. Nie czyta GeoTIFF, Copernicus w innych formatach ani innych rozdzielczości. Nowe etykiety fr/it/es/pt/hu/de to tłumaczenia maszynowe.

## Historia
- **2.2.0 — 2026-10-27:** wysokość z DEM z plików SRTM `.hgt` dostarczanych przez użytkownika (nic nie jest wbudowane; testowane tylko na kafelkach syntetycznych); nowe testy `tests/dem.test.mjs`.
- **2.1.0 — 2026-10-27:** **opcjonalna** mapa podkładowa OpenStreetMap (domyślnie wyłączona, niezapisywana, z potwierdzeniem i ostrzeżeniem o sieci; tylko `img-src` do tile.openstreetmap.org); korekta wysokości z DEM: planowana; wiersze Status/Offline; CHANGELOG.md (poprzednia: v2.0.0).

- 1.0.0 — 2026-10-14: pierwsze wydanie.
