<?php

namespace Flynt\Components\Projects;

use Flynt\FrontPage\Fields;
use Flynt\Utils\Asset;

add_filter('Flynt/addComponentData?name=Projects', function (array $data): array {
    $data['desk'] = Asset::requireUrl('assets/bgr/projects.webp');
    return $data;
});

function screenshot(string $name, string $label, string $dimensions): array
{
    $main = $name === 'image';
    return array_replace(Fields\image($name, $label), [
        'mime_types' => 'webp',
        'instructions' => "WebP · Recommended size: {$dimensions}. "
            . ($main ? 'Set the alt text in the Media Library.' : 'Defaults to the main image.'),
        'wrapper' => ['width' => $main ? 100 : 33],
    ]);
}

function getACFLayout(): array
{
    return Fields\section('projects', [
        Fields\rows('projects', 'Projects', 'Add Project', [
            Fields\field('title', 'Project Name'),
            Fields\field('category', 'Category'),
            Fields\field('description', 'Description', 'textarea', ['rows' => 3]),
            screenshot('image', 'Main Image', '1440 × 708'),
            screenshot('laptopImage', 'Laptop Screenshot', '1280 × 686'),
            screenshot('tabletImage', 'Tablet Screenshot', '768 × 1040'),
            screenshot('mobileImage', 'Mobile Screenshot', '390 × 808'),
            Fields\field('buttonLabel', 'Button Label', 'text', ['wrapper' => ['width' => 50]]),
            Fields\field('url', 'Button URL', 'url', ['wrapper' => ['width' => 50]]),
        ]),
    ]);
}
