# Перенос graninas.com с WordPress на Astro — предложения и порядок действий

Документ описывает, как перенести старый сайт `graninascom.wordpress.com` («Inside a Black Hole») на Astro — в проект этого репозитория (`astro@7.5.3`, статический вывод, без UI-фреймворков). Составлен по результатам инвентаризации старого сайта через его публичный REST API и `sitemap.xml`.

## 1. Цель и ограничения

- **Движок:** Astro 7 (уже установлен), статическая сборка, ноль клиентского JS (кроме опциональных мелочей). Без React/Vue и без Tailwind — обычный `.astro` + CSS с CSS-переменными.
- **Ссылки:** сохраняем все существующие URL:
  - верхний уровень: `/`, `/my-books/`, `/cv-contacts/`, `/talks-eng/`, `/creations/`;
  - постоянные ссылки произведений: `/YYYY/MM/DD/<slug>/` (включая кириллические слаги);
  - страницы книг и прочие существующие страницы.
- **Стиль:** близкий к текущему — тёмный, минималистичный, с засечками.
- **Контент:** в репозитории.
  - Художественные произведения — Markdown в `src/content/works/`, по одному файлу на произведение, URL зафиксирован в frontmatter.
  - Страницы-разделы (`my-books`, `cv-contacts`, `talks-eng`, `creations`, главная) — `.astro` + типизированные данные в `src/data/`.
- **Перенос данных:** автоматизирован скриптами из публичного REST API WordPress.com; любое произведение потом можно заменить вручную, не меняя URL.
- **Деплой:** GitHub Pages (решение принято, см. раздел 9), кастомный домен `graninas.com`.

## 2. Что есть на старом сайте (инвентаризация)

### 2.1. Платформа и оформление

- WordPress.com, тема Twenty Sixteen. Заголовок сайта: **Inside a Black Hole**, слоган: **Lambda calculus meets creativity**.
- Кастомизация: `body { background-color: #262626 }`, панели и подменю `#1a1a1a`, акцент `#9ADFFD`, шрифты Google Fonts: **Alegreya** (заголовки), **Merriweather** (основной текст).
- Раскладка: колонка контента ~709 px + правый сайдбар (About me, рубрики, метки, поиск) + футер WordPress.com («Follow», форма подписки, «Нравится», комментарии).

### 2.2. Меню

`Home` → `/` · `My books` → `/my-books/` · `CV & Contacts` → `/cv-contacts/` · `My talks` → `/talks-eng/` · `My Sci-Fi & Poems` → `/creations/`.
В подменю `Home` есть «Hello Friend!» — это и есть главная страница (page ID 779, `slug: hello-friend`).

### 2.3. Контент

- **56 записей** (посты). Технического блога сейчас нет — рубрика «Блог» пустая:
  - 34 — с verse-блоками (стихи и «почти стихи», в исходнике разметка `wp-block-verse`);
  - 22 — без verse-блоков (проза, микрорассказы, эссе, а также несколько стихотворений, свёрстанных обычными абзацами, и 2 поста про ChatGPT, «Paper book shipment problems», «Гран-отель Гранина»).
- **5 рубрик:** Творчество (35), Художественные произведения (15, дочерняя к Творчеству), Uncategorized (10), chatgpt (1), Блог (0). **22 метки** (НФ, рассказ, стихи, Почти стихи, Haskell, C++, Rust, фэнтези и т. д.).
- **16 страниц:**
  - основные: `/` (Hello Friend!), `/my-books/`, `/cv-contacts/`, `/talks-eng/`, `/creations/`;
  - 4 страницы книг: `/functional-design-and-architecture-book/`, `/pragmatic-type-level-design-book/`, `/functional-design-and-architecture-early-edition-leanpub-2020/`, `/проектирование-на-уровне-типов-систе/` (слаги в WP обрезаны — сохраняем их как есть);
  - `/лунное-сияние/` — произведение, оформленное как страница (не пост);
  - `/creations/my-memes-and-pics/` — «Весёлые картинки» (7 изображений);
  - `/подкаст-как-и-зачем-писать-технически/` — страница про подкаст;
  - старые русские дубли вне меню: `/home/` («Привет, друг!»), `/talks/` («Доклады»), `/contacts-and-cv/` («CV и Контакты»), `/blog/` (пустая).
- **`/creations/`** — рукописный индекс работ по разделам: *Лучшие рассказы*; *Эфирный мир* (изъят, ссылка на Google Docs); *Прочие рассказы*; *Микрорассказы и альтернативные формы*; *Прочее* (изъято); *ПОЭЗИЯ* → *СТИХИ ПРО IT* / *СТИХИ* / *ГРАНИКИ* / *ПОЧТИ ПОЭЗИЯ* / *«ПОЭЗИЯ ХАСКЕЛЛИСТОВ»*.
- **`/talks-eng/`** — 20+ докладов с логотипами конференций и ссылками (видео, слайды, статьи, материалы), блок «Podcasts and interview», а также HEXLET meetups, лекции в 2ГИС, LambdaNsk, Hinteractive Cast, Innopolis HR Meetup.
- **`/cv-contacts/`** — фото, позиционирование, список услуг, 6 проектов (Presto, Presto.Backend, Hierarchical Free Monads, Automatic White-Box Testing, Hydra и др.), опыт работы (Enecuum, Restaumatic, Juspay, 2GIS, Kaspersky Lab), блок CV/контактов.
- **Медиа:** 45 уникальных файлов из `wp-content/uploads/YYYY/MM/` (обложки книг, логотипы конференций, фото автора, картинки, 4 иллюстрации в постах).
- **73 URL** в `sitemap.xml`.

