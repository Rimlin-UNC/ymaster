<?php
/**
 * Собственные редактируемые блоки Gutenberg (без сборки, чистый JS).
 *
 * - ymaster/calculator    — интерактивный калькулятор стоимости;
 * - ymaster/contact-form  — форма заявки (та же, что и шорткод).
 * Блоки появляются в редакторе в категории «Ямастер» и редактируются
 * через панель настроек справа (заголовок, текст, кнопка).
 */
if (!defined('ABSPATH')) { exit; }

/* Категория блоков «Ямастер» в редакторе. */
function ymaster_block_category($categories) {
    array_unshift($categories, array('slug' => 'ymaster', 'title' => 'Ямастер', 'icon' => 'hammer'));
    return $categories;
}
add_filter('block_categories', 'ymaster_block_category');
add_filter('block_categories_all', 'ymaster_block_category');

/* Стили для стандартных блоков. */
function ymaster_block_styles() {
    register_block_style('core/button', array('name' => 'ymaster-gold', 'label' => 'Золотая кнопка Ямастер'));
    register_block_style('core/button', array('name' => 'ymaster-outline', 'label' => 'Контурная кнопка'));
    register_block_style('core/group', array('name' => 'ymaster-soft', 'label' => 'Мягкий фон'));
    register_block_style('core/group', array('name' => 'ymaster-card', 'label' => 'Карточка'));
}
add_action('init', 'ymaster_block_styles');

/* Регистрация динамических блоков. */
function ymaster_register_blocks() {
    register_block_type('ymaster/calculator', array(
        'attributes' => array(
            'heading' => array('type' => 'string', 'default' => 'Рассчитайте стоимость дома'),
            'text' => array('type' => 'string', 'default' => 'Укажите площадь и комплектацию — покажем ориентировочную стоимость. Точную смету подготовит менеджер.'),
            'buttonText' => array('type' => 'string', 'default' => 'Открыть полный калькулятор'),
            'buttonUrl' => array('type' => 'string', 'default' => '/kalkulyator/'),
        ),
        'render_callback' => 'ymaster_render_calculator_block',
    ));
    register_block_type('ymaster/contact-form', array(
        'attributes' => array(
            'heading' => array('type' => 'string', 'default' => 'Оставьте заявку'),
            'text' => array('type' => 'string', 'default' => 'Заполните форму — перезвоним и ответим на вопросы о проекте, сроках и комплектации.'),
        ),
        'render_callback' => 'ymaster_render_contact_form_block',
    ));
}
add_action('init', 'ymaster_register_blocks');

/* Скрипт редактора блоков (только в Gutenberg). */
function ymaster_editor_assets() {
    wp_enqueue_script('ymaster-blocks', get_template_directory_uri() . '/assets/js/blocks.js', array('wp-blocks', 'wp-element', 'wp-block-editor', 'wp-components'), wp_get_theme()->get('Version'), true);
}
add_action('enqueue_block_editor_assets', 'ymaster_editor_assets');

/* --- Рендер: калькулятор --- */
function ymaster_render_calculator_block($attributes) {
    $heading = !empty($attributes['heading']) ? $attributes['heading'] : 'Рассчитайте стоимость дома';
    $text = !empty($attributes['text']) ? $attributes['text'] : '';
    $button_text = !empty($attributes['buttonText']) ? $attributes['buttonText'] : 'Открыть полный калькулятор';
    $button_url = !empty($attributes['buttonUrl']) ? $attributes['buttonUrl'] : '/kalkulyator/';
    ob_start();
    ?>
    <div class="ym-calculator">
        <h2><?php echo esc_html($heading); ?></h2>
        <?php if ($text) : ?><p><?php echo esc_html($text); ?></p><?php endif; ?>
        <div class="calculator-box">
            <form class="estimate-form" data-estimate-form>
                <label>Площадь дома, м²<input type="number" name="area" value="100" min="30" max="500" required></label>
                <label>Уровень комплектации
                    <select name="finish">
                        <option value="1">Тёплый контур</option>
                        <option value="1.25">Под отделку</option>
                        <option value="1.55">Под ключ</option>
                    </select>
                </label>
                <button class="button" type="submit">Рассчитать ориентир</button>
            </form>
            <div class="estimate-result" aria-live="polite">
                <span>Предварительная стоимость</span>
                <strong data-estimate-output>—</strong>
                <small>Итог зависит от проекта, участка и комплектации.</small>
            </div>
        </div>
        <p><a class="button button-outline" href="<?php echo esc_url($button_url); ?>"><?php echo esc_html($button_text); ?></a></p>
    </div>
    <?php
    return ob_get_clean();
}

/* --- Рендер: форма заявки --- */
function ymaster_render_contact_form_block($attributes) {
    $heading = !empty($attributes['heading']) ? $attributes['heading'] : 'Оставьте заявку';
    $text = !empty($attributes['text']) ? $attributes['text'] : '';
    ob_start();
    ?>
    <div class="ym-contact-block">
        <h2><?php echo esc_html($heading); ?></h2>
        <?php if ($text) : ?><p><?php echo esc_html($text); ?></p><?php endif; ?>
        <?php echo do_shortcode('[ymaster_contact_form]'); ?>
    </div>
    <?php
    return ob_get_clean();
}
