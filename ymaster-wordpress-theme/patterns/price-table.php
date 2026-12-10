<?php
register_block_pattern('ymaster/price-table', array(
    'title' => 'Таблица цен СИП-панелей',
    'categories' => array('ymaster'),
    'description' => 'Редактируемая таблица цен: толщина, применение, теплосопротивление и цена за м².',
    'content' => <<<'HTML'
<!-- wp:group {"align":"full","className":"section section-soft","layout":{"type":"constrained"}} --><div class="wp-block-group alignfull section section-soft"><!-- wp:paragraph {"align":"center","className":"eyebrow"} --><p class="has-text-align-center eyebrow">Цены</p><!-- /wp:paragraph --><!-- wp:heading {"textAlign":"center"} --><h2 class="wp-block-heading has-text-align-center">СИП-панели: цены за м²</h2><!-- /wp:heading --><!-- wp:paragraph {"align":"center","className":"section-lead"} --><p class="has-text-align-center section-lead">Три толщины для разных задач. Точную стоимость домокомплекта рассчитает менеджер под ваш проект.</p><!-- /wp:paragraph --><!-- wp:table {"align":"wide","className":"ym-price-table"} --><figure class="wp-block-table alignwide ym-price-table"><table><tbody><tr><td><strong>Толщина</strong></td><td><strong>Применение</strong></td><td><strong>Теплосопротивление</strong></td><td><strong>Цена</strong></td></tr><tr><td>100 мм</td><td>Перегородки, гаражи</td><td>R = 2.5 м²·°C/Вт</td><td>от 1 200 ₽/м²</td></tr><tr><td>125 мм</td><td>Стены, перекрытия</td><td>R = 3.1 м²·°C/Вт</td><td>от 1 400 ₽/м²</td></tr><tr><td>150 мм</td><td>Наружные стены</td><td>R = 3.7 м²·°C/Вт</td><td>от 1 600 ₽/м²</td></tr></tbody></table></figure><!-- /wp:table --><!-- wp:paragraph {"align":"center"} --><p class="has-text-align-center">Цены демонстрационные. Обновите цифры в редакторе под актуальный прайс.</p><!-- /wp:paragraph --></div><!-- /wp:group -->
HTML
));
