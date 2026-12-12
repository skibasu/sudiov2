<?php

namespace Flynt\Components\Projects;

use Flynt\FrontPage\Fields;

function getACFLayout(): array
{
    return Fields\section('projects', [
        Fields\image('deskImage', 'Desk Image'),
        Fields\rows('projects', 'Projects', 'Add Project', [
            Fields\field('title', 'Project Name'),
            Fields\field('category', 'Category'),
            Fields\field('description', 'Description', 'textarea', ['rows' => 3]),
            Fields\image(),
            Fields\field('url', 'Project URL', 'url'),
            Fields\rows('tags', 'Scope of Work', 'Add Tag', [
                Fields\field('label', 'Label'),
            ]),
        ]),
    ]);
}
