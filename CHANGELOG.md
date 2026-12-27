# Jurnal de modificări — Radiestezie

## 2.2.2 — 2026-12-27

- Jurnal: filele vechi nu mai suprascriu notițele noi; nu se mai taie la 20.000 de caractere
- fff-kit 1.8.5: bara de zoom nu mai acoperă controale; anularea importului și sincronizarea nu mai pierd date.

## 2.2.1 — 2026-12-27

- «Șterge datele aplicației» golește acum și istoricul (instantaneele locale): la ștergerea cu reîncărcare, datele șterse rămâneau în „mașina timpului” (fff-kit 1.8.4). Dacă ai șters datele înainte de această versiune, apasă butonul încă o dată.

## 2.2.0 — 2026-12-26

- Actualizare automată v2: bara „Este disponibilă o versiune nouă” apare în cele 8 limbi ale interfeței, versiunea nouă se caută la deschidere și la revenirea în filă, iar orice republicare a paginii (nu doar schimbarea numărului de versiune) e detectată; pagina se reîncarcă doar după „Actualizează”.

## 2.1.5 — 2026-12-13

SEO: adresă canonică pe domeniul propriu, Open Graph și Twitter complete, JSON-LD, robots.txt și sitemap.xml; descrierea paginii adusă la 110–160 de caractere unde era cazul.

## 2.1.4 — 2026-11-30

fff-kit 1.8.2 + fff-texturi 1.2.0: bara de distribuire strânsă implicit pe orice ecran; «Buy Me a Coffee» apare după câteva minute de utilizare activă, fără să acopere alte elemente; contrast garantat (WCAG) pentru textul de pe texturile fractale.

## 2.1.3 — 2026-11-19

- La 320 px, în germană, cele două carduri de introducere stăteau pe două coloane `1fr` cu stil în linie, iar un cuvânt lung le lărgea la ~362 px și pagina derula orizontal; coloanele sunt acum `minmax(0, 1fr)`, iar cardurile rup cuvintele prea lungi (constatat de bateria adversarială din 19 noiembrie 2026, verificat înainte/după: 362 → 320 px în germană)
- Ortografie: „radiestezişti” / „radiesteziştilor” (cu sedilă) → „radiesteziști” / „radiesteziștilor” (cu virgulă dedesubt), 17 apariții în textul românesc

## 2.1.2 — 2026-11-17

- Compatibilitate cu browsere mai vechi (Chrome/Edge 55+, Firefox 52+, Safari 10.1+/iOS 10.3+): kitul 1.8.0 aduce stratul de compatibilitate (rezerve pentru API-urile care lipsesc în motoarele vechi), iar sintaxa JavaScript mai nouă decât ES2017 a fost înlocuită cu forme echivalente acolo unde exista; expresiile regulate noi și `import()` trec prin rezerve. Fără modificări de funcționalitate intenționate. Verificat cu parser ES2017 și într-un motor vechi simulat, nu pe dispozitive reale.

## 2.1.1 — 2026-11-15

- Nou: butoane de distribuire pe rețele sociale (vertical, pe marginea din stânga; fără scripturi externe, doar linkuri deschise la clic); bara de zoom cu lupă și „potrivire ecran” revine pe marginea din dreapta, centrată pe verticală; corectat afișarea suprapusă la zoom mare (panourile cu înălțimi în vh/vw nu mai ies din ecran).

## 2.1.0 — 2026-11-15

- Nou: accesibilitate pe toate ecranele — butonul „Aa” (mărimea textului, contrast ridicat, fără animații, text lizibil, linkuri subliniate, citire cu voce), săgeata „Înapoi sus” și „Sari la conținut”; fereastra se potrivește mereu ecranului; zoom-ul cu lupă și „potrivire ecran” stau acum pe marginea din stânga (fff-kit 1.6.0).

## 2.0.10 — 2026-11-15

- Nou: texturi fractale hiper-detaliate (fff-texturi 1.1.2) — fundalul și suprafețele mari (carduri, panouri, antete, butoane; filele și dialogurile ascunse la încărcare, când se deschid) primesc un material generat local (WebGL2, fără rețea și fără imagini), care se repetă fără cusătură; culorile aplicației rămân ale ei. Se oprește din dialogul „Transparență” sau cu `?notex=1`.

## 2.0.3 — 2026-11-02 (reîmprospătare kit)

- Nou (kit): **Sincronizare între dispozitive** (`FFF.sync`) — în dialogul «Transparență» (clic pe versiune → Copie de siguranță): conectezi două dispozitive direct (WebRTC, cod/QR, fără server și fără cont) și își schimbă datele aplicației; cea mai recentă valoare câștigă, secretele (chei API, parole) nu se trimit, ștergerile nu se propagă. Aplicarea trece prin importul kitului (confirmare, chei permise, rollback).
- Nou (kit): **Istoric local — «mașina timpului»** (`FFF.history`) — instantanee automate ale datelor (IndexedDB, fără secrete), diferență față de starea curentă și restaurare reversibilă; «Șterge datele aplicației» șterge și istoricul.
- Module adăugate: `qr`, `p2p`, `sync`, `history` (+~140 KB). Versiunea aplicației nu se schimbă.

## 2.0.3 — 2026-10-31 (anterior: 2.0.2)

- Avertismentul („Material educativ și cultural… fără validare științifică… nu pentru diagnostic sau tratament… urgențe 112”) apare acum și **la începutul conținutului**, nu doar la sfârșitul paginii (era la ~5000 px de început pe telefon). Același text și aceeași cheie de traducere (8 limbi); nicio altă schimbare.

## 2.0.2 — 2026-10-27 (anterior: 2.0.1)

Doar text (surse confirmate).

- Enright 1999: pagini confirmate (`23(1):39–46`), titlul redus la forma confirmată „Testing dowsing” (subtitlul din 2.0.1 nu a putut fi confirmat).
- Adăugată replica Betz „Follow-up: dowsing successful” cu răspunsul lui Enright „The Whole Truth”, *Skeptical Inquirer* sept./oct. 1999:59–60 (ambele păreri, ca în rezumat).
- USGS: „Water Dowsing” (USGS Water Science School), titlu și adresă confirmate; înlocuiește „sursă de completat”.
- Test nou `tests/surse.test.mjs` (static).

Nu implementat:

- Betz 1995 (`J Sci Exploration` 9(1)/9(2)): paginile nu s-au putut confirma; rămân neprecizate.
- Meta-analiză / recenzie sistematică despre radiestezie: nu s-a găsit; „sursă de completat”.
- Traducerile fr/it/es/pt/de/hu ale notelor: citările sunt limbă-neutre; nicio frază nouă tradusă.

## 2.0.1 — 2026-10-27 (anterior: 2.0.0)

Doar text (surse).

- Rezumat „Ce spun dovezile (pe scurt)” + bloc „Surse” în secțiunea #cercetare (chei `r_cercetare_ev_h`, `r_cercetare_ev`, `r_cercetare_src`, 8 limbi).
- README: „Stare” (studiu descriptiv) și „Offline”.

Nu implementat:

- Meta-analiză / recenzie sistematică despre radiestezie: nu s-a găsit; „sursă de completat”.
- URL/titlu exact al paginii USGS: neconfirmat; „sursă de completat”.
- Pagini exacte pentru Enright 1999 și Betz 1995: neconfirmate din mediul meu, omise.

Istoricul anterior (1.x–2.0.0) este în secțiunea „History” din README.md.
