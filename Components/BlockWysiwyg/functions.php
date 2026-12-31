<?php

namespace Flynt\Components\BlockWysiwyg;

function getACFLayout(): array
{
    return [
        'name' => 'blockWysiwyg',
        'label' => __('Block: Wysiwyg', 'flynt'),
        'sub_fields' => [
            [
                'label' => __('Content', 'flynt'),
                'name' => 'contentTab',
                'type' => 'tab',
                'placement' => 'top',
                'endpoint' => 0,
            ],
            [
                'label' => __('Text', 'flynt'),
                'name' => 'contentHtml',
                'type' => 'wysiwyg',
                'delay' => 0,
                'media_upload' => 0,
                'required' => 1,
            ],
            ['label' => 'English', 'name' => 'englishTab', 'type' => 'tab', 'placement' => 'top'],
            [
                'label' => 'Text (EN)',
                'name' => 'contentHtmlEn',
                'type' => 'wysiwyg',
                'media_upload' => 0,
            ],
        ]
    ];
}
