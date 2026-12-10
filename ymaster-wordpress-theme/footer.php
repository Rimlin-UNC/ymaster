<?php if (!defined('ABSPATH')) { exit; } ?>
<footer class="site-footer" id="contacts"><div class="container footer-grid">
  <div><a class="brand brand-light" href="<?php echo esc_url(home_url('/')); ?>"><span class="brand-mark">Я</span><span class="brand-copy"><strong>ЯМастер</strong><small>строим надёжно</small></span></a><p class="footer-note">Производство СИП-панелей и строительство домов под ключ. От проекта и фундамента до передачи ключей.</p></div>
  <div><h2>Разделы</h2><?php wp_nav_menu(array('theme_location' => 'footer', 'container' => false, 'fallback_cb' => 'ymaster_menu_fallback', 'menu_class' => 'footer-menu')); ?></div>
  <div><h2>Связаться</h2><p><a href="tel:<?php echo esc_attr(preg_replace('/[^+0-9]/', '', get_theme_mod('ymaster_phone', '+7 (999) 123-45-67'))); ?>"><?php echo esc_html(get_theme_mod('ymaster_phone', '+7 (999) 123-45-67')); ?></a></p><p><a href="mailto:<?php echo esc_attr(get_theme_mod('ymaster_email', get_option('admin_email'))); ?>"><?php echo esc_html(get_theme_mod('ymaster_email', get_option('admin_email'))); ?></a></p><p><?php echo esc_html(get_theme_mod('ymaster_location', 'Москва и Московская область')); ?></p></div>
</div><div class="container footer-bottom"><span>© <?php echo esc_html(date_i18n('Y')); ?> Ямастер</span><span>Сайт на WordPress</span></div></footer>
<?php wp_footer(); ?></body></html>
