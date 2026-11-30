# Radiestezia — kurz o 18 úrovních

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · **Čeština** · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verze:** 2.1.3 · **Poslední aktualizace:** 22. 11. 2026

**Stav:** stabilní; popisné studium (bez terapeutických tvrzení) · **Offline:** úplně (bez síťových požadavků)

Jazyky rozhraní: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Offline kurz proutkaření (radiestezie: kyvadlo, proutky, geobiologie) v jednom souboru HTML, představený jako tradice a cvičení pozornosti, nikoli jako vědecky ověřená metoda.

**Živá aplikace:** https://chiuta.github.io/Radiestezie/

![Snímek obrazovky](screenshot.en.png)

## Co to je

Kurz v rumunštině o 18 úrovních, s glosářem, částí o vědeckém výzkumu, metodikou, deníkem praxe a 9 přílohami s mezinárodním kontextem (Rumunsko, Evropa, Asie, Afrika, Austrálie a Oceánie, Jižní Amerika, Střední Amerika a Karibik, Severní Amerika, ostatní regiony). Každá úroveň obsahuje teorii, „Praktické použití“ s kontrolním seznamem a sebehodnocení s otevřenými otázkami.

Text hned od začátku uvádí, že vědecká komunita řadí proutkaření mezi pseudovědy a že kontrolované testy neukázaly výsledky nad úrovní náhody. Kurz učí techniku a slovník tradice spolu s jejími hranicemi.

## Funkce

Ověřeno v kódu a v prohlížeči:
- Navigace mezi 32 oddíly (levé menu, ☰ na mobilu), vyhledávání v obsahu (bez ohledu na diakritiku), sledování postupu, přímý odkaz na každý oddíl (`#l5`, `#jurnal` atd.) a podpora tlačítka Zpět v prohlížeči.
- Demonstrační test ideomotorického efektu (úroveň 1; bez akcelerometru, například na stolním počítači, se automaticky přepne na variantu s kurzorem): akcelerometr telefonu zaznamenává 8 sekund mikropohybů ruky a vykreslí graf. Nedetekuje „energie“.
- Varianta téhož testu bez senzoru (úroveň 1, „Bez senzoru pohybu“): pro stolní počítače nebo telefony bez dostupného akcelerometru měří 8 sekund mimovolních pohybů kurzoru nebo prstu vzhledem k výchozímu bodu a vynáší je do grafu. Testováno v prohlížeči se simulovanými pohyby; nedetekuje „energie“.
- SVG diagramy animované na vyžádání, režim „lite“ (bez diagramů), větší dotykové plochy pro zaškrtávací políčka.
- Kontrolní seznamy s počítadlem postupu (ve výchozím nastavení jen v otevřené stránce; volitelně je lze uchovat v prohlížeči, viz níže).
- Deník praxe s jednou poznámkou na úroveň, ke stažení jako `.txt` nebo `.md`; volitelné pole „Uchovat deník a zaškrtnutí v tomto prohlížeči“ (ve výchozím stavu vypnuto) je uloží do `localStorage`, nešifrovaně, a po zrušení zaškrtnutí se kopie smaže.
- „Zkopírovat citaci tohoto oddílu“, „Vyextrahovat uvedené zdroje“ (stáhne `.txt`) a jednoobrazovkové shrnutí úrovně 14 (zdravotní limity) ke stažení.
- Tisk: vytiskne se oddíl, který je zobrazen.

## Návod k použití

1. Otevřete stránku a přečtěte si „Úvodní poznámku“ na první stránce.
2. Vyberte úroveň z menu nebo stiskněte „Začít úroveň 01“. Na mobilu se menu otevírá pomocí ☰ a zavírá klávesou Esc nebo klepnutím na pozadí.
3. V úrovni 1 můžete provést 8sekundový test telefonem (prohlížeč požádá o povolení pro senzor pohybu; v iOS se zobrazí potvrzovací okno).
4. Proveďte cvičení v „Praktickém použití“ a odškrtejte je.
5. Pište poznámky do „Mého deníku praxe“ a před zavřením stránky si je stáhněte: ve výchozím nastavení se v prohlížeči neukládají (volitelně zaškrtněte „Uchovat deník a zaškrtnutí v tomto prohlížeči“).
6. Pro kritický kontext si přečtěte oddíl „Vědecký výzkum“ a mezinárodní přílohy.

