<?php

namespace Flynt\FrontPage\Fields;

use const Flynt\FrontPage\SECTIONS;

function field(string $name, string $label, string $type = 'text', array $settings = []): array
{
    return compact('name', 'label', 'type') + $settings;
}

function heading(): array
{
    return [
        field('title', 'Title', 'textarea', ['rows' => 2]),
        field('subtitle', 'Subtitle', 'textarea', ['rows' => 3]),
    ];
}

function image(string $name = 'image', string $label = 'Image'): array
{
    return field($name, $label, 'image', [
        'return_format' => 'array',
        'preview_size' => 'medium',
        'instructions' => 'Set the alt text in the Media Library.',
    ]);
}

function action(string $name = 'button', string $label = 'Button'): array
{
    return field($name, $label, 'group', [
        'sub_fields' => [
            field('label', 'Label', 'text', ['wrapper' => ['width' => 50]]),
            field('target', 'Target Section', 'select', [
                'choices' => array_column(SECTIONS, 'label', 'anchor'),
                'wrapper' => ['width' => 50],
            ]),
        ],
    ]);
}

function rows(string $name, string $label, string $add, array $fields): array
{
    return field($name, $label, 'repeater', [
        'layout' => 'block',
        'button_label' => $add,
        'sub_fields' => $fields,
    ]);
}

function section(string $name, array $fields): array
{
    return [
        'name' => $name,
        'label' => SECTIONS[$name]['label'],
        'display' => 'block',
        'min' => 1,
        'max' => 1,
        'sub_fields' => [...heading(), ...$fields],
    ];
}
