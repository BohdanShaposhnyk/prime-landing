# Изменения с 27 октября 2026

Период: **27 октября 2026 — 26 декабря 2026**.  
Ветка: `main`. Последний коммит в выборке: `e1b0404` (26 декабря 2026).  
Источник: история git. Учтены все коммиты периода, без разделения по источнику задачи.

## Сводка

| Показатель | Значение |
|---|---|
| Коммитов | **39** |
| Дней с коммитами | **15** |
| Октябрь 2026 | 9 коммитов |
| Ноябрь 2026 | 14 коммитов |
| Декабрь 2026 | 16 коммитов |
| Первый коммит периода | `4941b8f` — 27 октября 2026, 00:18 |
| Последний коммит периода | `e1b0404` — 26 декабря 2026, 18:08 |

## Коммиты по датам

| Дата | Коммитов | Коммиты |
|---|---:|---|
| 27 октября 2026 | 6 | `qna`, `common rating added`, `refactoring`, `names updated`, `names update 2`, `prose extracted to hook` |
| 28 октября 2026 | 1 | `qna updates` |
| 29 октября 2026 | 2 | `reviews scroll fix`, `franchise btn update + new karaoke pic` |
| 9 ноября 2026 | 5 | `mic photo changed`, `zones cards scale fix`, `zones visual hirerachy fix`, `ceo updates + report`, `1win logo erased` |
| 11 ноября 2026 | 2 | `build to git`, `img added` |
| 12 ноября 2026 | 4 | `seo prerender added + index 301 added`, `git actions for deploy branch`, `p2`, `mail fixed + seo roadmap` |
| 14 ноября 2026 | 1 | `copy and img hosted` |
| 24 ноября 2026 | 2 | `switched og, updated meta according to ceo`, `move ing to dist on depoly` |
| 4 декабря 2026 | 3 | `gtm added`, `fixed gtm`, `clarity analytics added` |
| 10 декабря 2026 | 2 | `hookah gotten rid of`, `typo fixed` |
| 15 декабря 2026 | 2 | `location refs added to header`, `offers layout fixed` |
| 18 декабря 2026 | 1 | `pixel analytics added` |
| 21 декабря 2026 | 3 | `pl locale added`, `7 offers added`, `pseudo routes added` |
| 22 декабря 2026 | 3 | `offers % styling`, `separate html for each venue`, `spiral performance optimized` |
| 26 декабря 2026 | 2 | `worldwide img added`, `worldwide changed to png` |

## Список изменений

### 27 октября 2026 — 6 коммитов

- Добавлен блок вопросов после отзывов: шесть вопросов и ответов, пункт Questions в навигации.
- На экране отзывов появилась общая оценка Google **4.8** по трём клубам.
- Крупный рефакторинг: удалены неиспользуемые сцены и bits, Reviews / Zones / Basement разложены по папкам.
- Секции переименованы: showcase → Zones, experience → Offers, locations cube → Locations, screen → Atmosphere.
- Весь пользовательский текст вынесен в `src/site/copy/en.json`. Компоненты читают его через `useTranslation()`.

### 28 октября 2026 — 1 коммит

- Обновлены ответы FAQ, офферы и цены: первый час бесплатно, цены PC зависят от клуба, студенческая скидка 33%, день рождения 300 zł.
- Исправлен телефон Wrocław: `+48 530 881 888`.
- Из FAQ убран вопрос про возраст.

### 29 октября 2026 — 2 коммита

- Исправлен вертикальный скролл карусели отзывов на iPhone.
- Кнопка франшизы открывает Gmail, адрес почты виден под полосой и копируется по клику.
- Новое фото караоке в галерее событий.

### 9 ноября 2026 — 5 коммитов

- Заменено фото караоке в Zones.
- Карточки Zones стали чётче: исправлен масштаб картинок.
- Усилена иерархия текущей карточки в спирали Zones.
- Первый проход по SEO-аудиту:
  - title обновлён до `Prime Warsaw and Wrocław — gaming, karaoke, cinema, hookah, bar`;
  - добавлены `WebSite` и `FAQPage` в JSON-LD;
  - добавлен `og:site_name`;
  - редирект `/index.html` и `/index.html/` на `/`;
  - превью `*.vercel.app` закрыты от индексации;
  - своя страница 404 с `noindex`;
  - отчёт `docs/SEO-report.md` и исходный аудит в `docs/`.
- С фото play zone убран оставшийся знак 1win.

### 11 ноября 2026 — 2 коммита

- Собранный `dist` начал коммититься в git, чтобы хостинг Plesk мог забирать готовую сборку.
- В репозиторий добавлена папка `img/` с логотипами для хостинга.

