<?php

namespace Flynt\Components\Contact;

use Flynt\Utils\Options;
use Timber\Timber;

const MESSAGE_MIN = 10;
const LIMITS = ['name' => 100, 'email' => 254, 'company' => 200, 'message' => 10000];

add_action('wp_ajax_sudio_contact', __NAMESPACE__ . '\\submit');
add_action('wp_ajax_nopriv_sudio_contact', __NAMESPACE__ . '\\submit');

function submit(): void
{
    if (!check_ajax_referer('sudio_contact', 'nonce', false)) {
        wp_send_json_error(['expired' => true], 403);
    }

    $input = wp_unslash($_POST);
    if (($input['website'] ?? '') !== '') {
        wp_send_json_success();
    }

    $fields = ['english' => ($input['language'] ?? '') === 'en'];
    $errors = [];
    foreach (LIMITS as $key => $limit) {
        $raw = $input[$key] ?? '';
        if ($key === 'message' && is_string($raw)) {
            // Browsers submit textarea line breaks as CRLF but display a single character.
            $raw = str_replace(["\r\n", "\r"], "\n", $raw);
            $raw = preg_replace('/^\s+|\s+$/u', '', $raw);
        }
        if (!is_string($raw) || mb_strlen($raw, 'UTF-8') > $limit) {
            $errors[] = $key;
            continue;
        }

        $value = trim($raw);
        if ($key === 'email') {
            if (!is_email($value) || !filter_var($value, FILTER_VALIDATE_EMAIL) || !preg_match('/\.[^.]{2,}$/D', $value)) {
                $errors[] = $key;
            }
        } else {
            $value = $key === 'message' ? sanitize_textarea_field($value) : sanitize_text_field($value);
            if ($key === 'message' && mb_strlen($value, 'UTF-8') < MESSAGE_MIN) {
                $errors[] = $key;
            } elseif ($key !== 'company' && $value === '') {
                $errors[] = $key;
            }
        }
        $fields[$key] = $value;
    }

    if ($errors) {
        wp_send_json_error(['fields' => $errors], 422);
    }

    $photos = validatePhotos($_FILES);
    $recipient = Options::getGlobal('Contact', 'recipient');
    if (!is_string($recipient) || !is_email($recipient)) {
        wp_send_json_error(null, 503);
    }

    $fields['logo'] = get_theme_file_uri('assets/images/logo-email.png');
    $body = Timber::compile('Components/Contact/email.twig', $fields);
    if (!$body || !sendMessage($recipient, $body, $fields['email'], $photos, $fields['english'])) {
        wp_send_json_error(null, 502);
    }

    wp_send_json_success();
}