### 2.4. Проблемы старого сайта, которые стоит починить при переносе

- Битые ссылки в `/creations/`:
  - `2019/02/13/fall-asleep-between-stars/` → фактический URL `/2019/02/13/to-fall-asleep-between-stars/`;
  - `2019/02/13/she-who-is-wondering/` → поста больше нет (404);
  - `http://xn----7sbb5akeecg7bq2e9a5c/` (punycode-домен) → «Умная мыслишка», правильный путь `/2019/02/28/умная-мыслишка/`;
  - устаревшие кириллические слаги: `2019/02/13/возвращаясь-к-жизни/` → `/2019/02/13/returning-to-the-life/`, `2019/02/13/звезда-надежды/` → `/2019/02/13/the-star-of-hope/`, `2019/02/22/сеть-телеграма/` → `/2019/02/22/telegrams-net/` (WP редиректил их сам);
  - ссылка на «Лунное сияние» через `/?page_id=1734`.
- Процентное кодирование кириллицы кое-где в верхнем регистре (`%D0%B4`), кое-где в нижнем (`%d0%b4`) — это один и тот же URL; на новом сайте нормализуем к кириллице.
- Служебные русские дубли страниц (`/home/`, `/talks/`, `/contacts-and-cv/`, `/blog/`) частично устарели (например, `/talks/` подробнее, чем `/talks-eng/`, и на русском). **Не переносим** (см. раздел 9).
- Виджеты WordPress.com (поиск, рубрики, метки, комментарии, «Нравится», подписка) на статическом сайте не нужны.

## 3. Как переносим данные

### 3.1. Варианты и выбор

| Вариант | Плюсы | Минусы |
|---|---|---|
| **A. Автоэкспорт через публичный REST API WordPress.com + конвертер HTML→Markdown** | Воспроизводимо; 56 постов за один прогон; сохраняются даты, слаги, тексты; скрипт можно перезапускать; админка WP не нужна | Один раз написать скрипт конвертации (~150 строк) |
| B. Ручное копирование из админки/браузера | Просто для 1–2 страниц | 56 произведений + 45 картинок — долго, теряются даты/слаги, легко ошибиться |
| C. Импорт WXR (XML-экспорт WordPress) | Полный дамп | Тяжёлый формат; всё равно нужен конвертер HTML→Markdown; с WP.com экспорт не всегда доступен |

**Предложение: вариант A** для произведений и медиа + **ручной перенос** 5 основных страниц-разделов по данным из snapshot (их вёрстка всё равно меняется: медиа-блоки, колонки, списки докладов).

Публичный API WordPress.com отдаёт контент без авторизации (проверено):
- посты: `https://public-api.wordpress.com/rest/v1.1/sites/graninascom.wordpress.com/posts/?type=post&number=100&fields=ID,slug,title,content,date,categories,tags,URL`
- страницы: `.../posts/?type=page&number=100&fields=...`
- отдельная страница/пост: `.../posts/slug:<slug>?fields=content`

### 3.2. Скрипты миграции

```
scripts/migrate/
  fetch-wp.mjs        # скачивает посты и страницы из WP.com API в migration/wp/*.json
  fetch-media.mjs     # скачивает все упомянутые wp-content/uploads/* в public/images/...
  posts-to-md.mjs     # migration/wp/posts.json → src/content/works/*.md
  manifest.json       # wpId → файл, permalink, kind (результат импорта, коммитим)
migration/            # snapshot JSON (в .gitignore: временные данные, не исходники)
```

npm-скрипты (добавляем в `package.json`):

```json
{
  "scripts": {
    "migrate:fetch": "node scripts/migrate/fetch-wp.mjs",
    "migrate:media": "node scripts/migrate/fetch-media.mjs",
    "migrate:posts": "node scripts/migrate/posts-to-md.mjs",
    "check:links": "node scripts/check-links.mjs"
  }
}
```

Dev-зависимости только для миграции: `turndown` (7.2.5) и `turndown-plugin-gfm` (1.0.2). На рантайм сайта они не влияют.

Ключевые свойства скрипта `posts-to-md.mjs`:
- **идемпотентность:** существующие `.md` не перезаписываются (чтобы не потерять ручные правки); флаги `--force` (перезаписать всё) и `--only <wpId,wpId>` (точечно);
- **имена файлов:** `YYYY-MM-DD-<slug>.md`, например `2019-02-13-limits-of-knowledge.md`, `2026-07-19-для-колыбели-человечества.md`;
- **трассируемость:** в frontmatter пишется `wpId`, в `manifest.json` — соответствие ID → файл → permalink;
- **заморозка URL:** `permalink` берётся из `URL` поста WordPress (декодированный), а не собирается заново;
- **защита от дублей:** если два поста дают одинаковый `permalink`, скрипт падает с ошибкой.


### 3.3. Правила конвертации HTML → Markdown

