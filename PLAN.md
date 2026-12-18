# Sudio v2 — plan wdrożenia

Ustalenia projektowe, model treści i parametry układu są w [spec.md](spec.md). Docelowy serwis to jedna strona z kotwicami. Dodatkowa strona `/sample/` odwzorowuje planszę komponentów z Figmy i jest dostępna wyłącznie podczas prac.

| Etap | Co wdrażamy | Jak odbieramy |
| --- | --- | --- |
| 0. Konfiguracja motywu — ukończony | Domykamy integrację PHP i Vite dla `script.ts`, TypeScript, Prettier, lint i build produkcyjny. | Skrypt TS działa w dev i z manifestu po buildzie. Kontrolny błąd typu zatrzymuje `npm run build` na `tsc --noEmit`. Po jego usunięciu build przechodzi. Powtórne formatowanie daje ten sam wynik. |
| 1. Komponenty Twig — ukończony | Budujemy mobile first sześć grup komponentów z Figmy. Warianty rozmiarów i stanów definiujemy w Tailwindzie. Na `/sample/` składamy z nich statyczną kopię planszy. | Układ, podpisy, kolejność i warianty odpowiadają planszy. Sprawdzamy SM i MD, cztery rozmiary logo, hover, aktywację i fokus klawiatury. Przykłady korzystają z danych w kodzie. Katalog działa w local/development, a staging/production zwraca HTTP 404. |
| 2. WordPress i ACF — ukończony | Pięć sekcji z kotwicami i panel dla jednego administratora. General Settings zawiera dane publiczne i osobne pole odbiorcy formularza. | Każda sekcja występuje raz. Home jest pierwsze. Po przestawieniu FAQ przed Ofertę kolejność linków w menu pozostaje taka, jak ustawił ją administrator. Po zmianie tytułu i kolejności innej sekcji jej dotychczasowa kotwica i link w menu nadal prowadzą do właściwej treści. |
| 3. Ekrany i treść — wdrożony | Składamy pięć sekcji z ACF, dodajemy obrazy, pola SEO i wygląd formularza w HTML i CSS. | Sprawdzamy jeden statyczny nagłówek w Home, wspólne H1, licznik projektów z ACF, import mediów i nieaktywny przycisk wysyłki. Po ponownej inicjalizacji sprawdzamy edytowany tekst, wyczyszczone pole i usunięty wiersz FAQ. Porównujemy z Figmą telefon przy 402, tablet przy 744 i desktop przy 1440. Testujemy przejścia 743/744 i 1079/1080 oraz skalowanie desktopu od 1080. Przy 1920, 2560 i 3840 mierzymy osobno padding i skalę tła oraz treści. Porównujemy też szerokości po obu stronach progów 1919/1920, 2559/2560 i 3839/3840. Skok wynikający z paddingu jest zaakceptowany. Poniżej 1440 sprawdzamy zawijanie, brak poziomego przewijania strony i dostępność kontrolek z klawiatury. |
| 4. Ruch — wdrożony lokalnie | [Kroki 4.0–4.10](#etap-4-ruch) obejmują wejście, nawigację, paralaksę i testy. | Porównujemy czas, końcową pozycję logo, moment odsłonięcia Home i przenikanie teł z demem. Po zmianie kolejności ponownie sprawdzamy przejścia. Na `/#kontakt` z loaderem potwierdzamy odsłonięcie samym shaderem, bez pokazania Home i bez animacji treści Kontaktu. Bez loadera Kontakt jest widoczny od razu. Przy ograniczonym ruchu sprawdzamy wejścia na `/` i `/#kontakt` bez fali i paralaksy. |
| 5. Slider Realizacji — wdrożony lokalnie | [Pionowy slider Embla z paralaksą](spec.md#slider-realizacji), teksty animowane przez GSAP i projekty edytowalne w ACF. | Sprawdzamy strzałki, wskaźniki, przeciąganie, klawiaturę, pętlę w obu kierunkach, układ z jednym projektem i brak przechwytywania kółka. Na urządzeniach sprawdzamy gesty dotykowe. |

Obsługa formularza czeka na osobne ustalenie terminu. Wtedy sprawdzimy walidację, wysyłkę do Form Recipient przy odmiennym Public Email, komunikat sukcesu z ACF, oba warianty błędu, zachowanie danych i ponowienie wysyłki.

W etapie 3 sprawdzamy edycję tytułu SEO i opisu w WordPressie oraz wynikowy HTML strony głównej według [podstaw SEO](spec.md#podstawy-seo). Po dodaniu animacji w etapie 4 sprawdzamy treść i kotwice z wyłączonym JavaScriptem. Przy publikacji weryfikujemy indeksowalność, adres kanoniczny i mapę XML.

Wszystkie pięć ekranów jest gotowych w Figmie dla telefonu, tabletu i desktopu. Wdrażamy je mobile first według [ramek i progów ze specyfikacji](spec.md#ramki-do-porównań).

## Etap 4. Ruch

| Krok | Zakres i kryterium odbioru |
| --- | --- |
| 4.0 | Komponent `PageMotion` ładuje GSAP, ScrollTrigger, SplitText, CustomEase i Lenis na stronie z sekcjami. Katalog komponentów i statyczne Intro działają niezależnie. |
| 4.1 | Dwa paski logo SVG wypełniają się wraz z gotowością zasobów pierwszego widocznego ekranu. Porównujemy odświeżenie lokalne, pierwszy odczyt na produkcji, ponowne pobranie z serwera i powrót z pamięci podręcznej. |
| 4.2 | Logo ze środka ekranu trafia w rzeczywistą pozycję znaku w nagłówku. Linki na desktopie wchodzą kolejno. |
| 4.3 | Eliptyczna fala WebGL odsłania stronę od dolnej krawędzi. Przy braku lub utracie kontekstu działa gradient CSS. Po przejściu sprawdzamy usunięcie płótna. |
| 4.4 | W Home odsłaniamy słowa H1, ilustrację, opis, CTA i karty usług. Po animacji H1 wraca do zwykłego tekstu. Sprawdzamy osobno wejście przez kotwicę innej sekcji. |
| 4.5 | Płynne przewijanie kółkiem, natywny dotyk i klawiatura. CTA przewija do sekcji. Menu używa fali. Sprawdzamy fokus, adres, Wstecz i Dalej. |
| 4.6 | W obu kierunkach sprawdzamy paralaksę tła na wejściu i wyjściu. Warstwy jednego ekranu pojawiają się przy około 10% krycia poprzedniego tła. Wspólne łuki i poświaty pozostają widoczne na styku sekcji. Na telefonie, tablecie i desktopie sprawdzamy brak odcięcia, powtórzenia i poziomego przewijania. Ilustracje, karty i tekst zachowują stałe położenie względem sekcji. |
| 4.7 | Przejścia działają dla wszystkich sąsiadujących sekcji w kolejności z ACF. Sprawdzamy też zmianę wysokości FAQ, zmianę rozmiaru okna i przestawienie sekcji przy niezmienionym menu. |
| 4.8 | Jeden nagłówek opuszcza widok z Home, wraca przy następnym ekranie i wskazuje bieżącą sekcję. Sprawdzamy powrót do Home oraz fokus klawiatury. |
| 4.9 | Na urządzeniach z precyzyjnym wskaźnikiem sprawdzamy refleks na CTA i linkach menu oraz delikatne uniesienie kart. Podgląd projektu zachowuje skalę po najechaniu i podczas zmiany slajdów. |
| 4.10 | Sprawdzamy build, Chrome i Safari, układy od telefonu do 4K, wejście bez JS, ograniczony ruch, przerwanie wejścia oraz tryb bez WebGL. Przed publikacją powtarzamy kontrolę pamięci podręcznej z docelowymi nagłówkami HTTP i testy dotykowe na urządzeniach. |
