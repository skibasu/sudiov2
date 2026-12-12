<?php

namespace Flynt\Components\Offer;

use Flynt\FrontPage\Fields;

function getACFLayout(): array
{
    return Fields\section('offer', [
        Fields\action(),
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