1. `pre.wp-block-verse` — **оставляем как есть** в Markdown: `<pre class="verse">…</pre>`. Стихи уже хранятся в этом виде (с `<br>`), конвертация не нужна и не может ничего сломать; внешний вид задаёт CSS (`white-space: pre-wrap`, шрифт с засечками, без «кода»).
2. `pre.wp-block-preformatted` (1 шт., «История доктора Мотеки») — сохраняем как `<pre class="preformatted">` без изменений.
3. `<p>` → Markdown-абзацы; снимаем `class`/`wp-block-*`; пустые `<p></p>` удаляем; `&nbsp;` в прозе → обычный пробел, в стихах сохраняем.
4. `<h4>` → `####` (это подзаголовки частей и «Дополнение»).
5. `<em>/<strong>` → `*…*` / `**…**`; `<hr>` → `---`; `<ul><li>` → `- …`; `<blockquote>` → `> …`.
6. Ссылки: `https://graninascom.wordpress.com/...` → относительный путь (`/2019/.../`); `.../wp-content/uploads/...` → `/images/...`; внешние ссылки не трогаем; битые ссылки правим по списку из п. 2.4.
7. Изображения: `<img srcset data-...>` → `![alt](/images/...)`; служебные атрибуты удаляем, query-параметры (`?w=817`) отбрасываем — берём оригинал файла.
8. HTML-сущности (`&#8217;`, `&#8220;`) → обычные символы.
9. Заголовок поста → `title` во frontmatter (без сущностей), в теле H1 не дублируем.
10. Язык: `lang: ru` по умолчанию; `en` для очевидно английских текстов (AI Unleashed, Boring Haskell, Paper book shipment problems) — сверим с автором.
11. Служебные пометки в начале прозы вида `*Рассказ, фэнтези*` — оставляем текстом, а жанры дублируем в `genres` из меток WP.

Таксономию WP чистим: «Творчество / Художественные произведения / Uncategorized» — наследие WP. В новом сайте вместо рубрик — поля `kind` (проза/стихи/цикл/эссе), `genres` (жанры из меток), `cycle` (цикл, например «Поэзия хаскеллистов»), `section` (раздел на `/creations/`).

### 3.4. Что переносим вручную (страницы-разделы)

- **`/creations/`** — страница на Astro; разделы и порядок работ задаются в `src/data/creations.ts` (секции с заголовками и списком `permalink`/`slug`), данные о произведениях берутся из коллекции `works`. Изъятые циклы («Эфирный мир», «Трешачок») остаются текстовыми заметками со ссылкой на Google Docs — без карточек.
- **`/my-books/`** — `src/data/books.ts` (название, издательство, год, обложка, ссылки); 4 страницы книг сохраняют старые URL.
- **`/cv-contacts/`** — `src/data/contacts.ts` + вёрстка `src/pages/cv-contacts.astro` (текст из snapshot, фото из `public/images/`).
- **`/talks-eng/`** — `src/data/talks.ts`: типы `Talk` (title, conference, year, lang, video?, slides?, article?, logo, materials[]), `Podcast`, `Meetup`; страница рендерит секции в исходном порядке.
- **`/`** — приветствие, список книг, ссылки на разделы (как сейчас, но без WP-виджетов).
- **`/creations/my-memes-and-pics/`** — страница сохраняется по старому URL, 7 картинок переносим в `public/images/`.
- **`/лунное-сияние/`** — переносим в `works` как обычное произведение с датированным URL `/2026/07/24/лунное-сияние/`; старый `/лунное-сияние/` не переносим и редирект не делаем (решение автора: ссылка не публичная, старый домен уничтожается).
- **`/подкаст-как-и-зачем-писать-технически/`** — не переносим.
- **`/home/`**, **`/talks/`**, **`/contacts-and-cv/`**, **`/blog/`** — не переносим (контент не нужен).

### 3.5. Как заменять художественные произведения

- После импорта все 56 произведений лежат в `src/content/works/*.md`; каждое открывается и правится как обычный Markdown.
- Если текст присылается заново — заменяем тело файла (или перезаписываем файл целиком), **не меняя** `permalink`, `slug`, `date` → URL сохраняется, `/creations/` подхватывает изменения автоматически.
- Произведения «в переработке» (изъятые циклы или новые версии, которые автор пришлёт позже): `draft: true` → не попадают в сборку и на `/creations/`; на странице остаётся пометка «изъято» со ссылкой на документ.
- `npm run build` + `npm run check:links` проверяют, что все `permalink` уникальны и все внутренние ссылки живые.


## 4. Модель контента

### 4.1. Коллекция `works`

`src/content.config.ts` (синтаксис Astro 7: `glob` из `astro/loaders`, `z` из `astro/zod`):

```ts
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const works = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/works' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),          // дата публикации (входит в URL для новых работ)
    slug: z.string(),               // исходный слаг WP (декодированный, кириллица допустима)
    permalink: z.string(),          // замороженный URL: "/2019/02/13/limits-of-knowledge/"
    kind: z.enum(['prose', 'poem', 'cycle', 'essay']),
    cycle: z.string().optional(),   // «Эфирный мир», «Поэзия хаскеллистов»
    genres: z.array(z.string()).default([]),
    lang: z.enum(['ru', 'en']).default('ru'),
    section: z.string().optional(), // раздел на /creations/
    order: z.number().optional(),   // порядок внутри раздела
    draft: z.boolean().default(false),
    wpId: z.number().optional(),    // ID поста в WordPress (трассировка)
  }),
});

export const collections = { works };
```

