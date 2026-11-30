# Radiestezio — kurso de 18 niveloj

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · **Esperanto** · [Latina](README.la.md)

**Versio:** 2.1.3 · **Lasta ĝisdatigo:** 2026-11-22

**Stato:** stabila; priskriba studo (sen terapiaj asertoj) · **Senrete:** plene (neniuj retaj petoj)

Interfacaj lingvoj: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Senreta kurso pri radiestezio (vergodivenado: pendolo, vergoj, geobiologio), en unu sola HTML-dosiero, prezentita kiel tradicio kaj atentoekzercado, ne kiel science validigita metodo.

**Retaplikaĵo:** https://chiuta.github.io/Radiestezie/

![Ekrankopio](screenshot.en.png)

## Kio ĝi estas

Kurso en la rumana, kun 18 niveloj, plus glosaro, sekcio pri scienca esplorado, metodiko, ekzercotaglibro kaj 9 aneksoj pri internacia kunteksto (Rumanio, Eŭropo, Azio, Afriko, Aŭstralio kaj Oceanio, Sudameriko, Mezameriko kaj Karibio, Nordameriko, aliaj regionoj). Ĉiu nivelo havas teorion, "Praktikan aplikon" kun kontrollisto kaj mem-takson kun malfermitaj demandoj.

La teksto deklaras jam de la komenco, ke la scienca komunumo klasas radiestezion kiel pseŭdosciencon kaj ke kontrolitaj testoj montris neniujn rezultojn super la hazardo. La kurso instruas la teknikon kaj la vortprovizon de la tradicio, kune kun ĝiaj limoj.

## Funkcioj

Kontrolite en la kodo kaj en la retumilo:
- Navigado tra 32 sekcioj (maldekstra menuo, ☰ en poŝtelefono), serĉo en la enhavtabelo (indiferenta al supersignoj), sekvado de progreso, rekta ligilo al ĉiu sekcio (`#l5`, `#jurnal`, ktp.) kaj subteno de la butono Reen de la retumilo.
- Demonstra testo de la ideomotora efiko (Nivelo 1; sen akcelometro, ekzemple sur labortablo, ĝi aŭtomate ŝanĝiĝas al la variaĵo per kursoro): la akcelometro de la telefono registras 8 sekundojn da mikromovoj de la mano kaj desegnas grafikaĵon. Ĝi ne detektas "energiojn".
- Variaĵo de la sama testo sen sensilo (Nivelo 1, "Sen movosensilo"): por labortabloj aŭ telefonoj sen alirebla akcelometro, ĝi mezuras 8 sekundojn da nevolaj movoj de la kursoro aŭ fingro rilate al la deirpunkto kaj prezentas ilin en la grafikaĵo. Testita en la retumilo per imitaj movoj; ĝi ne detektas "energiojn".
- SVG-diagramoj animeblaj laŭpete, "lite" reĝimo (sen diagramoj), pli grandaj tuŝceloj por la markobutonoj.
- Kontrollistoj kun progresa kalkulilo (implicite nur en la malfermita paĝo; laŭvole ili povas esti konservitaj en la retumilo, vidu sube).
- Ekzercotaglibro kun unu noto por nivelo, elŝutebla kiel `.txt` aŭ `.md`; la laŭvola skatolo "Konservi la taglibron kaj la markojn en ĉi tiu retumilo" (implicite malŝaltita) konservas ilin en `localStorage`, nekriptite, kaj malmarko forigas la kopion.
- "Kopii la citaĵon de ĉi tiu sekcio", "Eltiri la menciitajn fontojn" (elŝutas `.txt`) kaj unuekrana resumo de Nivelo 14 (sanlimoj), elŝutebla.
- Presado: la montrata sekcio estas presata.

## Uzogvidilo

1. Malfermu la paĝon kaj legu la "Enkondukan noton" en la unua paĝo.
2. Elektu nivelon el la menuo aŭ premu "Komenci Nivelon 01". En poŝtelefono, la menuo malfermiĝas per ☰ kaj fermiĝas per Esc aŭ per tuŝo de la fono.
3. Ĉe Nivelo 1 vi povas fari la 8-sekundan teston per via telefono (la retumilo petas permeson por la movosensilo; en iOS aperas konfirma fenestro).
4. Faru la ekzercojn en "Praktika apliko" kaj markadu ilin.
5. Skribu notojn en "Mia ekzercotaglibro" kaj elŝutu ilin antaŭ ol fermi la paĝon: implicite ili ne estas konservataj en la retumilo (laŭvole, markadu "Konservi la taglibron kaj la markojn en ĉi tiu retumilo").
6. Por kritika kunteksto, legu la sekcion "Scienca esplorado" kaj la internaciajn aneksojn.

