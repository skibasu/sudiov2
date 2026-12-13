# Sudio v2

Pracujemy w motywie WordPress `flynt`. Zakres ekranów, źródła i kolejność prac opisuje [spec.md](spec.md).

## Komponenty i treść

- Kod, komentarze i cały interfejs administracyjny WP i ACF pisz po angielsku. Treść strony i dokumentację projektu pisz po polsku zgodnie z [zasadami językowymi](spec.md#język-kodu-panelu-i-treści).
- Sekcje twórz w `Components/ComponentName/`. Dane i definicje pól należą do PHP, znaczniki do `index.twig`. Komponenty edytowalne na stronie rejestruj w `inc/fieldGroups/pageComponents.php`.
- Formularz edycji przygotuj dla jednego administratora. Tytuł, podtytuł, etykietę i cel CTA, media oraz listy opisuj osobnymi polami ACF. WYSIWYG stosuj do treści wymagających swobodnego formatowania.
- Katalog `/sample/` składaj ze wspólnych szablonów Twig i statycznych danych w kodzie. Udostępniaj go w środowiskach określonych w `spec.md`.
- Korzystaj z istniejącego menu WordPress i pętli `pageComponents`. Escapuj wartości dla kontekstu HTML, adresu lub atrybutu. Treść WYSIWYG filtruj przez `wp_kses_post`.
- Interakcje zamykaj w obrębie instancji komponentu. Nowe interakcje zapisuj w `script.ts`. Funkcja sprzątająca zwracana przez moduł powinna usuwać nasłuchy i zwalniać instancje animacji. Obsłuż klawiaturę i preferencję ograniczonego ruchu.

## Tailwind CSS 4 i Sass

- Główny kontener ma zawsze `width: 100%`. Używaj `sudio-section` na zewnętrznym elemencie sekcji treści. Nagłówek i stopka mogą użyć `sudio-container`, który zapewnia te same boczne odstępy. Nakładaj padding tylko raz. Limit szerokości kolumny tekstu umieszczaj wewnątrz sekcji.
- Do centrowania treści i rezerwowania miejsca w układzie używaj CSS Grid, Flexbox i odstępów z motywu. Nie wstawiaj pustych elementów ani nie ustawiaj ich wysokości skryptem w celu pozycjonowania treści.
- Padding zapisuj w `rem`. Używaj projektowych breakpointów `xs`, `sm`, `md`, `lg`, `xl`, `2xl`, `3xl` i `4xl` zgodnie z tabelą w [spec.md](spec.md#kontener-i-breakpointy).
- Pracuj mobile first. Baza to telefon, `md:` od `46.5rem` to tablet, `lg:` od `67.5rem` to desktop skalowany względem `90rem`. Wszystkie trzy zestawy ramek są w [spec.md](spec.md#ramki-do-porównań).
- Mapuj warianty `size` z Figmy na kompletne klasy Tailwinda. Używaj wariantów `hover:`, `focus-visible:`, `active:` i `aria-*` dla stanów. Pozwól ustawić stały wariant w przykładach na `/sample/`.
- Używaj klas Tailwinda bezpośrednio w Twig. Pisz pełne nazwy klas, również przy mapowaniu wariantów ACF.
- Kolory, kroje, style tekstowe i promienie Sudio pochodzą z `@theme` w `assets/sudio-theme.css`. Ten plik obsługuje frontend i edytor. Używaj nazw semantycznych, np. `text-sudio-lead`, `bg-sudio-hover` i `rounded-sudio-15`.
- Arkusz `assets/sudio.css` definiuje kolejność warstw. Przeznacz `@layer base` na podstawy dokumentu, `@layer components` na wspólne wzorce, a `@utility` na nazwane narzędzia takie jak `sudio-container`. Do składania istniejących klas stosuj `@apply`. Prosty układ zapisuj bezpośrednio w szablonie.
- Wymiary, odstępy, obramowania i progi definiuj w `rem`, proporcje w `%`. Dotyczy to również wartości arbitralnych Tailwinda. Dobieraj utility po generowanym CSS, np. `border-[0.0625rem]` dla cienkiej linii. Atrybuty proporcji obrazu i współrzędne SVG zachowują oryginalną geometrię zasobu.
- Sass kompiluje Vite. Przykładem czynnego wejścia jest `assets/print.scss`. Używaj SCSS do reguł wymagających osobnego arkusza, a do kolorów i typografii odwołuj się przez zmienne Sudio. Dyrektywy Tailwinda umieszczaj w zwykłym CSS przetwarzanym przez `@tailwindcss/vite`.

## Uruchamianie i odbiór

W katalogu motywu uruchom `composer install` i `npm ci`. Lokalny WordPress wymaga aktywnego ACF Pro i motywu Sudio. `npm start` uruchamia Vite obok WordPressa, a podgląd strony otwiera się pod adresem [sudiov2.local](http://sudiov2.local).

Uruchamiaj `npm run build` przed zakończeniem zmian. Build uruchamia kolejno kontrolę typów, kontrolę formatowania, lint skryptów, stylów i PHP oraz Vite. Do pracy używaj również `npm run typecheck`, `npm run format` i `npm run format:check`. Punktem wejścia frontendu jest `assets/main.ts`. Przy zmianach konfiguracji sprawdź klucze w `dist/.vite/manifest.json` względem `inc/assets.php` i `inc/editorStyles.php`. Zmiany wizualne porównuj z właściwą ramką Figmy.
