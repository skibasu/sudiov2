<?php

namespace Flynt\Components\Faq;

use Flynt\FrontPage\Fields;
use Flynt\Utils\Asset;

add_filter('Flynt/addComponentData?name=Faq', function (array $data): array {
    if (empty($data['useStaticImage'])) {
        $data['cradle'] = [
            'width' => 1536,
            'height' => 864,
            'video' => Asset::requireUrl('assets/videos/sudio-newton-alpha.webm'),
            'poster' => Asset::requireUrl('assets/videos/sudio-newton-poster.webp'),
            'alpha' => true,
        ];
    }
    return $data;
});

function getACFLayout(): array
{
    return Fields\section('faq', [
        Fields\action(),
        Fields\field('useStaticImage', 'Use Static Image', 'true_false', [
            'ui' => 1,
            'instructions' => 'Show the image below instead of the looping Newton’s cradle video.',
        ]),
        Fields\image(),
        Fields\rows('questions', 'Questions and Answers', 'Add Question', [
            Fields\field('title', 'Question'),
            Fields\field('answer', 'Answer', 'textarea', ['rows' => 4]),
            Fields\field('open', 'Open by Default', 'true_false', ['ui' => 1]),
        ]),
    ]);
}
