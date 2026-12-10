<?php
/** Theme bootstrap. */
if (!defined('ABSPATH')) { exit; }

require get_template_directory() . '/inc/blocks.php';
require get_template_directory() . '/inc/demo-content.php';

function ymaster_setup() {
    load_theme_textdomain('ymaster', get_template_directory() . '/languages');
    add_theme_support('title-tag'); add_theme_support('post-thumbnails'); add_theme_support('responsive-embeds');
    add_theme_support('align-wide'); add_theme_support('editor-styles'); add_theme_support('automatic-feed-links');
    add_theme_support('html5', array('search-form', 'comment-form', 'comment-list', 'gallery', 'caption', 'style', 'script'));
    add_theme_support('custom-logo', array('height' => 64, 'width' => 220, 'flex-height' => true, 'flex-width' => true));
    add_theme_support('wp-block-styles'); add_editor_style(array('assets/css/theme.css', 'assets/css/block-patterns.css'));
    register_nav_menus(array('primary' => __('Основное меню', 'ymaster'), 'footer' => __('Меню в подвале', 'ymaster')));
}
add_action('after_setup_theme', 'ymaster_setup');
function ymaster_assets() {
    $version = wp_get_theme()->get('Version');
    wp_enqueue_style('ymaster-theme', get_template_directory_uri() . '/assets/css/theme.css', array(), $version);
    wp_enqueue_style('ymaster-navigation', get_template_directory_uri() . '/assets/css/navigation.css', array('ymaster-theme'), $version);
    wp_enqueue_style('ymaster-block-patterns', get_template_directory_uri() . '/assets/css/block-patterns.css', array('ymaster-theme'), $version);
    wp_enqueue_script('ymaster-theme', get_template_directory_uri() . '/assets/js/theme.js', array(), $version, true);
    wp_localize_script('ymaster-theme', 'ymasterData', array('currency' => get_theme_mod('ymaster_currency', '₽'), 'basePrice' => absint(get_theme_mod('ymaster_price_per_sqm', 45000))));
}
add_action('wp_enqueue_scripts', 'ymaster_assets');
function ymaster_register_content_types() {
    $types = array('ym_service' => array('Услуги', 'Услуга', 'uslugi', 'dashicons-hammer'), 'ym_project' => array('Проекты', 'Проект', 'proekty', 'dashicons-admin-home'), 'ym_listing' => array('Объявления', 'Объявление', 'marketplace', 'dashicons-store'));
    foreach ($types as $key => $data) register_post_type($key, array('labels' => array('name' => $data[0], 'singular_name' => $data[1], 'add_new_item' => 'Добавить: ' . $data[1], 'edit_item' => 'Редактировать: ' . $data[1], 'menu_name' => $data[0]), 'public' => true, 'show_in_rest' => true, 'has_archive' => true, 'rewrite' => array('slug' => $data[2], 'with_front' => false), 'menu_icon' => $data[3], 'supports' => array('title', 'editor', 'thumbnail', 'excerpt', 'revisions')));
}
add_action('init', 'ymaster_register_content_types');
function ymaster_register_patterns() {
    register_block_pattern_category('ymaster', array('label' => 'Ямастер — секции сайта'));
    $all_sections = array('hero', 'stats', 'panels', 'advantages', 'services-grid', 'process', 'projects-grid', 'calculator-cta', 'reviews', 'articles-grid', 'faq', 'cta', 'contact', 'page-header', 'text-image', 'price-table', 'calculator-block', 'contact-form-block');
    foreach ($all_sections as $pattern) { $file = get_template_directory() . '/patterns/' . $pattern . '.php'; if (file_exists($file)) require $file; }
    $homepage_order = array('hero', 'stats', 'panels', 'advantages', 'services-grid', 'process', 'projects-grid', 'calculator-cta', 'reviews', 'articles-grid', 'faq', 'cta', 'contact');
    $registry = WP_Block_Patterns_Registry::get_instance();
    $homepage_blocks = array();
    foreach ($homepage_order as $pattern) {
        $registered = $registry->get_registered('ymaster/' . $pattern);
        if ($registered && !empty($registered['content'])) $homepage_blocks[] = $registered['content'];
    }
    register_block_pattern('ymaster/homepage-starter', array('title' => 'Готовая главная страница', 'categories' => array('ymaster', 'featured'), 'description' => 'Все основные секции сайта. После вставки заголовки, изображения, query loops и тексты редактируются отдельными блоками.', 'content' => implode('', $homepage_blocks)));
}
add_action('init', 'ymaster_register_patterns');
function ymaster_customize_register($wp_customize) {
    $wp_customize->add_section('ymaster_contacts', array('title' => 'Ямастер: контакты и цены', 'priority' => 30));
    $settings = array('ymaster_phone' => array('Телефон', '+7 (999) 123-45-67'), 'ymaster_email' => array('Email', get_option('admin_email')), 'ymaster_location' => array('Регион работы', 'Москва и Московская область'), 'ymaster_price_per_sqm' => array('Ориентир цены за м² (руб.)', '45000'), 'ymaster_currency' => array('Знак валюты', '₽'));
    foreach ($settings as $id => $item) { $wp_customize->add_setting($id, array('default' => $item[1], 'sanitize_callback' => $id === 'ymaster_price_per_sqm' ? 'absint' : 'sanitize_text_field')); $wp_customize->add_control($id, array('label' => $item[0], 'section' => 'ymaster_contacts', 'type' => 'text')); }
}
add_action('customize_register', 'ymaster_customize_register');
function ymaster_meta_box() { foreach (array('ym_service', 'ym_project', 'ym_listing') as $type) add_meta_box('ymaster_details', 'Данные Ямастер', 'ymaster_render_meta_box', $type, 'side', 'default'); }
add_action('add_meta_boxes', 'ymaster_meta_box');
function ymaster_render_meta_box($post) {
    wp_nonce_field('ymaster_save_meta', 'ymaster_meta_nonce');
    foreach (array('subtitle' => 'Подзаголовок', 'price' => 'Цена / стоимость', 'duration' => 'Сроки', 'location' => 'Город / регион', 'features' => 'Преимущества (каждое с новой строки)') as $key => $label) {
        $value = get_post_meta($post->ID, '_ymaster_' . $key, true); echo '<p><label for="ymaster_' . esc_attr($key) . '">' . esc_html($label) . '</label>';
        if ($key === 'features') echo '<textarea style="width:100%" rows="5" id="ymaster_' . esc_attr($key) . '" name="ymaster_' . esc_attr($key) . '">' . esc_textarea($value) . '</textarea>';
        else echo '<input style="width:100%" type="text" id="ymaster_' . esc_attr($key) . '" name="ymaster_' . esc_attr($key) . '" value="' . esc_attr($value) . '">'; echo '</p>';
    }
}
function ymaster_save_meta($post_id) {
    if (!isset($_POST['ymaster_meta_nonce']) || !wp_verify_nonce(sanitize_text_field(wp_unslash($_POST['ymaster_meta_nonce'])), 'ymaster_save_meta')) return;
    if ((defined('DOING_AUTOSAVE') && DOING_AUTOSAVE) || !current_user_can('edit_post', $post_id)) return;
    foreach (array('subtitle', 'price', 'duration', 'location', 'features') as $key) if (isset($_POST['ymaster_' . $key])) update_post_meta($post_id, '_ymaster_' . $key, $key === 'features' ? sanitize_textarea_field(wp_unslash($_POST['ymaster_' . $key])) : sanitize_text_field(wp_unslash($_POST['ymaster_' . $key])));
}
add_action('save_post', 'ymaster_save_meta');

