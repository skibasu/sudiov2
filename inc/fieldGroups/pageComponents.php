<?php

namespace Flynt\FrontPage;

use ACFComposer\ACFComposer;
use Flynt\Components;

const HOME_KEY = 'field_sudioFront_sudioHome';
const SECTIONS_KEY = 'field_sudioFront_pageComponents';
const SECTIONS = [
    'home' => ['anchor' => 'home', 'label' => 'Home'],
    'projects' => ['anchor' => 'realizacje', 'label' => 'Projects'],
    'offer' => ['anchor' => 'oferta', 'label' => 'Offer'],
    'faq' => ['anchor' => 'faq', 'label' => 'FAQ'],
    'contact' => ['anchor' => 'kontakt', 'label' => 'Contact'],
];

add_action('Flynt/afterRegisterComponents', function (): void {
    $pages = ['param' => 'post_type', 'operator' => '==', 'value' => 'page'];
    $front = ['param' => 'page_type', 'operator' => '==', 'value' => 'front_page'];

    ACFComposer::registerFieldGroup([
        'name' => 'sudioFront',
        'title' => 'Front Page',
        'style' => 'seamless',
        'fields' => [
            Components\Home\getACFGroup(),
            [
                'name' => 'pageComponents',
                'label' => 'Section Order',
                'instructions' => 'Drag a section header to reorder sections. Edit the menu separately under Appearance → Menus.',
                'type' => 'flexible_content',
                'required' => 1,
                'min' => 4,
                'max' => 4,
                'button_label' => 'Add Section',
                'layouts' => [
                    Components\Projects\getACFLayout(),
                    Components\Offer\getACFLayout(),
                    Components\Faq\getACFLayout(),
                    Components\Contact\getACFLayout(),
                ],
            ],
        ],
        'location' => [[$pages, $front]],
    ]);

    ACFComposer::registerFieldGroup([
        'name' => 'sudioSeo',
        'title' => 'Search Appearance',
        'fields' => [
            Fields\field('seoTitle', 'SEO Title', 'text', [
                'default_value' => 'Sudio – projektowanie stron i sklepów internetowych we Wrocławiu',
            ]),
            Fields\field('seoDescription', 'Meta Description', 'textarea', [
                'rows' => 3,
                'default_value' => 'Projektuję i tworzę strony internetowe, sklepy i landing page. '
                    . 'Zobacz realizacje Sudio i zamów demo swojej strony przed podjęciem decyzji.',
            ]),
        ],
        'location' => [[$pages, $front]],
    ]);

    $front['operator'] = '!=';
    ACFComposer::registerFieldGroup([
        'name' => 'pageComponents',
        'title' => __('Page Components', 'flynt'),
        'style' => 'seamless',
        'fields' => [
            [
                'name' => 'pageComponents',
                'label' => __('Page Components', 'flynt'),
                'type' => 'flexible_content',
                'button_label' => __('Add Component', 'flynt'),
                'layouts' => [Components\BlockWysiwyg\getACFLayout()],
            ],
        ],
        'location' => [[$pages, $front]],
    ]);
});

function validSections($rows): bool
{
    if (!is_array($rows)) {
        return false;
    }

    unset($rows['acfcloneindex']);
    $remaining = SECTIONS;
    unset($remaining['home']);
    foreach ($rows as $row) {
        $layout = $row['acf_fc_layout'] ?? null;
        if (!is_string($layout) || !isset($remaining[$layout]) || !empty($row['acf_fc_layout_disabled'])) {
            return false;
        }
        unset($remaining[$layout]);
    }

    return !$remaining;
}

add_filter('acf/validate_value/key=' . SECTIONS_KEY, function ($valid, $value) {
    if ($valid !== true || validSections($value)) {
        return $valid;
    }
    return __('Enable Projects, Offer, FAQ and Contact exactly once each.', 'flynt');
}, 10, 2);

add_filter('acf/pre_update_value', function ($check, $value, $postId, $field) {
    if ($field['key'] === SECTIONS_KEY && !validSections($value)) {
        return false;
    }
    return $check;
}, 10, 4);
