# Radiestézia — kurz s 18 úrovňami

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · **Slovenčina** · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzia:** 2.1.3 · **Posledná aktualizácia:** 2026-11-22

**Stav:** stabilná; opisné štúdium (bez terapeutických tvrdení) · **Offline:** úplne (bez sieťových požiadaviek)

Jazyky rozhrania: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Offline kurz o rádiestézii (kyvadlo, prúty, geobiológia) v jedinom súbore HTML, prezentovaný ako tradícia a cvičenie pozornosti, nie ako vedecky overená metóda.

**Aplikácia online:** https://chiuta.github.io/Radiestezie/

![Snímka obrazovky](screenshot.en.png)

## Čo to je

Kurz v rumunčine s 18 úrovňami, k tomu slovník pojmov, časť o vedeckom výskume, metodika, denník praxe a 9 príloh o medzinárodnom kontexte (Rumunsko, Európa, Ázia, Afrika, Austrália a Oceánia, Južná Amerika, Stredná Amerika a Karibik, Severná Amerika, ostatné regióny). Každá úroveň obsahuje teóriu, „Praktické uplatnenie“ s kontrolným zoznamom a sebahodnotenie s otvorenými otázkami.

Text od začiatku uvádza, že vedecká komunita klasifikuje rádiestéziu ako pseudovedu a že kontrolované testy nepreukázali výsledky nad úrovňou náhody. Kurz učí techniku a slovník tejto tradície spolu s jej hranicami.

## Funkcie

Overené v kóde a v prehliadači:
- Navigácia v 32 častiach (ľavé menu, ☰ na mobile), vyhľadávanie v obsahu (bez ohľadu na diakritiku), sledovanie postupu, priamy odkaz na každú časť (`#l5`, `#jurnal` atď.) a podpora tlačidla Späť v prehliadači.
- Demonštračný test ideomotorického efektu (Úroveň 1; bez akcelerometra, napríklad na stolnom počítači, sa automaticky prepne na variant s kurzorom): akcelerometer telefónu zaznamenáva 8 sekúnd mikropohybov ruky a vykreslí graf. Nezisťuje „energie“.
- Variant toho istého testu bez senzora (Úroveň 1, „Bez snímača pohybu“): pre stolné počítače alebo telefóny bez dostupného akcelerometra meria 8 sekúnd mimovoľných pohybov kurzora alebo prsta vzhľadom na východiskový bod a zobrazí ich v grafe. Testované v prehliadači so simulovanými pohybmi; nezisťuje „energie“.
- SVG diagramy animované na požiadanie, „odľahčený“ režim (bez diagramov), väčšie dotykové plochy pre zaškrtávacie polia.
- Kontrolné zoznamy s počítadlom postupu (predvolene iba na otvorenej stránke; voliteľne ich možno uchovať v prehliadači, pozri nižšie).
- Denník praxe s jednou poznámkou na úroveň, ktorý možno stiahnuť ako `.txt` alebo `.md`; voliteľné políčko „Uchovať denník a značky v tomto prehliadači“ (predvolene vypnuté) ich ukladá do `localStorage` nešifrovane a zrušenie zaškrtnutia kópiu odstráni.
- „Kopírovať citáciu tejto časti“, „Extrahovať spomenuté zdroje“ (stiahne `.txt`) a jednoobrazovkový súhrn Úrovne 14 (zdravotné hranice), ktorý možno stiahnuť.
- Tlač: vytlačí sa zobrazená časť.

## Používateľská príručka

1. Otvorte stránku a prečítajte si „Úvodnú poznámku“ na prvej strane.
2. Vyberte úroveň z menu alebo stlačte „Začať Úroveň 01“. Na mobile sa menu otvorí tlačidlom ☰ a zatvorí klávesom Esc alebo ťuknutím na pozadie.
3. Na Úrovni 1 môžete urobiť 8-sekundový test pomocou telefónu (prehliadač požiada o povolenie pre snímač pohybu; na iOS sa zobrazí potvrdzovacie okno).
4. Urobte cvičenia v časti „Praktické uplatnenie“ a označte ich.
5. Píšte poznámky do „Môj denník praxe“ a stiahnite ich pred zatvorením stránky: predvolene sa v prehliadači neukladajú (voliteľne zaškrtnite „Uchovať denník a značky v tomto prehliadači“).
6. Pre kritický kontext si prečítajte časť „Vedecký výskum“ a medzinárodné prílohy.

