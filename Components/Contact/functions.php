<?php

namespace Flynt\Components\Contact;

use Flynt\FrontPage\Fields;

function getACFLayout(): array
{
    $inputs = [];
    foreach (['name' => 'First Name', 'email' => 'Email', 'company' => 'Company', 'message' => 'Message'] as $name => $label) {
        $inputs[] = Fields\field($name, $label, 'group', [
            'sub_fields' => [
                Fields\field('label', 'Label', 'text', ['wrapper' => ['width' => 50]]),
                Fields\field('placeholder', 'Placeholder', 'text', ['wrapper' => ['width' => 50]]),
            ],
        ]);
    }

    return Fields\section('contact', [
        Fields\image(),
        Fields\field('detailsTitle', 'Contact Details Heading', 'text', [
            'instructions' => 'Edit the public contact details and form recipient under General Settings → Contact.',
        ]),
        Fields\field('form', 'Form', 'group', [
            'sub_fields' => [
                ...$inputs,
                Fields\field('buttonLabel', 'Button Label'),
                Fields\field('successMessage', 'Success Message'),
                Fields\field('errorMessage', 'Error Message'),
            ],
        ]),
    ]);
}

add_filter('Flynt/addComponentData?name=Contact', function (array $data): array {
    $data['details'] = [];
    foreach (['email' => 'E-MAIL', 'phone' => 'TELEFON', 'location' => 'LOKALIZACJA'] as $field => $label) {
        $value = \Flynt\Utils\Options::getGlobal('Contact', $field);
        if ($value) {
            $detail = ['icon' => $field, 'label' => $label, 'value' => $value];
            if ($field === 'phone') {
                $number = preg_replace('/[^0-9+]/', '', $value);
                if (preg_match('/^\+?[0-9]+$/', $number)) {
                    $detail['href'] = 'tel:' . $number;
                }
            }
            $data['details'][] = $detail;
        }
    }

    return $data;
});