## Soukromí a síť

- Úložiště: ve výchozím nastavení aplikace nepoužívá `localStorage`, `sessionStorage`, IndexedDB ani cookies. Teprve když sami zaškrtnete „Uchovat deník a zaškrtnutí v tomto prohlížeči“, uloží se poznámky a zaškrtnutí (nešifrovaně) do `localStorage` (klíče `radiestezie.*`); zrušení zaškrtnutí je smaže. Jinak poznámky deníku a zaškrtnutí existují jen po dobu, kdy je stránka otevřená; při zavření prohlížeč upozorní, pokud jsou neuložené poznámky.
- Síť: při načtení se neprovádí žádný externí požadavek (ověřeno v prohlížeči). Bezpečnostní politika na stránce (`Content-Security-Policy`, skript povolený otiskem SHA-256, bez `'unsafe-inline'` pro skripty) blokuje jakýkoli jiný externí zdroj.
- Jediný externí odkaz je reportáž Digi24 citovaná v příloze o Rumunsku; otevře se, jen když na něj kliknete (v nové záložce, s `noopener`).
- Oprávnění: pouze senzor pohybu (akcelerometr), pouze když stisknete „Spustit test“. Nic se nikam neodesílá.
- Soubory (deník, zdroje, shrnutí) se vytvářejí lokálně v prohlížeči a stahují se do vašeho zařízení.

## Limity a upozornění

- Proutkaření nemá vědecké ověření. Pohyb kyvadla nebo proutků se vysvětluje ideomotorickým efektem; kontrolované testy neukazují výsledky nad úrovní náhody.
- Nepoužívejte je k diagnóze, volbě léčby nebo dávky, posouzení zdraví dítěte ani bezpečnosti potravin. V případě nouze volejte 112.
- Nepoužívejte je pro finanční, právní, realitní ani stavební rozhodnutí (vrtání, kopání, koupě či rekonstrukce domova). Před každým kopáním úředně ověřte polohu inženýrských sítí.
- Mezinárodní přílohy jsou dokumentací z veřejných online zdrojů, bez kontaktování citovaných organizací (podle oddílu o metodice v aplikaci). Ceny a názvy kurzů se mění; ověřte si původní zdroje. Některé historické údaje (názvy knih, rok vzniku některých sdružení) nebyly nezávisle ověřeny.
- Test s akcelerometrem závisí na zařízení a prohlížeči; na stolním počítači obvykle nefunguje.

## Spuštění lokálně / offline

Stáhněte `index.html` a otevřete jej v prohlížeči; nemá žádné externí závislosti. Na GitHub Pages funguje stejně.

## Panel důkazů: zdroje (2026-10-27)

Oddíl o výzkumu („Cercetarea științifică“) nyní začíná shrnutím **„Co říkají důkazy (stručně)“** a blokem **Zdroje** (8 jazyků): Enright, *Naturwissenschaften* 1995;82:360-369; Enright, *Skeptical Inquirer* 1999;23(1):39-46; Betz, replika „Follow-up: dowsing successful“ s Enrightovou odpovědí „The Whole Truth“, *Skeptical Inquirer* zář./říj. 1999:59-60; Betz, *J Sci Exploration* 1995;9(1)/9(2); Vogt & Hyman, *Water Witching U.S.A.*, 1979. Nyní je citován také USGS Water Science School, „Water Dowsing“ (usgs.gov/water-science-school/science/water-dowsing); metaanalýza/systematický přehled je stále označen jako „zdroj k doplnění“ (žádný nebyl nalezen).

### Kontrola zdrojů (2026-10-27, 2.0.2)

