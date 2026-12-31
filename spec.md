# Sudio v2 — specyfikacja wdrożenia

Strona Sudio powstaje jako motyw WordPress oparty na Flynt 2.1.2, Timber, Twig i ACF Pro. Docelowa strona główna to jedna strona z pięcioma sekcjami dostępnymi przez kotwice. Podczas prac towarzyszy jej dodatkowa, statyczna strona komponentów pod adresem `/sample/`. Gotowe są wszystkie trzy wersje pięciu ekranów. Pracujemy **mobile first**. Układ telefonu stanowi bazę, od `md` stosujemy wersję tabletową, a od `lg` desktopową.

## Materiały

| Źródło | Zastosowanie |
| --- | --- |
| [Ekrany Sudio i Intro](https://www.figma.com/design/76yfzuJ95GI4gCRMXwBPKX/screens?node-id=0-1) | Źródło układu, ilustracji i teł pięciu sekcji na telefon, tablet i desktop oraz loadera `1:693`. |
| [Design system](https://www.figma.com/design/76yfzuJ95GI4gCRMXwBPKX/screens?node-id=3-19) | Fundamenty `3:76`, paleta, typografia, ikony oraz mapowanie zmiennych na Tailwind 4. |
| [Komponenty](https://www.figma.com/design/76yfzuJ95GI4gCRMXwBPKX/screens?node-id=3-20) | Plansza `3:277` obejmuje nawigację, przyciski i slider, karty, formularze, FAQ oraz kroki oferty. |
| `sudio-demo.zip` | Referencja zachowania dwóch pierwszych ekranów, grafiki, lokalne fonty, przykłady GSAP i Lenis. |

Archiwum znajduje się w `~/Documents/Codex/2026-12-11/referenced-chatgpt-conversation-this-is-an/outputs/sudio-demo.zip`. Wersja edytowalna składa się z `index.html`, `css/styles.css` i `js/app.js`. Plik `demo-jeden-plik.html` służy do szybkiego porównania.

### Ramki do porównań

| Wersja i szerokość wzorcowa | Home | Realizacje | Kontakt | Oferta | FAQ |
| --- | --- | --- | --- | --- | --- |
| Telefon · 25.125rem (402) | `57:2531` | `57:2558` | `57:2601` | `57:2641` | `57:2670` |
| Tablet · 46.5rem (744) | `57:2708` | `57:2740` | `57:2785` | `57:2829` | `57:2859` |
| Desktop · 90rem (1440) | `57:2360` | `57:2387` | `57:2446` | `57:2478` | `57:2505` |

Kolejność w tabeli odpowiada prezentacji projektu. Menu i kolejność sekcji w WordPressie pozostają niezależne. Dla każdej szerokości dobieramy odpowiednie tło wektorowe, zachowujemy położenie akcentów względem ilustracji i sprawdzamy przejścia między sąsiednimi sekcjami. Tło nie determinuje wysokości treści.

### Ustalenia dla etapu 3

- W HTML z serwera nagłówek z logo i nawigacją występuje raz w Home, w normalnym przepływie strony. Jego ruch po uruchomieniu etapu 4 opisuje [sekcja o animacjach](#animacje-i-slider). Na telefonie i tablecie nagłówek zawiera logo, flagę drugiego języka i okrągły przycisk menu. Panel wyświetla linki z menu WordPress w kroju Rethink Sans 20 px o wadze 400, z cienkimi separatorami. Zamyka się po wyborze linku, kliknięciu krzyżyka lub tła, naciśnięciu Escape oraz przejściu do widoku desktopowego. Przy ograniczonym ruchu otwiera się bez animacji.
- W Home poniżej `46.5rem` laptop wypełnia szerokość między bocznymi paddingami sekcji. Grafiki Home (`home-mobile.webp`, `home-tablet.webp`, `home-desktop.webp`) i stolik Realizacji (`projects.webp`) są stałymi plikami w `assets/bgr/`. Nie mają pól w ACF i nie podlegają importowi do biblioteki mediów. Telefon, tablet i desktop mają osobne ustawienia perspektywy dla animacji ekranu. Po zmianie kadru należy dopasować cztery narożniki wyświetlacza.
- Home korzysta na wszystkich ekranach z jednego pola Title z tekstem „Dobrze zaprojektowane. Solidnie zbudowane.”. Na wąskim telefonie dopasowujemy rozmiar, aby zachować całe wyrazy.
- W FAQ wahadło Newtona korzysta z tego samego odtwarzacza co akwarium. Przezroczysty WebM odtwarza się w dwusekundowej pętli. Jeśli przeglądarka nie obsługuje przezroczystości filmu, pozostaje widoczna pierwsza klatka WebP.
- W Ofercie pierwsza klatka akwarium jest widoczna do rozpoczęcia odtwarzania. Film i podgląd mają wspólną maskę SVG. Ośmiosekundowa pętla działa bez dźwięku w widocznej sekcji. Kliknięcie lub klawisz Enter albo Spacja wstrzymuje i wznawia film. Przy ograniczonym ruchu film czeka na ręczne uruchomienie. Filmy i ich podglądy pochodzą z `assets/videos/`. Spośród ilustracji stolików tylko obraz w Kontakcie jest edytowalny w ACF.
- Realizacje pokazują projekty w kolejności z ACF. Licznik i liczba punktów wynikają z liczby wierszy. Przy jednym projekcie pokazujemy `01 / 01`. Przy jednym projekcie ukrywamy sterowanie.
- Górny odstęp sekcji poza Home wynosi `5rem` na telefonie, `7.5rem` na tablecie i `9rem` na desktopie. Od `2xl` wynosi `7rem`, a od `3xl` wynosi `6rem`, ponieważ na stronie głównej rośnie rozmiar bazowy tekstu.
- Przyciski po najechaniu zachowują kolor tła. Przesuwa się po nich refleks światła.
- W sekcji Kontakt numer telefonu i ikona tworzą jeden link `tel:`. Pola mają edytowalne etykiety i podpowiedzi. W etapie 3 przycisk pozostaje nieaktywny. Zakres kolejnego etapu opisuje [obsługa formularza kontaktowego](#obsługa-formularza-kontaktowego).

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

Układ desktopowy zaczyna się od `67.5rem` (1080). Wzorcowa szerokość okna wynosi `90rem` (1440 przy bazie 16), a treści po odjęciu bocznych odstępów `85rem` (1360). Tła i zewnętrzne kontenery zajmują pełną szerokość. Na stronie głównej ramki treści, nawigacja i stopka wypełniają szerokość dostępną po odjęciu bocznych odstępów. Proporcje kolumn i ilustracji wynikają z ich udziału w szerokości ramki wzorcowej.

Powyżej szerokości wzorcowej na stronie głównej odstępy, przyciski i inne wymiary w `rem` rosną wraz z rozmiarem bazowym `clamp(100%, 100vw / 90, 175%)`. Przy ustawieniu domyślnym na ekranie 2560 × 1440 jednostka `rem` wynosi 28 px. Boczne odstępy z tabeli przeliczamy tak, żeby na progach 1920, 2560 i 3840 zachować odpowiednio 60, 90 i 120 px. Na szerszych ekranach kolumny i ilustracje nadal rosną proporcjonalnie do dostępnej szerokości.

Tła pięciu sekcji korzystają z wektorów z ramek Figmy o szerokościach 402, 744 i 1440. Główne łuki, obrysy i ich przedłużenia skalujemy względem tej samej szerokości i wysokości sekcji, również po rozwinięciu FAQ. Na styku sekcji korzystamy z krzywej wychodzącej z poprzedniej ramki, ponieważ kolejność sekcji w ACF może się różnić od kolejności w projekcie.

Na desktopie rozmiary tekstu definiuje `sudio-fluid-type` w `assets/sudio-theme.css`. Główne nagłówki stosują `clamp(3rem, 4.7cqw, 5rem)`. Szerokość odniesienia to szerokość sekcji lub nagłówka po odjęciu bocznych odstępów. Tekst podstawowy ma od `1.0625rem` do `1.375rem`. Wysokości wierszy zależą od rozmiaru tekstu. Całe sekcje nie korzystają z CSS `zoom`. Telefon i tablet zachowują własne rozmiary typografii.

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
- Strona działa po polsku pod `/` i po angielsku pod `/en/`. Polityka prywatności korzysta z adresu WordPressa w wersji polskiej i `/en/privacy-policy/` w angielskiej. Jedna flaga w nagłówku prowadzi do drugiej wersji językowej tej samej strony.
- W ACF oba języki korzystają z tych samych sekcji i wierszy. Zakładki `PL` i `EN` zawierają teksty, a `Shared` grupuje m.in. media, cele linków i listy. Puste pole angielskie korzysta z polskiej treści. Zachowujemy wspólne identyfikatory kotwic.
- Angielskie nazwy menu edytujemy w `Appearance → Menus`, opisy zdjęć w bibliotece mediów, lokalizację i stopkę w `General Settings`. Adres odbiorcy jest wspólny. Język formularza decyduje o języku komunikatów i powiadomienia e-mail.
- Przy przenoszeniu strony kopiujemy również bazę danych z tłumaczeniami. Pliki konfiguracyjne z treścią początkową nie nadpisują pól działającej strony.
- Dokumentację projektu, w tym pliki `.md`, piszemy po polsku. Nazwy elementów panelu i identyfikatory przytaczamy w oryginalnym brzmieniu.

## Jedna strona i edycja ACF

Home, Realizacje, Oferta, FAQ i Kontakt są sekcjami jednej strony WordPress. Menu prowadzi odpowiednio do `#home`, `#realizacje`, `#oferta`, `#faq` i `#kontakt`. Po rozpoznaniu kotwicy zapisujemy sekcję w historii przeglądarki i usuwamy fragment z paska adresu, zachowując ścieżkę i parametry zapytania. Kotwica jest przypisana do rodzaju sekcji, więc jej adres pozostaje stabilny po edycji tytułu lub zmianie kolejności.

Pola ACF definiujemy w PHP w motywie. Na nowej instalacji administrator wybiera w kokpicie „Set Up Sudio”. Motyw ustawia stronę główną, uzupełnia dane początkowe z `config/front-page.php` i tworzy menu, jeśli lokalizacja menu głównego jest wolna. Odbiorcę formularza administrator wpisuje osobno w General Settings → Contact.

Po konfiguracji strony w kokpicie WordPress wybieramy jednorazowo „Import Sudio Images”. Motyw kopiuje z `assets/images/screens/` wyłącznie zrzuty stron projektów i obraz do Kontaktu. Uzupełnia tylko puste pola. Podglądy Studio Wood Yo, Ace of Wheels i BioEnergetyki dopasowujemy po nazwach projektów niezależnie od kolejności wierszy. Kolejne edycje, również usunięcie obrazu, pozostają w gestii administratora. Tła dekoracyjne pochodzą z `assets/images/backgrounds/` i są dobierane przez CSS.

Panel obsługuje jeden użytkownik z rolą Administrator. Edytuje treść i ustawienia kontaktowe. Każda z pięciu sekcji występuje dokładnie raz. Home ma stałą pierwszą pozycję. Administrator może zmieniać kolejność czterech pozostałych sekcji w ACF Flexible Content. Kolejność linków ustala osobno w menu WordPress. Przesunięcie FAQ przed Ofertę zmienia kolejność przewijania i przejść między sekcjami, a linki zachowują kolejność zapisaną w menu. Bezpośrednie wejście przez kotwicę, np. `/#kontakt`, kończy się w odpowiedniej sekcji także po zmianie jej pozycji.

| Miejsce edycji w panelu | Przykładowe pola |
| --- | --- |
| Home | Title, Subtitle, Button, Secondary Button, Services. |
| Projects | Title, Subtitle, Projects (Project Name, Category, Description, Main Image, Laptop Screenshot, Tablet Screenshot, Mobile Screenshot, Button Label, Button URL). |
| Offer | Title, Subtitle, Project Steps (Step Title, Description, Highlight Step). |
| FAQ | Title, Subtitle, Button, Questions and Answers (Question, Answer, Open by Default). |
| Contact | Title, Subtitle, Image, Contact Details Heading, Form (Label, Mobile and Tablet Placeholder, Desktop Placeholder, Required Field Error, Invalid Value Error, Button Label, Sending Label, Success Message, Error Message, Session Expired Error). |
| General Settings → Contact | Public Email, Phone, Location, Form Recipient. Po wdrożeniu wysyłki formularz będzie kierował wiadomości na adres z pola „Form Recipient”. Karta kontaktowa pokazuje adres z pola „Public Email”. |

Używamy opisowych pól na tytuł, podtytuł, tekst, etykietę i cel przycisku, media oraz listy. WYSIWYG rezerwujemy dla treści wymagających swobodnego formatowania. Teksty domyślne i początkowe wiersze pochodzą z odpowiednich ramek Figmy. Wartości początkowe wprowadzamy przy pierwszej inicjalizacji. Kolejne uruchomienia zachowują edycje administratora, w tym świadomie wyczyszczone pole i usunięty wiersz FAQ.

### Obsługa formularza kontaktowego

Wymagania do wdrożenia po etapie 3 obejmują cały proces od wypełnienia pól po wysłanie wiadomości do Sudio.

1. **Wysyłka AJAX.** Formularz wysyła dane bez przeładowania strony i bez zmiany pozycji przewijania.
2. **Walidacja.** Przeglądarka i serwer niezależnie sprawdzają wymagane pola oraz format adresu e-mail. Po ostatniej kropce w domenie muszą wystąpić co najmniej dwa znaki. Wiadomość musi zawierać od 10 do 10 000 znaków po pominięciu białych znaków na początku i końcu. Licznik pod wiadomością aktualizuje się podczas edycji i wraca do zera po udanej wysyłce. Wklejonego tekstu nie przycinamy. Komunikaty o długości administrator edytuje w Contact → Form → Message → Too Short Error i Too Long Error. Podczas wpisywania pokazujemy i usuwamy błędy przy edytowanym polu po każdej zmianie wartości. Przy próbie wysłania sprawdzamy także nietknięte pola i przenosimy fokus do pierwszego błędu. Serwer odrzuca niepoprawne zgłoszenia przed wysyłką.
3. **Ochrona przed spamem.** Ukryte pole honeypot pomijamy w kolejności przechodzenia klawiszem Tab i ukrywamy przed czytnikami ekranu. Jeśli pole jest wypełnione, serwer pomija wysyłkę.
4. **Przycisk wysyłki.** Podczas oczekiwania na odpowiedź przycisk wyświetla „Wysyłanie…”, powtarza efekt światła z najechania kursorem i blokuje ponowne wysłanie. Przy ograniczonym ruchu pokazujemy statyczny stan wysyłania.
5. **Komunikaty.** Sukces i błąd sygnalizujemy przy formularzu zgodnie z typografią, kolorami i odstępami Sudio. Tekst błędów przy polach, błędów wysyłki i potwierdzenia ma grubość 400 (Regular). Czytnik ekranu ogłasza wynik wysyłki.
6. **Wiadomość HTML.** WordPress wysyła wiadomość przez `wp_mail()` i wtyczkę Resend. Szablon zawiera logo Sudio, czytelnie ułożone dane kontaktowe klienta oraz treść wiadomości. Dane z formularza wyświetlamy jako tekst z zachowaniem podziału na akapity.
7. **Odbiorca.** Serwer pobiera adres z edytowalnego pola General Settings → Contact → Form Recipient, niezależnie od adresu pokazanego na stronie.
8. **Odpowiedź do klienta.** W nagłówku `Reply-To` ustawiamy zweryfikowany pod względem formatu adres e-mail klienta. Nadawcą pozostaje adres skonfigurowany we wtyczce Resend.
9. **Załączniki.** Pod wiadomością wyświetlamy spinacz, przycisk „Dodaj pliki”, licznik i listę nazw z przyciskiem „Usuń”. Załączniki są opcjonalne. Można je dodawać partiami do 5 plików. Zdjęcia JPG, PNG i WebP mogą mieć do 5 MB każde i do 15 MB łącznie. Każdy PDF może mieć do 25 MB i nie wlicza się do limitu rozmiaru zdjęć. Zestawy przekraczające 25 MB wysyłamy w ponumerowanych wiadomościach ze wspólnym identyfikatorem. Przeglądarka i serwer sprawdzają limity. Serwer sprawdza też zawartość plików. Pliki trafiają jako załączniki do wiadomości, bez zapisu w bibliotece mediów. Po błędzie wysyłki użytkownik zachowuje wybór, po sukcesie lista się zeruje. Etykiety i komunikaty edytujemy w Contact → Form → Attachments.

W Contact → Form administrator edytuje oddzielnie etykietę i podpowiedzi dla telefonu z tabletem oraz dla desktopu. Każde pole ma własny komunikat „Invalid Value Error”, a pola wymagane także „Required Field Error”. Te same teksty obowiązują przy walidacji w przeglądarce i po odpowiedzi serwera.

Podczas wysyłki wyświetlamy „Sending Label”. Po potwierdzeniu wysyłki przez serwer formularz pokazuje „Success Message”. Po błędzie zachowuje wpisane dane i pozwala ponowić próbę. Przy wygaśnięciu sesji pokazujemy „Session Expired Error”, a przy pozostałych błędach wysyłki „Error Message”. Wszystkie teksty pochodzą z ACF, a wartości początkowe z `config/front-page.php`.

### Stopka i polityka prywatności

Pole Footer Text w General Settings → Footer przyjmuje zwykły tekst. Znacznik `[date]` w tym polu wyświetla bieżący rok w strefie czasowej WordPressa. Domyślna treść to `© [date] Sudio.`. Na stronie głównej logo i przycisk „Do góry” wracają do Home z falą. Na stronie polityki strzałka wraca do początku dokumentu. Poniżej progu `md` ukrywamy strzałkę, podpis umieszczamy pod logo, a mniejszy link do polityki prywatności wyrównujemy po prawej do dolnej krawędzi podpisu.

Link w stopce prowadzi do opublikowanej strony wybranej w Settings → Privacy. Tekst edytujemy na tej stronie w Page Components → Block: Wysiwyg. Plik `config/privacy-policy.php` zawiera jedynie wzór początkowy. Przed wdrożeniem zweryfikuj dane administratora, okres przechowywania logów, dostawców, transfery danych, cookies i zgody. Przy uruchomieniu formularza zaktualizuj opis przetwarzania danych.

## Podstawy SEO

W edytorze strony głównej panel Search Appearance udostępnia pola SEO Title i Meta Description. Przy aktywacji wtyczki SEO sprawdzamy, który mechanizm generuje metadane. Adres kanoniczny generuje WordPress.

- Strona główna ma jeden publiczny adres kanoniczny HTTPS. Wszystkie pięć sekcji współdzieli jeden tytuł SEO i jeden opis meta. Administrator może zmieniać oba teksty w panelu WordPress. Motyw korzysta z mechanizmu `wp_head`, aby WordPress i wybrana wtyczka SEO mogły wygenerować po jednym tagu `title`, `meta name="description"` i `link rel="canonical"`. Adres kanoniczny wskazuje stronę główną bez fragmentu `#`.
- Twig renderuje treść wszystkich sekcji i linki w początkowym HTML. Główny nagłówek `h1` w Home opisuje ofertę Sudio. Realizacje, Oferta, FAQ i Kontakt mają nagłówki `h2`, a ich podsekcje stosują kolejne poziomy zgodnie z hierarchią treści. Nawigacja używa linków `<a href="#…">`. Po wyłączeniu JavaScriptu treść pozostaje czytelna, kotwice działają, a loader nie zasłania strony.
- Obrazy przekazujące informacje korzystają z opisów alternatywnych edytowalnych w bibliotece mediów WordPress. Obrazy dekoracyjne umieszczone przez `img` mają pusty `alt=""`.
- Przy publikacji sprawdzamy, czy strona główna zwraca HTTP 200, pozwala na indeksowanie i występuje w mapie XML pod adresem kanonicznym. Mapa zawiera wyłącznie publiczne adresy przeznaczone do indeksowania. Kotwice sekcji i robocza strona `/sample/` są z niej wykluczone. Na produkcji `/sample/` zwraca HTTP 404.

## Animacje i slider

Po konfiguracji `front-page.php` renderuje pięć sekcji przez `templates/front-page.twig`. Przed konfiguracją lub przy niekompletnym zestawie sekcji motyw wyświetla statyczne Intro z `templates/intro.twig` według ramki `1:693`. Pośrodku białego ekranu znajduje się znak z warstwy `3:913`, zapisany w `assets/images/sudio-intro.svg` i dołączany bezpośrednio do HTML przez Twig.

Wzorzec ruchu stanowi `sudio-demo.zip`. Komponent `PageMotion` steruje osią czasu GSAP, krzywymi CustomEase i pomiarami sekcji przez ResizeObserver. Parametry ruchu znajdują się w `Components/PageMotion/motion.ts`.

Loader SVG pokazujemy w środowisku roboczym przy każdym odświeżeniu. Na produkcji pokazujemy go przy pierwszej wizycie i przy ponownym pobieraniu dokumentu lub kluczowych zasobów z serwera. Korzystamy z informacji o transferze przeglądarki i gotowości obrazów i fontów. Przy pełnym odczycie z pamięci podręcznej po pierwszej wizycie oraz przy powrocie z historii pomijamy sekwencję wejścia. Zmiana kotwicy w otwartym dokumencie nie uruchamia loadera.

Postęp zależy od gotowości fontów, tła i obrazów docelowej sekcji. Nie narzucamy minimalnego czasu oczekiwania. Błąd pobierania nie zatrzymuje animacji. Po sześciu sekundach oczekiwania na zasoby przechodzimy dalej. W razie awarii modułu zasłona znika automatycznie. Przewijanie, dotyk, Tab lub Escape pozwalają przerwać wejście.

| Wejście | Odsłonięcie sekcji |
| --- | --- |
| `/` lub `/#home` z loaderem | Logo gaśnie na środku białego ekranu. Fala odsłania stronę przez 0,8 s. Tytuł, opis i przyciski płynnie zwiększają krycie od 0 do 100% przez 0,28 s bez przesunięcia. Równocześnie zaczynają się animacje biurka (1,05 s) i tła (0,7 s). Po ich zakończeniu pojawiają się kafelki usług. Na końcu cały nagłówek wysuwa się z góry przez 0,55 s. |
| `/` lub `/#home` bez loadera | Home jest od razu dostępne. |
| Poprawna kotwica innej sekcji, gdy wyświetla się loader | Pod loaderem ustawiamy widok docelowy. Po zniknięciu logo fala odsłania treść, a następnie cały nagłówek wysuwa się z góry. |
| Poprawna kotwica innej sekcji, gdy loader się nie wyświetla | Od razu pokazujemy docelową sekcję. |
| Włączone `prefers-reduced-motion: reduce` | Pokazujemy docelową treść bez fali, animacji wejściowych i paralaksy. |

W Hero podczas przewijania całej sekcji górny łuk unosi się o `5rem`, dolny o `3rem`, a cienkie linie o `1.5rem`. Kropki opadają o `2rem`. Stolik z laptopem i kafelki opadają razem o `7.5rem` w pierwszej połowie przewijania Hero. Na telefonie ruch trwa do 80% wysokości Hero, aby laptop zachował odstęp od opisu. Ostatnie `3rem` ruchu wykorzystują odstęp przed kolejną sekcją. Potem oba elementy przewijają się razem z Hero. Na tablecie ruch wynosi 60% tych wartości, na telefonie 40%. Tekst przewija się razem z sekcją. Przewijanie nie zmienia krycia elementów. Preferencja ograniczonego ruchu wyłącza efekt.

W Realizacjach na desktopie podtytuł, podgląd projektu i nawigacja tworzą jeden blok. Podczas przewijania blok zatrzymuje się pod nagłówkiem do chwili, gdy jego dolna krawędź zrówna się z końcem Realizacji. W układzie jednokolumnowym i przy ograniczonym ruchu sekcja przewija się naturalnie. Na niskich ekranach podgląd zachowuje proporcje i zostawia miejsce na nawigację.

W Realizacjach, Ofercie i FAQ stoliki opadają względem sekcji do chwili, gdy ich środek znajdzie się w połowie wysokości okna. Zakres ruchu to `2.8125rem` na telefonie, `4.6875rem` na tablecie i `6.875rem` na desktopie. Stolik w Realizacjach jest widoczny tylko na desktopie. W Kontakcie stolik opada do pełnej widoczności o `2.8125rem` na telefonie, `3.125rem` na tablecie i `4.375rem` na desktopie. Krycie stolików pozostaje stałe. Przy ograniczonym ruchu stoliki są od razu na miejscu.

Każde z pięciu teł ma trzy wersje rozmiaru. W Realizacjach, Ofercie i Kontakcie każda animowana warstwa tła zwiększa krycie z 60% do 100% w trakcie wejścia. W Realizacjach i Ofercie ruch zaczyna się, gdy do pojawienia się stolika pozostaje 20% jego wysokości. W Realizacjach na desktopie szeroki łuk, cień i poświaty unoszą się o 249 jednostek, a cienki obrys o 136 jednostek na 806 jednostek wysokości sekcji. Kropki unoszą się o 45 jednostek. Gdy widać cały stolik, łuk przewija się razem z sekcją, a kropki pozostają nieruchome względem ekranu przez kolejne `9rem` przewijania. Potem kropki znów przesuwają się razem z sekcją. W Ofercie na desktopie kropki zatrzymują się na `16rem` przewijania, aby minął je blat stolika z akwarium. Łuk z poświatą unosi się o 260 jednostek, a cienki obrys o 92 jednostki na 716 jednostek wysokości sekcji. Przy ograniczonym ruchu pokazujemy pozycję końcową. W FAQ kolorowy łuk unosi się o tyle, o ile opada stolik. Cienkie obrysy pokonują połowę tego dystansu. Obie warstwy zwiększają krycie z 50% do 100%. Kropki pozostają nieruchome względem sekcji. Na desktopie szczyt półkola zatrzymuje się około 1,875 rem pod przyciskiem FAQ. Na tablecie i telefonie łuk zatrzymuje się za stolikiem z wahadłem. Łuk i stolik kończą ruch jednocześnie, gdy środek stolika osiąga połowę wysokości okna. Dalej przewijają się razem z sekcją. Przy ograniczonym ruchu tło pozostaje przy sekcji przez cały czas. W Kontakcie najpierw unosi się obrys koła z kropkami, następnie drugi obrys i na końcu kolorowy łuk. Ruch kończy się, gdy dół sekcji dojdzie do dolnej krawędzi okna. Przy ograniczonym ruchu warstwy są od razu na miejscu. Pozostałe tła przewijają się razem z treścią. Przeglądarka obsługuje przewijanie bez przyciągania do granic sekcji i bez pionowego odbicia na krańcach strony. W Home nagłówek przewija się razem z dokumentem.

Łuki, obrysy i poświaty przechodzące przez granicę dwóch ramek mają osobne SVG w `assets/images/backgrounds/continuations/`. Rysujemy je raz, od strony sekcji, z której wychodzą, bez wygaszania na styku. Górna połowa pola `viewBox` odpowiada całej wysokości sekcji, a dolna mieści przedłużenie grafiki. Tylko krawędź strony ogranicza zasięg tych warstw. Po zmianie kolejności w ACF przedłużenie trafia do kolejnej sekcji w aktualnym układzie.

Nagłówek wyjeżdża razem z Home. Wraca od góry, gdy do końca Home zostaje 8% wysokości okna. Przy przewijaniu wstecz chowa się po przekroczeniu 20% i wraca na swoje miejsce przy początku strony. Aktywny link odpowiada sekcji widocznej w środku okna. Kolejność linków pozostaje niezależna od kolejności sekcji.

Kliknięcie linku w menu lub logo uruchamia falę pod widocznym nagłówkiem. W trakcie przejścia ustawiamy docelową sekcję. Aktywny link ma krótkie limonkowe podkreślenie. Po najechaniu lub ustawieniu fokusu klawiaturą linia rozwija się do szerokości tekstu. Linki CTA korzystają z domyślnego przewijania przeglądarki. Przy zwykłym przewijaniu nie odtwarzamy fali. Shader WebGL działa po loaderze i podczas przejścia między sekcjami. Przy braku WebGL działa eliptyczna maska CSS. Bez JS i przy ograniczonym ruchu zostają pierwotny nagłówek, statyczne tła i zwykłe kotwice.

### Slider Realizacji

Embla Carousel 8.6 steruje pionową pętlą bez automatycznej zmiany slajdów. Zmiana projektu następuje po użyciu strzałek, wybraniu punktu lub przeciągnięciu obrazu w pionie. Na kontrolkach działają też klawisze strzałek, Home i End. Kółko myszy oraz przewijanie gładzikiem zawsze przewijają stronę. Na ekranach dotykowych pionowy gest na obrazie zmienia projekt, a poza nim przewija stronę.

Wzorcem ruchu jest [Embla Parallax](https://codesandbox.io/p/sandbox/ndsz7d?file=%2Findex.html) z osią zmienioną na pionową. Po zakończeniu przeciągania slider wyrównuje kadr do wybranego projektu. Obraz przesuwa się w masce wyłącznie w osi Y, przeciwnie do ruchu ramki. Przesunięcie wynosi 32% wysokości obrazu na jedną pozycję slajdu i zmienia się liniowo z postępem Embli. Skala obrazu pozostaje stała podczas przeciągania, przejść i najechania kursorem.

Nazwa, kategoria, opis i przycisk tworzą jeden pionowy slajd tekstowy. Slajd tekstowy i obraz korzystają z tej samej pozycji Embli i paralaksy 32%, również przy przeciąganiu i przejściu przez koniec pętli. Na telefonie i tablecie cały blok znajduje się nad kadrem, na desktopie po jego lewej stronie. Wspólna komórka siatki przyjmuje wysokość najwyższego bloku. Opis płynnie zanika przy wyjeździe i pojawia się przy wjeździe zgodnie z pozycją slajdu. Zmieniające się cyfry licznika przesuwają się z dołu do góry przez 0,65 s z łagodnym przyspieszeniem i wyhamowaniem (`sine.inOut`). Licznik i aktywny punkt odpowiadają wybranemu projektowi. Stolik jest widoczny tylko w układzie dwukolumnowym. Stolik i tło sekcji pozostają na miejscu. Obrazy stykają się bez odstępu. Tylko zewnętrzny kadr ma zaokrąglone narożniki o promieniu `1rem`. Odstęp między slajdami tekstowymi wynosi `1.125rem`. Na wszystkich szerokościach widoczny jest jeden pełny kadr bez wygaszania krawędzi. Pod nim znajduje się poziomy rząd strzałek i punktów. Licznik jest nad tytułem projektu.

Każdy projekt ma cztery niezależne pola obrazów WebP. Main Image zasila duży slider. Na ekranach stolika wyświetlamy osobne zrzuty Laptop Screenshot (1280 × 686), Tablet Screenshot (768 × 1040) i Mobile Screenshot (390 × 808). To zalecane rozmiary. Jeśli brakuje zrzutu, odpowiednie urządzenie pokazuje obraz główny. Perspektywę i refleksy na ekranach ustawiamy tak jak w Hero. Zmiana aktywnego projektu w Embli uruchamia jednoczesne przenikanie trzech miniatur przez `0,3 s`. Przy ograniczonym ruchu zmiana jest natychmiastowa.

Aktywny slajd jest kolorowy, a pozostałe są czarno-białe. Po zmianie aktywnego projektu nowy slajd odzyskuje kolor, a poprzedni równocześnie go traci. Przejście trwa `0,3 s`.

Przy ograniczonym ruchu wyłączamy paralaksę i animacje tekstu, a kolor zmieniamy natychmiast. Bez JavaScriptu serwer udostępnia pełną listę projektów z linkami. Slider Realizacji jest niezależny od animacji ekranu laptopa w Home.

## Wdrożenie i weryfikacja

Etap 0 domyka konfigurację Vite, TypeScriptu, Prettiera, linterów i buildu motywu przed pracą nad UI oraz modelem ACF. Po tym etapie nowe interakcje komponentów zapisujemy w `script.ts`. PHP i frontend muszą odnajdywać skrypty komponentów TypeScript w trybie developerskim i produkcyjnym. Build uruchamia `tsc --noEmit` i kończy się błędem przy niezgodności typów, a reguły formatowania są spójne z lintem. Komponenty dzielimy na małe szablony, pola treści i moduły interakcji. Do stylowania używamy Tailwinda 4, istniejących tokenów, warstw i wspólnych utilities. Sass pozostaje dostępny.

Kolejność prac i kryteria odbioru opisuje [PLAN.md](PLAN.md).
