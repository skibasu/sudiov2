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
            ['icon' => 'landing', 'label' => "Landing\nPage"],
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
                    'tags' => [['label' => 'UI/UX Design'], ['label' => 'Development'], ['label' => 'Responsive']],
                ],
                [
                    'title' => 'Ace of Wheels',
                    'url' => 'https://px661515.pxcloud.pl/',
                    'category' => 'Strona usługowa • Web Design',
                    'description' => 'Strona serwisu rowerowego w Amsterdamie z cennikiem napraw i galerią warsztatu.',
                    'tags' => [['label' => 'UI/UX Design'], ['label' => 'Development'], ['label' => 'Responsive']],
                ],
                [
                    'title' => 'BioEnergetyka',
                    'url' => 'https://bioenergetyka.eu/',
                    'category' => 'Strona firmowa • Web Design',
                    'description' => 'Strona prezentująca rozwiązania z zakresu automatyki przemysłowej i elektroenergetyki.',
                    'tags' => [['label' => 'UI/UX Design'], ['label' => 'Development'], ['label' => 'Responsive']],
                ],
            ],
        ],
        'offer' => [
            'title' => 'Oferta',
            'subtitle' => 'Zobacz demo swojej strony, zanim zdecydujesz się na współpracę.',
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
                ['title' => 'Czy przygotowanie wersji demo jest bezpłatne?'],
                ['title' => 'Co jeśli zaproponowany projekt mi się nie spodoba?'],
                ['title' => 'Czy strony budujesz z wykorzystaniem AI?'],
                ['title' => 'Ile trwa realizacja strony internetowej?'],
                ['title' => 'Czy korzystasz z gotowych szablonów?'],
                ['title' => 'Czy każda strona posiada system WordPress (CMS)?'],
                ['title' => 'Czy strona będzie przygotowana pod SEO?'],
                ['title' => 'Czy po zakończeniu projektu mogę liczyć na wsparcie?'],
                ['title' => 'Czy pomożesz mi w wyborze domeny i hostingu?'],
                ['title' => 'Mam już stronę internetową. Czy możesz ją zmodernizować?'],
            ],
        ],
        'contact' => [
            'title' => 'Kontakt',
            'subtitle' => 'Opowiedz mi o swoim biznesie, potrzebach i oczekiwaniach. '
                . 'Pomogę Ci przełożyć je na skuteczne rozwiązania internetowe.',
            'detailsTitle' => 'Dane kontaktowe',
            'form' => [
                'name' => ['label' => 'Imię', 'placeholder' => 'Np. Anna'],
                'email' => ['label' => 'E-mail', 'placeholder' => 'Np. anna@firma.pl'],
                'company' => [
                    'label' => 'Firma lub strona internetowa (opcjonalnie)',
                    'placeholder' => 'Nazwa firmy lub adres WWW',
                ],
                'message' => ['label' => 'Wiadomość', 'placeholder' => 'Napisz kilka słów o swoim projekcie…'],
                'buttonLabel' => 'Wyślij Wiadomość',
                'successMessage' => 'Dziękuję za wiadomość',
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
