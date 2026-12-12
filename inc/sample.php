<?php

namespace Flynt\Sample;

use Timber\Timber;

// Resolve the virtual path before WordPress can guess a similar page slug.
add_action('template_redirect', function (): void {
    global $wp, $wp_query;

    if (trim($wp->request, '/') !== 'sample') {
        return;
    }

    nocache_headers();
    header('X-Robots-Tag: noindex, nofollow', true);

    if (!in_array(wp_get_environment_type(), ['local', 'development'], true)) {
        $wp_query->set_404();
        status_header(404);
        require get_404_template();
        exit;
    }

    $wp_query->is_404 = false;
    status_header(200);
    show_admin_bar(false);
    add_filter('pre_get_document_title', static fn (): string => 'Komponenty | Sudio');
    add_filter('wp_robots', static fn (): array => ['noindex' => true, 'nofollow' => true], 99);

    $context = Timber::context();
    $context['sample'] = require get_template_directory() . '/templates/sample/data.php';
    Timber::render('templates/sample/index.twig', $context);
    exit;
}, 0);
