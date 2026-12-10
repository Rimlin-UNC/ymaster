<?php
/**
 * Демо-контент: тема «Ямастер» полностью заполняется при активации.
 *
 * Создаёт страницы (главная на Gutenberg-блоках), услуги, проекты,
 * объявления маркетплейса, статьи блога, рубрики, меню и reusable-блоки.
 * Повторный запуск безопасен: записи ищутся по slug и не дублируются.
 */
if (!defined('ABSPATH')) { exit; }

/* ------------------------------------------------------------------ */
/* Небольшие помощники для сборки block-разметки                       */
/* ------------------------------------------------------------------ */

function ymaster_demo_p($text, $class = '') {
    $cls = $class ? ' {"className":"' . esc_attr($class) . '"}' : '';
    return '<!-- wp:paragraph' . $cls . ' --><p' . ($class ? ' class="' . esc_attr($class) . '"' : '') . '>' . $text . '</p><!-- /wp:paragraph -->';
}

function ymaster_demo_heading($level, $text, $class = '') {
    $cls = $class ? ' {"className":"' . esc_attr($class) . '"}' : '';
    $tag = 'h' . $level;
    return '<!-- wp:heading' . $cls . ' --><' . $tag . ($class ? ' class="' . esc_attr($class) . '"' : '') . '>' . $text . '</' . $tag . '><!-- /wp:heading -->';
}

function ymaster_demo_list($items) {
    $html = '<!-- wp:list --><ul class="wp-block-list">';
    foreach ($items as $item) {
        $html .= '<!-- wp:list-item --><li>' . $item . '</li><!-- /wp:list-item -->';
    }
    return $html . '</ul><!-- /wp:list -->';
}

function ymaster_demo_image($url, $alt) {
    return '<!-- wp:image {"sizeSlug":"large","linkDestination":"none"} --><figure class="wp-block-image size-large"><img src="' . esc_url($url) . '" alt="' . esc_attr($alt) . '"/></figure><!-- /wp:image -->';
}

function ymaster_demo_pattern_content($slug) {
    $registry = WP_Block_Patterns_Registry::get_instance();
    $pattern = $registry->get_registered($slug);
    return ($pattern && !empty($pattern['content'])) ? $pattern['content'] : '';
}

function ymaster_demo_homepage_content() {
    $order = array(
        'ymaster/hero', 'ymaster/stats', 'ymaster/panels', 'ymaster/advantages',
        'ymaster/services-grid', 'ymaster/process', 'ymaster/projects-grid',
        'ymaster/calculator-cta', 'ymaster/reviews', 'ymaster/articles-grid',
        'ymaster/faq', 'ymaster/cta', 'ymaster/contact',
    );
    $blocks = array();
    foreach ($order as $slug) {
        $content = ymaster_demo_pattern_content($slug);
        if ($content) { $blocks[] = $content; }
    }
    if (!$blocks) {
        $blocks[] = ymaster_demo_heading(1, 'Строим дома из СИП-панелей под ключ');
        $blocks[] = ymaster_demo_p('Собственное производство СИП-панелей. От фундамента до дизайна интерьера.');
    }
    return implode("\n", $blocks);
}

/* ------------------------------------------------------------------ */
/* Создание / поиск записей (идемпотентно)                             */
/* ------------------------------------------------------------------ */

function ymaster_demo_page_id($slug) {
    $page = get_page_by_path($slug, OBJECT, 'page');
    return $page ? (int) $page->ID : 0;
}

function ymaster_demo_ensure_page($slug, $title, $content, $template = '', $excerpt = '') {
    $existing = ymaster_demo_page_id($slug);
    if ($existing) { return $existing; }
    $data = array(
        'post_type' => 'page',
        'post_name' => $slug,
        'post_title' => $title,
        'post_excerpt' => $excerpt,
        'post_content' => $content,
        'post_status' => 'publish',
        'post_author' => get_current_user_id() ?: 1,
        'comment_status' => 'closed',
    );
    if ($template) { $data['page_template'] = $template; }
    $id = wp_insert_post($data);
    return is_wp_error($id) ? 0 : (int) $id;
}

function ymaster_demo_post_id($type, $slug) {
    $query = new WP_Query(array('post_type' => $type, 'name' => $slug, 'post_status' => 'any', 'posts_per_page' => 1, 'fields' => 'ids'));
    return $query->posts ? (int) $query->posts[0] : 0;
}

