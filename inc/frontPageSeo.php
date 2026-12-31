<?php

namespace Flynt\FrontPage;

add_action('wp', function (): void {
    if (
        !is_front_page() || !is_page() || post_password_required()
        || defined('WPSEO_VERSION') || defined('RANK_MATH_VERSION') || defined('AIOSEO_VERSION')
        || defined('SEOPRESS_VERSION') || defined('THE_SEO_FRAMEWORK_VERSION')
    ) {
        return;
    }

    $pageId = get_queried_object_id();
    $read = static function (string $field) use ($pageId): string {
        $key = 'field_sudioSeo_' . $field;
        $translated = \Flynt\Languages\english() ? get_field($key . 'En', $pageId) : '';
        return trim((string) ($translated ?: get_field($key, $pageId)));
    };
    $title = $read('seoTitle');
    $description = $read('seoDescription');

    if ($title !== '') {
        add_filter('pre_get_document_title', static fn ($current) => $current ?: esc_html($title));
    }
    if ($description !== '') {
        add_action('wp_head', static function () use ($description): void {
            echo '<meta name="description" content="' . esc_attr($description) . '">' . PHP_EOL;
        });
    }
});
