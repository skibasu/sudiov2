<?php

namespace Flynt\FrontPage;

use Flynt\Utils\Options;

add_filter('acf/validate_options_page', function (array $page): array {
    if ($page['menu_slug'] === 'GlobalOptions') {
        $page['menu_title'] = $page['page_title'] = 'General Settings';
    }
    if ($page['menu_slug'] === 'GlobalOptions-Contact') {
        $page['page_title'] = 'General Settings — Contact';
    }
    if ($page['menu_slug'] === 'GlobalOptions-Footer') {
        $page['page_title'] = 'General Settings — Footer';
    }
    if (in_array($page['menu_slug'], ['GlobalOptions', 'GlobalOptions-Contact', 'GlobalOptions-Footer'], true)) {
        $page['capability'] = 'manage_options';
    }
    return $page;
});

add_action('Flynt/afterRegisterComponents', function (): void {
    Options::addGlobal('Contact', [
        Fields\field('email', 'Public Email', 'email'),
        Fields\field('phone', 'Phone'),
        Fields\field('location', 'Location'),
        Fields\field('locationEn', 'Location (EN)'),
        Fields\field('recipient', 'Form Recipient', 'email', [
            'instructions' => 'Messages go to this private email address. It is never shown on the website.',
        ]),
    ], 'Contact');
});

// Preserve values saved before the Contact option group was renamed, including intentionally empty fields.
add_action('admin_init', function (): void {
    if (!current_user_can('manage_options') || get_option('sudio_contact_keys_migrated')) {
        return;
    }

    foreach (['email', 'phone', 'location', 'recipient'] as $name) {
        $legacy = get_option('options_global_Kontakt_' . $name, null);
        $option = 'options_global_Contact_' . $name;
        if ($legacy === null || get_option($option, null) !== null) {
            continue;
        }

        update_field('field_global_Contact_' . $name, $legacy, 'option');
        if (get_option($option, null) === null) {
            return;
        }
    }

    update_option('sudio_contact_keys_migrated', 1);
});