- `permalink` — источник истины для URL. `date` + `slug` нужны только чтобы сгенерировать новый permalink для новой работы; у перенесённых работ URL не меняется никогда.
- Для новой работы: `permalink = /YYYY/MM/DD/<slug>/` (та же схема, что у старых — единообразие).
- Отдельные коллекции `books`/`pages` вводить не нужно: страницы 4 книг — это обычные `.astro`-страницы по старым URL, данные о книгах — в `src/data/books.ts`. (Если позже захочется вести страницы книг в Markdown — можно добавить коллекцию `books` с тем же полем `permalink` и тем же catch-all; на старте это лишнее.)

### 4.2. Данные для страниц (`src/data/`)

```
src/data/
  site.ts        # title, tagline, description, меню, соцссылки
  books.ts       # книги: title, publisher, year, cover, links[], pageUrl
  contacts.ts    # GitHub, LinkedIn, HeadHunter, E-mail, VK, Facebook, Twitter, Habr, YouTube
  talks.ts       # доклады, подкасты, митапы, лекции (с логотипами и ссылками)
  creations.ts   # секции /creations/ и порядок работ
```

Пример:

```ts
// src/data/site.ts
export const site = {
  title: 'Inside a Black Hole',
  tagline: 'Lambda calculus meets creativity',
  author: 'Alexander Granin',
  nav: [
    { href: '/', label: 'Home' },
    { href: '/my-books/', label: 'My books' },
    { href: '/cv-contacts/', label: 'CV & Contacts' },
    { href: '/talks-eng/', label: 'My talks' },
    { href: '/creations/', label: 'My Sci-Fi & Poems' },
  ],
};
```

### 4.3. Пример файла произведения

```md
---
title: "Границы познания"
date: 2019-02-13
slug: "limits-of-knowledge"
permalink: "/2019/02/13/limits-of-knowledge/"
kind: prose
genres: ["НФ", "рассказ"]
lang: ru
section: "Лучшие рассказы"
order: 5
wpId: 238
---

*Научно-фантастический рассказ*

Профессор Чатовский располагал всей необходимой информацией.
```

Стихотворение (тело — verse-блок как в WordPress):

```md
---
title: "Современный программист"
date: 2019-02-19
slug: "modern-developer"
permalink: "/2019/02/19/modern-developer/"
kind: poem
genres: ["программирование", "стихи"]
section: "СТИХИ ПРО IT"
wpId: 284
---

<pre class="verse">Я программист, осознавший едва<br> Всю суть программистских контор.<br>...</pre>

#### Дополнение

<pre class="verse">Работа идет, и, как ни крути,<br>...</pre>
```


## 5. URL и редиректы

### 5.1. Маршрутизация

- `astro.config.mjs`: `site: 'https://graninas.com'`, `trailingSlash: 'always'` (все старые URL — со слешем), вывод статический (`build.format: 'directory'` по умолчанию).
- **Проверено на установленном Astro 7.5.3:** catch-all маршрут `src/pages/[...path].astro` с `getStaticPaths` корректно собирает и кириллические, и вложенные пути:

```
dist/2026/07/19/для-колыбели-человечества/index.html
dist/2019/02/13/the-village/index.html
dist/лунное-сияние/index.html
```

  Браузер сам кодирует кириллицу в `%D0%B4...` — это тот же самый URL, что был в WordPress (`%d0%b4...`). Значит, `/YYYY/MM/DD/<slug>/` и `/лунное-сияние/` сохраняются 1:1.
- Все произведения рендерятся одним catch-all по полю `permalink`: так сохраняются и датированные URL, и исключения. Статические страницы (`/my-books/` и т. д.) имеют приоритет над catch-all.

```ts
// src/pages/[...path].astro
import { getCollection, render } from 'astro:content';
import WorkLayout from '../layouts/WorkLayout.astro';

export async function getStaticPaths() {
  const works = await getCollection('works', (entry) => !entry.data.draft);
  return works.map((entry) => ({
    params: { path: entry.data.permalink.replace(/^\/|\/$/g, '') },
    props: { entry },
  }));
}

const { entry } = Astro.props;
const { Content } = await render(entry);
---

<WorkLayout entry={entry}>
  <Content />
</WorkLayout>
```

### 5.2. Карта URL

