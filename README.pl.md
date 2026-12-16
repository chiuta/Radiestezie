# Radiestezia — kurs na 18 poziomach

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · **Polski** · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Wersja:** 2.1.3 · **Ostatnia aktualizacja:** 22.11.2026

**Status:** stabilny; studium opisowe (bez twierdzeń terapeutycznych) · **Offline:** pełny (bez żądań sieciowych)

Języki interfejsu: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Kurs offline o różdżkarstwie (radiestezja: wahadło, różdżki, geobiologia) w jednym pliku HTML, przedstawiony jako tradycja i ćwiczenie uwagi, a nie jako metoda zweryfikowana naukowo.

**Aplikacja online:** https://chiuta.github.io/Radiestezie/

![Zrzut ekranu](screenshot.en.png)

## Czym jest

Kurs w języku rumuńskim, na 18 poziomach, ze słowniczkiem, częścią o badaniach naukowych, metodologią, dziennikiem praktyki i 9 załącznikami z kontekstem międzynarodowym (Rumunia, Europa, Azja, Afryka, Australia i Oceania, Ameryka Południowa, Ameryka Środkowa i Karaiby, Ameryka Północna, inne regiony). Każdy poziom zawiera teorię, „Zastosowanie praktyczne” z listą kontrolną oraz samoocenę z pytaniami otwartymi.

Tekst od początku stwierdza, że społeczność naukowa klasyfikuje różdżkarstwo jako pseudonaukę i że testy kontrolowane nie wykazały wyników ponad przypadek. Kurs uczy techniki i słownictwa tradycji wraz z jej ograniczeniami.

## Funkcje

Zweryfikowano w kodzie i w przeglądarce:
- Nawigacja po 32 sekcjach (menu po lewej, ☰ na telefonie), wyszukiwanie w spisie treści (niewrażliwe na znaki diakrytyczne), śledzenie postępu, bezpośredni link do każdej sekcji (`#l5`, `#jurnal` itd.) oraz obsługa przycisku Wstecz przeglądarki.
- Test demonstracyjny efektu ideomotorycznego (poziom 1; bez akcelerometru, na przykład na komputerze stacjonarnym, automatycznie przełącza się na wariant z kursorem): akcelerometr telefonu rejestruje przez 8 sekund mikroruchy ręki i rysuje wykres. Nie wykrywa „energii”.
- Wariant tego samego testu bez czujnika (poziom 1, „Bez czujnika ruchu”): dla komputerów stacjonarnych lub telefonów bez dostępnego akcelerometru mierzy przez 8 sekund mimowolne ruchy kursora lub palca względem punktu początkowego i nanosi je na wykres. Przetestowano w przeglądarce z symulowanymi ruchami; nie wykrywa „energii”.
- Diagramy SVG animowane na żądanie, tryb „lite” (bez diagramów), większe obszary dotykowe dla pól wyboru.
- Listy kontrolne z licznikiem postępu (domyślnie tylko na otwartej stronie; opcjonalnie można je zachować w przeglądarce, patrz niżej).
- Dziennik praktyki z jedną notatką na poziom, do pobrania jako `.txt` lub `.md`; opcjonalne pole „Zachowaj dziennik i zaznaczenia w tej przeglądarce” (domyślnie wyłączone) zapisuje je w `localStorage`, bez szyfrowania, a odznaczenie usuwa kopię.
- „Skopiuj cytat tej sekcji”, „Wyodrębnij wymienione źródła” (pobiera plik `.txt`) oraz jednoekranowe podsumowanie poziomu 14 (ograniczenia zdrowotne), do pobrania.
- Drukowanie: drukowana jest wyświetlana sekcja.

## Instrukcja użytkownika

1. Otwórz stronę i przeczytaj „Notę wstępną” na pierwszej stronie.
2. Wybierz poziom z menu lub naciśnij „Rozpocznij poziom 01”. Na telefonie menu otwiera się przyciskiem ☰, a zamyka klawiszem Esc lub dotknięciem tła.
3. Na poziomie 1 możesz wykonać 8-sekundowy test telefonem (przeglądarka prosi o zgodę na czujnik ruchu; w iOS pojawia się okno potwierdzenia).
4. Wykonaj ćwiczenia w „Zastosowaniu praktycznym” i odhacz je.
5. Zapisuj notatki w „Moim dzienniku praktyki” i pobierz je przed zamknięciem strony: domyślnie nie są zapisywane w przeglądarce (opcjonalnie zaznacz „Zachowaj dziennik i zaznaczenia w tej przeglądarce”).
6. Aby poznać krytyczny kontekst, przeczytaj sekcję „Badania naukowe” i załączniki międzynarodowe.

