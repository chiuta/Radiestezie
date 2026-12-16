# Radiestezia — kurs me 18 nivele

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · **Shqip** · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versioni:** 2.1.3 · **Përditësimi i fundit:** 22.11.2026

**Statusi:** i qëndrueshëm; studim përshkrues (pa pretendime terapeutike) · **Jashtë linje:** plotësisht (pa kërkesa rrjeti)

Gjuhët e ndërfaqes: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Një kurs jashtë linje mbi radiestezinë (radiestezia: lavjerrësi, shkopinjtë, gjeobiologjia), në një skedar të vetëm HTML, i paraqitur si traditë dhe ushtrim vëmendjeje, jo si metodë e vërtetuar shkencërisht.

**Aplikacioni drejtpërdrejt:** https://chiuta.github.io/Radiestezie/

![Pamje e ekranit](screenshot.en.png)

## Çfarë është

Një kurs në rumanisht, me 18 nivele, plus një fjalor termash, një pjesë mbi kërkimin shkencor, një metodologji, një ditar praktike dhe 9 shtojca me kontekst ndërkombëtar (Rumania, Evropa, Azia, Afrika, Australia dhe Oqeania, Amerika e Jugut, Amerika Qendrore dhe Karaibet, Amerika e Veriut, rajone të tjera). Çdo nivel ka teori, një „Zbatim praktik” me listë kontrolli dhe një vetëvlerësim me pyetje të hapura.

Teksti thotë që në fillim se radiestezia klasifikohet nga komuniteti shkencor si pseudoshkencë dhe se testet e kontrolluara nuk kanë treguar rezultate mbi rastësinë. Kursi mëson teknikën dhe fjalorin e traditës, së bashku me kufijtë e saj.

## Veçoritë

Të verifikuara në kod dhe në shfletues:
- Navigim nëpër 32 seksione (menuja majtas, ☰ në celular), kërkim në tabelën e përmbajtjes (pa dallim diakritikësh), ndjekje e progresit, lidhje e drejtpërdrejtë për çdo seksion (`#l5`, `#jurnal`, etj.) dhe mbështetje për butonin Mbrapa të shfletuesit.
- Test demonstrues i efektit ideomotor (Niveli 1; pa akselerometër, për shembull në kompjuter desktop, kalon automatikisht te varianti me kursorin): akselerometri i telefonit regjistron për 8 sekonda mikrolëvizjet e dorës dhe vizaton një grafik. Nuk zbulon „energji”.
- Variant i të njëjtit test pa sensor (Niveli 1, „Pa sensor lëvizjeje”): për kompjuterë desktop ose telefona pa akselerometër të arritshëm, mat për 8 sekonda lëvizjet e pavullnetshme të kursorit ose të gishtit në raport me pikën e fillimit dhe i vizaton në grafik. Testuar në shfletues me lëvizje të simuluara; nuk zbulon „energji”.
- Diagrame SVG të animuara sipas kërkesës, një mënyrë „lite” (pa diagrame), zona prekjeje më të mëdha për kutitë e zgjedhjes.
- Lista kontrolli me numërues progresi (si parazgjedhje vetëm në faqen e hapur; opsionalisht mund të ruhen në shfletues, shih më poshtë).
- Ditar praktike me një shënim për nivel, i shkarkueshëm si `.txt` ose `.md`; kutia opsionale „Ruaj ditarin dhe shenjat në këtë shfletues” (e çaktivizuar si parazgjedhje) i ruan në `localStorage`, të pashifruara, dhe heqja e shenjës fshin kopjen.
- „Kopjo citimin e këtij seksioni”, „Nxirr burimet e përmendura” (shkarkon një `.txt`) dhe një përmbledhje me një ekran të Nivelit 14 (kufijtë shëndetësorë), e shkarkueshme.
- Printimi: printohet seksioni që shfaqet.

## Udhëzues përdorimi

1. Hapni faqen dhe lexoni „Shënimin hyrës” në faqen e parë.
2. Zgjidhni një nivel nga menuja ose shtypni „Fillo Nivelin 01”. Në celular, menuja hapet me ☰ dhe mbyllet me Esc ose duke prekur sfondin.
3. Në Nivelin 1 mund të bëni testin 8-sekondësh me telefonin tuaj (shfletuesi kërkon leje për sensorin e lëvizjes; në iOS shfaqet një dritare konfirmimi).
4. Bëni ushtrimet te „Zbatimi praktik” dhe shënojini.
5. Shkruani shënime te „Ditari im i praktikës” dhe shkarkojini para se të mbyllni faqen: si parazgjedhje nuk ruhen në shfletues (opsionalisht, shënoni „Ruaj ditarin dhe shenjat në këtë shfletues”).
6. Për kontekstin kritik, lexoni seksionin „Kërkimi shkencor” dhe shtojcat ndërkombëtare.