| Старый URL | Новый | Как |
|---|---|---|
| `/`, `/my-books/`, `/cv-contacts/`, `/talks-eng/`, `/creations/` | те же | статические `.astro`-страницы |
| `/YYYY/MM/DD/<slug>/` (56 работ) | те же | catch-all по `permalink` |
| `/functional-design-and-architecture-book/` и ещё 3 страницы книг | те же | страницы/записи с `permalink` |
| `/лунное-сияние/` | — | не переносим и не редиректим (решение автора); произведение живёт на `/2026/07/24/лунное-сияние/` |
| `/creations/my-memes-and-pics/` | тот же | статическая страница, 7 картинок |
| `/подкаст-как-и-зачем-писать-технически/` | — | не переносим |
| `/?page_id=1734` | `/2026/07/24/лунное-сияние/` | правим ссылку в `/creations/` |
| `/home/`, `/contacts-and-cv/`, `/blog/`, `/talks/` | — | не переносим (контент не нужен), редиректы не делаем |
| `2019/02/13/fall-asleep-between-stars/` | `/2019/02/13/to-fall-asleep-between-stars/` | правим ссылку в `/creations/` |
| `2019/02/13/she-who-is-wondering/` | — (поста нет) | убрать ссылку |
| `http://xn----7sbb5akeecg7bq2e9a5c/` | `/2019/02/28/умная-мыслишка/` | правим ссылку в `/creations/` |
| страницы-аттачменты `/photo.../` | файл в `/images/...` | правим ссылки в контенте |

### 5.3. Редиректы и GitHub Pages

- Редиректы на сайте не используются: все перенесённые URL собираются как обычные страницы, а старый домен WordPress.com уничтожается (решение автора от 26.12.2026 — `/лунное-сияние/` тоже не редиректим). Если позже редирект понадобится: `redirects` в `astro.config.mjs` для статики генерирует HTML-страницу с `<meta http-equiv="refresh">` и `<link rel="canonical">`, но это не HTTP 301 — на GitHub Pages 301 без прокси невозможен.
- Файлы для GitHub Pages:
  - `public/CNAME` со строкой `graninas.com` (кастомный домен);
  - `public/.nojekyll` — обязательно, иначе Jekyll проигнорирует каталог `/_astro/`;
  - `404.html` получается из `src/pages/404.astro` автоматически;
  - деплой — через GitHub Actions (`.github/workflows/deploy.yml`: `actions/configure-pages`, `actions/upload-pages-artifact`, `actions/deploy-pages`), сборка `npm run build` → `dist/`.
- Старый домен `graninascom.wordpress.com` — технический, не публичный, будет уничтожен: редирект с него не настраиваем, домен в ссылках внутри контента не оставляем (все внутренние ссылки переводим в относительные).
- Кириллические пути на GitHub Pages (`/2026/07/19/для-колыбели-человечества/`) проверить на проде — это пункт чек-листа этапа 5.

### 5.4. SEO-мелочи

- `@astrojs/sitemap` (3.7.8) для `sitemap-index.xml`; `public/robots.txt` с `Sitemap: https://graninas.com/sitemap-index.xml`.
- `<link rel="canonical">` на каждой странице, `<html lang="ru|en">` по `lang` записи.
- `src/pages/404.astro` в стиле сайта.


## 6. Целевая структура проекта

```text
graninas-site/
├─ astro.config.mjs            # site, trailingSlash, redirects
├─ package.json                # + @fontsource/merriweather, @fontsource/alegreya,
│                              #   @astrojs/sitemap, @astrojs/check, typescript
├─ .github/workflows/deploy.yml # сборка и деплой на GitHub Pages
├─ public/
│  ├─ images/                  # 45 файлов из WP uploads (по годам/месяцам, имена сохраняем)
│  ├─ favicon.svg / favicon.ico
│  ├─ robots.txt
│  ├─ CNAME                    # graninas.com
│  └─ .nojekyll                # чтобы GitHub Pages не игнорировал /_astro/
├─ scripts/
│  ├─ migrate/{fetch-wp.mjs,fetch-media.mjs,posts-to-md.mjs,manifest.json}
│  └─ check-links.mjs          # сверка dist/ со старым sitemap и внутренними ссылками
├─ src/
│  ├─ content.config.ts
│  ├─ content/works/*.md       # 57 произведений (Markdown, по одному файлу)
│  ├─ data/{site,books,contacts,talks,creations}.ts
│  ├─ layouts/
│  │  ├─ Base.astro            # html/head/мета/шапка/футер
│  │  └─ WorkLayout.astro      # статья/произведение: заголовок, дата, жанры, контент
│  ├─ components/
│  │  ├─ Header.astro, Nav.astro, Footer.astro
│  │  ├─ BookCard.astro, TalkRow.astro, SocialLinks.astro
│  │  └─ Verse.astro           # (опционально) обёртка для стихов
│  ├─ styles/global.css
│  └─ pages/
│     ├─ index.astro
│     ├─ my-books.astro
│     ├─ cv-contacts.astro
│     ├─ talks-eng.astro
│     ├─ creations.astro
│     ├─ creations/my-memes-and-pics.astro
│     ├─ 404.astro
│     └─ [...path].astro       # работы и страницы книг по permalink
```

## 7. Дизайн

### 7.1. Палитра и типографика (из старого сайта)

```css
:root {
  --bg: #262626;
  --bg-panel: #1a1a1a;
  --border: #3d3d3d;
  --text: #e6e6e6;
  --text-muted: #a6a6a6;
  --accent: #9adffd;      /* акцент из старого сайта (кнопки/ссылки) */
  --font-serif: 'Merriweather', Georgia, 'Times New Roman', serif;   /* основной текст */
  --font-display: 'Alegreya', 'Merriweather', Georgia, serif;       /* заголовки */
  --content-width: 720px;
  --wide-width: 960px;
}
```

