<?php
register_block_pattern('ymaster/page-header', array(
    'title' => 'Заголовок страницы',
    'categories' => array('ymaster'),
    'description' => 'Центрированный заголовок страницы: подпись, H1 и вводный текст. Полностью редактируется блоками.',
    'content' => <<<'HTML'
<!-- wp:group {"align":"full","className":"section section-soft ym-page-header","layout":{"type":"constrained"}} --><div class="wp-block-group alignfull section section-soft ym-page-header"><!-- wp:paragraph {"align":"center","className":"eyebrow"} --><p class="has-text-align-center eyebrow">Ямастер</p><!-- /wp:paragraph --><!-- wp:heading {"textAlign":"center","level":1} --><h1 class="wp-block-heading has-text-align-center">Заголовок страницы</h1><!-- /wp:heading --><!-- wp:paragraph {"align":"center","className":"section-lead"} --><p class="has-text-align-center section-lead">Короткое описание раздела. Замените текст на свой — всё редактируется обычными блоками Gutenberg.</p><!-- /wp:paragraph --></div><!-- /wp:group -->
HTML
));
