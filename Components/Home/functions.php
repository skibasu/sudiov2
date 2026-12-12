<?php

namespace Flynt\Components\Home;

use Flynt\FrontPage\Fields;

function getACFGroup(): array
{
    return Fields\field('sudioHome', 'Home', 'group', [
        'instructions' => 'Home always appears first and uses the #home anchor.',
        'sub_fields' => [
            ...Fields\heading(),
            Fields\action(),
            Fields\action('secondaryButton', 'Secondary Button'),
            Fields\image('image', 'Mobile and Tablet Image'),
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