## Súkromie a sieť

- Úložisko: predvolene aplikácia nepoužíva `localStorage`, `sessionStorage`, IndexedDB ani cookies. Iba ak sami zaškrtnete „Uchovať denník a značky v tomto prehliadači“, poznámky a značky sa (nešifrovane) uložia do `localStorage` (kľúče `radiestezie.*`); zrušenie zaškrtnutia ich odstráni. Inak poznámky denníka a značky existujú len počas otvorenej stránky; pri zatváraní prehliadač upozorní, ak sú neuložené poznámky.
- Sieť: pri načítaní sa nevykoná žiadna externá požiadavka (overené v prehliadači). Bezpečnostná politika na stránke (`Content-Security-Policy`, skript povolený pomocou hashu SHA-256, bez `'unsafe-inline'` pre skripty) blokuje každý iný externý zdroj.
- Jediný externý odkaz je reportáž Digi24 citovaná v prílohe o Rumunsku; otvorí sa iba po kliknutí (v novej karte, s `noopener`).
- Oprávnenia: iba snímač pohybu (akcelerometer), iba keď stlačíte „Začať test“. Nič sa nikam neodosiela.
- Súbory (denník, zdroje, súhrn) sa vytvárajú lokálne v prehliadači a sťahujú sa do vášho zariadenia.

## Hranice a upozornenia

- Rádiestézia nemá vedecké potvrdenie. Pohyb kyvadla alebo prútov vysvetľuje ideomotorický efekt; kontrolované testy nepreukazujú výsledky nad úrovňou náhody.
- Nepoužívajte ju na diagnostiku, výber liečby alebo dávky, posudzovanie zdravia dieťaťa ani bezpečnosti potravín. V naliehavých prípadoch volajte 112.
- Nepoužívajte ju na finančné, právne, realitné ani stavebné rozhodnutia (vŕtanie, kopanie, kúpa alebo rekonštrukcia domu). Pred akýmkoľvek kopaním úradne overte polohu inžinierskych sietí.
- Medzinárodné prílohy sú dokumentáciou z verejných online zdrojov bez kontaktovania citovaných organizácií (podľa časti o metodike v aplikácii). Ceny a názvy kurzov sa menia; overte si pôvodné zdroje. Niektoré historické údaje (názvy kníh, rok vzniku niektorých združení) neboli nezávisle overené.
- Test akcelerometrom závisí od zariadenia a prehliadača; na stolnom počítači zvyčajne nefunguje.

## Lokálne spustenie / offline

Stiahnite `index.html` a otvorte ho v prehliadači; nemá externé závislosti. Na GitHub Pages funguje rovnako.

## Panel dôkazov: zdroje (2026-10-27)

Časť o výskume („Cercetarea științifică“) sa teraz otvára súhrnom **„Čo hovoria dôkazy (stručne)“** a blokom **Zdroje** (8 jazykov): Enright, *Naturwissenschaften* 1995;82:360-369; Enright, *Skeptical Inquirer* 1999;23(1):39-46; Betz, replika „Follow-up: dowsing successful“ s odpoveďou Enrighta „The Whole Truth“, *Skeptical Inquirer* sept./okt. 1999:59-60; Betz, *J Sci Exploration* 1995;9(1)/9(2); Vogt & Hyman, *Water Witching U.S.A.*, 1979. USGS Water Science School, „Water Dowsing“ (usgs.gov/water-science-school/science/water-dowsing) sa teraz cituje; metaanalýza/systematický prehľad je stále označený ako „zdroj treba doplniť“ (žiadny sa nenašiel).

### Kontrola zdrojov (2026-10-27, 2.0.2)