function ymaster_demo_sideload_image($url, $post_id, $title) {
    if (!$url || !function_exists('media_sideload_image')) { return false; }
    if (!function_exists('wp_handle_sideload')) { require_once ABSPATH . 'wp-admin/includes/file.php'; }
    if (!function_exists('wp_generate_attachment_metadata')) { require_once ABSPATH . 'wp-admin/includes/image.php'; }
    if (!function_exists('media_handle_sideload')) { require_once ABSPATH . 'wp-admin/includes/media.php'; }
    $attachment_id = media_sideload_image($url, $post_id, $title);
    if (!is_wp_error($attachment_id) && $attachment_id) {
        set_post_thumbnail($post_id, (int) $attachment_id);
        return true;
    }
    return false;
}

function ymaster_demo_ensure_post($type, $slug, $title, $excerpt, $content, $meta = array(), $image = '') {
    $existing = ymaster_demo_post_id($type, $slug);
    if ($existing) { return $existing; }
    $id = wp_insert_post(array(
        'post_type' => $type,
        'post_name' => $slug,
        'post_title' => $title,
        'post_excerpt' => $excerpt,
        'post_content' => $content,
        'post_status' => 'publish',
        'post_author' => get_current_user_id() ?: 1,
        'comment_status' => 'open',
    ));
    if (is_wp_error($id) || !$id) { return 0; }
    foreach ($meta as $key => $value) {
        update_post_meta($id, '_ymaster_' . $key, $value);
    }
    if ($image) {
        // Если картинку не удалось загрузить в медиатеку — встраиваем её в текст,
        // чтобы запись не осталась без изображения.
        if (!ymaster_demo_sideload_image($image, $id, $title)) {
            wp_update_post(array('ID' => $id, 'post_content' => ymaster_demo_image($image, $title) . "\n" . $content));
        }
    }
    return (int) $id;
}

function ymaster_demo_ensure_category($name, $slug, $description = '') {
    $term = get_term_by('slug', $slug, 'category');
    if ($term) { return (int) $term->term_id; }
    $created = wp_insert_term($name, 'category', array('slug' => $slug, 'description' => $description));
    return is_wp_error($created) ? 0 : (int) $created['term_id'];
}

function ymaster_demo_ensure_tag($name) {
    $slug = sanitize_title($name);
    $term = get_term_by('slug', $slug, 'post_tag');
    if ($term) { return (int) $term->term_id; }
    $created = wp_insert_term($name, 'post_tag', array('slug' => $slug));
    return is_wp_error($created) ? 0 : (int) $created['term_id'];
}

function ymaster_demo_ensure_menu($name, $items) {
    $menu = wp_get_nav_menu_object($name);
    if (!$menu) {
        $menu_id = wp_create_nav_menu($name);
        if (is_wp_error($menu_id) || !$menu_id) { return 0; }
    } else {
        $menu_id = (int) $menu->term_id;
        $existing = wp_get_nav_menu_items($menu_id);
        if ($existing) { return $menu_id; }
    }
    foreach ($items as $item) {
        wp_update_nav_menu_item($menu_id, 0, array(
            'menu-item-title' => $item['title'],
            'menu-item-type' => $item['type'],
            'menu-item-object' => isset($item['object']) ? $item['object'] : '',
            'menu-item-object-id' => isset($item['object_id']) ? (int) $item['object_id'] : 0,
            'menu-item-url' => isset($item['url']) ? $item['url'] : '',
            'menu-item-status' => 'publish',
        ));
    }
    return (int) $menu_id;
}

function ymaster_demo_ensure_reusable_block($slug, $title, $content) {
    $existing = ymaster_demo_post_id('wp_block', $slug);
    if ($existing) { return $existing; }
    $id = wp_insert_post(array(
        'post_type' => 'wp_block',
        'post_name' => $slug,
        'post_title' => $title,
        'post_content' => $content,
        'post_status' => 'publish',
        'post_author' => get_current_user_id() ?: 1,
    ));
    return is_wp_error($id) ? 0 : (int) $id;
}

/* ------------------------------------------------------------------ */
/* Главный сидер                                                       */
/* ------------------------------------------------------------------ */

