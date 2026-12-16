# Radiestezia — tečaj od 18 razina

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · **Hrvatski** · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzija:** 2.1.3 · **Posljednje ažuriranje:** 22. 11. 2026.

**Status:** stabilno; opisno proučavanje (bez terapijskih tvrdnji) · **Izvan mreže:** potpuno (bez mrežnih zahtjeva)

Jezici sučelja: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Tečaj o radiestezijskom pronalaženju (radiestezija: njihalo, štapići, geobiologija) bez potrebe za mrežom, u jednoj HTML datoteci, predstavljen kao tradicija i vježba pažnje, a ne kao znanstveno potvrđena metoda.

**Aplikacija uživo:** https://chiuta.github.io/Radiestezie/

![Snimka zaslona](screenshot.en.png)

## Što je to

Tečaj na rumunjskom jeziku s 18 razina, uz rječnik pojmova, odjeljak o znanstvenim istraživanjima, metodologiju, dnevnik prakse i 9 dodataka s međunarodnim kontekstom (Rumunjska, Europa, Azija, Afrika, Australija i Oceanija, Južna Amerika, Srednja Amerika i Karibi, Sjeverna Amerika, ostale regije). Svaka razina ima teoriju, „Praktičnu primjenu” s kontrolnim popisom i samoprocjenu s otvorenim pitanjima.

Tekst od početka navodi da znanstvena zajednica radiestezijsko pronalaženje svrstava u pseudoznanost i da kontrolirani testovi nisu pokazali rezultate iznad slučajnih. Tečaj uči tehniku i rječnik tradicije, zajedno s njezinim granicama.

## Značajke

Provjereno u kodu i u pregledniku:
- Navigacija kroz 32 odjeljka (izbornik s lijeve strane, ☰ na mobitelu), pretraživanje u sadržaju (neovisno o dijakriticima), praćenje napretka, izravna poveznica na svaki odjeljak (`#l5`, `#jurnal` itd.) i podrška za gumb Natrag u pregledniku.
- Demonstracijski test ideomotoričkog učinka (razina 1; bez akcelerometra, na primjer na stolnom računalu, automatski prelazi na inačicu s pokazivačem): akcelerometar mobitela bilježi 8 sekundi mikropokreta ruke i crta grafikon. Ne otkriva „energije”.
- Inačica istog testa bez senzora (razina 1, „Bez senzora pokreta”): za stolna računala ili mobitele bez dostupnog akcelerometra, mjeri 8 sekundi nehotičnih pokreta pokazivača ili prsta u odnosu na početnu točku i iscrtava ih na grafikonu. Testirano u pregledniku sa simuliranim pokretima; ne otkriva „energije”.
- SVG dijagrami animirani na zahtjev, „lite” način rada (bez dijagrama), veće dodirne površine za potvrdne okvire.
- Kontrolni popisi s brojačem napretka (prema zadanim postavkama samo u otvorenoj stranici; po želji se mogu sačuvati u pregledniku, vidi dolje).
- Dnevnik prakse s jednom bilješkom po razini, koji se može preuzeti kao `.txt` ili `.md`; neobavezni okvir „Sačuvaj dnevnik i kvačice u ovom pregledniku” (zadano isključen) sprema ih u `localStorage`, nešifrirano, a uklanjanje oznake briše kopiju.
- „Kopiraj citat ovog odjeljka”, „Izdvoji navedene izvore” (preuzima `.txt`) i sažetak razine 14 (zdravstvena ograničenja) na jednom zaslonu, koji se može preuzeti.
- Ispis: ispisuje se odjeljak koji je prikazan.

## Upute za korištenje

1. Otvorite stranicu i pročitajte „Uvodnu napomenu” na prvoj stranici.
2. Odaberite razinu iz izbornika ili pritisnite „Započni razinu 01”. Na mobitelu se izbornik otvara s ☰, a zatvara tipkom Esc ili dodirom na pozadinu.
3. Na razini 1 možete napraviti 8-sekundni test svojim mobitelom (preglednik traži dopuštenje za senzor pokreta; na iOS-u se pojavljuje prozor za potvrdu).
4. Napravite vježbe iz „Praktične primjene” i označite ih.
5. Zapisujte bilješke u „Moj dnevnik prakse” i preuzmite ih prije zatvaranja stranice: prema zadanim postavkama ne spremaju se u pregledniku (po želji označite „Sačuvaj dnevnik i kvačice u ovom pregledniku”).
6. Za kritički kontekst pročitajte odjeljak „Znanstvena istraživanja” i međunarodne dodatke.

