<?php
register_block_pattern('ymaster/calculator-block', array(
    'title' => 'Калькулятор на странице',
    'categories' => array('ymaster'),
    'description' => 'Встраивает блок «Калькулятор стоимости» Ямастер: площадь, комплектация и ориентировочная цена прямо на странице.',
    'content' => <<<'HTML'
<!-- wp:group {"align":"full","className":"section","layout":{"type":"constrained"}} --><div class="wp-block-group alignfull section"><!-- wp:ymaster/calculator /--></div><!-- /wp:group -->
HTML
));
