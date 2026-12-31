<?php

namespace Flynt\Components\Home;

use Flynt\FrontPage\Fields;
use Flynt\Utils\Asset;

add_filter('Flynt/addComponentData?name=Home', function (array $data): array {
    $data['artwork'] = [
        'mobile' => Asset::requireUrl('assets/bgr/home-mobile.webp'),
        'tablet' => Asset::requireUrl('assets/bgr/home-tablet.webp'),
        'desktop' => Asset::requireUrl('assets/bgr/home-desktop.webp'),
    ];
    $data['slides'] = [];
    $folder = \Flynt\Languages\text('slides/', 'slides/en/');
    foreach (glob(__DIR__ . '/' . $folder . '*.svg') as $file) {
        $data['slides'][] = Asset::requireUrl('Components/Home/' . $folder . basename($file));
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
            Fields\rows('services', 'Services', 'Add Service', [
                Fields\field('label', 'Service Name', 'textarea', ['rows' => 2]),
                Fields\field('icon', 'Icon', 'select', [
                    'choices' => [
                        'website' => 'Website',
                        'shop' => 'Online Store',
                        'landing' => 'Product Pages',
                        'support' => 'Support',
                    ],
                ]),
            ]),
        ],
    ]);
}
