<?php

defined('ABSPATH') || exit;

return <<<'HTML'
<p><strong>Wersja robocza.</strong> Przed publikacją uzupełnij dane w nawiasach kwadratowych i sprawdź, czy opis odpowiada usługom, z których korzysta strona.</p>

<h2>Kto odpowiada za Twoje dane?</h2>
<p>Administratorem danych osobowych jest [pełna nazwa firmy lub imię i nazwisko, adres] działający pod marką Sudio. W sprawach związanych z prywatnością napisz na <a href="mailto:hello@sudio.pl">hello@sudio.pl</a>.</p>

<h2>Co się dzieje, gdy kontaktujesz się z Sudio?</h2>
<p>Wiadomości z formularza kontaktowego trafiają na moją skrzynkę za pośrednictwem usługi Resend. Gdy piszesz lub dzwonisz, przetwarzam Twój adres e-mail lub numer telefonu oraz informacje, które przekazujesz w rozmowie. Mogą to być imię, nazwa firmy, opis projektu i opcjonalnie załączone zdjęcia. Podanie danych jest dobrowolne, ale bez danych kontaktowych mogę nie być w stanie odpowiedzieć.</p>
<p>Jeśli prosisz o wycenę lub przygotowanie oferty przed zawarciem umowy z Tobą, podstawą przetwarzania jest art. 6 ust. 1 lit. b RODO. W pozostałych sprawach odpowiadam na wiadomości na podstawie mojego prawnie uzasadnionego interesu, którym jest prowadzenie korespondencji (art. 6 ust. 1 lit. f RODO).</p>
<p>Korespondencję przechowuję do zakończenia sprawy. Jeśli jest niezbędna do ustalenia, dochodzenia lub obrony roszczeń, mogę zachować potrzebne informacje do czasu przedawnienia roszczeń na podstawie art. 6 ust. 1 lit. f RODO.</p>

<h2>Jakie informacje zapisuje strona?</h2>
<p>Serwer może zapisywać adres IP, czas wizyty, adres żądanej strony i informacje o przeglądarce. Dane te służą wykrywaniu błędów i ochronie strony przed nadużyciami. Podstawą jest prawnie uzasadniony interes administratora (art. 6 ust. 1 lit. f RODO). Okres przechowywania logów wynosi [okres zgodny z ustawieniami hostingu].</p>
<p>W pamięci lokalnej przeglądarki (localStorage) strona zapisuje znacznik <code>sudio:visited</code> o wartości <code>1</code>. Pomaga on rozpoznać kolejną wizytę i zdecydować, czy wyświetlić animację wejścia. Nie zawiera unikalnego identyfikatora. Nie ma ustawionego terminu ważności. Możesz go usunąć, czyszcząc dane witryny w przeglądarce.</p>
<p>[Uzupełnij informacje o plikach cookies, zgodach i innych narzędziach używanych w docelowej wersji strony.]</p>

<h2>Kto może mieć dostęp do danych?</h2>
<p>W zakresie potrzebnym do świadczenia usług dostęp do danych mogą mieć dostawcy hostingu, poczty elektronicznej i obsługi technicznej. [Sprawdź, czy dostawcy przekazują dane poza Europejski Obszar Gospodarczy. Jeśli tak, podaj podstawę przekazania, stosowane zabezpieczenia i sposób uzyskania ich kopii.]</p>

<h2>Jakie masz prawa?</h2>
<p>Możesz poprosić o dostęp do swoich danych, ich sprostowanie, usunięcie lub ograniczenie przetwarzania. W przypadkach przewidzianych w RODO przysługuje Ci też prawo do przenoszenia danych. Jeżeli podstawą przetwarzania jest prawnie uzasadniony interes, możesz wnieść sprzeciw z przyczyn związanych z Twoją szczególną sytuacją.</p>
<p>Aby skorzystać ze swoich praw, napisz na <a href="mailto:hello@sudio.pl">hello@sudio.pl</a>. Jeżeli uważasz, że Twoje dane są przetwarzane niezgodnie z prawem, możesz <a href="https://uodo.gov.pl/pl/526/2464">złożyć skargę do Prezesa Urzędu Ochrony Danych Osobowych</a>.</p>
HTML;
