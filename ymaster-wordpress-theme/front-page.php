<?php get_header(); ?>
<main id="main" class="site-main">
  <?php while (have_posts()) : the_post(); ?>
    <?php if (trim((string) get_the_content())) : ?>
      <div class="front-content"><?php the_content(); ?></div>
    <?php else : ?>
      <section class="ym-hero"><div class="container">
        <p class="eyebrow">Собственное производство СИП-панелей</p>
        <h1 class="hero-title">Строим дома из СИП-панелей под ключ</h1>
        <p class="hero-lead">Добавьте на эту страницу паттерн «Готовая главная страница» в редакторе WordPress — секции, каталоги и тексты после вставки полностью редактируются Gutenberg-блоками.</p>
        <a class="button" href="<?php echo esc_url(get_post_type_archive_link('ym_service')); ?>">Смотреть услуги</a>
      </div></section>
    <?php endif; ?>
  <?php endwhile; ?>
</main>
<?php get_footer(); ?>
