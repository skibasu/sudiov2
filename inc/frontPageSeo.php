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
    $title = trim((string) get_field('field_sudioSeo_seoTitle', $pageId));
    $description = trim((string) get_field('field_sudioSeo_seoDescription', $pageId));

    if ($title !== '') {
        add_filter('pre_get_document_title', static fn ($current) => $current ?: esc_html($title));
    }
    if ($description !== '') {
        add_action('wp_head', static function () use ($description): void {
            echo '<meta name="description" content="' . esc_attr($description) . '">' . PHP_EOL;
        });
    }
});
