<?php get_header(); ?>
<main id="main" class="site-main"><section class="section"><div class="container">
  <header class="page-heading"><p class="eyebrow">Поиск по сайту</p><h1><?php printf(esc_html__('Результаты: %s', 'ymaster'), esc_html(get_search_query())); ?></h1><?php get_search_form(); ?></header>
  <?php if (have_posts()) : ?><div class="card-grid"><?php while (have_posts()) : the_post(); get_template_part('template-parts/card', get_post_type()); endwhile; ?></div><?php the_posts_pagination(array('mid_size' => 2, 'prev_text' => '← Назад', 'next_text' => 'Далее →')); ?>
  <?php else : ?><div class="empty-state"><h2>Ничего не найдено</h2><p>Попробуйте изменить поисковый запрос.</p></div><?php endif; ?>
</div></section></main>
<?php get_footer(); ?>
