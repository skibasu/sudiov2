<?php

namespace Flynt\Languages;

use Flynt\FrontPage\Fields;

// Resolve both languages to the same WordPress records, without changing admin URLs.
add_action('parse_request', static function (\WP $wp): void {
    $routes = [
        'en' => 'page_on_front',
        'en/privacy-policy' => 'wp_page_for_privacy_policy',
    ];
    $path = trim($wp->request, '/');
    if (!isset($routes[$path])) {
        return;
    }
    $id = (int) get_option($routes[$path]);
    if (!$id || get_post_status($id) !== 'publish') {
        return;
    }
    $wp->query_vars = ['page_id' => $id, 'sudio_language' => 'en'];
    add_filter('redirect_canonical', '__return_false');
});

function english(): bool
{
    return get_query_var('sudio_language') === 'en';
}

function text(string $pl, string $en): string
{
    return english() ? $en : $pl;
}

function urls(bool $policy = false): array
{
    return [
        'pl' => $policy ? get_privacy_policy_url() : home_url('/'),
        'en' => home_url($policy ? '/en/privacy-policy/' : '/en/'),
    ];
}

function url(bool $policy = false): string
{
    return urls($policy)[english() ? 'en' : 'pl'];
}

add_action('wp', static function (): void {
    if (!is_front_page() && !is_privacy_policy()) {
        return;
    }
    if (english() && is_privacy_policy()) {
        add_filter('document_title_parts', static function ($parts) {
            $parts['title'] = get_field('privacyTitleEn', get_queried_object_id()) ?: 'Privacy Policy';
            return $parts;
        });
    }
    $links = urls(is_privacy_policy());
    add_filter('language_attributes', static function ($attributes) {
        return preg_replace('/\blang="[^"]*"/', 'lang="' . text('pl', 'en') . '"', $attributes);
    });
    add_filter('get_canonical_url', static function ($canonical, $post) {
        return $post->ID === get_queried_object_id() ? url(is_privacy_policy()) : $canonical;
    }, 10, 2);
    add_action('wp_head', static function () use ($links): void {
        foreach ($links + ['x-default' => $links['pl']] as $language => $link) {
            printf('<link rel="alternate" hreflang="%s" href="%s">' . PHP_EOL, esc_attr($language), esc_url($link));
        }
    });
});

function localized(array $data): array
{
    foreach ($data as $key => $value) {
        if (is_array($value)) {
            $data[$key] = localized($value);
        } elseif (is_string($key) && str_ends_with($key, 'En')) {
            if (english() && is_string($value) && trim($value) !== '') {
                $data[substr($key, 0, -2)] = $value;
            }
            unset($data[$key]);
        }
    }
    return $data;
}

// Preserve existing field keys. Every repeater row owns both languages and one set of media.
function bilingual(array $fields): array
{
    $pl = [];
    $en = [];
    $shared = [];
    foreach ($fields as $field) {
        if (isset($field['sub_fields'])) {
            $field['sub_fields'] = bilingual($field['sub_fields']);
        }
        if (!in_array($field['type'], ['text', 'textarea', 'wysiwyg'], true)) {
            $shared[] = $field;
            continue;
        }
        $englishDefault = $field['default_value_en'] ?? null;
        unset($field['default_value_en']);
        $pl[] = $field;
        $field['name'] .= 'En';
        $field['required'] = 0;
        unset($field['default_value']);
        if ($englishDefault !== null) {
            $field['default_value'] = $englishDefault;
        }
        $en[] = $field;
    }
    if (!$pl) {
        return $shared;
    }

    $tab = static fn ($name, $label) => Fields\field($name, $label, 'tab', ['placement' => 'top']);
    return [
        $tab('polishTab', 'PL'), ...$pl,
        $tab('englishTab', 'EN'), ...$en,
        ...($shared ? [$tab('sharedTab', 'Shared'), ...$shared] : []),
    ];
}

add_filter('wp_get_nav_menu_items', static function ($items, $menu) {
    $locations = get_nav_menu_locations();
    if (is_admin() || (int) ($locations['navigation_main'] ?? 0) !== $menu->term_id) {
        return $items;
    }
    foreach ($items as $item) {
        if (english()) {
            $item->title = get_field('menuLabelEn', $item->ID) ?: $item->title;
        }
        if (is_privacy_policy() && str_starts_with($item->url, '#')) {
            $item->url = url() . $item->url;
        }
    }
    return $items;
}, 10, 2);

add_filter('wp_get_attachment_image_attributes', static function ($attributes, $attachment) {
    if (!is_admin() && english() && !empty($attributes['alt'])) {
        $attributes['alt'] = get_field('imageAltEn', $attachment->ID) ?: $attributes['alt'];
    }
    return $attributes;
}, 10, 2);
