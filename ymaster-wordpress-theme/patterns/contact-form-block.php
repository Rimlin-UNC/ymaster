<?php
register_block_pattern('ymaster/contact-form-block', array(
    'title' => 'Форма заявки на странице',
    'categories' => array('ymaster'),
    'description' => 'Встраивает блок «Форма заявки» Ямастер. Заявки приходят на email из настроек темы (Внешний вид → Настроить).',
    'content' => <<<'HTML'
<!-- wp:group {"align":"full","className":"section section-soft","layout":{"type":"constrained"}} --><div class="wp-block-group alignfull section section-soft"><!-- wp:ymaster/contact-form /--></div><!-- /wp:group -->
HTML
));
