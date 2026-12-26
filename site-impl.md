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
- **Деплой:** статический хостинг (Cloudflare Pages / Netlify / GitHub Pages) — выбираем на этапе 0.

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
- **Медиа:** 42 уникальных файла из `wp-content/uploads/YYYY/MM/` (обложки книг, логотипы конференций, фото автора, картинки, 4 иллюстрации в постах).
- **73 URL** в `sitemap.xml`.

### 2.4. Проблемы старого сайта, которые стоит починить при переносе

- Битые ссылки в `/creations/`:
  - `2019/02/13/fall-asleep-between-stars/` → фактический URL `/2019/02/13/to-fall-asleep-between-stars/`;
  - `2019/02/13/she-who-is-wondering/` → поста больше нет (404);
  - `http://xn----7sbb5akeecg7bq2e9a5c/` (punycode-домен) → «Умная мыслишка», правильный путь `/2019/02/28/умная-мыслишка/`;
  - ссылка на «Лунное сияние» через `/?page_id=1734`.
- Процентное кодирование кириллицы кое-где в верхнем регистре (`%D0%B4`), кое-где в нижнем (`%d0%b4`) — это один и тот же URL; на новом сайте нормализуем к кириллице.
- Служебные русские дубли страниц (`/home/`, `/talks/`, `/contacts-and-cv/`, `/blog/`) частично устарели (например, `/talks/` подробнее, чем `/talks-eng/`, и на русском).
- Виджеты WordPress.com (поиск, рубрики, метки, комментарии, «Нравится», подписка) на статическом сайте не нужны.

## 3. Как переносим данные

### 3.1. Варианты и выбор

| Вариант | Плюсы | Минусы |
|---|---|---|
| **A. Автоэкспорт через публичный REST API WordPress.com + конвертер HTML→Markdown** | Воспроизводимо; 56 постов за один прогон; сохраняются даты, слаги, тексты; скрипт можно перезапускать; админка WP не нужна | Один раз написать скрипт конвертации (~150 строк) |
| B. Ручное копирование из админки/браузера | Просто для 1–2 страниц | 56 произведений + 42 картинки — долго, теряются даты/слаги, легко ошибиться |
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
- **`/creations/my-memes-and-pics/`**, **`/лунное-сияние/`**, **`/подкаст-.../`** — см. вопросы в разделе 9.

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
| `/лунное-сияние/` | тот же (или датированный + редирект — см. п. 9) | `permalink` |
| `/creations/my-memes-and-pics/` | тот же | статическая страница |
| `/подкаст-как-и-зачем-писать-технически/` | тот же или раздел `/talks-eng/` — см. п. 9 | — |
| `/home/` | `/` | редирект |
| `/contacts-and-cv/` | `/cv-contacts/` | редирект |
| `/blog/` | `/` (или `/creations/`) | редирект |
| `/talks/` | `/talks-eng/` или отдельная RU-страница — см. п. 9 | редирект/страница |
| `/?page_id=1734` | `/лунное-сияние/` | правим ссылки в контенте |
| `2019/02/13/fall-asleep-between-stars/` | `/2019/02/13/to-fall-asleep-between-stars/` | редирект + правка ссылки |
| `2019/02/13/she-who-is-wondering/` | — (поста нет) | убрать ссылку |
| `http://xn----7sbb5akeecg7bq2e9a5c/` | `/2019/02/28/умная-мыслишка/` | правка ссылки |
| страницы-аттачменты `/photo.../` | файл в `/images/...` | редирект/убрать |

### 5.3. Как делать редиректы

- `redirects` в `astro.config.mjs` (проверено): для статики Astro генерирует HTML-страницу с `<meta http-equiv="refresh">` и `<link rel="canonical">`, **это не HTTP 301**.
- Для настоящих 301 добавим файл хостинга:
  - Cloudflare Pages / Netlify: `public/_redirects` со строками вида `/home/ / 301`;
  - GitHub Pages: только HTML-редиректы (из `astro.config.mjs`), 301 невозможен без прокси.
