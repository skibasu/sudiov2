<?php

namespace Flynt\Components\Faq;

use Flynt\FrontPage\Fields;
use Flynt\Utils\Asset;

add_filter('Flynt/addComponentData?name=Faq', function (array $data): array {
    $data['cradle'] = [
        'width' => 1536,
        'height' => 864,
        'video' => Asset::requireUrl('assets/videos/sudio-newton-alpha.webm'),
        'poster' => Asset::requireUrl('assets/videos/sudio-newton-poster.webp'),
        'alpha' => true,
    ];
    return $data;
});

function getACFLayout(): array
{
    return Fields\section('faq', [
        Fields\action(),
        Fields\rows('questions', 'Questions and Answers', 'Add Question', [
            Fields\field('title', 'Question'),
            Fields\field('answer', 'Answer', 'textarea', ['rows' => 4]),
            Fields\field('open', 'Open by Default', 'true_false', ['ui' => 1]),
        ]),
    ]);
}
