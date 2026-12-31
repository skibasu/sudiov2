<?php

defined('ABSPATH') || exit;

return [
    'pageTitle' => 'Strona główna',
    'menu' => [
        'projects' => 'Realizacje',
        'offer' => 'Oferta',
        'faq' => 'FAQ',
        'contact' => 'Kontakt',
    ],
    'home' => [
        'title' => "Dobrze zaprojektowane.\nSolidnie zbudowane.",
        'subtitle' => 'Dobra strona internetowa to znacznie więcej niż atrakcyjny wygląd. Stawiam na szybkość, '
            . 'responsywność, niezawodność oraz rozwiązania przygotowane z myślą o dalszym rozwoju Twojej firmy.',
        'button' => ['label' => 'Porozmawiajmy', 'target' => 'kontakt'],
        'secondaryButton' => ['label' => 'Zobacz realizacje', 'target' => 'realizacje'],
        'services' => [
            ['icon' => 'website', 'label' => "Strony\nInternetowe"],
            ['icon' => 'shop', 'label' => "Sklepy\nInternetowe"],
            ['icon' => 'landing', 'label' => "Strony\nproduktowe"],
            ['icon' => 'support', 'label' => 'Wsparcie'],
        ],
    ],
    'sections' => [
        'projects' => [
            'title' => 'Realizacje',
            'subtitle' => 'Wybrane projekty stron internetowych, które zrealizowałem dla moich klientów.',
            'projects' => [
                [
                    'title' => 'Studio Wood Yo',
                    'url' => 'https://px661515.pxcloud.pl/api/swy/',
                    'category' => 'Strona produktowa • Web Design',
                    'description' => 'Nowoczesna strona dla studia stolarskiego tworzącego dla muzyków.',
                    'buttonLabel' => 'Zobacz demo',
                ],
                [
                    'title' => 'Ace of Wheels',
                    'url' => 'https://px661515.pxcloud.pl/',
                    'category' => 'Strona usługowa • Web Design',
                    'description' => 'Strona serwisu rowerowego w Amsterdamie z cennikiem napraw i galerią warsztatu.',
                    'buttonLabel' => 'Zobacz demo',
                ],
                [
                    'title' => 'BioEnergetyka',
                    'url' => 'https://bioenergetyka.eu/',
                    'category' => 'Strona firmowa • Web Design',
                    'description' => 'Strona prezentująca rozwiązania z zakresu automatyki przemysłowej i elektroenergetyki.',
                    'buttonLabel' => 'Zobacz stronę',
                ],
            ],
        ],
        'offer' => [
            'title' => 'Oferta',
            'subtitle' => 'Zobacz demo swojej strony, zanim zdecydujesz się na współpracę. Projektuję też strony produktowe i strony kampanii reklamowych.',
            'button' => ['label' => 'Zgłoś projekt', 'target' => 'kontakt'],
            'stepsTitle' => 'Jak wygląda współpraca',
            'steps' => [
                [
                    'title' => 'Zgłoszenie',
                    'description' => 'W formularzu kontaktowym krótko opisujesz swój pomysł.',
                ],
                [
                    'title' => 'Ustalamy potrzeby',
                    'description' => 'Wysyłam Ci formularz z pytaniami o cele i funkcje strony. '
                        . 'W razie potrzeby omawiamy szczegóły.',
                ],
                [
                    'title' => 'Oferta i demo',
                    'description' => 'Otrzymujesz wycenę i wersję demo strony.',
                    'note' => 'Na tym etapie możesz zrezygnować bez kosztów.',
                    'highlight' => true,
                ],
                [
                    'title' => 'Realizacja',
                    'description' => 'Po Twojej akceptacji buduję pełną wersję strony zgodnie z ustaleniami.',
                ],
            ],
        ],
        'faq' => [
            'title' => 'Dobrze wiedzieć',
            'subtitle' => 'Odpowiedzi na najczęściej zadawane pytania. Dobrze wiedzieć przed rozpoczęciem współpracy.',
            'button' => ['label' => 'Zgłoś projekt', 'target' => 'kontakt'],
            'questions' => [
                [
                    'title' => 'Ile kosztuje stworzenie strony internetowej?',
                    'answer' => 'Każdy projekt wyceniam indywidualnie, w zależności od jego zakresu, '
                        . 'funkcjonalności i Twoich oczekiwań. Szczegółową ofertę otrzymasz wraz z wersją demo, '
                        . 'zanim zdecydujesz się na współpracę.',
                    'open' => true,
                ],
                [
                    'title' => 'Czy przygotowanie wersji demo jest bezpłatne?',
                    'answer' => 'Tak. Po ustaleniu, czego potrzebujesz, przygotuję demo i wycenę. Możesz wtedy ocenić '
                        . 'projekt i zrezygnować bez żadnych kosztów.',
                ],
                [
                    'title' => 'Co jeśli zaproponowany projekt mi się nie spodoba?',
                    'answer' => 'Powiedz mi, co Ci nie odpowiada. Może chodzić o układ, kolory albo sposób prezentacji '
                        . 'oferty. Omówimy, co warto zmienić. Na etapie demo możesz też zrezygnować bez opłat.',
                ],
                [
                    'title' => 'Czy strony budujesz z wykorzystaniem AI?',
                    'answer' => 'Tak. Korzystam z AI przy sprawdzaniu kodu i tworzeniu przykładowych grafik. '
                        . 'Obrazy w pierwszej wersji demo to propozycje. Możemy je zastąpić Twoimi zdjęciami '
                        . 'lub przygotować nowe grafiki dopasowane do Twojej marki i potrzeb projektu. '
                        . 'Układ i funkcje strony projektuję na podstawie rozmowy o Twojej firmie i jej klientach.',
                ],
                [
                    'title' => 'Ile trwa realizacja strony internetowej?',
                    'answer' => 'Termin podam razem z wyceną. Zależy między innymi od liczby podstron, potrzebnych '
                        . 'funkcji i tego, czy masz już gotowe teksty i zdjęcia.',
                ],
                [
                    'title' => 'Czy korzystasz z gotowych szablonów?',
                    'answer' => 'Projekt zaczynam od Twoich treści i celów. Korzystam ze sprawdzonych elementów, '
                        . 'takich jak formularze czy galerie, a wygląd i układ strony dopasowuję do Twojej '
                        . 'marki.',
                ],
                [
                    'title' => 'Czy każda strona posiada system WordPress (CMS)?',
                    'answer' => 'Tak. Każda strona ma panel WordPress, w którym możesz samodzielnie dodawać '
                        . 'realizacje, zmieniać zdjęcia i aktualizować ofertę.',
                ],
                [
                    'title' => 'Czy strona będzie przygotowana pod SEO?',
                    'answer' => 'Tak. Zadbam o czytelną strukturę nagłówków, tytuły i opisy podstron, szybkość '
                        . 'ładowania oraz wygodną obsługę na telefonie. Jeśli zależy Ci też na stałym '
                        . 'pozycjonowaniu, omówmy to przy wycenie.',
                ],
                [
                    'title' => 'Czy po zakończeniu projektu mogę liczyć na wsparcie?',
                    'answer' => 'Tak. Pierwszy miesiąc wsparcia po uruchomieniu strony jest w cenie projektu. '
                        . 'W tym czasie pokażę Ci, jak obsługiwać panel WordPress, i pomogę Ci po raz pierwszy '
                        . 'uzupełnić treści na stronie. Zakres i koszt dalszej opieki ustalimy indywidualnie.',
                ],
                [
                    'title' => 'Czy pomożesz mi w wyborze domeny i hostingu?',
                    'answer' => 'Tak. Pomogę Ci sprawdzić dostępność wybranej nazwy i dobrać hosting do rodzaju strony '
                        . 'oraz przewidywanego ruchu. Jeśli masz już hosting, sprawdzę, czy wystarczy do nowego '
                        . 'projektu.',
                ],
                [
                    'title' => 'Mam już stronę internetową. Czy możesz ją zmodernizować?',
                    'answer' => 'Tak. Podeślij mi adres strony i napisz, co chcesz poprawić. Sprawdzę, które elementy '
                        . 'warto zachować i czy wystarczy odświeżyć wygląd, czy potrzebne będą też zmiany w '
                        . 'kodzie.',
                ],
            ],
        ],
        'contact' => [
            'title' => 'Kontakt',
            'subtitle' => 'Opowiedz mi o swoim biznesie, potrzebach i oczekiwaniach. '
                . 'Pomogę Ci przełożyć je na skuteczne rozwiązania internetowe.',
            'detailsTitle' => 'Dane kontaktowe',
            'form' => [
                'name' => [
                    'label' => 'Imię',
                    'placeholder' => 'Np. Anna',
                    'desktopPlaceholder' => 'Imię',
                    'requiredMessage' => 'Wpisz imię.',
                    'invalidMessage' => 'Sprawdź treść tego pola.',
                ],
                'email' => [
                    'label' => 'E-mail',
                    'placeholder' => 'Np. anna@firma.pl',
                    'desktopPlaceholder' => 'E-mail',
                    'requiredMessage' => 'Wpisz adres e-mail.',
                    'invalidMessage' => 'Podaj poprawny adres e-mail, np. anna@firma.pl.',
                ],
                'company' => [
                    'label' => 'Firma lub strona internetowa (opcjonalnie)',
                    'placeholder' => 'Nazwa firmy lub adres WWW',
                    'desktopPlaceholder' => 'Firma lub strona internetowa (opcjonalnie)',
                    'invalidMessage' => 'Sprawdź treść tego pola.',
                ],
                'message' => [
                    'label' => 'Wiadomość',
                    'placeholder' => 'Napisz kilka słów o swoim projekcie…',
                    'desktopPlaceholder' => 'Wiadomość',
                    'requiredMessage' => 'Wpisz wiadomość.',
                    'tooShortMessage' => 'Wpisz co najmniej 10 znaków.',
                    'tooLongMessage' => 'Skróć wiadomość do 10 000 znaków.',
                    'invalidMessage' => 'Sprawdź treść tego pola.',
                ],
                'photos' => [
                    'label' => 'Dodaj pliki',
                    'remove' => 'Usuń',
                    'hint' => 'JPG, PNG, WebP do 5 MB na zdjęcie, łącznie do 15 MB. PDF do 25 MB na plik poza limitem zdjęć.',
                    'limit' => 'Możesz dodać maksymalnie 5 plików.',
                    'format' => 'Wybierz pliki w formacie JPG, PNG, WebP lub PDF.',
                    'size' => 'Każdy PDF może mieć do 25 MB, a zdjęcia do 5 MB każde i do 15 MB łącznie.',
                    'upload' => 'Nie udało się dodać plików. Wybierz pliki ponownie.',
                ],
                'buttonLabel' => 'Wyślij Wiadomość',
                'sendingLabel' => 'Wysyłanie…',
                'expiredMessage' => 'Sesja wygasła. Skopiuj wiadomość i odśwież stronę.',
                'privacyNotice' => 'Informacje o przetwarzaniu Twoich danych osobowych znajdziesz w',
                'privacyLinkLabel' => 'Polityce prywatności',
                'successMessage' => 'Dziękuję za wiadomość! Odpowiem tak szybko, jak tylko mogę. 🙂',
                'errorMessage' => 'Nie udało się wysłać wiadomości. Spróbuj ponownie.',
            ],
        ],
    ],
    'publicContact' => [
        'email' => 'hello@sudio.pl',
        'phone' => '+48 501 234 567',
        'location' => 'Wrocław, Polska',
    ],
];