## Privatnost i mreža

- Pohrana: prema zadanim postavkama aplikacija ne koristi `localStorage`, `sessionStorage`, IndexedDB ni kolačiće. Tek ako sami označite „Sačuvaj dnevnik i kvačice u ovom pregledniku”, bilješke i kvačice (nešifrirano) spremaju se u `localStorage` (ključevi `radiestezie.*`); uklanjanje oznake briše ih. Inače bilješke dnevnika i kvačice postoje samo dok je stranica otvorena; pri zatvaranju preglednik upozorava ako ima nespremljenih bilješki.
- Mreža: pri učitavanju ne šalje se nijedan vanjski zahtjev (provjereno u pregledniku). Sigurnosna politika u stranici (`Content-Security-Policy`, skripta odobrena SHA-256 sažetkom, bez `'unsafe-inline'` za skripte) blokira svaki drugi vanjski resurs.
- Jedina vanjska poveznica je izvješće Digi24 navedeno u dodatku o Rumunjskoj; otvara se samo ako je kliknete (u novoj kartici, s `noopener`).
- Dopuštenja: samo senzor pokreta (akcelerometar), samo kada pritisnete „Započni test”. Ništa se nikamo ne šalje.
- Datoteke (dnevnik, izvori, sažetak) generiraju se lokalno u pregledniku i preuzimaju na vaš uređaj.

## Ograničenja i upozorenja

- Radiestezijsko pronalaženje nema znanstvenu potvrdu. Kretanje njihala ili štapića objašnjava se ideomotoričkim učinkom; kontrolirani testovi ne pokazuju rezultate iznad slučajnih.
- Nemojte ga koristiti za dijagnozu, odabir liječenja ili doze, procjenu zdravlja djeteta ili sigurnosti hrane. U hitnim slučajevima nazovite 112.
- Nemojte ga koristiti za financijske, pravne, nekretninske ili građevinske odluke (bušenje, kopanje, kupnja ili obnova doma). Prije svakog kopanja službeno provjerite položaj komunalnih instalacija.
- Međunarodni dodaci dokumentacija su iz javnih internetskih izvora, bez kontaktiranja navedenih organizacija (prema odjeljku o metodologiji u aplikaciji). Cijene i nazivi tečajeva mijenjaju se; provjerite izvorne izvore. Neki povijesni podaci (naslovi knjiga, godina osnivanja nekih udruga) nisu neovisno provjereni.
- Test s akcelerometrom ovisi o uređaju i pregledniku; na stolnom računalu obično ne radi.

## Pokretanje lokalno / izvan mreže

Preuzmite `index.html` i otvorite ga u pregledniku; nema vanjskih ovisnosti. Na GitHub Pagesu radi jednako.

## Panel dokaza: izvori (2026-10-27)

Odjeljak o istraživanju („Cercetarea științifică”) sada počinje sažetkom **„Što dokazi govore (ukratko)”** i blokom **Izvori** (8 jezika): Enright, *Naturwissenschaften* 1995;82:360-369; Enright, *Skeptical Inquirer* 1999;23(1):39-46; Betz, odgovor „Follow-up: dowsing successful” s Enrightovim odgovorom „The Whole Truth”, *Skeptical Inquirer* rujan/listopad 1999:59-60; Betz, *J Sci Exploration* 1995;9(1)/9(2); Vogt & Hyman, *Water Witching U.S.A.*, 1979. Sada se navodi i USGS Water Science School, „Water Dowsing” (usgs.gov/water-science-school/science/water-dowsing); metaanaliza/sustavni pregled i dalje je označen kao „izvor treba dopuniti” (nijedan nije pronađen).

### Provjera izvora (2026-10-27, 2.0.2)