## Prywatność i sieć

- Przechowywanie: domyślnie aplikacja nie używa `localStorage`, `sessionStorage`, IndexedDB ani plików cookie. Dopiero gdy sam zaznaczysz „Zachowaj dziennik i zaznaczenia w tej przeglądarce”, notatki i zaznaczenia (bez szyfrowania) są zapisywane w `localStorage` (klucze `radiestezie.*`); odznaczenie je usuwa. W przeciwnym razie notatki dziennika i zaznaczenia istnieją tylko, dopóki strona jest otwarta; przy zamknięciu przeglądarka ostrzega, jeśli są niezapisane notatki.
- Sieć: przy ładowaniu nie jest wysyłane żadne żądanie zewnętrzne (zweryfikowano w przeglądarce). Polityka bezpieczeństwa na stronie (`Content-Security-Policy`, skrypt autoryzowany skrótem SHA-256, bez `'unsafe-inline'` dla skryptów) blokuje każdy inny zasób zewnętrzny.
- Jedynym linkiem zewnętrznym jest reportaż Digi24 przywołany w załączniku o Rumunii; otwiera się tylko po kliknięciu (w nowej karcie, z `noopener`).
- Uprawnienia: tylko czujnik ruchu (akcelerometr), tylko po naciśnięciu „Rozpocznij test”. Nic nie jest nigdzie wysyłane.
- Pliki (dziennik, źródła, podsumowanie) są generowane lokalnie w przeglądarce i pobierane na Twoje urządzenie.

## Ograniczenia i ostrzeżenia

- Różdżkarstwo nie ma naukowego potwierdzenia. Ruch wahadła lub różdżek tłumaczy się efektem ideomotorycznym; testy kontrolowane nie wykazują wyników ponad przypadek.
- Nie używaj go do diagnozy, wyboru leczenia lub dawki, oceny zdrowia dziecka ani bezpieczeństwa żywności. W nagłych wypadkach dzwoń pod numer 112.
- Nie używaj go do decyzji finansowych, prawnych, dotyczących nieruchomości ani budowlanych (wiercenie, kopanie, zakup lub remont domu). Przed jakimkolwiek kopaniem oficjalnie sprawdź położenie sieci uzbrojenia terenu.
- Załączniki międzynarodowe stanowią dokumentację z publicznych źródeł internetowych, bez kontaktowania się z przywołanymi organizacjami (zgodnie z sekcją o metodologii w aplikacji). Ceny i nazwy kursów się zmieniają; sprawdź źródła oryginalne. Niektóre dane historyczne (tytuły książek, rok powstania niektórych stowarzyszeń) nie zostały niezależnie zweryfikowane.
- Test z akcelerometrem zależy od urządzenia i przeglądarki; na komputerze stacjonarnym zwykle nie działa.

## Uruchamianie lokalne / offline

Pobierz `index.html` i otwórz go w przeglądarce; nie ma zależności zewnętrznych. Na GitHub Pages działa identycznie.

## Panel dowodów: źródła (2026-10-27)

Sekcja badań („Cercetarea științifică”) zaczyna się teraz od podsumowania **„Co mówią dowody (w skrócie)”** i bloku **Źródła** (8 języków): Enright, *Naturwissenschaften* 1995;82:360-369; Enright, *Skeptical Inquirer* 1999;23(1):39-46; Betz, replika „Follow-up: dowsing successful” z odpowiedzią Enrighta „The Whole Truth”, *Skeptical Inquirer* wrz./paźdz. 1999:59-60; Betz, *J Sci Exploration* 1995;9(1)/9(2); Vogt & Hyman, *Water Witching U.S.A.*, 1979. Przywołano teraz również USGS Water Science School, „Water Dowsing” (usgs.gov/water-science-school/science/water-dowsing); metaanaliza/przegląd systematyczny jest nadal oznaczony jako „źródło do uzupełnienia” (nie znaleziono żadnego).

### Sprawdzenie źródeł (2026-10-27, 2.0.2)