### 12 ноября 2026 — 4 коммита

- В HTML до запуска JavaScript записывается текст страницы: заголовки, зоны, офферы, адреса, отзывы, FAQ, приложение, контакты.
- Для Apache/Plesk добавлен `public/.htaccess` с редиректом `/index.html` → `/`.
- GitHub Action собирает сайт и публикует ветку `deploy`.
- `dist` убран из `main`: его собирает Action.
- Почта франшизы исправлена на `franchise@primelounge.club`.
- Добавлен документ `docs/venue-pages.md` про отдельные URL клубов и услуг.

### 14 ноября 2026 — 1 коммит

- В ветку `deploy` кроме `dist` стали попадать `img/` и `src/site/copy`.

### 24 ноября 2026 — 2 коммита

- Title и description заменены на формулировки аудита.
- Строка поддержки героя стала единственным `h1`: `Gaming Lounge & Entertainment in Warsaw and Wrocław`.
- `enter your prime` остался крупной строкой, но как `h2`.
- Картинка Open Graph `public/og.jpg` заменена на входную вывеску Prime, 1200×630.
- На ветке `deploy` папка `img` перенесена внутрь `dist`.

### 4 декабря 2026 — 3 коммита

- В `<head>` добавлен Google Tag Manager `GTM-5XSS249M`.
- Скрипт GTM приведён к полной исходной вставке.
- Добавлен Microsoft Clarity.

### 10 декабря 2026 — 2 коммита

- Из видимого текста убрано слово hookah: карточка Zones стала **Relax zone**, из отзыва удалена фраза про hookah.
- Title стал `Prime Lounge - Gaming, Karaoke, Cinema & Bar — Warsaw, Wrocław`.
- Description больше не упоминает hookah bar.
- Исправлена формулировка title: `& Bar` вместо `& a bar`.

### 15 декабря 2026 — 2 коммита

- В шапке появились кликабельные названия клубов Mennica / Mokotów / Wrocław. Клик выбирает клуб и ведёт к адресам.
- Шапка больше не прячется при скролле.
- Поправлена вёрстка экрана Offers на мобильных и широких экранах.

### 18 декабря 2026 — 1 коммит

- В `<head>` добавлен Meta Pixel.

### 21 декабря 2026 — 3 коммита

- Польская версия сайта на `/pl/`: свой HTML, тексты, title, description, canonical, `hreflang`, JSON-LD, crawl-текст и 404.
- Переключатель языка работает обычными ссылками. Английский остаётся на `/`.
- Sitemap включает `/` и `/pl/`.
- Экран Offers показывает семь бонусов одним комбо: первый час, кешбэк до 20%, скидка постоянным гостям до 100%, пакеты часов до 77%, PC от 9 zł/час, 300 zł в день рождения, «испытай удачу».
- У секций появились свои пути: `/offers/`, `/pl/offers/` и остальные сцены. Canonical при этом остаётся на `/` и `/pl/`.

### 22 декабря 2026 — 3 коммита

- Знак `%` на карточках Offers оформлен так же, как `h` и `zł`.
- У каждого клуба своя HTML-страница:
  - `/mennica/`, `/mokotow/`, `/wroclaw/`
  - `/pl/mennica/`, `/pl/mokotow/`, `/pl/wroclaw/`
- У клубной страницы свои title, description, canonical, заголовок, адрес, телефон и ссылка на карту.
- Sitemap расширен до восьми адресов.
- Ускоренена спираль Zones на ноутбуке, внешний вид сохранён.

### 26 декабря 2026 — 2 коммита

- В `img/` добавлен файл `worldwide`.
- Файл заменён с JPG на PNG: `img/worldwide.png`.

## Что появилось за период

1. Блок Questions и обновлённый FAQ.
2. Общая оценка Google 4.8 на экране отзывов.
3. Тексты сайта в JSON, сначала английский, затем польский.
4. SEO-разметка: title, description, canonical, Open Graph, JSON-LD, `hreflang`.
5. Crawlable HTML: текст страницы есть в исходнике до JavaScript.
6. Редиректы дублей, `robots.txt`, sitemap, своя 404.
7. Польская версия `/pl/`.
8. URL секций при скролле.
9. Отдельные страницы трёх клубов на двух языках.
10. Семь офферов welcome-комбо.
11. Быстрый доступ к клубам из шапки.
12. Аналитика: GTM, Clarity, Meta Pixel.
13. Публикация на Plesk через ветку `deploy`.
14. Правки Zones, Offers, франшизы, фото и hosted-картинок.