- `redirects` в конфиге всё равно оставим как запасной вариант (работает на любом хостинге).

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
├─ public/
│  ├─ images/                  # 42 файла из WP uploads (по годам/месяцам, имена сохраняем)
│  ├─ favicon.svg / favicon.ico
│  ├─ robots.txt
│  └─ _redirects               # 301-редиректы для хостинга (CF Pages / Netlify)
├─ scripts/
│  ├─ migrate/{fetch-wp.mjs,fetch-media.mjs,posts-to-md.mjs,manifest.json}
│  └─ check-links.mjs          # сверка dist/ со старым sitemap и внутренними ссылками
├─ src/
│  ├─ content.config.ts
│  ├─ content/works/*.md       # 56 произведений (Markdown, по одному файлу)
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

### Этап 0. Согласования (30 минут)

- Ответить на вопросы раздела 9 (как минимум: хостинг, судьба старых RU-страниц, «Лунное сияние», «Весёлые картинки», язык меню).
- Решить, какие произведения будут присылаться заново (можно позже, на этапе 2/3).

### Этап 1. Каркас сайта

1. `astro.config.mjs`: `site: 'https://graninas.com'`, `trailingSlash: 'always'`, заготовка `redirects`.
2. `src/styles/global.css`: палитра, типографика, базовые стили.
3. `src/data/site.ts`, `Base.astro`, `Header.astro`, `Nav.astro`, `Footer.astro`.
4. Пять страниц-заглушек: `/`, `/my-books/`, `/cv-contacts/`, `/talks-eng/`, `/creations/` + `404.astro`.
5. Установить `@fontsource/merriweather`, `@fontsource/alegreya`.

**Готово, когда:** `astro dev --background` открывает все 5 разделов с тёмной темой, меню и футером; `npm run build` проходит.

### Этап 2. Экспорт и перенос произведений

1. `scripts/migrate/fetch-wp.mjs` → `migration/wp/{posts,pages}.json` (проверить: 56 постов, 16 страниц).
2. `scripts/migrate/fetch-media.mjs` → `public/images/...` (42 файла; проверить, что все скачались, `wp-content/uploads/YYYY/MM/...` → `public/images/YYYY/MM/...`).
3. `src/content.config.ts` + `scripts/migrate/posts-to-md.mjs` → `src/content/works/*.md` + `manifest.json`.
4. Выборочно сверить 5–10 файлов с оригиналом (проза, стихи, «Разное», «Поэзия хаскеллистов», «История доктора Мотеки» с `preformatted`).
5. `src/pages/[...path].astro` + `WorkLayout.astro` (заголовок, дата, жанры, текст).
6. `npm run build` → проверить, что в `dist/` есть все 56 URL из старого sitemap.

**Готово, когда:** все 56 произведений открываются по старым URL, стихи и проза читаемы, картинки на месте. Автор просматривает список и отмечает, что пришлёт заново (`draft: true` или замена файла).

### Этап 3. Страницы-разделы

1. `/creations/`: `src/data/creations.ts` (секции и порядок) + страница, данные из коллекции `works`; заметки про изъятые циклы со ссылкой на Google Docs; починка битых ссылок.
2. `/my-books/`: `src/data/books.ts` + 4 страницы книг по старым URL.
3. `/cv-contacts/`: `src/data/contacts.ts` + страница (фото, услуги, проекты, опыт).
4. `/talks-eng/`: `src/data/talks.ts` + страница (доклады с логотипами, подкасты, митапы, лекции).
5. `/`: приветствие + книги + ссылки на разделы.
6. По решению из этапа 0: `/creations/my-memes-and-pics/`, `/лунное-сияние/`, `/подкаст-.../`.

**Готово, когда:** все разделы наполнены, ссылки внутри страниц ведут на новые относительные URL, внешние ссылки не тронуты.

### Этап 4. URL, редиректы, SEO

1. `redirects` в `astro.config.mjs` + `public/_redirects` для хостинга (карта из п. 5.2).
2. `@astrojs/sitemap`, `robots.txt`, canonical, `lang`, `404.astro`.
3. `scripts/check-links.mjs`: берёт `sitemap.xml` старого сайта (73 URL), проверяет, что каждый URL есть в `dist/` или покрыт редиректом; плюс обход всех внутренних ссылок в `dist/**/*.html` на битость.
4. Опционально: `@astrojs/check` + `typescript` для `astro check`.

**Готово, когда:** `npm run build` и `npm run check:links` зелёные, ни одна старая ссылка не ведёт в 404.

### Этап 5. Проверка и запуск

1. Ручной обход: главная, все 5 разделов, 3–5 произведений (проза/стихи), мобильная ширина.
2. Lighthouse (Performance/Accessibility/SEO) на главной и на произведении.
3. Деплой на выбранный хостинг, подключение домена `graninas.com`, HTTPS.
4. Проверка кириллических URL на проде (открыть `/2026/07/19/для-колыбели-человечества/` и в percent-encoding варианте).
5. Старый сайт: либо платный «Site Redirect» WordPress.com на `graninas.com`, либо оставить как архив с пометкой о переезде.
6. Google Search Console: добавить новый сайт, отправить sitemap.

**Готово, когда:** сайт доступен на `graninas.com`, старые ссылки работают/редиректятся, sitemap отправлен.


## 9. Вопросы, которые нужно решить

1. **Хостинг/деплой:** Cloudflare Pages, Netlify или GitHub Pages? От этого зависит файл с 301-редиректами.
2. **Старые русские дубли** `/home/`, `/talks/`, `/contacts-and-cv/`, `/blog/`:
   - предлагаю: `/home/` → `/`, `/contacts-and-cv/` → `/cv-contacts/`, `/blog/` → `/`, а `/talks/` (русские «Доклады») — либо сохранить отдельной страницей, либо перенести её материалы в `/talks-eng/` и редиректить.
3. **`/creations/my-memes-and-pics/`** — сохранить страницей по старому URL (с 7 картинками) или убрать/перенести?
4. **«Лунное сияние»** — оставить URL `/лунное-сияние/` (он уже есть в индексе и на него ссылается `/creations/`) или перенести в датированный `/2026/07/24/лунное-сияние/` с редиректом?
5. **Страница про подкаст** `/подкаст-как-и-зачем-писать-технически/` — оставить отдельной страницей, включить в `/talks-eng/` (блок «Подкасты»), или убрать?
6. **Художественные произведения:** какие тексты будут присылаться заново? Можно ли считать остальные текущие тексты финальными (замену делаем точечно, файл за файлом)?
7. **Язык меню:** сейчас пункты английские (Home, My books, CV & Contacts, My talks, My Sci-Fi & Poems) при русском контенте. Оставляем как есть?
8. **Рубрики/метки/поиск/комментарии/RSS** — в v1 предлагаю отказаться (метаданные жанров сохраняем, поиск/RSS можно добавить позже). Согласны?
9. **Название и слоган** «Inside a Black Hole» / «Lambda calculus meets creativity» — оставляем?
10. **Старый домен** `graninascom.wordpress.com`: платный редирект на `graninas.com` или сайт-архив с баннером «Переехал»?

## 10. Риски и как их снижаем

- **Кириллица в путях на статическом хостинге.** Проверено: Astro собирает каталоги `dist/.../для-колыбели-человечества/index.html`. Риск — хостинг, который неверно декодирует URL. Митигация: проверить на прод-стенде до переключения DNS; в крайнем случае — редиректы со старых URL на латиницу (нежелательно, ломает требование «сохранить ссылки»).
- **Потеря форматирования стихов.** Митигация: verse-блоки переносятся как есть (без конвертации), плюс выборочная сверка с оригиналом.
- **Недоступность API WordPress.com.** Митигация: snapshot делаем один раз в `migration/` (можно закоммитить), дальше сайт от WP не зависит.
- **Ошибки в URL/датах.** Митигация: `permalink` замораживается в frontmatter при импорте; `check-links.mjs` сверяет все 73 URL старого sitemap.
- **Дубли контента в поиске (SEO).** Митигация: canonical на `graninas.com`, редирект/архив старого домена, sitemap.
- **`redirects` в Astro — это HTML-редирект, а не 301.** Митигация: `_redirects`/`netlify.toml` на хостинге для настоящих 301.

## 11. Что можно сделать после v1

- RSS-лента произведений (`@astrojs/rss`), страницы по жанрам/циклам.
- Поиск по произведениям (Pagefind) — статический, без сервера.
- Тексты «Эфирного мира» и «Трешачка» после переработки — просто новые `.md`-файлы с `draft: false`.
- Технический блог (если появится): отдельная коллекция `posts` со своими разделами.
- Светлая тема/переключатель, если понадобится.

