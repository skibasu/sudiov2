# Sudio v2 — specyfikacja wdrożenia

Strona Sudio powstaje jako motyw WordPress oparty na Flynt 2.1.2, Timber, Twig i ACF Pro. Docelowa strona główna to jedna strona z pięcioma sekcjami dostępnymi przez kotwice. Podczas prac towarzyszy jej dodatkowa, statyczna strona komponentów pod adresem `/sample/`. Gotowe są wszystkie trzy wersje pięciu ekranów. Pracujemy **mobile first**. Układ telefonu stanowi bazę, od `md` stosujemy wersję tabletową, a od `lg` desktopową.

## Materiały

| Źródło | Zastosowanie |
| --- | --- |
| [Ekrany Sudio i tła](https://www.figma.com/design/YLUXeylmpL3tytdfjBl5E4/Untitled?node-id=0-1) | Aktualne źródło układu, ilustracji i teł dla mobile, tabletu i desktopu. |
| [Pierwotne ekrany i Intro](https://www.figma.com/design/76yfzuJ95GI4gCRMXwBPKX/screens?node-id=0-1) | Źródło loadera `1:693` i znaku Intro. Dla pozostałych ekranów obowiązują nowsze ramki. |
| [Design system](https://www.figma.com/design/76yfzuJ95GI4gCRMXwBPKX/screens?node-id=3-76) | Paleta, typografia, ikony oraz mapowanie zmiennych na Tailwind 4 w węźle `3:275`. |
| [Biblioteka komponentów](https://www.figma.com/design/76yfzuJ95GI4gCRMXwBPKX/screens?node-id=3-277) | Nawigacja, przyciski i slider, karty, formularze, FAQ oraz kroki oferty. |
| `sudio-demo.zip` | Referencja zachowania dwóch pierwszych ekranów, grafiki, lokalne fonty, przykłady GSAP i Lenis. |

Archiwum znajduje się w `~/Documents/Codex/2026-12-11/referenced-chatgpt-conversation-this-is-an/outputs/sudio-demo.zip`. Wersja edytowalna składa się z `index.html`, `css/styles.css` i `js/app.js`. Plik `demo-jeden-plik.html` służy do szybkiego porównania.

### Ramki do porównań

| Wersja i szerokość wzorcowa | Home | Realizacje | Kontakt | Oferta | FAQ |
| --- | --- | --- | --- | --- | --- |
| Telefon · 25.125rem (402) | `2:393` | `2:411` | `2:438` | `2:467` | `2:486` |
| Tablet · 46.5rem (744) | `2:720` | `2:742` | `2:770` | `2:801` | `2:822` |
| Desktop · 90rem (1440) | `0:409` | `0:359` | `0:335` | `0:313` | `0:427` |

Kolejność w tabeli odpowiada prezentacji projektu. Menu i kolejność sekcji w WordPressie pozostają niezależne. Dla każdej szerokości dobieramy odpowiednie tło wektorowe, zachowujemy położenie akcentów względem ilustracji i sprawdzamy przejścia między sąsiednimi sekcjami. Tło nie determinuje wysokości treści.

## Fundament dostępny w motywie

- 18 kolorów semantycznych, 14 stylów typograficznych, cztery promienie narożników i rodzina Rethink Sans w wagach 400–700. Odstępy między literami zostały przeliczone na `rem` względem wielkości danego stylu. Definicje zawiera `assets/sudio-theme.css`.
- Oryginalne logo oraz siedem ikon usług i kontaktu w `assets/images/`. Logo i ikony wstawiamy jako SVG inline. Kształty kart i ikony FAQ są w `assets/images/ui/`.
- Części wspólne to `NavigationMain` i `NavigationFooter`. `BlockWysiwyg` obsługuje edytowalny tekst. WordPress renderuje wpis, archiwum, wyniki wyszukiwania i błąd 404 przez szablony Twig.
- Główny arkusz Tailwinda i arkusz edytora współdzielą tokeny. Sass odpowiada m.in. za arkusz druku. Rozmiary interfejsu zapisujemy w `rem` i `%`.

## Kontener i breakpointy

Zewnętrzny kontener ma szerokość `100%` i `box-sizing: border-box`. Odstępy od krawędzi wyznacza padding podany w `rem`. Każda wartość w tabeli dotyczy jednej strony sekcji. Dolny próg zakresu wchodzi w jego skład, a górny rozpoczyna kolejny zakres.

| Breakpoint | Szerokość okna w rem | Typ | Padding góra i dół | Padding lewo i prawo |
| --- | --- | --- | --- | --- |
| `xs` | poniżej 20 | mobile | 1.25rem | 1.25rem |
| `sm` | od 20 do 46.5 | mobile | 1.25rem | 1.25rem |
| `md` | od 46.5 do 67.5 | tablet | 1.875rem | 2.5rem |
| `lg` | od 67.5 do 90 | desktop | 2.5rem | 2.5rem |
| `xl` | od 90 do 120 | desktop | 2.5rem | 2.5rem |
| `2xl` | od 120 do 160 | desktop | 2.5rem | 3.75rem |
| `3xl` | od 160 do 240 | desktop 2K | 2.5rem | 5.625rem |
| `4xl` | od 240 | desktop 4K | 2.5rem | 7.5rem |

Tablet zaczyna się przy 744. Boczne odstępy 2.5rem odpowiadają ramce iPada, pionowe zachowują 1.875rem. Progi 2K i 4K przyjęto odpowiednio jako 160rem i 240rem, czyli szerokości 2560 i 3840 przy bazie 16.

W Twig stosuj `sudio-section` dla sekcji treści i `sudio-container` dla pełnoszerokich elementów z własnym pionowym rytmem, np. nawigacji. Węższą kolumnę tekstu wycentruj wewnątrz kontenera.

## Skalowanie desktopu

Układ desktopowy zaczyna się od `67.5rem` (1080). Bazą jego proporcji jest szerokość `90rem` (1440 przy bazie 16). Dla Home i Realizacji ramka ma 1440 × 716. Od 1080 do 4K pełnoekranowe tło skaluje się względem całej ramki: szerokość okna / 1440. Dla treści współczynnik to szerokość dostępna po odjęciu obu bocznych paddingów / 1360. Licznik i mianownik każdej proporcji mierzymy w tych samych jednostkach. Przy 1080 skala tła wynosi 1080/1440, a treści 1000/1360. Przy 1440 obie skale wynoszą 1. Przy szerokości 1920 tło ma skalę 1920/1440, a treść 1800/1360. Zewnętrzny padding z tabeli nakładamy raz. Na progach 1920, 2560 i 3840 dopuszczamy skok szerokości treści wynikający ze zmiany paddingu.

Przy odbiorze porównujemy układ z Figmą przy szerokości bazowej, a powiększenie i kadrowanie na szerszych ekranach z demo. Poniżej `90rem` wymagamy czytelności, dostępnych kontrolek i braku poziomego przewijania całej strony. Testujemy granice 743/744 i 1079/1080. Skalowanie dotyczy ekranów serwisu. Plansza komponentów ma własne wymiary wzorcowe i zawija przykłady na mniejszych ekranach.

## Warianty komponentów

Każdy rozmiar z Figmy ma jawny wariant `size` mapowany w Twig na pełne klasy Tailwind. Domyślne klasy odpowiadają telefonowi, a `md:` i `lg:` nadpisują wyłącznie zmienione właściwości. W katalogu można wymusić konkretny rozmiar niezależnie od szerokości okna. Przykładowo karta usługi występuje jako SM i MD, a logo w rozmiarach mobilnym i desktopowym dla nagłówka i loadera.

Stany interaktywne korzystają z wariantów Tailwind `hover:`, `focus-visible:`, `active:` i atrybutów semantycznych, np. `aria-current` dla aktywnej sekcji. W katalogu pokazujemy też stałe przykłady tych stanów. Nie składamy fragmentów nazw klas dynamicznie.

## Dodatkowa strona komponentów

`/sample/` jest statyczną kopią planszy `3:277`. Odwzorowuje jej układ, kolejność grup, podpisy, przykłady i warianty. Używa produkcyjnych komponentów Twig ze stałymi danymi w kodzie, bez pól ACF. Przyjmujemy dostępność na środowiskach WordPress `local` i `development`. Na `staging` i `production` bezpośrednie wejście zwraca HTTP 404.

| Grupa w Figmie | Elementy do pokazania |
| --- | --- |
| Nawigacja | Logo, link domyślny, hover i active, menu bez zaznaczenia oraz z każdą aktywną pozycją, złożony nagłówek. |
| Przyciski i slider | Przycisk w stanach default, hover i pressed oraz wskaźnik slidera w trzech pozycjach. |
| Karty | Karta usługi, karta kontaktowa i tag informacyjny. |
| Formularze | Pole jednoliniowe i wieloliniowe. Dla każdego stan domyślny, hover, focus, błąd oraz błąd z komunikatem. |
| FAQ | Pojedyncza karta pytania i złożona lista, ze stanami rozwinięcia zgodnymi z projektem. |
| Kroki oferty | Krok standardowy i wyróżniony. |

[Biblioteka komponentów w Figmie](https://www.figma.com/design/76yfzuJ95GI4gCRMXwBPKX/screens?node-id=3-277)

## Język kodu, panelu i treści

- Kod motywu piszemy po angielsku. Dotyczy to nazw plików, zmiennych, funkcji, klas, komponentów, kluczy, komentarzy i komunikatów technicznych.
- Interfejs administracyjny WordPressa i ACF jest po angielsku. Obejmuje nazwy grup i pól, etykiety, opisy, instrukcje, podpowiedzi edytora, opcje wyboru, przyciski, komunikaty walidacji i ustawienia.
- Treść strony pozostaje po polsku, również gdy jest zapisana jako wartość początkowa w kodzie lub edytowana w ACF. Przykładowo pole `Success Message` zawiera tekst „Dziękuję za wiadomość”. Polskie etykiety menu i adresy kotwic są niezależne od nazw w panelu.
- Dokumentację projektu, w tym pliki `.md`, piszemy po polsku. Nazwy elementów panelu i identyfikatory przytaczamy w oryginalnym brzmieniu.

## Jedna strona i edycja ACF

Home, Realizacje, Oferta, FAQ i Kontakt są sekcjami jednej strony WordPress. Menu prowadzi odpowiednio do `#home`, `#realizacje`, `#oferta`, `#faq` i `#kontakt`. Kotwica jest przypisana do rodzaju sekcji, więc jej adres pozostaje stabilny po edycji tytułu lub zmianie kolejności.

Pola ACF definiujemy w PHP w motywie. Na nowej instalacji administrator wybiera w kokpicie „Set Up Sudio”. Motyw ustawia stronę główną, uzupełnia dane początkowe z `config/front-page.php` i tworzy menu, jeśli lokalizacja menu głównego jest wolna. Odbiorcę formularza administrator wpisuje osobno w General Settings → Contact.

Panel obsługuje jeden użytkownik z rolą Administrator. Edytuje treść i ustawienia kontaktowe. Każda z pięciu sekcji występuje dokładnie raz. Home ma stałą pierwszą pozycję. Administrator może zmieniać kolejność czterech pozostałych sekcji w ACF Flexible Content. Kolejność linków ustala osobno w menu WordPress. Przesunięcie FAQ przed Ofertę zmienia kolejność przewijania i przejść między sekcjami, a linki zachowują kolejność zapisaną w menu. Bezpośrednie wejście przez kotwicę, np. `/#kontakt`, kończy się w odpowiedniej sekcji także po zmianie jej pozycji.

| Miejsce edycji w panelu | Przykładowe pola |
| --- | --- |
| Home | Title, Subtitle, Button, Secondary Button, Image, Services. |
| Projects | Title, Subtitle, Projects (Project Name, Description, Image, Project URL). |
| Offer | Title, Subtitle, Project Steps (Step Title, Description, Highlight Step). |
| FAQ | Title, Questions and Answers (Question, Answer, Open by Default). |
| Contact | Title, Subtitle, Contact Details Heading, Form (Label, Placeholder, Button Label, Success Message, Error Message). |
| General Settings → Contact | Public Email, Phone, Location, Form Recipient. Formularz wysyła wiadomości na adres z pola „Form Recipient”. Karta kontaktowa pokazuje adres z pola „Public Email”. |

Używamy opisowych pól na tytuł, podtytuł, tekst, etykietę i cel przycisku, media oraz listy. WYSIWYG rezerwujemy dla treści wymagających swobodnego formatowania. Teksty domyślne i początkowe wiersze pochodzą z odpowiednich ramek Figmy. Wartości początkowe wprowadzamy przy pierwszej inicjalizacji. Kolejne uruchomienia zachowują edycje administratora, w tym świadomie wyczyszczone pole i usunięty wiersz FAQ.

### Wynik wysyłki formularza

Po potwierdzeniu wysyłki przez serwer formularz pokazuje tekst pola ACF „Success Message” z grupy Contact → Form. Domyślna treść to „Dziękuję za wiadomość”. Po błędzie formularz zachowuje wpisane dane i pozwala ponowić wysyłkę. Jeśli błąd zwraca niepusty `error.message` przeznaczony dla użytkownika, wyświetlamy go jako tekst. W pozostałych przypadkach wyświetlamy „Nie udało się wysłać wiadomości. Spróbuj ponownie”.

## Podstawy SEO

- Strona główna ma jeden publiczny adres kanoniczny HTTPS. Wszystkie pięć sekcji współdzieli jeden tytuł SEO i jeden opis meta. Administrator może zmieniać oba teksty w panelu WordPress. Motyw korzysta z mechanizmu `wp_head`, aby WordPress i wybrana wtyczka SEO mogły wygenerować po jednym tagu `title`, `meta name="description"` i `link rel="canonical"`. Adres kanoniczny wskazuje stronę główną bez fragmentu `#`.
- Twig renderuje treść wszystkich sekcji i linki w początkowym HTML. Główny nagłówek `h1` w Home opisuje ofertę Sudio. Realizacje, Oferta, FAQ i Kontakt mają nagłówki `h2`, a ich podsekcje stosują kolejne poziomy zgodnie z hierarchią treści. Nawigacja używa linków `<a href="#…">`. Po wyłączeniu JavaScriptu treść pozostaje czytelna, kotwice działają, a loader nie zasłania strony.
- Obrazy przekazujące informacje korzystają z opisów alternatywnych edytowalnych w bibliotece mediów WordPress. Obrazy dekoracyjne umieszczone przez `img` mają pusty `alt=""`.
- Przy publikacji sprawdzamy, czy strona główna zwraca HTTP 200, pozwala na indeksowanie i występuje w mapie XML pod adresem kanonicznym. Mapa zawiera wyłącznie publiczne adresy przeznaczone do indeksowania. Kotwice sekcji i robocza strona `/sample/` są z niej wykluczone. Na produkcji `/sample/` zwraca HTTP 404.

## Animacje i slider

Po konfiguracji `front-page.php` renderuje pięć sekcji przez `templates/front-page.twig`. Przed konfiguracją lub przy niekompletnym zestawie sekcji motyw wyświetla statyczne Intro z `templates/intro.twig` według ramki `1:693`. Pośrodku białego ekranu znajduje się znak z warstwy `3:913`, zapisany w `assets/images/sudio-intro.svg` i dołączany bezpośrednio do HTML przez Twig.

Wzorzec ruchu stanowi `sudio-demo.zip`. Zachowanie przy otwarciu strony zależy od docelowej kotwicy.

| Wejście | Odsłonięcie sekcji |
| --- | --- |
| `/` lub `/#home` | Pełna sekwencja z dema: loader, przejście logo do nagłówka i fala odsłaniająca animowaną treść Home. |
| Poprawna kotwica innej sekcji, gdy wyświetla się loader | Pod loaderem ustawiamy widok na docelowej sekcji. Po loaderze animuje się wyłącznie shader odsłonięcia. Od pierwszej widocznej klatki tekst, grafiki i kontrolki sekcji są na swoich miejscach. Home nie pojawia się po drodze. |
| Poprawna kotwica innej sekcji, gdy loader się nie wyświetla | Od razu pokazujemy docelową sekcję. |
| Włączone `prefers-reduced-motion: reduce` | Pokazujemy docelową treść bez fali, animacji wejściowych i paralaksy. |

Przy zwykłym przewijaniu treść przesuwa się nad tłami zakotwiczonymi w oknie, a tła przenikają się zgodnie z postępem przewinięcia. Efekt z przejścia Home → Realizacje stosujemy między każdą kolejną parą sekcji w kolejności ACF. Kliknięcie linku w menu tej samej strony prowadzi do kotwicy bez ponownego uruchamiania loadera.

Slider Realizacji ma być autorski. W katalogu prezentujemy jego zaprojektowane kontrolki. Technologię i szczegóły interakcji ustalimy po ukończeniu UI/UX.

## Wdrożenie i weryfikacja

Etap 0 domyka konfigurację Vite, TypeScriptu, Prettiera, linterów i buildu motywu przed pracą nad UI oraz modelem ACF. Po tym etapie nowe interakcje komponentów zapisujemy w `script.ts`. PHP i frontend muszą odnajdywać skrypty komponentów TypeScript w trybie developerskim i produkcyjnym. Build uruchamia `tsc --noEmit` i kończy się błędem przy niezgodności typów, a reguły formatowania są spójne z lintem. Komponenty dzielimy na małe szablony, pola treści i moduły interakcji. Do stylowania używamy Tailwinda 4, istniejących tokenów, warstw i wspólnych utilities. Sass pozostaje dostępny.

Kolejność prac i kryteria odbioru opisuje [PLAN.md](PLAN.md).
