<?php

namespace Flynt\Components\NavigationMain;

use Flynt\Utils\Options;
use Timber\Timber;

add_action('init', function (): void {
    register_nav_menus([
        'navigation_main' => __('Navigation Main', 'flynt')
    ]);
});

add_filter('Flynt/addComponentData?name=NavigationMain', function (array $data): array {
    $data['menu'] = Timber::get_menu('navigation_main');
    $data['homeLink'] = is_front_page() ? '#home' : \Flynt\Languages\url() . '#home';
    if (is_front_page() || is_privacy_policy()) {
        $data['languages'] = \Flynt\Languages\urls(is_privacy_policy());
        $data['activeLanguage'] = \Flynt\Languages\text('pl', 'en');
    }
    $logoId = get_theme_mod('custom_logo');
    if ($logoId) {
        $data['logo'] = [
            'src' => wp_get_attachment_image_url($logoId, 'full'),
            'alt' => get_bloginfo('name'),
        ];
    }

    return $data;
});

Options::addTranslatable('NavigationMain', [
    [
        'label' => __('Labels', 'flynt'),
        'name' => 'labelsTab',
        'type' => 'tab',
        'placement' => 'top',
        'endpoint' => 0
    ],
    [
        'label' => '',
        'name' => 'labels',
        'type' => 'group',
        'sub_fields' => [
            [
                'label' => __('Aria Label', 'flynt'),
                'name' => 'ariaLabel',
                'type' => 'text',
                'default_value' => __('Main Navigation', 'flynt'),
                'required' => 1,
                'wrapper' => [
                    'width' => '50',
                ],
            ],
        ],
    ],
]);