- **Potvrdené**: Enright 1999, *Skeptical Inquirer* 23(1) (jan./feb.):39-46 a replika Betza / odpoveď Enrighta (sept./okt. 1999:59-60), obe zo zoznamu literatúry vytlačeného v tejto výmene (cdn.centerforinquiry.org, p59.pdf). V tomto zozname je názov Enrighta uvedený ako „Testing dowsing“; podnázov „the failure of the Munich experiments“ použitý predtým sa nepodarilo potvrdiť, preto aplikácia teraz cituje iba potvrdený názov. Stránka USGS: názov a adresa potvrdené otvorením.
- **Nepotvrdené**: Betz 1995, *J Sci Exploration* 9(1)/9(2): čísla strán neboli viditeľné na žiadnej stránke, ktorú som mohol otvoriť (odkaz vo Wikipédii uvádza iba „9 (1995)“). Ponechané tak, ako je, treba znova potvrdiť.
- Nenašla sa žiadna metaanalýza ani systematický prehľad o rádiestézii. Žiadne terapeutické tvrdenie.

## História / Zoznam zmien

### 1.2.6 — 2026-10-23

- Dotykové plochy aspoň 44 px na dotykových zariadeniach (`pointer:coarse`); stolná verzia sa nemení.

### 1.2.4 — 2026-10-22

fff-kit 1.1.4: dotykové plochy a minimálna veľkosť textu; dotykové plochy a veľkosť textu opravené.

### 1.2.3 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600 000 iterácií, ochrana proti clickjackingu

### 1.2.2 — 2026-10-22
- Jeden H1 na stránku (31 nadpisov úrovní je teraz H2 s rovnakým vzhľadom); názov stránky už nezlepuje slová, keď nadpis obsahuje zalomenie riadka; skutočný service worker a manifest (funguje offline, inštalovateľný cez https); potvrdzovacie a vstupné okná prehliadača (confirm/prompt) nahradené vlastnými dialógmi preloženými do 8 jazykov; viewport už neobmedzuje priblíženie; zaškrtávacie polia aspoň 24 px a text aspoň 12 px na mobile.

### 1.1.0 — 2026-10-14
- Zálohovanie a označovanie údajov (fff-kit).

### 1.0.0 — 12. októbra 2026
- Verzia a dátum poslednej aktualizácie sa zobrazujú v aplikácii (časť „Metodika a posledná kontrola“).

### 11.10.2026 (tretia aktualizácia) — 11. októbra 2026
- Opravené: na stolnom počítači „Začať test“ (so senzorom) nerobil nič užitočné; teraz, ak senzor chýba alebo do 2 sekúnd nepošle údaje, automaticky sa prepne na variant s kurzorom/prstom s jasnou správou.
- Denník a značky: voliteľné ukladanie v prehliadači (predvolene vypnuté, s upozornením, že úložisko nie je šifrované).

### 11.10.2026 (druhá aktualizácia) — 11. októbra 2026
- Bezpečnosť: CSP so `script-src` na základe hashu SHA-256, bez `'unsafe-inline'` pre skripty.
- Úroveň 1: alternatívny ideomotorický test s kurzorom alebo prstom pre zariadenia bez snímača pohybu (namiesto obyčajnej správy, že test na stolnom počítači nefunguje).

### 11.10.2026 — 11. októbra 2026
- Prístupnosť: upozornenie v päte už nie je orientačným bodom contentinfo vnoreným v main (stáva sa poznámkou); kontrola axe bez porušení.

## Licencia

MIT — pozri súbor LICENSE.

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Zhrnutie

Jednosúborový offline kurz v rumunčine o rádiestézii na 18 úrovniach, so slovníkom pojmov, časťou o výskume, deviatimi medzinárodnými prílohami a sťahovateľným denníkom praxe. Jasne uvádza, že rádiestézia je klasifikovaná ako pseudoveda a že kontrolované testy ukazujú výsledky na úrovni náhody, a zakazuje na jej základe robiť lekárske, finančné alebo stavebné rozhodnutia. Žiadne externé požiadavky, žiadne cookies, žiadne úložisko prehliadača; poznámky denníka existujú len na otvorenej stránke a možno ich stiahnuť.
