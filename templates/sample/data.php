<?php

defined('ABSPATH') || exit;

$sections = (require get_template_directory() . '/config/front-page.php')['sections'];

return [
    'eyebrow' => 'SUDIO    /    01    KOMPONENTY',
    'title' => 'Komponenty',
    'description' => 'Komponenty Sudio do ponownego użycia, ze stanami i edytowalnymi właściwościami.',
    'groups' => [
        'navigation' => [
            'title' => '01 / Nawigacja',
            'description' => 'Logo, linki i nagłówek. Właściwość Aktywna strona ustawia wyróżnienie w nawigacji.',
        ],
        'actions' => [
            'title' => '02 / Przyciski i slider',
            'description' => 'Przycisk z edytowalnym tekstem. Wskaźnik slidera zawsze pokazuje trzy kropki.',
        ],
        'cards' => [
            'title' => '03 / Karty',
            'description' => 'Cart to karta informacyjna bez interakcji. '
                . 'Ikonę i tekst można zmienić w panelu właściwości.',
        ],
        'fields' => [
            'title' => '04 / Formularze',
            'description' => 'Hover i Focus współdzielą kolory menu. '
                . 'Błąd ma czerwony obrys i wypełnienie o kryciu 12%.',
        ],
        'faq' => [
            'title' => '05 / FAQ',
            'description' => 'FAQCart korzysta z istniejącego Question. FAQList układa pytania jedno pod drugim.',
        ],
        'steps' => [
            'title' => '06 / Kroki oferty',
            'description' => 'OfertCart / Edytowalny numer, tytuł i opis etapu. '
                . 'Wariant wyróżniony ma limonkowy separator.',
        ],
    ],
    'links' => [
        ['title' => 'Realizacje', 'link' => home_url('/#realizacje')],
        ['title' => 'Oferta', 'link' => home_url('/#oferta')],
        ['title' => 'FAQ', 'link' => home_url('/#faq')],
        ['title' => 'Kontakt', 'link' => home_url('/#kontakt')],
    ],
    'button' => 'Porozmawiajmy',
    'services' => [
        ['icon' => 'website', 'label' => "Strony\nInternetowe"],
        ['icon' => 'support', 'label' => 'Wsparcie'],
        ['icon' => 'shop', 'label' => "Sklepy\nInternetowe"],
    ],
    'contacts' => [
        ['icon' => 'email', 'label' => 'E-MAIL', 'value' => 'hello@sudio.pl'],
        ['icon' => 'phone', 'label' => 'TELEFON', 'value' => '+48 501 234 567'],
        ['icon' => 'location', 'label' => 'LOKALIZACJA', 'value' => 'Wrocław, Polska'],
    ],
    'tag' => 'Development',
    'fields' => [
        'email' => ['title' => 'Input', 'label' => 'E-mail', 'error' => 'Podaj poprawny adres e-mail.'],
        'textarea' => ['title' => 'Textarea', 'label' => 'Wiadomość', 'error' => 'Wpisz treść wiadomości.'],
    ],
    'questions' => $sections['faq']['questions'],
    'steps' => $sections['offer']['steps'],
];
