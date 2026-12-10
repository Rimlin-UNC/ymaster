# Ямастер

Исходный интерактивный прототип сайта на React/Vite расположен в `src/`.

## WordPress

- Кастомная Gutenberg-тема: [`ymaster-wordpress-theme/`](ymaster-wordpress-theme/)
- Установочный ZIP темы: [`ymaster-wordpress-theme.zip`](ymaster-wordpress-theme.zip)
- Полный ZIP с WordPress 7.2 и темой для загрузки на хостинг: [`wordpress-ymaster-7.2-deploy.zip`](wordpress-ymaster-7.2-deploy.zip)
- Порядок развёртывания и требования хостинга: [`DEPLOY-WORDPRESS.md`](DEPLOY-WORDPRESS.md)
- Структура страниц, шаблоны и настройка контента: [`ymaster-wordpress-theme/README.md`](ymaster-wordpress-theme/README.md)

Тема при активации **сама заполняет сайт демо-контентом** (главная на Gutenberg-блоках, услуги, проекты, объявления, статьи, меню, страницы) — всё редактируется нативными блоками WordPress. Повторный импорт доступен из панели администратора.

Архив включает свежие файлы WordPress и тему, но не содержит подключения к серверу, `wp-config.php`, базы данных, паролей, домена или SMTP-конфигурации. Это необходимо настроить на хостинге, см. deployment guide.
