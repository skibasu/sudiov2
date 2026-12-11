<?php

use Timber\Timber;

$context = Timber::context();
$context['posts'] = Timber::get_posts();
$context['title'] = is_archive() ? get_the_archive_title() : single_post_title('', false);

Timber::render('templates/index.twig', $context);
