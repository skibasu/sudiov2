<?php

namespace Flynt\Components\Contact;

use Flynt\FrontPage\Fields;

require_once __DIR__ . '/photos.php';
require_once __DIR__ . '/submit.php';

function getACFLayout(): array
{
    $defaults = (require get_template_directory() . '/config/front-page.php')['sections']['contact']['form'];
    $english = (require get_template_directory() . '/config/english.php')['sections']['contact']['form'];
    $text = static fn(string $key, string $label, array $values): array => Fields\field($key, $label, 'text', [
        'required' => 1,
        'default_value' => $values[$key],
        'wrapper' => ['width' => 50],
    ]);
    $inputs = [];
    foreach (['name' => 'First Name', 'email' => 'Email', 'company' => 'Company', 'message' => 'Message'] as $name => $label) {
        $values = $defaults[$name];
        $fields = [
            Fields\field('label', 'Label'),
            Fields\field('placeholder', 'Mobile and Tablet Placeholder', 'text', ['wrapper' => ['width' => 50]]),
            Fields\field('desktopPlaceholder', 'Desktop Placeholder', 'text', [
                'default_value' => $values['desktopPlaceholder'],
                'wrapper' => ['width' => 50],
            ]),
        ];
        if ($name !== 'company') {
            $fields[] = $text('requiredMessage', 'Required Field Error', $values);
        }
        $fields[] = $text('invalidMessage', 'Invalid Value Error', $values);
        if ($name === 'message') {
            $fields[] = $text('tooShortMessage', 'Too Short Error', $values);
            $fields[] = $text('tooLongMessage', 'Too Long Error', $values);
        }
        $inputs[] = Fields\field($name, $label, 'group', ['sub_fields' => $fields]);
    }

    return Fields\section('contact', [
        Fields\image(),
        Fields\field('detailsTitle', 'Contact Details Heading', 'text', [
            'instructions' => 'Edit the public contact details and form recipient under General Settings → Contact.',
        ]),
        Fields\field('form', 'Form', 'group', [
            'sub_fields' => [
                ...$inputs,
                Fields\field('photos', 'Attachments', 'group', [
                    'sub_fields' => [
                        $text('label', 'Add Files Label', $defaults['photos']),
                        $text('remove', 'Remove Label', $defaults['photos']),
                        $text('hint', 'File Requirements', $defaults['photos']),
                        $text('limit', 'File Count Error', $defaults['photos']),
                        $text('format', 'File Format Error', $defaults['photos']),
                        $text('size', 'File Size Error', $defaults['photos']),
                        $text('upload', 'Upload Error', $defaults['photos']),
                    ],
                ]),
                $text('buttonLabel', 'Button Label', $defaults),
                $text('sendingLabel', 'Sending Label', $defaults),
                $text('privacyNotice', 'Privacy Notice Before Link', $defaults) + [
                    'default_value_en' => $english['privacyNoticeEn'],
                ],
                $text('privacyLinkLabel', 'Privacy Link Label', $defaults) + [
                    'default_value_en' => $english['privacyLinkLabelEn'],
                ],
                $text('successMessage', 'Success Message', $defaults),
                $text('errorMessage', 'Error Message', $defaults),
                $text('expiredMessage', 'Session Expired Error', $defaults),
            ],
        ]),
    ]);
}

add_filter('Flynt/addComponentData?name=Contact', function (array $data): array {
    $data['privacyUrl'] = get_privacy_policy_url() ? \Flynt\Languages\url(true) : '';
    $data['endpoint'] = admin_url('admin-ajax.php');
    $data['nonce'] = wp_create_nonce('sudio_contact');
    $data['limits'] = LIMITS;
    $data['photoLimits'] = [
        'count' => ATTACHMENT_LIMIT,
        'bytes' => PHOTO_BYTES,
        'pdfBytes' => PDF_BYTES,
        'total' => PHOTO_TOTAL_BYTES,
        'accept' => implode(',', array_keys(ATTACHMENT_TYPES)),
    ];
    $data['messageMin'] = MESSAGE_MIN;
    $data['details'] = [];
    foreach (['email' => 'E-MAIL', 'phone' => 'TELEFON', 'location' => 'LOKALIZACJA'] as $field => $label) {
        $value = \Flynt\Utils\Options::getGlobal('Contact', $field);
        if (\Flynt\Languages\english()) {
            $label = ['email' => 'EMAIL', 'phone' => 'PHONE', 'location' => 'LOCATION'][$field];
            if ($field === 'location') {
                $value = \Flynt\Utils\Options::getGlobal('Contact', 'locationEn') ?: $value;
            }
        }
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
