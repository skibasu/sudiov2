<?php

namespace Flynt\Components\Home;

use Flynt\FrontPage\Fields;
use Flynt\Utils\Asset;

add_filter('Flynt/addComponentData?name=Home', function (array $data): array {
    if (empty($data['mobileImage'])) {
        $data['mobileImage'] = [
            'src' => Asset::requireUrl('assets/images/screens/sudio-laptop-m.webp'),
            'width' => 960,
            'height' => 585,
        ];
    }
    $data['slides'] = [];
    foreach (glob(__DIR__ . '/slides/*.svg') as $file) {
        $data['slides'][] = Asset::requireUrl('Components/Home/slides/' . basename($file));
    }
    return $data;
});

function getACFGroup(): array
{
    return Fields\field('sudioHome', 'Home', 'group', [
        'instructions' => 'Home always appears first and uses the #home anchor.',
        'sub_fields' => [
            ...Fields\heading(),
            Fields\action(),
            Fields\action('secondaryButton', 'Secondary Button'),
            array_replace(Fields\image('mobileImage', 'Mobile Image'), [
                'instructions' => 'Leave empty to use the animated Sudio laptop. Other photos need their own screen alignment.',
            ]),
            Fields\image('image', 'Tablet Image'),
            Fields\image('desktopImage', 'Desktop Image'),
            Fields\rows('services', 'Services', 'Add Service', [
                Fields\field('label', 'Service Name', 'textarea', ['rows' => 2]),
                Fields\field('icon', 'Icon', 'select', [
                    'choices' => [
                        'website' => 'Website',
                        'shop' => 'Online Store',
                        'landing' => 'Landing Page',
                        'support' => 'Support',
                    ],
                ]),
            ]),
        ],
    ]);
}