- **Potvrđeno**: Enright 1999, *Skeptical Inquirer* 23(1) (sij./velj.):39-46 i Betzov odgovor / Enrightov odgovor (rujan/listopad 1999:59-60), oboje iz popisa literature otisnutog u toj razmjeni (cdn.centerforinquiry.org, p59.pdf). U tom popisu Enrightov naslov glasi „Testing dowsing”; podnaslov „the failure of the Munich experiments” korišten ranije nije se mogao potvrditi, pa aplikacija sada navodi samo potvrđeni naslov. Stranica USGS-a: naslov i adresa potvrđeni otvaranjem.
- **Nije potvrđeno**: Betz 1995, *J Sci Exploration* 9(1)/9(2): brojevi stranica nisu bili vidljivi ni na jednoj stranici koju sam mogao otvoriti (referenca na Wikipediji navodi samo „9 (1995)”). Ostavljeno kako jest, za ponovnu provjeru.
- Nije pronađena nijedna metaanaliza ni sustavni pregled radiestezijskog pronalaženja. Nema terapijskih tvrdnji.

## Povijest / Popis promjena

### 1.2.6 — 2026-10-23

- Dodirne površine od najmanje 44 px na dodirnim uređajima (`pointer:coarse`); stolno računalo nepromijenjeno.

### 1.2.4 — 2026-10-22

fff-kit 1.1.4: dodirne površine i najmanja veličina teksta; ispravljene dodirne površine i veličina teksta.

### 1.2.3 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 sa 600 000 iteracija, zaštita od clickjackinga

### 1.2.2 — 2026-10-22
- Jedan H1 po stranici (31 naslov razine sada su H2 istog izgleda); naslov stranice više ne lijepi riječi kada naslov sadrži prijelom retka; pravi service worker i manifest (radi izvan mreže, može se instalirati preko https-a); preglednikovi confirm/prompt zamijenjeni vlastitim dijalozima prevedenima na 8 jezika; viewport više ne ograničava zumiranje; potvrdni okviri od najmanje 24 px i tekst od najmanje 12 px na mobitelu.

### 1.1.0 — 2026-10-14
- Sigurnosna kopija i označavanje podataka (fff-kit).

### 1.0.0 — 12. listopada 2026.
- Verzija i datum posljednjeg ažuriranja prikazuju se u aplikaciji (odjeljak „Metodologija i posljednja provjera”).

### 11.10.2026 (treće ažuriranje) — 11. listopada 2026.
- Ispravljeno: na stolnom računalu „Započni test” (sa senzorom) nije radio ništa korisno; sada, ako senzor nedostaje ili ne šalje podatke u roku od 2 sekunde, automatski prelazi na inačicu s pokazivačem/prstom, uz jasnu poruku.
- Dnevnik i kvačice: neobavezna pohrana u pregledniku (zadano isključena, s upozorenjem da pohrana nije šifrirana).

### 11.10.2026 (drugo ažuriranje) — 11. listopada 2026.
- Sigurnost: CSP sa `script-src` na SHA-256 sažetku, bez `'unsafe-inline'` za skripte.
- Razina 1: alternativni ideomotorički test, s pokazivačem ili prstom, za uređaje bez senzora pokreta (umjesto jednostavne poruke da test ne radi na stolnom računalu).

### 11.10.2026 — 11. listopada 2026.
- Pristupačnost: upozorenje u podnožju više nije contentinfo orijentir ugniježđen u main (postaje napomena); provjera alatom axe bez povreda.

## Licenca

MIT — vidi datoteku LICENSE.

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Sažetak

Tečaj o radiestezijskom pronalaženju (radiestezija) na rumunjskom jeziku, u jednoj datoteci i bez potrebe za mrežom, u 18 razina, s rječnikom pojmova, odjeljkom o istraživanjima, devet međunarodnih dodataka i dnevnikom prakse koji se može preuzeti. Jasno navodi da se radiestezijsko pronalaženje svrstava u pseudoznanost i da kontrolirani testovi pokazuju rezultate na razini slučajnosti te zabranjuje medicinske, financijske ili građevinske odluke na temelju njega. Bez vanjskih zahtjeva, bez kolačića, bez pohrane u pregledniku; bilješke dnevnika postoje samo u otvorenoj stranici i mogu se preuzeti.
