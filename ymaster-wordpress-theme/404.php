<?php get_header(); ?>
<main id="main" class="site-main">
  <section class="section"><div class="container empty-state">
    <p class="eyebrow">Ошибка 404</p>
    <h1>Страница не найдена</h1>
    <p>Возможно, адрес изменился или ссылка устарела. Попробуйте поиск или вернитесь на главную.</p>
    <?php get_search_form(); ?>
    <p><a class="button" href="<?php echo esc_url(home_url('/')); ?>">На главную</a></p>
  </div></section>
</main>
<?php get_footer(); ?>
