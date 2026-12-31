<?php

namespace Flynt\Components\Footer;

use Flynt\FrontPage\Fields;
use Flynt\Utils\Options;

const DEFAULT_TEXT = '© [date] Sudio.';

add_action('Flynt/afterRegisterComponents', function (): void {
    Options::addGlobal('Footer', [
        Fields\field('copyrightEn', 'Footer Text (EN)'),
        Fields\field('copyright', 'Footer Text', 'text', [
            'default_value' => DEFAULT_TEXT,
            'instructions' => 'Use [date] for the current year in the site time zone.',
        ]),
    ], 'Footer');
});

add_filter('Flynt/addComponentData?name=Footer', function (array $data): array {
    if (\Flynt\Languages\english() && !empty($data['copyrightEn'])) {
        $data['copyright'] = $data['copyrightEn'];
    }
    $data['copyright'] = str_replace('[date]', wp_date('Y'), $data['copyright'] ?? DEFAULT_TEXT);
    $data['privacyUrl'] = get_privacy_policy_url() ? \Flynt\Languages\url(true) : '';
    $data['topLink'] = is_front_page() ? '#home' : '#top';
    $data['homeLink'] = is_front_page() ? '#home' : \Flynt\Languages\url() . '#home';
    $data['logoUrl'] = wp_get_attachment_image_url((int) get_theme_mod('custom_logo'), 'full');
    return $data;
});
