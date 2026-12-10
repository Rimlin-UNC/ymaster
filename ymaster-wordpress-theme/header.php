<?php if (!defined('ABSPATH')) { exit; } ?><!doctype html>
<html <?php language_attributes(); ?>><head><meta charset="<?php bloginfo('charset'); ?>"><meta name="viewport" content="width=device-width, initial-scale=1"><?php wp_head(); ?></head>
<body <?php body_class(); ?>><?php wp_body_open(); ?>
<a class="skip-link" href="#main">Перейти к содержимому</a>
<header class="site-header"><div class="container header-inner">
  <a class="brand" href="<?php echo esc_url(home_url('/')); ?>" aria-label="Ямастер — на главную">
    <?php if (has_custom_logo()) { the_custom_logo(); } else { ?><span class="brand-mark">Я</span><span class="brand-copy"><strong>ЯМастер</strong><small>строим надёжно</small></span><?php } ?>
  </a>
  <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="primary-navigation"><span></span><span></span><span class="screen-reader-text">Открыть меню</span></button>
  <nav class="primary-nav" id="primary-navigation" aria-label="Основная навигация"><?php wp_nav_menu(array('theme_location' => 'primary', 'container' => false, 'fallback_cb' => 'ymaster_menu_fallback', 'menu_class' => 'menu')); ?></nav>
  <a class="header-phone" href="tel:<?php echo esc_attr(preg_replace('/[^+0-9]/', '', get_theme_mod('ymaster_phone', '+7 (999) 123-45-67'))); ?>"><?php echo esc_html(get_theme_mod('ymaster_phone', '+7 (999) 123-45-67')); ?></a>
</div></header>
