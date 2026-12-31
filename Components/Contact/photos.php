<?php

namespace Flynt\Components\Contact;

const ATTACHMENT_LIMIT = 5;
const PHOTO_BYTES = 5 * MB_IN_BYTES;
const PDF_BYTES = 25 * MB_IN_BYTES;
const MAIL_BATCH_BYTES = 25 * MB_IN_BYTES;
const PHOTO_TOTAL_BYTES = 15 * MB_IN_BYTES;
const ATTACHMENT_TYPES = ['image/jpeg' => 'jpg', 'image/png' => 'png', 'image/webp' => 'webp', 'application/pdf' => 'pdf'];

function isPdfUpload(string $path, int $bytes): bool
{
    if ($bytes < 12 || !class_exists(\finfo::class)) {
        return false;
    }

    $header = file_get_contents($path, false, null, 0, 8);
    $tail = file_get_contents($path, false, null, max(0, $bytes - 1024));
    return preg_match('/^%PDF-[12]\.\d$/', (string) $header)
        && str_ends_with(rtrim((string) $tail), '%%EOF')
        && (new \finfo(FILEINFO_MIME_TYPE))->file($path) === 'application/pdf';
}

function validatePhotos(array $files): array
{
    if (!isset($files['photos'])) {
        return [];
    }

    $upload = $files['photos'];
    $errors = $upload['error'] ?? null;
    if (!is_array($errors) || count($errors) > ATTACHMENT_LIMIT) {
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
        $name = $upload['name'][$index] ?? '';
        if (is_string($name) && strtolower(pathinfo($name, PATHINFO_EXTENSION)) === 'pdf') {
            if ($bytes > PDF_BYTES) {
                wp_send_json_error(['photo' => 'size'], 422);
            }
            if (!isPdfUpload($path, $bytes)) {
                wp_send_json_error(['photo' => 'format'], 422);
            }
            $photos[$path] = 'pdf';
            continue;
        }

        $total += $bytes;
        if ($bytes > PHOTO_BYTES || $total > PHOTO_TOTAL_BYTES) {
            wp_send_json_error(['photo' => 'size'], 422);
        }
        $type = wp_get_image_mime($path);
        if (!isset(ATTACHMENT_TYPES[$type]) || !wp_getimagesize($path)) {
            wp_send_json_error(['photo' => 'format'], 422);
        }
        $photos[$path] = ATTACHMENT_TYPES[$type];
    }

    return $photos;
}

// Leave room for Base64 encoding and the HTML body under Resend’s 40 MB limit.
function attachmentBatches(array $attachments): array
{
    $batches = [[]];
    $index = 0;
    $total = 0;
    foreach ($attachments as $path) {
        $size = filesize($path);
        if ($total + $size > MAIL_BATCH_BYTES) {
            $index++;
            $total = 0;
        }
        $batches[$index][] = $path;
        $total += $size;
    }
    return $batches;
}

function sendMessage(string $recipient, string $body, string $replyTo, array $photos, bool $english = false): bool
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
                $destination = sprintf('%s/attachment-%d.%s', $directory, count($attachments) + 1, $extension);
                if (!move_uploaded_file($source, $destination)) {
                    return false;
                }
                $attachments[] = $destination;
            }
        }

        add_action('phpmailer_init', $useUtf8, 1001);
        $subject = $english ? 'New enquiry from the Sudio website' : 'Nowe zapytanie z formularza Sudio';
        $batches = attachmentBatches($attachments);
        $count = count($batches);
        $reference = $count > 1 ? wp_generate_password(8, false) : '';
        foreach ($batches as $index => $batch) {
            $suffix = $count > 1 ? sprintf(' [%s %d/%d]', $reference, $index + 1, $count) : '';
            if (!wp_mail($recipient, $subject . $suffix, $body, $headers, $batch)) {
                return false;
            }
        }
        return true;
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
