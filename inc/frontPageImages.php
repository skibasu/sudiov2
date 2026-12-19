<?php

namespace Flynt\FrontPage;

const PROJECT_IMAGES = [
    'Studio Wood Yo' => 'studio-wood-yo',
    'Ace of Wheels' => 'ace-of-wheels',
    'BioEnergetyka' => 'bioenergetyka',
];

const PROJECT_ALT = [
    'studio-wood-yo' => 'Strona Studio Wood Yo z drewnianą obudową kontrolera muzycznego',
    'ace-of-wheels' => 'Strona serwisu rowerowego Ace of Wheels w Amsterdamie',
    'bioenergetyka' => 'Strona BioEnergetyki z turbiną wiatrową na tle nieba',
];

function imageImportPage(): int
{
    $id = (int) get_option('page_on_front');
    if (
        !$id || $id !== (int) get_option('sudio_front_initialized') || get_post_meta($id, '_sudio_images_imported', true)
        || !current_user_can('manage_options') || !current_user_can('upload_files') || !current_user_can('edit_post', $id)
    ) {
        return 0;
    }
    return $id;
}

add_action('admin_notices', function (): void {
    if (get_current_screen()->id !== 'dashboard' || !imageImportPage()) {
        return;
    }
    ?>
    <div class="notice notice-info">
        <p>Import project screenshots and the contact image into the Media Library. Only empty fields will be filled.</p>
        <form action="<?= esc_url(admin_url('admin-post.php')) ?>" method="post">
            <input type="hidden" name="action" value="sudio_import_images">
            <?php wp_nonce_field('sudio_import_images'); ?>
            <?php submit_button('Import Sudio Images'); ?>
        </form>
    </div>
    <?php
});

function frontPageImages(array $rows): array
{
    $images = [];
    foreach ($rows as $index => $row) {
        $layout = $row['acf_fc_layout'];
        $name = "pageComponents_{$index}_";
        $key = SECTIONS_KEY . "_{$layout}_";
        if ($layout === 'projects') {
            foreach ($row['projects'] ?: [] as $position => $project) {
                $slug = PROJECT_IMAGES[$project['title']] ?? null;
                if ($slug) {
                    $prefix = $name . "projects_{$position}_";
                    $images[$slug] = [$prefix . 'image', $key . 'projects_image'];
                    foreach (['laptop', 'tablet', 'mobile'] as $device) {
                        $field = $device . 'Image';
                        $images["{$slug}-{$device}"] = [$prefix . $field, $key . 'projects_' . $field];
                    }
                }
            }
        } elseif ($layout === 'contact') {
            $images[$layout] = [$name . 'image', $key . 'image'];
        }
    }
    return $images;
}

add_action('admin_post_sudio_import_images', function (): void {
    check_admin_referer('sudio_import_images');
    $id = imageImportPage();
    if (!$id || $_SERVER['REQUEST_METHOD'] !== 'POST') {
        wp_die('Import is unavailable.', '', ['response' => 403]);
    }
    $rows = get_field(SECTIONS_KEY, $id);
    if (!validSections($rows)) {
        wp_die('Check the front page sections first.');
    }

    require_once ABSPATH . 'wp-admin/includes/file.php';
    require_once ABSPATH . 'wp-admin/includes/media.php';
    require_once ABSPATH . 'wp-admin/includes/image.php';

    foreach (frontPageImages($rows) as $slug => [$name, $key]) {
        if (get_post_meta($id, $name, true)) {
            continue;
        }
        $field = acf_get_field($key);
        if (!$field || $field['type'] !== 'image') {
            wp_die('Missing image field: ' . esc_html($key));
        }
        $attachment = importThemeImage($slug, $id);
        // Target just this nested field, preserving text and the order of every repeater.
        $field['name'] = $name;
        if (!acf_update_value($attachment, $id, $field)) {
            wp_die('Could not assign the image: ' . esc_html($slug));
        }
    }

    update_post_meta($id, '_sudio_images_imported', 1);
    wp_safe_redirect(admin_url('post.php?post=' . $id . '&action=edit'));
    exit;
});

function importThemeImage(string $slug, int $id): int
{
    $file = "sudio-{$slug}.webp";
    $temp = wp_tempnam($file);
    if (!$temp || !copy(get_template_directory() . '/assets/images/screens/' . $file, $temp)) {
        wp_delete_file($temp);
        wp_die('Could not read the theme image: ' . esc_html($file));
    }
    $attachment = media_handle_sideload(['name' => $file, 'tmp_name' => $temp], $id);
    if (is_wp_error($attachment)) {
        wp_delete_file($temp);
        wp_die(esc_html($attachment->get_error_message()));
    }
    if (isset(PROJECT_ALT[$slug])) {
        update_post_meta($attachment, '_wp_attachment_image_alt', PROJECT_ALT[$slug]);
    }
    return $attachment;
}
