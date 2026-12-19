<?php

namespace Flynt\Components\Offer;

use Flynt\FrontPage\Fields;
use Flynt\Utils\Asset;

add_filter('Flynt/addComponentData?name=Offer', function (array $data): array {
    if (empty($data['useStaticImage'])) {
        $data['aquarium'] = [
            'width' => 1280,
            'height' => 720,
            'video' => Asset::requireUrl('assets/videos/sudio-aquarium-loop.mp4'),
            'poster' => Asset::requireUrl('assets/videos/aquarium-poster.webp'),
        ];
    }
    return $data;
});

function getACFLayout(): array
{
    return Fields\section('offer', [
        Fields\action(),
        Fields\field('useStaticImage', 'Use Static Image', 'true_false', [
            'ui' => 1,
            'instructions' => 'Show the image below instead of the looping aquarium video.',
        ]),
        Fields\image(),
        Fields\field('stepsTitle', 'Steps Heading'),
        Fields\rows('steps', 'Project Steps', 'Add Step', [
            Fields\field('title', 'Step Title'),
            Fields\field('description', 'Description', 'textarea', ['rows' => 3]),
            Fields\field('note', 'Note'),
            Fields\field('highlight', 'Highlight Step', 'true_false', ['ui' => 1]),
        ]),
    ]);
}