- **Potvrzeno**: Enright 1999, *Skeptical Inquirer* 23(1) (led./úno.):39-46 a Betzova replika / Enrightova odpověď (zář./říj. 1999:59-60), obojí ze seznamu literatury vytištěného v oné výměně názorů (cdn.centerforinquiry.org, p59.pdf). V tomto seznamu se Enrightův název uvádí jako „Testing dowsing“; podtitul „the failure of the Munich experiments“ použitý dříve se nepodařilo potvrdit, takže aplikace nyní cituje pouze potvrzený název. Stránka USGS: název a adresa potvrzeny jejím otevřením.
- **Nepotvrzeno**: Betz 1995, *J Sci Exploration* 9(1)/9(2): čísla stran nebyla viditelná na žádné stránce, kterou jsem mohl otevřít (odkaz na Wikipedii uvádí jen „9 (1995)“). Ponecháno tak, jak je, k opětovnému potvrzení.
- Nebyla nalezena žádná metaanalýza ani systematický přehled o proutkaření. Žádné terapeutické tvrzení.

## Historie / Seznam změn

### 1.2.6 — 2026-10-23

- Dotykové plochy alespoň 44 px na dotykových zařízeních (`pointer:coarse`); stolní počítač beze změny.

### 1.2.4 — 2026-10-22

fff-kit 1.1.4: dotykové plochy a minimální velikost textu; dotykové plochy a velikost textu opraveny.

### 1.2.3 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 se 600 000 iteracemi, ochrana proti clickjackingu

### 1.2.2 — 2026-10-22
- Jedno H1 na stránku (31 názvů úrovní je nyní H2 se stejným vzhledem); název stránky už nespojuje slova, když nadpis obsahuje zalomení řádku; skutečný service worker a manifest (funguje offline, instalovatelné přes https); potvrzovací okna a výzvy prohlížeče (confirm/prompt) nahrazeny vlastními dialogy přeloženými do 8 jazyků; viewport již neomezuje zoom; zaškrtávací políčka alespoň 24 px a text alespoň 12 px na mobilu.

### 1.1.0 — 2026-10-14
- Záloha a označování dat (fff-kit).

### 1.0.0 — 12. října 2026
- Verze a datum poslední aktualizace se zobrazují v aplikaci (oddíl „Metodika a poslední kontrola“).

### 11.10.2026 (třetí aktualizace) — 11. října 2026
- Opraveno: na stolním počítači „Spustit test“ (se senzorem) nedělalo nic užitečného; nyní, pokud senzor chybí nebo neodešle žádná data do 2 sekund, automaticky se přepne na variantu s kurzorem/prstem s jasnou zprávou.
- Deník a zaškrtnutí: volitelné ukládání v prohlížeči (ve výchozím stavu vypnuto, s upozorněním, že úložiště není šifrované).

### 11.10.2026 (druhá aktualizace) — 11. října 2026
- Zabezpečení: CSP se `script-src` na otisku SHA-256, bez `'unsafe-inline'` pro skripty.
- Úroveň 1: alternativní ideomotorický test s kurzorem nebo prstem pro zařízení bez senzoru pohybu (místo prosté zprávy, že test na stolním počítači nefunguje).

### 11.10.2026 — 11. října 2026
- Přístupnost: upozornění v patičce již není landmark contentinfo vnořený do main (stává se poznámkou); kontrola axe bez porušení.

## Licence

MIT — viz soubor LICENSE.

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Shrnutí

Jednosouborový offline kurz proutkaření (radiestezie) v rumunštině o 18 úrovních, s glosářem, částí o výzkumu, devíti mezinárodními přílohami a deníkem praxe ke stažení. Jasně uvádí, že proutkaření je řazeno mezi pseudovědy a že kontrolované testy ukazují výsledky na úrovni náhody, a zakazuje na něm založená lékařská, finanční nebo stavební rozhodnutí. Žádné externí požadavky, žádné cookies, žádné úložiště v prohlížeči; poznámky deníku existují jen v otevřené stránce a lze je stáhnout.