## Privateco kaj reto

- Stokado: implicite la aplikaĵo ne uzas `localStorage`, `sessionStorage`, IndexedDB nek kuketojn. Nur se vi mem markas "Konservi la taglibron kaj la markojn en ĉi tiu retumilo", la notoj kaj markoj (nekriptitaj) estas konservataj en `localStorage` (ŝlosiloj `radiestezie.*`); malmarko forigas ilin. Alie, la taglibraj notoj kaj markoj ekzistas nur dum la paĝo estas malfermita; je fermo, la retumilo avertas, se ekzistas nekonservitaj notoj.
- Reto: dum la ŝargado, neniu ekstera peto estas farata (kontrolite en la retumilo). La sekureca politiko en la paĝo (`Content-Security-Policy`, skripto rajtigita per SHA-256-haketo, sen `'unsafe-inline'` por skriptoj) blokas ĉiun alian eksteran rimedon.
- La sola ekstera ligilo estas la raporto de Digi24 citita en la aneksaĵo pri Rumanio; ĝi malfermiĝas nur se vi klakas sur ĝi (en nova langeto, kun `noopener`).
- Permesoj: nur la movosensilo (akcelometro), nur kiam vi premas "Komenci la teston". Nenio estas sendata ien.
- La dosieroj (taglibro, fontoj, resumo) estas generataj loke en la retumilo kaj elŝutataj al via aparato.

## Limoj kaj avertoj

- Radiestezio ne havas sciencan validigon. La movo de la pendolo aŭ de la vergoj estas klarigata per la ideomotora efiko; kontrolitaj testoj montras neniujn rezultojn super la hazardo.
- Ne uzu ĝin por diagnozo, elekto de kuracado aŭ dozo, takso de la sano de infano aŭ sekureco de manĝaĵo. Okaze de urĝo, voku 112.
- Ne uzu ĝin por financaj, juraj, nemoveblaĵaj aŭ konstruaj decidoj (boro, fosado, aĉeto aŭ renovigo de hejmo). Antaŭ ĉiu fosado, oficiale kontrolu la pozicion de la servaj retoj.
- La internaciaj aneksoj estas dokumentaro el publikaj interretaj fontoj, sen kontakti la citatajn organizojn (laŭ la metodika sekcio en la aplikaĵo). Prezoj kaj kursnomoj ŝanĝiĝas; kontrolu la originalajn fontojn. Kelkaj historiaj datumoj (titoloj de libroj, jaro de kelkaj asocioj) ne estis sendepende kontrolitaj.
- La testo per akcelometro dependas de la aparato kaj la retumilo; sur labortablo ĝi kutime ne funkcias.

## Loka / senreta ruligo

Elŝutu `index.html` kaj malfermu ĝin en retumilo; ĝi havas neniujn eksterajn dependojn. En GitHub Pages ĝi funkcias identece.

## Panelo de pruvoj: fontoj (2026-10-27)

La esplorsekcio ("Cercetarea științifică") nun komenciĝas per resumo **"Kion diras la pruvoj (mallonge)"** kaj bloko **Fontoj** (8 lingvoj): Enright, *Naturwissenschaften* 1995;82:360-369; Enright, *Skeptical Inquirer* 1999;23(1):39-46; Betz, respondo "Follow-up: dowsing successful" kun la replikado de Enright "The Whole Truth", *Skeptical Inquirer* Sept./Oct. 1999:59-60; Betz, *J Sci Exploration* 1995;9(1)/9(2); Vogt & Hyman, *Water Witching U.S.A.*, 1979. USGS Water Science School, "Water Dowsing" (usgs.gov/water-science-school/science/water-dowsing) nun estas citata; metaanalizo/sistema revizio ankoraŭ estas markita "fonto kompletigenda" (neniu troviĝis).

### Kontrolo de fontoj (2026-10-27, 2.0.2)