/** Accessible native lead form; delivery uses wp_mail (configure SMTP on production). */
function ymaster_contact_form_shortcode() {
    $status = isset($_GET['ymaster_form']) ? sanitize_key(wp_unslash($_GET['ymaster_form'])) : '';
    ob_start();
    if ($status === 'sent') echo '<p class="form-notice form-success" role="status">Спасибо! Заявка отправлена. Мы свяжемся с вами.</p>';
    elseif ($status === 'error') echo '<p class="form-notice form-error" role="alert">Не удалось отправить заявку. Проверьте поля и попробуйте ещё раз.</p>';
    ?>
    <form class="ymaster-contact-form" method="post" action="<?php echo esc_url(admin_url('admin-post.php')); ?>">
        <input type="hidden" name="action" value="ymaster_send_contact">
        <?php wp_nonce_field('ymaster_send_contact', 'ymaster_contact_nonce'); ?>
        <label>Ваше имя <input name="contact_name" type="text" autocomplete="name" maxlength="100" required></label>
        <label>Телефон <input name="contact_phone" type="tel" autocomplete="tel" maxlength="40" required></label>
        <label>Email (необязательно) <input name="contact_email" type="email" autocomplete="email" maxlength="190"></label>
        <label>Кратко о проекте <textarea name="contact_message" rows="4" maxlength="2000"></textarea></label>
        <label class="form-consent"><input name="contact_consent" type="checkbox" value="1" required> Согласен(на) на обработку персональных данных для ответа на обращение.</label>
        <div class="form-trap" aria-hidden="true"><label>Оставьте это поле пустым<input name="contact_website" type="text" tabindex="-1" autocomplete="off"></label></div>
        <button class="button" type="submit">Отправить заявку</button>
    </form>
    <?php return ob_get_clean();
}
add_shortcode('ymaster_contact_form', 'ymaster_contact_form_shortcode');
function ymaster_handle_contact_form() {
    $fallback = home_url('/');
    $referer = wp_get_referer();
    $redirect = $referer ? $referer : $fallback;
    if (!isset($_POST['ymaster_contact_nonce']) || !wp_verify_nonce(sanitize_text_field(wp_unslash($_POST['ymaster_contact_nonce'])), 'ymaster_send_contact')) {
        wp_safe_redirect(add_query_arg('ymaster_form', 'error', $redirect)); exit;
    }
    $trap = isset($_POST['contact_website']) ? sanitize_text_field(wp_unslash($_POST['contact_website'])) : '';
    $rate_key = 'ym_contact_' . md5(wp_hash(isset($_SERVER['REMOTE_ADDR']) ? sanitize_text_field(wp_unslash($_SERVER['REMOTE_ADDR'])) : 'unknown'));
    if ($trap !== '' || get_transient($rate_key)) { wp_safe_redirect(add_query_arg('ymaster_form', $trap ? 'sent' : 'error', $redirect)); exit; }
    $name = isset($_POST['contact_name']) ? sanitize_text_field(wp_unslash($_POST['contact_name'])) : '';
    $phone = isset($_POST['contact_phone']) ? sanitize_text_field(wp_unslash($_POST['contact_phone'])) : '';
    $email_raw = isset($_POST['contact_email']) ? sanitize_text_field(wp_unslash($_POST['contact_email'])) : '';
    $email = $email_raw ? sanitize_email($email_raw) : '';
    $phone_digits = preg_replace('/\D+/', '', $phone);
    $valid_phone = preg_match('/^[0-9+().\-\s]{6,40}$/', $phone) && strlen($phone_digits) >= 7 && strlen($phone_digits) <= 15;
    $message = isset($_POST['contact_message']) ? sanitize_textarea_field(wp_unslash($_POST['contact_message'])) : '';
    if (!$name || !$valid_phone || empty($_POST['contact_consent']) || ($email_raw && (!$email || !is_email($email)))) { wp_safe_redirect(add_query_arg('ymaster_form', 'error', $redirect)); exit; }
    $recipient = sanitize_email(get_theme_mod('ymaster_email', get_option('admin_email')));
    $subject = 'Новая заявка с сайта Ямастер';
    $body = "Имя: {$name}\nТелефон: {$phone}\nEmail: " . ($email ?: 'не указан') . "\n\nСообщение:\n" . ($message ?: 'не указано');
    $headers = $email ? array('Reply-To: ' . $name . ' <' . $email . '>') : array();
    $sent = $recipient && wp_mail($recipient, $subject, $body, $headers);
    if ($sent) set_transient($rate_key, 1, 90);
    wp_safe_redirect(add_query_arg('ymaster_form', $sent ? 'sent' : 'error', $redirect)); exit;
}
add_action('admin_post_nopriv_ymaster_send_contact', 'ymaster_handle_contact_form');
add_action('admin_post_ymaster_send_contact', 'ymaster_handle_contact_form');

