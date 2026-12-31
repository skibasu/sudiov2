<?php

use Timber\Timber;

$context = Timber::context();
$context['policyTitle'] = \Flynt\Languages\english()
    ? (get_field('privacyTitleEn', get_queried_object_id()) ?: 'Privacy Policy')
    : get_the_title();
$context['blocks'] = \Flynt\Languages\localized(get_field('pageComponents', get_queried_object_id()) ?: []);
Timber::render('templates/privacy-policy.twig', $context);
