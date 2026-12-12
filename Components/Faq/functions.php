<?php

namespace Flynt\Components\Faq;

use Flynt\FrontPage\Fields;

function getACFLayout(): array
{
    return Fields\section('faq', [
        Fields\action(),
        Fields\image(),
        Fields\rows('questions', 'Questions and Answers', 'Add Question', [
            Fields\field('title', 'Question'),
            Fields\field('answer', 'Answer', 'textarea', ['rows' => 4]),
            Fields\field('open', 'Open by Default', 'true_false', ['ui' => 1]),
        ]),
    ]);
}