- Шрифты подключаем через `@fontsource/merriweather` и `@fontsource/alegreya` (npm, self-hosted, без запросов к Google Fonts) с кириллицей; подмножества — `cyrillic` + `latin`.
- Ссылки: цвет `--accent`, подчёркивание `text-decoration-thickness: 1px; text-underline-offset: 2px` — как в старом сайте.
- Тёмная тема единственная (светлую не делаем в v1).

### 7.2. Раскладка

- Одна колонка по центру: контент `max-width: 720px`, для `/my-books/`, `/talks-eng/` и `/creations/` — до `960px`.
- Шапка: название сайта «Inside a Black Hole» (`--font-display`), под ним слоган «Lambda calculus meets creativity» мелким `--text-muted`, ниже — горизонтальное меню (на мобильном — вертикальное/с переносом, без JS). Снизу — разделитель `1px solid var(--border)`.
- Подвал: короткое «About me» (текст из старого сайдбара), контакты-иконки/ссылки (GitHub, LinkedIn, HeadHunter, E-mail, VK, Facebook, Twitter, Habr, YouTube), копирайт. Сайдбар, рубрики, метки, поиск, комментарии — **убираем**: это сайт автора, а не блог.
- Медиа-блоки (книги в `/my-books/`, доклады в `/talks-eng/`, фото в `/cv-contacts/`): grid «логотип/обложка + текст», на мобильном складывается в колонку (как было).
- Стихи: `pre.verse` → `font-family: var(--font-serif)`, `white-space: pre-wrap`, `font-size: 1.05rem`, `line-height: 1.55`, без «моноширинности»; при желании — лёгкая левая линия/отступ для стихотворных блоков.
- Проза: `font-size: 1.0625rem`, `line-height: 1.75`, абзацы с отступом `1em`; `h4` — `font-family: var(--font-display)`.
- Доступность: контраст текста/фона ≥ 7:1, видимый `:focus-visible`, `prefers-reduced-motion`, семантические `header/nav/main/article/footer`.


## 8. Порядок действий

Ниже — этапы в том порядке, в котором их предлагаю выполнять. Каждый этап заканчивается проверяемым результатом; после каждого можно смотреть сайт в `astro dev --background`.

### Этап 0. Согласования — выполнено

- Все решения зафиксированы в разделе 9: хостинг GitHub Pages, удаление RU-дублей и страницы подкаста, перенос картинок, датированный URL для «Лунного сияния», текущие тексты финальные.
- Нерешённых блокирующих вопросов нет — можно переходить к этапу 1.

### Этап 1. Каркас сайта

**Статус: выполнено (26.12.2026).** Созданы конфиг, стили, данные, шапка/подвал, 5 страниц-заглушек и 404, подключены шрифты `@fontsource/*`, добавлены файлы GitHub Pages (`CNAME`, `.nojekyll`, workflow). `npm run build` зелёный, все разделы открываются в dev-режиме.

1. `astro.config.mjs`: `site: 'https://graninas.com'`, `trailingSlash: 'always'`, `redirects` (пока пустой/заготовка).
2. `src/styles/global.css`: палитра, типографика, базовые стили.
3. `src/data/site.ts`, `Base.astro`, `Header.astro`, `Nav.astro`, `Footer.astro`.
4. Пять страниц-заглушек: `/`, `/my-books/`, `/cv-contacts/`, `/talks-eng/`, `/creations/` + `404.astro`.
5. Установить `@fontsource/merriweather`, `@fontsource/alegreya`.
6. Подготовить GitHub Pages: `public/CNAME` (`graninas.com`), `public/.nojekyll`, `.github/workflows/deploy.yml`.

**Готово, когда:** `astro dev --background` открывает все 5 разделов с тёмной темой, меню и футером; `npm run build` проходит.

### Этап 2. Экспорт и перенос произведений

**Статус: выполнено (26.12.2026).** Добавлены скрипты `scripts/migrate/*` (с `npm run migrate:fetch|media|posts`), `src/content.config.ts`, `src/layouts/WorkLayout.astro`, `src/pages/[...path].astro`. Экспортировано 57 произведений (56 постов + «Лунное сияние») в `src/content/works/`, скачано 45 изображений в `public/images/`, в `scripts/migrate/manifest.json` — 57 записей (52 с разделом на `/creations/`, 5 вне него). Проверено: все 56 URL постов из старого sitemap + `/2026/07/24/лунное-сияние/` собираются в `dist/`; повторный запуск `migrate:posts`/`migrate:media` идемпотентен (0 записей, все пропущены).

1. `scripts/migrate/fetch-wp.mjs` → `migration/wp/{posts,pages}.json` (проверить: 56 постов, 16 страниц).
2. `scripts/migrate/fetch-media.mjs` → `public/images/...` (45 файлов, включая 7 картинок «Весёлых картинок»; проверить, что все скачались, `wp-content/uploads/YYYY/MM/...` → `public/images/YYYY/MM/...`).
3. `src/content.config.ts` + `scripts/migrate/posts-to-md.mjs` → `src/content/works/*.md` + `manifest.json`.
4. «Лунное сияние» (page 1734): переносим вручную/скриптом в `src/content/works/2026-07-24-лунное-сияние.md` с `permalink: "/2026/07/24/лунное-сияние/"` — итого 57 произведений.
5. Выборочно сверить 5–10 файлов с оригиналом (проза, стихи, «Разное», «Поэзия хаскеллистов», «История доктора Мотеки» с `preformatted`).
6. `src/pages/[...path].astro` + `WorkLayout.astro` (заголовок, дата, жанры, текст).
7. `npm run build` → проверить, что в `dist/` есть все 56 URL постов из старого sitemap + `/2026/07/24/лунное-сияние/`.

