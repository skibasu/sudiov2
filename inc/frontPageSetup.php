<?php

namespace Flynt\FrontPage;

use WP_Error;

function canSetUp(): bool
{
    return current_user_can('manage_options') && current_user_can('publish_pages')
        && current_user_can('edit_theme_options') && !get_option('sudio_front_initialized');
}

add_action('admin_notices', function (): void {
    if (get_current_screen()->id !== 'dashboard' || !canSetUp()) {
        return;
    }
    ?>
    <div class="notice notice-info">
        <h2>Sudio</h2>
        <p>Set up the front page with five sections and sample contact details.
            Existing menus and saved field values will be preserved.</p>
        <form action="<?= esc_url(admin_url('admin-post.php')) ?>" method="post">
            <input type="hidden" name="action" value="sudio_set_up">
            <?php wp_nonce_field('sudio_set_up'); ?>
            <?php submit_button('Set Up Sudio'); ?>
        </form>
    </div>
    <?php
});

add_action('admin_post_sudio_set_up', function (): void {
    check_admin_referer('sudio_set_up');
    if (!canSetUp() || $_SERVER['REQUEST_METHOD'] !== 'POST') {
        wp_die('Setup is unavailable.', '', ['response' => 403]);
    }

    $pageId = setUpFrontPage();
    if (is_wp_error($pageId)) {
        wp_die(esc_html($pageId->get_error_message()));
    }
    wp_safe_redirect(admin_url('post.php?post=' . $pageId . '&action=edit'));
    exit;
});

function setUpFrontPage(): int|WP_Error
{
    $installed = (int) get_option('sudio_front_initialized');
    if ($installed) {
        return $installed;
    }

    $defaults = require get_template_directory() . '/config/front-page.php';
    $english = require get_template_directory() . '/config/english.php';
    $defaults = array_replace_recursive($defaults, array_intersect_key($english, array_flip(['home', 'sections'])));
    $defaults['publicContact']['locationEn'] = $english['locationEn'];
    $pageId = (int) get_option('page_on_front');
    if (!$pageId) {
        $pageId = wp_insert_post([
            'post_type' => 'page',
            'post_status' => 'publish',
            'post_title' => $defaults['pageTitle'],
            'post_name' => 'home',
        ], true);
        if (is_wp_error($pageId)) {
            return $pageId;
        }
    }

    if (get_post_type($pageId) !== 'page' || !current_user_can('edit_post', $pageId)) {
        return new WP_Error('invalid_page', 'Check the homepage selection under Settings → Reading.');
    }

    if (!metadata_exists('post', $pageId, 'pageComponents')) {
        $rows = [];
        foreach ($defaults['sections'] as $name => $values) {
            $rows[] = ['acf_fc_layout' => $name] + $values;
        }
        update_field(SECTIONS_KEY, $rows, $pageId);
    }
    if (!validSections(get_field(SECTIONS_KEY, $pageId))) {
        return new WP_Error('invalid_sections', 'Check the sections on the existing front page. Its content has been preserved.');
    }

    if (!metadata_exists('post', $pageId, 'sudioHome')) {
        update_field(HOME_KEY, $defaults['home'], $pageId);
    }
    foreach ($defaults['publicContact'] as $name => $value) {
        if (get_option('options_global_Contact_' . $name, null) === null) {
            update_field('field_global_Contact_' . $name, $value, 'option');
        }
    }

    foreach (['seoTitleEn', 'seoDescriptionEn'] as $name) {
        if (!metadata_exists('post', $pageId, $name)) {
            update_field('field_sudioSeo_' . $name, $english[$name], $pageId);
        }
    }

    update_option('page_on_front', $pageId);
    update_option('show_on_front', 'page');
    $menu = setUpNavigation($defaults['menu'], $english['menu']);
    if (is_wp_error($menu)) {
        return $menu;
    }
    update_option('sudio_front_initialized', $pageId);
    return $pageId;
}

function setUpNavigation(array $menuLabels, array $translations): int|WP_Error
{
    $locations = get_nav_menu_locations();
    if (!empty($locations['navigation_main'])) {
        return (int) $locations['navigation_main'];
    }

    $menuId = wp_create_nav_menu('Sudio');
    if (is_wp_error($menuId)) {
        return $menuId;
    }

    foreach ($menuLabels as $name => $label) {
        $section = SECTIONS[$name];
        $id = wp_update_nav_menu_item($menuId, 0, [
            'menu-item-title' => $label,
            'menu-item-url' => '#' . $section['anchor'],
            'menu-item-type' => 'custom',
            'menu-item-status' => 'publish',
        ]);
        if (is_wp_error($id)) {
            wp_delete_nav_menu($menuId);
            return $id;
        }
        update_field('field_sudioMenu_menuLabelEn', $translations[$section['anchor']], $id);
    }

    $locations['navigation_main'] = $menuId;
    set_theme_mod('nav_menu_locations', $locations);
    return $menuId;
}