function ymaster_seed_demo_content() {
    if (!function_exists('wp_insert_post')) { return; }
    ymaster_register_content_types();
    ymaster_register_patterns();

    /* --- Рубрики и теги блога --- */
    $cat_tech = ymaster_demo_ensure_category('Технологии', 'tehnologii', 'Технология СИП, производство панелей, материалы.');
    $cat_build = ymaster_demo_ensure_category('Строительство', 'stroitelstvo', 'Этапы строительства, фундамент, монтаж.');
    $cat_econ = ymaster_demo_ensure_category('Экономия', 'ekonomiya', 'Стоимость, смета, энергоэффективность.');
    $cat_design = ymaster_demo_ensure_category('Дизайн', 'dizajn', 'Интерьер и экстерьер загородного дома.');
    $cat_tips = ymaster_demo_ensure_category('Советы', 'sovety', 'Практические советы застройщику.');
    $cat_project = ymaster_demo_ensure_category('Проектирование', 'proektirovanie', 'Планировки, проекты, расчёты.');
    $tag_sip = ymaster_demo_ensure_tag('СИП-панели');
    $tag_house = ymaster_demo_ensure_tag('Дом под ключ');

    /* --- Страницы --- */
    $home_id = ymaster_demo_ensure_page('home', 'Главная', ymaster_demo_homepage_content(), '', 'Дома из СИП-панелей под ключ: производство, строительство, проекты.');
    $blog_id = ymaster_demo_ensure_page('blog', 'Блог', ymaster_demo_p('Советы по строительству из СИП-панелей, проектированию и обустройству дома. Новые статьи появляются здесь автоматически из раздела «Записи».'), '', 'Блог о строительстве из СИП-панелей.');
    $calc_id = ymaster_demo_ensure_page('kalkulyator', 'Калькулятор стоимости', ymaster_demo_p('Укажите площадь и комплектацию — калькулятор сразу покажет ориентировочную стоимость. Точную смету подготовит менеджер после уточнения проекта.'), 'templates/page-calculator.php', 'Онлайн-калькулятор стоимости дома из СИП-панелей.');
    $account_id = ymaster_demo_ensure_page('lichnyj-kabinet', 'Личный кабинет', ymaster_demo_p('Войдите под своей учётной записью WordPress, чтобы оставлять комментарии и следить за своими обращениями.'), 'templates/page-account.php', 'Личный кабинет клиента Ямастер.');
    $about_id = ymaster_demo_ensure_page('o-kompanii', 'О компании', implode("\n", array(ymaster_demo_pattern_content('ymaster/stats'), ymaster_demo_pattern_content('ymaster/advantages'), ymaster_demo_pattern_content('ymaster/process'), ymaster_demo_pattern_content('ymaster/contact'))), '', 'О компании Ямастер: производство СИП-панелей и строительство домов.');
    $contacts_id = ymaster_demo_ensure_page('kontakty', 'Контакты', implode("\n", array(ymaster_demo_pattern_content('ymaster/contact'), ymaster_demo_pattern_content('ymaster/faq'))), '', 'Контакты Ямастер: телефон, email, регион работы.');
    $market_id = ymaster_demo_ensure_page('market', 'Маркетплейс', ymaster_demo_p('Материалы, домокомплекты, оборудование и услуги подрядчиков сообщества Ямастер. Полный каталог — в архиве «Объявления».'), 'templates/page-marketplace.php', 'Маркетплейс Ямастер: СИП-панели, домокомплекты, услуги.');

    /* --- Услуги --- */
    $services = array(
        array('proizvodstvo-sip-panelej', 'Производство СИП-панелей', 'Собственное производство — гарантия качества', 'Производим СИП-панели на современном оборудовании: три толщины утеплителя, два формата ОСП, точность нарезки ±1 мм.', 'от 1 200 ₽/м²', '2–5 дней на домокомплект', "Панели 2500×1250 мм, толщина 100 / 125 / 150 мм\nОСП-3 толщиной 9 или 12 мм\nПенополистирол самозатухающий ПСБ-С 25Ф\nГарантия на панели — 25 лет", 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1100&q=85'),
        array('proektirovanie-doma', 'Проектирование дома', 'Профессиональный проект — основа вашего дома', 'Разрабатываем эскиз, 3D-модель и полный пакет рабочих чертежей. Адаптируем типовой проект под ваш участок.', 'от 350 ₽/м²', '14–21 день', "2–3 варианта планировки\n3D-рендеры дома\nПолный пакет чертежей АР и КР\nДетальная смета материалов", 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1100&q=85'),
        array('fundamentnye-raboty', 'Фундаментные работы', 'Надёжное основание — залог долговечности', 'Свайно-винтовой, ленточный или плитный фундамент под ваш дом. Геодезия, расчёт и монтаж с гарантией 10 лет.', 'от 1 800 ₽/м²', '1–7 дней', "Геодезия и пробы грунта\nСвайно-винтовой фундамент за 1 день\nОбвязка и ростверк\nАкт скрытых работ", 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1100&q=85'),
        array('sborka-domokomplekta', 'Сборка домокомплекта', 'Стены, перекрытия и крыша — за 7–21 день', 'Профессиональная сборка домокомплекта из СИП-панелей собственного производства. Бригада 4 человека, отходы менее 2%.', 'от 3 500 ₽/м²', '7–21 день', "Укладка половых панелей 150 мм\nМонтаж наружных стен и перегородок\nГерметизация стыков\nМонтаж стропильной системы", 'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?auto=format&fit=crop&w=1100&q=85'),
        array('inzhenernye-sistemy', 'Инженерные системы', 'Электрика, вода, отопление — всё под ключ', 'Проектируем и монтируем электрику, водоснабжение, канализацию и отопление. Тепловизорная проверка перед сдачей.', 'от 450 000 ₽', '20–30 дней', "Электрика и освещение\nВодоснабжение и канализация\nОтопление и тёплый пол\nВентиляция с рекуперацией", 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=1100&q=85'),
        array('otdelka-i-dizajn', 'Отделочные работы и дизайн', 'Интерьер под ключ по дизайн-проекту', 'Внешняя и внутренняя отделка: фасады, стены, полы, потолки. Авторский надзор за реализацией дизайн-проекта.', 'от 25 000 ₽/м²', '30–60 дней', "Фасадная отделка\nЧистовая отделка помещений\nДизайн-проект и 3D-визуализация\nАвторский надзор", 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1100&q=85'),
    );
    foreach ($services as $s) {
        $content = ymaster_demo_p($s[3]) . "\n"
            . ymaster_demo_heading(2, 'Что входит в услугу') . "\n"
            . ymaster_demo_list(array_map(function ($line) { return esc_html($line); }, explode("\n", $s[6]))) . "\n"
            . ymaster_demo_p('Оставьте заявку через форму на странице контактов — подготовим предварительный расчёт и ответим на вопросы о сроках и комплектации.');
        ymaster_demo_ensure_post('ym_service', $s[0], $s[1], $s[2], $content, array(
            'subtitle' => $s[2], 'price' => $s[4], 'duration' => $s[5], 'features' => $s[6],
        ), $s[7]);
    }

    /* --- Проекты --- */
    $projects = array(
        array('dom-skandinaviya', 'Дом «Скандинавия»', 'Просторный одноэтажный дом в скандинавском стиле с панорамными окнами.', 'от 2.8 млн ₽', '2–4 месяца', 'Московская область', '120 м² · 4 комнаты · одноэтажный', 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1100&q=85'),
        array('dom-modern', 'Дом «Модерн»', 'Компактный современный дом с продуманной планировкой.', 'от 2.2 млн ₽', '2–3 месяца', 'Санкт-Петербург', '95 м² · 3 комнаты · одноэтажный', 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1100&q=85'),
        array('dom-premium', 'Дом «Премиум»', 'Премиальный дом с гаражом и террасой для большой семьи.', 'от 3.6 млн ₽', '3–4 месяца', 'Казань', '160 м² · 5 комнат · гараж и терраса', 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1100&q=85'),
        array('dom-uyut', 'Дом «Уют»', 'Уютный дом для молодой семьи или как дачный вариант.', 'от 1.8 млн ₽', '2 месяца', 'Нижний Новгород', '75 м² · 2 комнаты · одноэтажный', 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1100&q=85'),
        array('dom-klassika', 'Дом «Классика»', 'Классический двухэтажный дом с балконом и просторной гостиной.', 'от 3.1 млн ₽', '3–4 месяца', 'Екатеринбург', '140 м² · 4 спальни · два этажа', 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1100&q=85'),
        array('dom-barnhaus', 'Дом «Барнхаус»', 'Дом в стиле барнхаус с панорамным остеклением и вторым светом.', 'от 2.6 млн ₽', '2–3 месяца', 'Новосибирск', '110 м² · 3 спальни · второй свет', 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1100&q=85'),
    );
    foreach ($projects as $p) {
        $content = ymaster_demo_p($p[2]) . "\n"
            . ymaster_demo_heading(2, 'Характеристики') . "\n"
            . ymaster_demo_p(esc_html($p[6])) . "\n"
            . ymaster_demo_heading(2, 'Комплектация') . "\n"
            . ymaster_demo_list(array('СИП-панели 150 мм собственного производства', 'Фундамент и обвязка', 'Кровля и окна', 'Инженерные системы', 'Чистовая отделка по выбору')) . "\n"
            . ymaster_demo_p('Проект можно адаптировать под ваш участок: изменить планировку, площадь и комплектацию. Оставьте заявку — подготовим смету.');
        ymaster_demo_ensure_post('ym_project', $p[0], $p[1], $p[2], $content, array(
            'subtitle' => $p[6], 'price' => $p[3], 'duration' => $p[4], 'location' => $p[5],
        ), $p[7]);
    }

    /* --- Объявления маркетплейса --- */
    $listings = array(
        array('sip-paneli-150-osp12', 'СИП-панели 150 мм (ОСП-12) партия 120 шт.', 'Собственное производство Ямастер. Панели 2500×1250×150 мм с ОСП-12. ГОСТ, сертификаты. Отгрузка в течение 48 часов.', '1 650 ₽/м²', 'Москва', "Толщина 150 мм\nОСП-3 12 мм\nСертификат Е1\nГарантия 25 лет", 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1100&q=85'),
        array('domokomplekt-skandinaviya-118', 'Домокомплект «Скандинавия» 118 м²', 'Полный домокомплект: стены, перекрытия, кровля, проект. Сборка за 18 дней. В подарок вентиляция.', '2 980 000 ₽', 'Санкт-Петербург', "Площадь 118 м²\nОкна Rehau\nКровля Ruukki\nСрок 18 дней", 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1100&q=85'),
        array('montazh-sip-domov-brigada', 'Монтаж СИП-домов под ключ (бригада 5 чел.)', 'Опыт 8 лет, гарантия 5 лет. Работаем по всей Волге. Инструмент и проживание свои. Рассрочка без %.', '4 200 ₽/м²', 'Казань', "Расчёт узлов\nТепловизорная проверка\nКонтроль ОТК\nПоэтапная оплата", 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1100&q=85'),
        array('komplekt-krepezha-sfs', 'Комплект крепежа SFS для СИП (15 кг)', 'Саморезы, анкеры, пена Profflex. Доставка СДЭК по РФ. При заказе от 3 наборов — скидка 7%.', '18 900 ₽', 'Екатеринбург', "Саморезы 6×220 — 800 шт.\nПена зимняя — 12 баллонов\nПластины Т-образные — 120 шт.", 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=1100&q=85'),
        array('uchastok-9-sotok-izhs', 'Участок 9 соток с коммуникациями (ИЖС)', 'Газ по границе, электричество 15 кВт, асфальт до участка. Рельеф ровный, сосновый лес, соседи построены.', '1 850 000 ₽', 'Сергиев Посад', "9 соток\nГаз\nЭлектричество 15 кВт\nИнтернет оптика", 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1100&q=85'),
        array('sip-paneli-100-osp9', 'Панели 100 мм (ОСП-9) — остатки с проекта', '78 м² панелей после отмены заказа. Хранились в тёплом складе. Отгрузка манипулятором.', '980 ₽/м²', 'Нижний Новгород', "Толщина 100 мм\nОСП 9 мм\nБез повреждений", 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1100&q=85'),
    );
    foreach ($listings as $l) {
        $content = ymaster_demo_p(esc_html($l[2])) . "\n"
            . ymaster_demo_heading(2, 'Характеристики') . "\n"
            . ymaster_demo_list(array_map(function ($line) { return esc_html($line); }, explode("\n", $l[5])));
        ymaster_demo_ensure_post('ym_listing', $l[0], $l[1], $l[2], $content, array(
            'price' => $l[3], 'location' => $l[4], 'features' => $l[5],
        ), $l[6]);
    }

    /* --- Статьи блога --- */
    $posts = array(
        array('sip-paneli-budushchee-stroitelstva', 'СИП-панели: почему за этой технологией будущее частного строительства', 'Технология СИП-панелей пришла в Россию более 15 лет назад, но массовое признание получила совсем недавно. Разбираемся, что изменилось и почему всё больше семей выбирают именно этот метод.', $cat_tech, 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1100&q=85'),
        array('skolko-stoit-dom-iz-sip', 'Полная калькуляция: сколько реально стоит дом из СИП-панелей в 2025 году', 'Прозрачный расчёт стоимости строительства дома из СИП-панелей — от фундамента до финишной отделки. Реальные цифры без маркетинговых уловок.', $cat_econ, 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1100&q=85'),
        array('energoeffektivnyj-dom-sip', 'Энергоэффективный дом: как СИП-панели снижают расходы на отопление до 70%', 'Подробный анализ теплопотерь и энергоэффективности домов из СИП-панелей. Сравнительные тесты с кирпичом, газобетоном и деревом.', $cat_tech, 'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?auto=format&fit=crop&w=1100&q=85'),
        array('etapy-stroitelstva-doma-pod-klyuch', 'От нуля до ключей: подробный гайд по этапам строительства дома под ключ', 'Пошаговое руководство по строительству дома из СИП-панелей — проектирование, подготовка участка, фундамент, сборка, отделка и сдача.', $cat_build, 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1100&q=85'),
        array('mify-o-domah-iz-sip', '10 мифов о домах из СИП-панелей, в которые пора перестать верить', 'Грызуны, пожары, недолговечность — разбираем по косточкам самые устойчивые заблуждения о СИП-домах и приводим научные факты.', $cat_tips, 'https://images.unsplash.com/photo-1513584684374-8bab748fbf90?auto=format&fit=crop&w=1100&q=85'),
        array('dizajn-interera-sip-dom-2025', 'Дизайн интерьера в доме из СИП-панелей: тренды 2025 года', 'Минимализм, скандинавский стиль, экодизайн — разбираем актуальные тренды интерьера для загородного дома и показываем реальные проекты.', $cat_design, 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1100&q=85'),
    );
    foreach ($posts as $i => $b) {
        $content = ymaster_demo_p(esc_html($b[2])) . "\n"
            . ymaster_demo_heading(2, 'Главное из статьи') . "\n"
            . ymaster_demo_list(array('СИП-панель — это ОСП с обеих сторон и утеплитель внутри', 'Стена 150 мм по теплу равна кирпичной кладке 2,5 метра', 'Сборка домокомплекта 100 м² — за 7–14 рабочих дней', 'Строить можно круглый год: нет «мокрых» процессов')) . "\n"
            . ymaster_demo_p('Полный текст статьи редактируется в админке: откройте запись и измените блоки в редакторе Gutenberg. Здесь — демонстрационный текст, который легко заменить на ваш.');
        $id = ymaster_demo_ensure_post('post', $b[0], $b[1], $b[2], $content, array(), $b[4]);
        if ($id && $b[3]) {
            wp_set_object_terms($id, array((int) $b[3]), 'category', false);
            $tags = array($tag_sip, $tag_house);
            wp_set_object_terms($id, array_filter($tags), 'post_tag', false);
            wp_update_post(array('ID' => $id, 'post_date' => gmdate('Y-m-d H:i:s', time() - ($i * 86400 * 9)), 'post_date_gmt' => gmdate('Y-m-d H:i:s', time() - ($i * 86400 * 9))));
        }
    }

    /* --- Reusable-блоки (переиспользуемые) --- */
    ymaster_demo_ensure_reusable_block('ymaster-cta', 'Ямастер — призыв оставить заявку', ymaster_demo_pattern_content('ymaster/cta'));
    ymaster_demo_ensure_reusable_block('ymaster-contact', 'Ямастер — контактная форма', ymaster_demo_pattern_content('ymaster/contact'));

    /* --- Меню --- */
    $menu_items = array(
        array('title' => 'Главная', 'type' => 'post_type', 'object' => 'page', 'object_id' => $home_id),
        array('title' => 'Услуги', 'type' => 'custom', 'url' => get_post_type_archive_link('ym_service')),
        array('title' => 'Проекты', 'type' => 'custom', 'url' => get_post_type_archive_link('ym_project')),
        array('title' => 'Блог', 'type' => 'post_type', 'object' => 'page', 'object_id' => $blog_id),
        array('title' => 'Маркетплейс', 'type' => 'custom', 'url' => get_post_type_archive_link('ym_listing')),
        array('title' => 'Калькулятор', 'type' => 'post_type', 'object' => 'page', 'object_id' => $calc_id),
        array('title' => 'О компании', 'type' => 'post_type', 'object' => 'page', 'object_id' => $about_id),
        array('title' => 'Контакты', 'type' => 'post_type', 'object' => 'page', 'object_id' => $contacts_id),
        array('title' => 'Личный кабинет', 'type' => 'post_type', 'object' => 'page', 'object_id' => $account_id),
    );
    $primary_menu = ymaster_demo_ensure_menu('Основное меню', $menu_items);
    $footer_menu = ymaster_demo_ensure_menu('Меню в подвале', $menu_items);
    if ($primary_menu || $footer_menu) {
        $locations = get_theme_mod('nav_menu_locations', array());
        if ($primary_menu) { $locations['primary'] = $primary_menu; }
        if ($footer_menu) { $locations['footer'] = $footer_menu; }
        set_theme_mod('nav_menu_locations', $locations);
    }

    /* --- Настройки чтения и сайта --- */
    if ($home_id) { update_option('show_on_front', 'page'); update_option('page_on_front', $home_id); }
    if ($blog_id) { update_option('page_for_posts', $blog_id); }
    $blogname = get_option('blogname');
    if (!$blogname || $blogname === 'My WordPress') { update_option('blogname', 'Ямастер — дома из СИП-панелей'); }
    $blogdesc = get_option('blogdescription');
    if (!$blogdesc || $blogdesc === 'Just another WordPress site') { update_option('blogdescription', 'Производство СИП-панелей и строительство домов под ключ'); }
    if (!get_theme_mod('ymaster_phone')) { set_theme_mod('ymaster_phone', '+7 (999) 123-45-67'); }
    if (!get_theme_mod('ymaster_location')) { set_theme_mod('ymaster_location', 'Москва и Московская область'); }

    flush_rewrite_rules();
    update_option('ymaster_demo_seeded', 1);
    set_transient('ymaster_demo_notice', 1, DAY_IN_SECONDS);
}

add_action('after_switch_theme', 'ymaster_seed_demo_content');

/* Уведомление в админке после заполнения + кнопка повторного импорта. */
function ymaster_demo_admin_notice() {
    if (!current_user_can('manage_options') || !get_transient('ymaster_demo_notice')) { return; }
    $reseed_url = wp_nonce_url(admin_url('admin-post.php?action=ymaster_reseed'), 'ymaster_reseed');
    echo '<div class="notice notice-success is-dismissible"><p><strong>Тема «Ямастер» активирована и полностью заполнена.</strong> Созданы главная страница на Gutenberg-блоках, услуги, проекты, объявления, статьи, меню и reusable-блоки. Всё редактируется в редакторе WordPress.</p><p><a class="button button-primary" href="' . esc_url(home_url('/')) . '">Смотреть сайт</a> <a class="button" href="' . esc_url(admin_url('post.php?post=' . (int) get_option('page_on_front') . '&action=edit')) . '">Редактировать главную</a> <a class="button" href="' . esc_url($reseed_url) . '">Повторить импорт демо-контента</a></p></div>';
}
add_action('admin_notices', 'ymaster_demo_admin_notice');

function ymaster_handle_reseed() {
    if (!current_user_can('manage_options') || !isset($_GET['_wpnonce']) || !wp_verify_nonce(sanitize_text_field(wp_unslash($_GET['_wpnonce'])), 'ymaster_reseed')) {
        wp_die('Нет прав для повторного импорта.');
    }
    ymaster_seed_demo_content();
    wp_safe_redirect(admin_url('themes.php?ymaster_reseed=1'));
    exit;
}
add_action('admin_post_ymaster_reseed', 'ymaster_handle_reseed');