**Готово, когда:** все 57 произведений открываются по своим URL, стихи и проза читаемы, картинки на месте. Текущие тексты считаются финальными; замена любого текста возможна позже без смены URL.

### Этап 3. Страницы-разделы

**Статус: выполнено (26.12.2026).** Перенесены все разделы: главная (`src/pages/index.astro`), `/my-books/` (`src/data/books.ts`), 4 страницы книг (`src/layouts/BookLayout.astro`, благодарности — `src/data/patrons.ts`), `/cv-contacts/` (`src/data/contacts.ts`), `/talks-eng/` (`src/data/talks.ts`: 28 докладов, 13 подкастов/интервью, 5 блоков митапов/лекций/кастов), `/creations/` (`src/data/creations.ts` + `src/components/CreationsGroup.astro`, все ссылки сверяются с коллекцией `works` на сборке), `/creations/my-memes-and-pics/` (7 картинок). Сборка — 68 страниц; аудит внутренних ссылок: 811 ссылок, 0 битых.

1. `/creations/`: `src/data/creations.ts` (секции и порядок) + страница, данные из коллекции `works`; заметки про изъятые циклы со ссылкой на Google Docs; починка битых ссылок; ссылка на «Лунное сияние» — на `/2026/07/24/лунное-сияние/`.
2. `/my-books/`: `src/data/books.ts` + 4 страницы книг по старым URL.
3. `/cv-contacts/`: `src/data/contacts.ts` + страница (фото, услуги, проекты, опыт).
4. `/talks-eng/`: `src/data/talks.ts` + страница (доклады с логотипами, подкасты, митапы, лекции).
5. `/`: приветствие + книги + ссылки на разделы.
6. `/creations/my-memes-and-pics/`: статическая страница по старому URL с 7 картинками (уже скачаны на этапе 2).

**Готово, когда:** все разделы наполнены, ссылки внутри страниц ведут на новые относительные URL, внешние ссылки не тронуты.

### Этап 4. URL, редиректы, SEO

**Статус: выполнено (26.12.2026).** В `astro.config.mjs` подключена интеграция `@astrojs/sitemap` (`sitemap-index.xml` + `sitemap-0.xml`, 67 URL — ровно все перенесённые страницы + новое «Лунное сияние»); редиректы не используются (уточнение автора: старый URL `/лунное-сияние/` не редиректим). Добавлены `public/robots.txt` и `scripts/check-links.mjs` (`npm run check:links`): сверяет 72 URL старого sitemap (66 перенесено, 6 осознанно исключены, 0 ошибок) и обходит все внутренние ссылки в `dist/` (811 ссылок, 0 битых). Установлены `@astrojs/check` + `typescript`, `npm run check` — 0 ошибок. Попутно исправлено в «Саге о C++»: восстановлены якоря заголовков (`Part1`…`Addition`) и ссылки оглавления на актуальный URL (были битые ссылки на старый слаг).

1. `astro.config.mjs`: `site`, `trailingSlash`, интеграция `@astrojs/sitemap` (редиректы не нужны — см. п. 5.3).
2. `@astrojs/sitemap`, `robots.txt`, canonical, `lang`, `404.astro`.
3. `scripts/check-links.mjs`: берёт `sitemap.xml` старого сайта (73 URL) и проверяет, что каждый URL есть в `dist/` или сознательно исключён (удалённые RU-дубли, страница подкаста, старый URL `/лунное-сияние/`); плюс обход всех внутренних ссылок в `dist/**/*.html` на битость.
4. Опционально: `@astrojs/check` + `typescript` для `astro check`.

**Готово, когда:** `npm run build` и `npm run check:links` зелёные: все перенесённые URL на месте, а «исключённые» URL (RU-дубли, страница подкаста, старый URL «Лунного сияния») явно перечислены в списке исключений и не считаются ошибкой.

### Этап 5. Проверка и запуск

**Статус: в работе (26.12.2026).** Репозиторий на GitHub (`graninas/graninas-site`, ветка `main`), workflow деплоя отработал, сайт доступен на `https://graninas.com/` (DNS настроен, HTTPS, кастомный домен в GitHub Pages). Проверено на проде: все 5 разделов, страницы книг, произведения (включая кириллические URL), `robots.txt`, `sitemap-index.xml`, кастомная 404, CSS и шрифты. Favicon заменён на оригинальную иконку автора: `public/favicon.png` (источник `src/favicon.png`), сгенерированы `public/favicon.ico` (16/32/48) и `public/apple-touch-icon.png` (180×180), ссылки обновлены в `Base.astro`, старый `favicon.svg` (логотип Astro) удалён. Осталось: Google Search Console, вывод старого домена из эксплуатации, опционально — Lighthouse.