- **Potwierdzone**: Enright 1999, *Skeptical Inquirer* 23(1) (sty./lut.):39-46 oraz replika Betza / odpowiedź Enrighta (wrz./paźdz. 1999:59-60), obie z wykazu literatury wydrukowanego w tej wymianie (cdn.centerforinquiry.org, p59.pdf). W tym wykazie tytuł Enrighta figuruje jako „Testing dowsing”; podtytułu „the failure of the Munich experiments”, używanego wcześniej, nie udało się potwierdzić, więc aplikacja przywołuje teraz tylko potwierdzony tytuł. Strona USGS: tytuł i adres potwierdzone po jej otwarciu.
- **Niepotwierdzone**: Betz 1995, *J Sci Exploration* 9(1)/9(2): numery stron nie były widoczne na żadnej stronie, którą mogłem otworzyć (odnośnik z Wikipedii podaje tylko „9 (1995)”). Pozostawiono bez zmian, do ponownego potwierdzenia.
- Nie znaleziono żadnej metaanalizy ani przeglądu systematycznego dotyczącego różdżkarstwa. Brak twierdzeń terapeutycznych.

## Historia / Dziennik zmian

### 1.2.6 — 2026-10-23

- Obszary dotykowe co najmniej 44 px na urządzeniach dotykowych (`pointer:coarse`); komputer stacjonarny bez zmian.

### 1.2.4 — 2026-10-22

fff-kit 1.1.4: obszary dotykowe i minimalny rozmiar tekstu; poprawiono obszary dotykowe i rozmiar tekstu.

### 1.2.3 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 z 600 000 iteracji, ochrona przed clickjackingiem

### 1.2.2 — 2026-10-22
- Jeden H1 na stronę (31 tytułów poziomów to teraz H2 o tym samym wyglądzie); tytuł strony nie skleja już słów, gdy nagłówek zawiera łamanie wiersza; prawdziwy service worker i manifest (działa offline, instalowalny przez https); okna confirm/prompt przeglądarki zastąpione własnymi oknami dialogowymi przetłumaczonymi na 8 języków; viewport nie ogranicza już powiększania; pola wyboru co najmniej 24 px i tekst co najmniej 12 px na telefonie.

### 1.1.0 — 2026-10-14
- Kopia zapasowa i oznaczanie danych (fff-kit).

### 1.0.0 — 12 października 2026
- Wersja i data ostatniej aktualizacji są wyświetlane w aplikacji (sekcja „Metodologia i ostatnia weryfikacja”).

### 11.10.2026 (trzecia aktualizacja) — 11 października 2026
- Naprawiono: na komputerze stacjonarnym „Rozpocznij test” (z czujnikiem) nie robił nic użytecznego; teraz, jeśli czujnika brak lub nie przesyła danych w ciągu 2 sekund, automatycznie przełącza się na wariant z kursorem/palcem, z wyraźnym komunikatem.
- Dziennik i zaznaczenia: opcjonalne przechowywanie w przeglądarce (domyślnie wyłączone, z ostrzeżeniem, że przechowywanie nie jest szyfrowane).

### 11.10.2026 (druga aktualizacja) — 11 października 2026
- Bezpieczeństwo: CSP z `script-src` na skrócie SHA-256, bez `'unsafe-inline'` dla skryptów.
- Poziom 1: alternatywny test ideomotoryczny, z kursorem lub palcem, dla urządzeń bez czujnika ruchu (zamiast zwykłego komunikatu, że test nie działa na komputerze stacjonarnym).

### 11.10.2026 — 11 października 2026
- Dostępność: ostrzeżenie w stopce nie jest już punktem orientacyjnym contentinfo zagnieżdżonym w main (staje się notatką); kontrola axe bez naruszeń.

## Licencja

MIT — zob. plik LICENSE.

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Podsumowanie

Jednoplikowy kurs offline o różdżkarstwie (radiestezji) w języku rumuńskim, na 18 poziomach, ze słowniczkiem, częścią badawczą, dziewięcioma załącznikami międzynarodowymi i dziennikiem praktyki do pobrania. Wyraźnie stwierdza, że różdżkarstwo jest klasyfikowane jako pseudonauka, a testy kontrolowane pokazują wyniki na poziomie przypadku, i zabrania opartych na nim decyzji medycznych, finansowych lub budowlanych. Brak żądań zewnętrznych, brak plików cookie, brak przechowywania w przeglądarce; notatki dziennika istnieją tylko na otwartej stronie i można je pobrać.