- **Konfirmite**: Enright 1999, *Skeptical Inquirer* 23(1) (Jan./Feb.):39-46 kaj la respondo de Betz / replikado de Enright (Sept./Oct. 1999:59-60), ambaŭ el la referenca listo presita en tiu interŝanĝo (cdn.centerforinquiry.org, p59.pdf). En tiu listo la titolo de Enright aperas kiel "Testing dowsing"; la subtitolo "the failure of the Munich experiments" uzita pli frue ne povis esti konfirmita, tial la aplikaĵo nun citas nur la konfirmitan titolon. Paĝo de USGS: titolo kaj adreso konfirmitaj per malfermo.
- **Nekonfirmite**: Betz 1995, *J Sci Exploration* 9(1)/9(2): la paĝnumeroj ne videblis en iu ajn paĝo, kiun mi povis malfermi (referenco en Vikipedio donas nur "9 (1995)"). Lasita kiel estas, por rekonfirmo.
- Neniu metaanalizo aŭ sistema revizio pri vergodivenado troviĝis. Neniu terapia aserto.

## Historio / Ŝanĝolisto

### 1.2.6 — 2026-10-23

- Tuŝceloj de almenaŭ 44 px sur tuŝaj aparatoj (`pointer:coarse`); labortablo restas senŝanĝa.

### 1.2.4 — 2026-10-22

fff-kit 1.1.4: tuŝceloj kaj minimuma teksta grandeco; tuŝceloj kaj teksta grandeco korektitaj.

### 1.2.3 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 kun 600 000 iteracioj, protekto kontraŭ clickjacking

### 1.2.2 — 2026-10-22
- Unu H1 por paĝo (la 31 titoloj de niveloj nun estas H2 kun sama aspekto); la paĝa titolo ne plu algluas vortojn kiam titolo enhavas linirompon; vera service worker kaj manifesto (funkcias senrete, instalebla per https); retumilaj confirm/prompt anstataŭitaj per propraj dialogoj tradukitaj en la 8 lingvojn; la rigardkadro ne plu limigas zomadon; markobutonoj de almenaŭ 24 px kaj teksto de almenaŭ 12 px en poŝtelefono.

### 1.1.0 — 2026-10-14
- Savkopio kaj etikedado de datumoj (fff-kit).

### 1.0.0 — 12 oktobro 2026
- La versio kaj la dato de la lasta ĝisdatigo estas montrataj en la aplikaĵo (sekcio "Metodiko kaj lasta kontrolo").

### 11.10.2026 (tria ĝisdatigo) — 11 oktobro 2026
- Riparite: sur labortablo, "Komenci la teston" (kun sensilo) faris nenion utilan; nun, se la sensilo mankas aŭ sendas neniujn datumojn en 2 sekundoj, ĝi aŭtomate ŝanĝiĝas al la variaĵo per kursoro/fingro, kun klara mesaĝo.
- Taglibro kaj markoj: laŭvola stokado en la retumilo (implicite malŝaltita, kun averto, ke la stokado estas nekriptita).

### 11.10.2026 (dua ĝisdatigo) — 11 oktobro 2026
- Sekureco: CSP kun `script-src` sur SHA-256-haketo, sen `'unsafe-inline'` por skriptoj.
- Nivelo 1: alternativa ideomotora testo, per kursoro aŭ fingro, por aparatoj sen movosensilo (anstataŭ la simpla mesaĝo, ke la testo ne funkcias sur labortablo).

### 11.10.2026 — 11 oktobro 2026
- Alirebleco: la avertoteksto en la piedo ne plu estas contentinfo-orientilo ingita en main (ĝi fariĝas noto); kontrolo per axe sen malobservoj.

## Licenco

MIT — vidu la dosieron LICENSE.

## Aŭtoro

Alexio — Alexandru-Ionuț Chiuță, kontakto: alexio@trom.tf

## Resumo

Unudosiera, senreta kurso en la rumana pri radiestezio (vergodivenado) en 18 niveloj, kun glosaro, esplorsekcio, naŭ internaciaj aneksoj kaj elŝutebla ekzercotaglibro. Ĝi klare deklaras, ke radiestezio estas klasata kiel pseŭdoscienco kaj ke kontrolitaj testoj montras rezultojn je la nivelo de la hazardo, kaj ĝi malpermesas medicinajn, financajn aŭ konstruajn decidojn bazitajn sur ĝi. Neniuj eksteraj petoj, neniuj kuketoj, neniu stokado en la retumilo; la taglibraj notoj ekzistas nur en la malfermita paĝo kaj estas elŝuteblaj.