function ymaster_blog_url() {
    $posts_page = absint(get_option('page_for_posts'));
    return $posts_page ? get_permalink($posts_page) : home_url('/blog/');
}
function ymaster_menu_fallback() {
    $blog_url = ymaster_blog_url();
    echo '<ul class="menu">'
        . '<li><a href="' . esc_url(home_url('/#panels')) . '">СИП-панели</a></li>'
        . '<li><a href="' . esc_url(get_post_type_archive_link('ym_service')) . '">Услуги</a></li>'
        . '<li><a href="' . esc_url(get_post_type_archive_link('ym_project')) . '">Проекты</a></li>'
        . '<li><a href="' . esc_url($blog_url) . '">Блог</a></li>'
        . '<li><a href="' . esc_url(get_post_type_archive_link('ym_listing')) . '">Маркетплейс</a></li>'
        . '<li><a href="' . esc_url(home_url('/kalkulyator/')) . '">Калькулятор</a></li>'
        . '<li><a href="' . esc_url(home_url('/lichnyj-kabinet/')) . '">Личный кабинет</a></li>'
        . '<li><a href="' . esc_url(home_url('/#contacts')) . '">Контакты</a></li></ul>';
}
function ymaster_excerpt($post_id = null, $length = 24) { $post = get_post($post_id); if (!$post) return ''; return wp_trim_words($post->post_excerpt ?: wp_strip_all_tags($post->post_content), $length, '…'); }
function ymaster_card_image($size = 'large') { if (has_post_thumbnail()) the_post_thumbnail($size, array('loading' => 'lazy')); else echo '<div class="card-placeholder" aria-hidden="true">Ямастер</div>'; }
