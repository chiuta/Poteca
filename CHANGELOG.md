# Jurnal de modificări — Poteca

Format: [SemVer](https://semver.org/lang/ro/) MAJOR.MINOR.PATCH.

## 2.5.2 — 2026-12-27

- fix: exportul KML nu mai pune altitudine 0 la punctele fără altitudine
- fff-kit 1.8.5: bara de zoom nu mai acoperă controale; anularea importului și sincronizarea nu mai pierd date.

## 2.5.1 — 2026-12-27

- «Șterge datele aplicației» golește acum și istoricul (instantaneele locale): la ștergerea cu reîncărcare, datele șterse rămâneau în „mașina timpului” (fff-kit 1.8.4). Dacă ai șters datele înainte de această versiune, apasă butonul încă o dată.

## 2.5.0 — 2026-12-26

- Actualizare automată v2: bara „Este disponibilă o versiune nouă” apare în cele 8 limbi ale interfeței, versiunea nouă se caută la deschidere și la revenirea în filă, iar orice republicare a paginii (nu doar schimbarea numărului de versiune) e detectată; pagina se reîncarcă doar după „Actualizează”.

## 2.4.4 — 2026-11-30

fff-kit 1.8.2 + fff-texturi 1.2.0: bara de distribuire strânsă implicit pe orice ecran; «Buy Me a Coffee» apare după câteva minute de utilizare activă, fără să acopere alte elemente; contrast garantat (WCAG) pentru textul de pe texturile fractale.

## 2.4.3 — 2026-11-20

- Metadate: numele aplicației din `app.json` și din `fff-info` era un fragment de cod (un `<title>` dintr-un șablon al scriptului, luat în locul titlului paginii); acum este titlul real (constatat la scanarea tuturor fișierelor app.json din depozite, 19 noiembrie 2026; kit fff 1.8.1 corectează citirea titlului)
- fff-kit 1.8.1: când `localStorage`/`sessionStorage` aruncă sau lipsesc (cookie-uri și date de site blocate, WebView fără stocare, `<iframe sandbox>`), kitul pune în loc o stocare în memorie, iar pagina pornește în loc să se oprească; datele nu se păstrează după închiderea paginii
- fff-kit 1.8.1: ghidajul care mărește controalele mici la 44 px măsoară acum și lățimea corpului paginii și a părintelui, deci un rând de butoane nu mai poate ieși din ecran (grupul rămâne neatins când mărirea l-ar depăși)

## 2.4.2 — 2026-11-17

- Compatibilitate cu browsere mai vechi (Chrome/Edge 55+, Firefox 52+, Safari 10.1+/iOS 10.3+): kitul 1.8.0 aduce stratul de compatibilitate (rezerve pentru API-urile care lipsesc în motoarele vechi), iar sintaxa JavaScript mai nouă decât ES2017 a fost înlocuită cu forme echivalente acolo unde exista; expresiile regulate noi și `import()` trec prin rezerve. Fără modificări de funcționalitate intenționate. Verificat cu parser ES2017 și într-un motor vechi simulat, nu pe dispozitive reale.

## 2.4.1 — 2026-11-15

- Nou: butoane de distribuire pe rețele sociale (vertical, pe marginea din stânga; fără scripturi externe, doar linkuri deschise la clic); bara de zoom cu lupă și „potrivire ecran” revine pe marginea din dreapta, centrată pe verticală; corectat afișarea suprapusă la zoom mare (panourile cu înălțimi în vh/vw nu mai ies din ecran).

## 2.4.0 — 2026-11-15

- Nou: accesibilitate pe toate ecranele — butonul „Aa” (mărimea textului, contrast ridicat, fără animații, text lizibil, linkuri subliniate, citire cu voce), săgeata „Înapoi sus” și „Sari la conținut”; fereastra se potrivește mereu ecranului; zoom-ul cu lupă și „potrivire ecran” stau acum pe marginea din stânga (fff-kit 1.6.0).

## 2.3.10 — 2026-11-15

- Nou: texturi fractale hiper-detaliate (fff-texturi 1.1.2) — fundalul și suprafețele mari (carduri, panouri, antete, butoane; filele și dialogurile ascunse la încărcare, când se deschid) primesc un material generat local (WebGL2, fără rețea și fără imagini), care se repetă fără cusătură; culorile aplicației rămân ale ei. Se oprește din dialogul „Transparență” sau cu `?notex=1`.

## 2.3.5 — 2026-11-08

Previzualizarea simplificării arată și variația distanței și a urcării față de traseul original (calculată pe o copie, fără a modifica traseul); cheie nouă `s_delta` în 8 limbi.

## 2.3.2 — 2026-11-03

- Corectat: constanta de versiune din cod (GPX `creator`, filigran pe hartă, raport) era 2.3.0; urmează acum `app.json`.

## 2.3.1 — 2026-11-03

Etapa 4: jurnal de teren geolocalizat comun (plicul geo/journal, export GeoJSON/GPX), cu atlas în Arhiva fără frontiere

## 2.3.0 — 2026-11-02 (reîmprospătare kit)

- Nou (kit): **Sincronizare între dispozitive** (`FFF.sync`) — în dialogul «Transparență» (clic pe versiune → Copie de siguranță): conectezi două dispozitive direct (WebRTC, cod/QR, fără server și fără cont) și își schimbă datele aplicației; cea mai recentă valoare câștigă, secretele (chei API, parole) nu se trimit, ștergerile nu se propagă. Aplicarea trece prin importul kitului (confirmare, chei permise, rollback).
- Nou (kit): **Istoric local — «mașina timpului»** (`FFF.history`) — instantanee automate ale datelor (IndexedDB, fără secrete), diferență față de starea curentă și restaurare reversibilă; «Șterge datele aplicației» șterge și istoricul.
- Module adăugate: `qr`, `p2p`, `sync`, `history` (+~140 KB). Versiunea aplicației nu se schimbă.

## 2.3.0 — 2026-11-01

- Corectat: adaptorul «Trimite la…» nu mai aruncă eroare când kitul FFF lipsește (gardian pe fiecare bloc; găsit de testul «fără kit» din CI).

Nou: «Trimite la…» (fff-kit, modulul FFF.bridge) — după orice export de fișier (GPX, ICS, CSV, Markdown) apare butonul «Trimite la…» către aplicațiile compatibile, iar importul de fișiere al aplicației primește plicuri .fff.json trimise de ele, cu confirmare înainte de import. Fără rețea, fără telemetrie.

## 2.2.0 — 2026-10-27 (anterior: 2.1.0)

Altitudine din DEM furnizat de utilizator:
- Fieldset nou în fila Editare: încarci fișiere SRTM `.hgt` (3″/1″, nume de forma N45E026.hgt); altitudinea punctelor acoperite este înlocuită cu valoarea interpolată biliniar; „void" și zonele fără dală rămân neschimbate; Ctrl+Z; raport cu diferența medie DEM − GPS. Nimic încorporat, nimic salvat, nicio cerere de rețea.
- Test nou `tests/dem.test.mjs` (19 verificări) cu dale SINTETICE, nu cu SRTM real; precizia verticală nu e garantată. Texte noi în 8 limbi (fr/it/es/pt/hu/de: traducere automată).
- README (8 limbi): secțiunea „DEM: planificat" înlocuită cu descrierea funcției și a limitelor.

---

## 2.1.0 — 2026-10-27 (anterior: v2.0.0)

Stare: stabil · Offline: cere internet doar pentru harta OpenStreetMap opțională (oprită implicit)

Aplicat după mini-recenzia din 2026-10-27.

### Adăugat / modificat
- **Hartă de bază OpenStreetMap OPȚIONALĂ** (fila Straturi → „Afișează harta OpenStreetMap”): **oprită implicit**, **nesalvată** (la fiecare deschidere e din nou oprită), activare doar după o **confirmare explicită** cu avertisment de rețea (adresa IP, browserul, Referer-ul și coordonatele dalelor ajung la serverul OSM; traseele NU se trimit).
- Dale PNG 256×256 de la `https://tile.openstreetmap.org/{z}/{x}/{y}.png`, doar pentru zona vizibilă (cel mult 64 de dale, cache LRU de 256), `crossOrigin=anonymous` (canvasul rămâne netaintat), atribuire „© OpenStreetMap contributors” pe hartă; dacă serverul nu răspunde cu CORS, a doua încercare se face fără `crossOrigin`. Apare doar în **Web Mercator** și doar pe ecran: **nu intră în exporturile SVG/PNG și în tipărire**.
- CSP: `connect-src 'none'` neschimbat; doar `img-src` primește `https://tile.openstreetmap.org` (apare în `egress` din `fff-info`/`app.json` și în panoul de transparență). Fără activare, 0 cereri de rețea (verificat în test).
- Textele care afirmau „fără hartă de bază / fără rețea” (descriere, notă, subsol, etichetă ARIA, dialogul „Despre”, limite) sunt acum „implicit” și se schimbă dinamic cât timp harta OSM e activă; tot în 8 limbi.
- README (8 limbi): secțiunile „Hartă de bază OpenStreetMap (opțională)” și „Corecția altitudinii cu DEM: planificat”, politica de rețea/CSP actualizată; „Stare: stabil · Offline: complet; cere internet doar pentru harta OSM opțională”.
- Teste: `tests/osm.test.mjs` (30 de verificări, dale simulate local, inclusiv server fără CORS); `tests/test.mjs` G3 actualizat (singura gazdă externă permisă în cod: tile.openstreetmap.org); versiune 2.1.0.

### Neimplementat
- **Corecția altitudinii cu DEM: planificat.** Nu se poate face offline într-un singur fișier fără a încorpora date de teren (zeci de MB–GB) sau fără un serviciu online suplimentar (a doua destinație de rețea). Descris în README.
- Harta OSM nu apare în exporturile SVG/PNG și la tipărire (ar cere atribuire în export și încărcarea dalelor într-un canvas/SVG separat); doar pe ecran.
- Starea hărții OSM nu se salvează între sesiuni (intenționat: oprită implicit la fiecare deschidere).
- Serverul public OSM poate refuza cereri fără Referer (deschidere din `file://`); testat doar cu dale simulate local, nu cu serverul real.

## 2.0.0
- Versiunea anterioară (vezi istoricul din README).