1. Ручной обход: главная, все 5 разделов, 3–5 произведений (проза/стихи), мобильная ширина.
2. Lighthouse (Performance/Accessibility/SEO) на главной и на произведении.
3. Деплой на GitHub Pages через Actions; в настройках репозитория — Custom domain `graninas.com`, Enforce HTTPS; DNS: apex-записи на GitHub Pages.
4. Проверка на проде: кириллические URL (`/2026/07/19/для-колыбели-человечества/` и percent-encoding вариант), `/creations/my-memes-and-pics/`, 404-страница, `robots.txt` и `sitemap-index.xml`.
5. Google Search Console: добавить `graninas.com`, отправить `sitemap-index.xml`.
6. Старый сайт: ничего не переносим, домен `graninascom.wordpress.com` (технический, не публичный) выводится из эксплуатации.

**Готово, когда:** сайт доступен на `graninas.com`, все перенесённые ссылки работают, sitemap отправлен в Search Console, старый домен выведен из эксплуатации.


## 9. Решения (зафиксировано 26.12.2026)

| № | Вопрос | Решение | Что это меняет в плане |
|---|---|---|---|
| 1 | Хостинг | **GitHub Pages**, кастомный домен `graninas.com` | Редиректы не используются (HTTP 301 на GitHub Pages невозможен и не нужен); нужны `public/CNAME`, `public/.nojekyll`, деплой через GitHub Actions |
| 2 | Русские дубли `/home/`, `/talks/`, `/contacts-and-cv/`, `/blog/` | **Не переносим**, контент не нужен | Эти страницы не создаём и не редиректим; материалы RU-страницы «Доклады» в `/talks-eng/` не добавляем |
| 3 | `/creations/my-memes-and-pics/` | **Картинки переносим**; страница сохраняется по старому URL | 7 картинок скачиваются вместе с остальными медиа; страница — статическая `.astro` |
| 4 | «Лунное сияние» | **Переносим в датированный URL**: `/2026/07/24/лунное-сияние/`; редирект не делаем (уточнение 26.12.2026 — ссылка не публичная, старый домен уничтожается) | Запись в `works` (57-е произведение); ссылка на `/creations/` обновляется; `/лунное-сияние/` отсутствует в сборке |
| 5 | Страница про подкаст | **Убрать** | `/подкаст-как-и-зачем-писать-технически/` не создаём; подкаст остаётся в `/talks-eng/` в блоке «Podcasts and interview» |
| 6 | Художественные тексты | **Текущие тексты финальные**; замена возможна, но не обязательна | Никаких `draft: true` по умолчанию; замена файла в любой момент без смены URL |
| 7 | Язык меню | **Английские пункты** (Home, My books, CV & Contacts, My talks, My Sci-Fi & Poems) | Меню как на старом сайте, не переводим |
| 8 | Рубрики / метки / поиск / комментарии / RSS | **Отказываемся** в v1 | Сайдбар и виджеты не переносим; `genres`/`cycle` остаются только как метаданные в frontmatter |
| 9 | Название и слоган | **Оставляем**: «Inside a Black Hole» / «Lambda calculus meets creativity» | В шапке и `<title>` — как раньше |
| 10 | Старый домен `graninascom.wordpress.com` | **Технический, не публичный; будет уничтожен** | Редирект со старого домена не настраиваем; в контенте не оставляем абсолютных ссылок на WP.com — только относительные пути |

Итог: блокирующих вопросов нет. Открытым остаётся только пожелание автора прислать какие-либо тексты заново — это можно сделать в любой момент после запуска без изменения URL.

## 10. Риски и как их снижаем

- **Кириллица в путях на GitHub Pages.** Проверено, что Astro собирает каталоги `dist/.../для-колыбели-человечества/index.html`; на GitHub Pages такие пути должны открываться (URL декодируется хостингом). Митигация: проверить на проде до переключения DNS (этап 5); в крайнем случае — редиректы со старых URL на латиницу (нежелательно, ломает требование «сохранить ссылки»).
- **GitHub Pages и Jekyll.** Без `public/.nojekyll` каталог `/_astro/` не попадёт на сайт — файл добавляем на этапе 1, проверяем на проде.
- **Потеря форматирования стихов.** Митигация: verse-блоки переносятся как есть (без конвертации), плюс выборочная сверка с оригиналом.
- **Недоступность API WordPress.com.** Митигация: snapshot делаем один раз в `migration/` (можно закоммитить), дальше сайт от WP не зависит.
- **Ошибки в URL/датах.** Митигация: `permalink` замораживается в frontmatter при импорте; `check-links.mjs` сверяет все 73 URL старого sitemap.
- **Редиректы.** Не используются: все перенесённые URL — обычные страницы. Если в будущем понадобится редирект, на GitHub Pages возможен только HTML-редирект (meta refresh), не 301.
- **Лимиты GitHub Pages** (репозиторий ~1 ГБ, сайт ~1 ГБ, 100 ГБ трафика/мес) — для нашего объёма (57 текстов + 45 картинок) не проблема.

## 11. Что можно сделать после v1

- RSS-лента произведений (`@astrojs/rss`), страницы по жанрам/циклам.
- Поиск по произведениям (Pagefind) — статический, без сервера.
- Тексты «Эфирного мира» и «Трешачка» после переработки — просто новые `.md`-файлы с `draft: false`.
- Технический блог (если появится): отдельная коллекция `posts` со своими разделами.
- Светлая тема/переключатель, если понадобится.

