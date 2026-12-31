<?php

use Timber\Timber;

use function Flynt\FrontPage\validSections;

use const Flynt\FrontPage\HOME_KEY;
use const Flynt\FrontPage\SECTIONS;
use const Flynt\FrontPage\SECTIONS_KEY;

$context = Timber::context();
$pageId = get_queried_object_id();
$rows = is_page() ? get_field(SECTIONS_KEY, $pageId) : null;

if (!validSections($rows)) {
    Timber::render('templates/intro.twig', $context);
    return;
}

$home = get_field(HOME_KEY, $pageId) ?: [];
$context['pageComponents'] = \Flynt\Languages\localized([['acf_fc_layout' => 'home'] + $home, ...$rows]);
$context['sections'] = SECTIONS;
Timber::render('templates/front-page.twig', $context);
