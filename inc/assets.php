<?php

namespace Flynt\Assets;

use Flynt\Utils\Asset;
use Flynt\ComponentManager;
use Flynt\Utils\ScriptAndStyleLoader;

call_user_func(function (): void {
    $loader = new ScriptAndStyleLoader();
    add_filter('script_loader_tag', [$loader, 'filterScriptLoaderTag'], 10, 3);
});

add_action('wp_enqueue_scripts', function (): void {
    $dependencies = [];
    if (Asset::isHotModuleReplacement()) {
        wp_enqueue_script('Flynt/vite-client', Asset::requireUrl('@vite/client'), [], null);
        wp_script_add_data('Flynt/vite-client', 'module', true);
        $dependencies[] = 'Flynt/vite-client';
    }

    wp_enqueue_script('Flynt/assets/main', Asset::requireUrl('assets/main.ts'), $dependencies, null);
    wp_script_add_data('Flynt/assets/main', 'module', true);

    wp_localize_script('Flynt/assets/main', 'FlyntData', [
        'componentsWithScript' => ComponentManager::getInstance()->getComponentsWithScript(),
        'templateDirectoryUri' => get_template_directory_uri(),
    ]);

    wp_enqueue_style('Sudio/assets/theme', Asset::requireUrl('assets/sudio.css'), [], null);
    wp_enqueue_style('Flynt/assets/print', Asset::requireUrl('assets/print.scss'), [], null, 'print');
});