## Privatësia dhe rrjeti

- Ruajtja: si parazgjedhje aplikacioni nuk përdor `localStorage`, `sessionStorage`, IndexedDB ose cookie. Vetëm nëse shënoni vetë „Ruaj ditarin dhe shenjat në këtë shfletues”, shënimet dhe shenjat (të pashifruara) ruhen në `localStorage` (çelësat `radiestezie.*`); heqja e shenjës i fshin. Përndryshe, shënimet e ditarit dhe shenjat ekzistojnë vetëm sa është e hapur faqja; kur mbyllet, shfletuesi paralajmëron nëse ka shënime të paruajtura.
- Rrjeti: gjatë ngarkimit nuk bëhet asnjë kërkesë e jashtme (verifikuar në shfletues). Politika e sigurisë në faqe (`Content-Security-Policy`, skript i autorizuar me hash SHA-256, pa `'unsafe-inline'` për skriptet) bllokon çdo burim tjetër të jashtëm.
- Lidhja e vetme e jashtme është reportazhi i Digi24 i cituar në shtojcën për Rumaninë; hapet vetëm nëse e klikoni (në një skedë të re, me `noopener`).
- Lejet: vetëm sensori i lëvizjes (akselerometri), vetëm kur shtypni „Fillo testin”. Asgjë nuk dërgohet askund.
- Skedarët (ditari, burimet, përmbledhja) gjenerohen lokalisht në shfletues dhe shkarkohen në pajisjen tuaj.

## Kufizime dhe paralajmërime

- Radiestezia nuk ka vërtetim shkencor. Lëvizja e lavjerrësit ose e shkopinjve shpjegohet me efektin ideomotor; testet e kontrolluara nuk tregojnë rezultate mbi rastësinë.
- Mos e përdorni për diagnozë, zgjedhjen e një trajtimi ose të një doze, vlerësimin e shëndetit të një fëmije ose të sigurisë së ushqimit. Në raste urgjente telefononi 112.
- Mos e përdorni për vendime financiare, ligjore, pasurish të patundshme ose ndërtimi (shpim, gërmim, blerje ose rinovim banese). Para çdo gërmimi, kontrolloni zyrtarisht pozicionin e rrjeteve të shërbimeve publike.
- Shtojcat ndërkombëtare janë dokumentim nga burime publike në internet, pa kontaktuar organizatat e cituara (sipas seksionit të metodologjisë në aplikacion). Çmimet dhe emrat e kurseve ndryshojnë; kontrolloni burimet origjinale. Disa të dhëna historike (titujt e librave, viti i disa shoqatave) nuk janë verifikuar në mënyrë të pavarur.
- Testi me akselerometër varet nga pajisja dhe shfletuesi; në desktop zakonisht nuk funksionon.

## Ekzekutimi lokalisht / jashtë linje

Shkarkoni `index.html` dhe hapeni në një shfletues; nuk ka varësi të jashtme. Në GitHub Pages funksionon njësoj.

## Paneli i provave: burimet (2026-10-27)

Seksioni i kërkimit („Cercetarea științifică”) tani hapet me një përmbledhje **„Çfarë thonë provat (shkurtimisht)”** dhe një bllok **Burimet** (8 gjuhë): Enright, *Naturwissenschaften* 1995;82:360-369; Enright, *Skeptical Inquirer* 1999;23(1):39-46; Betz, kundërpërgjigjja „Follow-up: dowsing successful” me përgjigjen e Enright „The Whole Truth”, *Skeptical Inquirer* shk./tet. 1999:59-60; Betz, *J Sci Exploration* 1995;9(1)/9(2); Vogt & Hyman, *Water Witching U.S.A.*, 1979. Tani citohet edhe USGS Water Science School, „Water Dowsing” (usgs.gov/water-science-school/science/water-dowsing); një meta-analizë/rishikim sistematik vazhdon të shënohet si „burim për t'u plotësuar” (nuk u gjet asnjë).

### Kontrolli i burimeve (2026-10-27, 2.0.2)

