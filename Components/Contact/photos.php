<?php

namespace Flynt\Components\Contact;

const PHOTO_LIMIT = 5;
const PHOTO_BYTES = 5 * MB_IN_BYTES;
const TOTAL_BYTES = 15 * MB_IN_BYTES;
const PHOTO_TYPES = ['image/jpeg' => 'jpg', 'image/png' => 'png', 'image/webp' => 'webp'];

function validatePhotos(array $files): array
{
    if (!isset($files['photos'])) {
        return [];
    }

    $upload = $files['photos'];
    $errors = $upload['error'] ?? null;
    if (!is_array($errors) || count($errors) > PHOTO_LIMIT) {
        wp_send_json_error(['photo' => 'limit'], 422);
    }

    $photos = [];
    $total = 0;
    foreach ($errors as $index => $error) {
        if ($error === UPLOAD_ERR_NO_FILE) {
            continue;
        }
        if (in_array($error, [UPLOAD_ERR_INI_SIZE, UPLOAD_ERR_FORM_SIZE], true)) {
            wp_send_json_error(['photo' => 'size'], 422);
        }

        $path = $upload['tmp_name'][$index] ?? null;
        if ($error !== UPLOAD_ERR_OK || !is_string($path) || !is_uploaded_file($path)) {
            wp_send_json_error(['photo' => 'upload'], 422);
        }

        $bytes = filesize($path);
        $total += $bytes;
        if ($bytes > PHOTO_BYTES || $total > TOTAL_BYTES) {
            wp_send_json_error(['photo' => 'size'], 422);
        }
        $type = wp_get_image_mime($path);
        if (!isset(PHOTO_TYPES[$type]) || !wp_getimagesize($path)) {
            wp_send_json_error(['photo' => 'format'], 422);
        }
        $photos[$path] = PHOTO_TYPES[$type];
    }

    return $photos;
}

function sendMessage(string $recipient, string $body, string $replyTo, array $photos): bool
{
    $headers = ['Content-Type: text/html; charset=UTF-8', 'Reply-To: ' . $replyTo];
    // Resend replaces the WordPress mailer at priority 1000 and resets its charset.
    $useUtf8 = static function (\PHPMailer\PHPMailer\PHPMailer $mailer): void {
        $mailer->CharSet = 'UTF-8';
    };

    // Resend uses the file's basename, so give each upload a safe name and extension.
    $directory = null;
    $attachments = [];
    try {
        if ($photos) {
            $path = trailingslashit(sys_get_temp_dir()) . 'sudio-' . wp_generate_uuid4();
            if (!mkdir($path, 0700)) {
                return false;
            }
            $directory = $path;
            foreach ($photos as $source => $extension) {
                $destination = sprintf('%s/photo-%d.%s', $directory, count($attachments) + 1, $extension);
                if (!move_uploaded_file($source, $destination)) {
                    return false;
                }
                $attachments[] = $destination;
            }
        }

        add_action('phpmailer_init', $useUtf8, 1001);
        return wp_mail($recipient, 'Nowe zapytanie z formularza Sudio', $body, $headers, $attachments);
    } finally {
        remove_action('phpmailer_init', $useUtf8, 1001);
        foreach ($attachments as $file) {
            unlink($file);
        }
        if ($directory !== null) {
            rmdir($directory);
        }
    }
}
