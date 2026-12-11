<?php

use Timber\Timber;

$context = Timber::context();
$context['posts'] = Timber::get_posts();
$context['searchQuery'] = get_search_query();

Timber::render('templates/search.twig', $context);