- **Konfirmuar**: Enright 1999, *Skeptical Inquirer* 23(1) (jan./shk.):39-46 dhe kundërpërgjigjja e Betz / përgjigjja e Enright (shk./tet. 1999:59-60), të dyja nga lista e referencave e shtypur në atë shkëmbim (cdn.centerforinquiry.org, p59.pdf). Në atë listë titulli i Enright shfaqet si „Testing dowsing”; nëntitulli „the failure of the Munich experiments” i përdorur më parë nuk u konfirmua dot, ndaj aplikacioni tani citon vetëm titullin e konfirmuar. Faqja e USGS: titulli dhe adresa u konfirmuan duke e hapur.
- **Jo e konfirmuar**: Betz 1995, *J Sci Exploration* 9(1)/9(2): numrat e faqeve nuk dukeshin në asnjë faqe që munda ta hap (një referencë e Wikipedia-s jep vetëm „9 (1995)”). Lënë siç është, për t'u rikonfirmuar.
- Nuk u gjet asnjë meta-analizë ose rishikim sistematik i radiestezisë. Asnjë pretendim terapeutik.

## Historiku / Regjistri i ndryshimeve

### 1.2.6 — 2026-10-23

- Zona prekjeje prej të paktën 44 px në pajisjet me prekje (`pointer:coarse`); desktopi pa ndryshim.

### 1.2.4 — 2026-10-22

fff-kit 1.1.4: zona prekjeje dhe madhësia minimale e tekstit; zonat e prekjes dhe madhësia e tekstit u korrigjuan.

### 1.2.3 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 me 600.000 iteracione, mbrojtje nga clickjacking

### 1.2.2 — 2026-10-22
- Një H1 për faqe (31 titujt e niveleve tani janë H2 me të njëjtin pamje); titulli i faqes nuk i ngjit më fjalët kur një titull përmban ndarje rreshti; service worker dhe manifest të vërtetë (funksionon jashtë linje, instalohet përmes https); confirm/prompt i shfletuesit u zëvendësuan me dialogë të vetë, të përkthyer në 8 gjuhë; viewport nuk e kufizon më zmadhimin; kuti zgjedhjeje të paktën 24 px dhe tekst të paktën 12 px në celular.

### 1.1.0 — 2026-10-14
- Kopje rezervë dhe etiketim i të dhënave (fff-kit).

### 1.0.0 — 12 tetor 2026
- Versioni dhe data e përditësimit të fundit shfaqen në aplikacion (seksioni „Metodologjia dhe kontrolli i fundit”).

### 11.10.2026 (përditësimi i tretë) — 11 tetor 2026
- Korrigjuar: në desktop, „Fillo testin” (me sensor) nuk bënte asgjë të dobishme; tani, nëse sensori mungon ose nuk dërgon të dhëna brenda 2 sekondave, kalon automatikisht te varianti me kursor/gisht, me një mesazh të qartë.
- Ditari dhe shenjat: ruajtje opsionale në shfletues (e çaktivizuar si parazgjedhje, me paralajmërim se ruajtja nuk është e shifruar).

### 11.10.2026 (përditësimi i dytë) — 11 tetor 2026
- Siguria: CSP me `script-src` në hash SHA-256, pa `'unsafe-inline'` për skriptet.
- Niveli 1: test alternativ ideomotor, me kursor ose gisht, për pajisje pa sensor lëvizjeje (në vend të mesazhit të thjeshtë se testi nuk funksionon në desktop).

### 11.10.2026 — 11 tetor 2026
- Qasshmëria: paralajmërimi në fund të faqes nuk është më pikëreferencë contentinfo e futur në main (bëhet shënim); kontrolli axe pa shkelje.

## Licenca

MIT — shih skedarin LICENSE.

## Autori

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Përmbledhje

Një kurs në rumanisht, në një skedar të vetëm dhe jashtë linje, mbi radiestezinë me 18 nivele, me fjalor termash, një pjesë kërkimi, nëntë shtojca ndërkombëtare dhe një ditar praktike të shkarkueshëm. Thotë qartë se radiestezia klasifikohet si pseudoshkencë dhe se testet e kontrolluara tregojnë rezultate në nivelin e rastësisë, dhe ndalon vendimet mjekësore, financiare ose ndërtimore të bazuara në të. Pa kërkesa të jashtme, pa cookie, pa ruajtje në shfletues; shënimet e ditarit ekzistojnë vetëm në faqen e hapur dhe mund të shkarkohen.
