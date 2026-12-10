<?php
if (post_password_required()) return;
?>
<section id="comments" class="comments-area">
  <?php if (have_comments()) : ?>
    <h2 class="comments-title"><?php printf(esc_html(_n('%1$s комментарий', '%1$s комментариев', get_comments_number(), 'ymaster')), number_format_i18n(get_comments_number())); ?></h2>
    <ol class="comment-list"><?php wp_list_comments(array('style' => 'ol', 'short_ping' => true, 'avatar_size' => 48)); ?></ol>
    <?php the_comments_navigation(); ?>
  <?php endif; ?>
  <?php if (!comments_open() && get_comments_number()) : ?><p class="no-comments">Обсуждение закрыто.</p><?php endif; ?>
  <?php comment_form(array('class_form' => 'comment-form', 'title_reply' => 'Оставить комментарий', 'label_submit' => 'Отправить')); ?>
</section>
