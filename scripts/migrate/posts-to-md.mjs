#!/usr/bin/env node
/**
 * Конвертирует посты WordPress (migration/wp/posts.json) в Markdown-файлы
 * src/content/works/*.md и пишет scripts/migrate/manifest.json.
 *
 * Правила:
 * - существующие файлы не перезаписываются (--force — перезаписать, --only 205,207 — выборочно);
 * - permalink берётся из URL поста WordPress (декодированный) и замораживается во frontmatter;
 * - стихи (pre.wp-block-verse) и preformatted переносятся как HTML-блоки без конвертации;
 * - секции и порядок внутри /creations/ берутся со страницы creations из snapshot;
 * - страница «Лунное сияние» (PAGE_WORKS) переносится как произведение с датированным URL.
 */
import { access, mkdir, readFile, writeFile } from 'node:fs/promises';
import { constants } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import TurndownService from 'turndown';
import { gfm } from 'turndown-plugin-gfm';

const WP_HOST = 'https://graninascom.wordpress.com';
const ROOT = new URL('../../', import.meta.url);
const SNAPSHOT_DIR = new URL('migration/wp/', ROOT);
const WORKS_DIR = new URL('src/content/works/', ROOT);
const WORKS_PATH = fileURLToPath(WORKS_DIR);
const MANIFEST_FILE = new URL('manifest.json', import.meta.url);

/** Разделы /creations/, в которых лежат стихотворные произведения. */
const POETRY_SECTION_RE = /СТИХ|ГРАНИК|ПОЭЗИ/;

/** Метки WordPress, означающие цикл произведений (в genres не попадают). */
const CYCLE_TAGS = new Map([
  ['поэзия-хаскеллистов', 'Поэзия хаскеллистов'],
  ['дождь-звездных-знаний', 'Дождь звездных знаний'],
]);

/**
 * Устаревшие/битые ссылки старого сайта → актуальные URL постов.
 * В /creations/ часть ссылок ведёт на старые слаги (WP сам их редиректил);
 * при переносе используем канонические URL из sitemap/REST API.
 */
const BROKEN_LINKS = new Map([
  ['/2019/02/13/fall-asleep-between-stars/', '/2019/02/13/to-fall-asleep-between-stars/'],
  ['/2019/02/13/возвращаясь-к-жизни/', '/2019/02/13/returning-to-the-life/'],
  ['/2019/02/13/звезда-надежды/', '/2019/02/13/the-star-of-hope/'],
  ['/2019/02/22/сеть-телеграма/', '/2019/02/22/telegrams-net/'],
  // «Сага о C++»: оглавление ссылается на старый кириллический слаг (в HTML — percent-encoded).
  [
    '/2019/02/15/%d1%81%d0%b0%d0%b3%d0%b0-%d0%be-c-%d0%b2-%d1%82%d1%80%d0%b5%d1%85-%d1%87%d0%b0%d1%81%d1%82%d1%8f%d1%85-%d0%b8-%d1%81-%d0%be%d0%b4%d0%bd%d0%b8%d0%bc-%d0%b4%d0%be%d0%bf%d0%be%d0%bb%d0%bd%d0%b5%d0%bd/',
    '/2019/02/15/cpp-saga/',
  ],
  ['/2019/02/15/сага-о-c-в-трех-частях-и-с-одним-дополнен/', '/2019/02/15/cpp-saga/'],
]);

/** Ссылки в /creations/, которые не сводятся к пути поста. */
const SPECIAL_LINKS = new Map([
  ['http://xn----7sbb5akeecg7bq2e9a5c/', '/2019/02/28/умная-мыслишка/'],
]);

/** Страницы WordPress, переносимые как произведения с датированным URL. */
const PAGE_WORKS = [
  {
    id: 1734,
    slug: 'лунное-сияние',
    kind: 'prose',
    genres: ['НФ'],
    lang: 'ru',
  },
];

function readArgs(argv) {
  const options = { force: false, only: null };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--force') {
      options.force = true;
    } else if (arg === '--only') {
      const ids = (argv[i + 1] ?? '')
        .split(',')
        .map((value) => Number(value.trim()))
        .filter(Boolean);
      options.only = new Set(ids);
      i += 1;
    }
  }
  return options;
}

function safeDecode(value) {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

function decodeEntities(text) {
  return text
    .replace(/&#x([0-9a-f]+);/gi, (_match, code) => String.fromCodePoint(parseInt(code, 16)))
    .replace(/&#(\d+);/g, (_match, code) => String.fromCodePoint(Number(code)))
    .replace(/&nbsp;/g, ' ')
    .replace(/&quot;/g, '"')
    .replace(/&#0?39;|&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&');
}

function stripTags(html) {
  return decodeEntities(html.replace(/<[^>]+>/g, '')).trim();
}

function permalinkFromUrl(url) {
  const rawPath = url.startsWith(WP_HOST) ? url.slice(WP_HOST.length) : new URL(url).pathname;
  const decoded = safeDecode(rawPath.split('?')[0]);
  return decoded.endsWith('/') ? decoded : `${decoded}/`;
}

async function fileExists(filePath) {
  try {
    await access(filePath, constants.F_OK);
    return true;
  } catch {
    return false;
  }
}

async function readSnapshot(name) {
  const file = new URL(name, SNAPSHOT_DIR);
  try {
    return JSON.parse(await readFile(file, 'utf8'));
  } catch {
    throw new Error(`Не найден ${name} в migration/wp/. Сначала выполните: npm run migrate:fetch`);
  }
}

function toPostSource(post) {
  return {
    type: 'post',
    wpId: post.ID,
    title: decodeEntities(post.title),
    date: post.date.slice(0, 10),
    slug: safeDecode(post.slug),
    permalink: permalinkFromUrl(post.URL),
    html: post.content ?? '',
    tags: Object.keys(post.tags ?? {}),
  };
}

function toPageSource(page, config) {
  if (!page) {
    throw new Error(`В snapshot нет страницы id=${config.id} (${config.slug})`);
  }
  const date = page.date.slice(0, 10);
  const [year, month, day] = date.split('-');
  return {
    type: 'page',
    wpId: page.ID,
    title: decodeEntities(page.title),
    date,
    slug: config.slug,
    permalink: `/${year}/${month}/${day}/${config.slug}/`,
    html: page.content ?? '',
    tags: Object.keys(page.tags ?? {}),
    kind: config.kind,
    genres: config.genres,
    lang: config.lang,
  };
}

function resolveCreationsHref(href, knownPermalinks, pagePermalinks) {
  if (SPECIAL_LINKS.has(href)) return SPECIAL_LINKS.get(href);

  const raw = href.startsWith(WP_HOST) ? href.slice(WP_HOST.length) : href;
  if (!raw.startsWith('/')) return null; // внешняя ссылка

  const [rawPath, query = ''] = raw.split('?');
  const pageIdMatch = query.match(/page_id=(\d+)/);
  if (pageIdMatch) return pagePermalinks.get(Number(pageIdMatch[1])) ?? null;

  let permalink = safeDecode(rawPath);
  if (!permalink.endsWith('/')) permalink += '/';
  permalink = BROKEN_LINKS.get(permalink) ?? permalink;
  return knownPermalinks.has(permalink) ? permalink : null;
}

/**
 * Разбирает страницу /creations/ и возвращает Map: permalink → { section, order }.
 * Секция — ближайший заголовок h2–h6, order — позиция ссылки внутри секции (с 1).
 */
function parseCreationsSections(pages, knownPermalinks, pagePermalinks) {
  const result = new Map();
  const creations = pages.find((page) => page.slug === 'creations');
  if (!creations?.content) return result;

  const html = creations.content;
  const headings = [...html.matchAll(/<h([2-6])[^>]*>([\s\S]*?)<\/h\1>/g)];
  const linkRe = /<a[^>]+href="([^"]+)"[^>]*>/g;

  headings.forEach((heading, index) => {
    const section = stripTags(heading[2]);
    const start = heading.index + heading[0].length;
    const end = index + 1 < headings.length ? headings[index + 1].index : html.length;
    const block = html.slice(start, end);

    let order = 0;
    for (const link of block.matchAll(linkRe)) {
      const permalink = resolveCreationsHref(link[1], knownPermalinks, pagePermalinks);
      if (!permalink || result.has(permalink)) continue;
      order += 1;
      result.set(permalink, { section, order });
    }
  });

  return result;
}


function createTurndown() {
  const turndown = new TurndownService({
    headingStyle: 'atx',
    hr: '---',
    bulletListMarker: '-',
    codeBlockStyle: 'fenced',
    emDelimiter: '*',
    strongDelimiter: '**',
    br: '  ',
    linkStyle: 'inlined',
  });
  turndown.use(gfm);

  const hasClass = (node, className) =>
    String(node.getAttribute?.('class') ?? '')
      .split(/\s+/)
      .includes(className);

  // Заголовки с id (например, якоря оглавления «Саги о C++»): сохраняем якорь перед заголовком.
  turndown.addRule('wpHeadingWithId', {
    filter: (node) => /^H[1-6]$/.test(node.nodeName) && Boolean(node.getAttribute('id')),
    replacement: (content, node) => {
      const level = Number(node.nodeName[1]);
      const id = String(node.getAttribute('id')).replaceAll('"', '&quot;');
      const text = content
        .trim()
        .replace(/\s*\n\s*/g, ' ')
        .trim();
      return `\n\n<a id="${id}"></a>\n\n${'#'.repeat(level)} ${text}\n\n`;
    },
  });

  // Стихи WordPress: сохраняем как HTML-блок, чтобы не потерять переносы строк.
  turndown.addRule('wpVerse', {
    filter: (node) => node.nodeName === 'PRE' && hasClass(node, 'wp-block-verse'),
    replacement: (_content, node) => `\n\n<pre class="verse">${node.innerHTML}</pre>\n\n`,
  });

  // Преформатированный текст («История доктора Мотеки»).
  turndown.addRule('wpPreformatted', {
    filter: (node) => node.nodeName === 'PRE' && hasClass(node, 'wp-block-preformatted'),
    replacement: (_content, node) => `\n\n<pre class="preformatted">${node.innerHTML}</pre>\n\n`,
  });

  // Картинки: берём src (query-параметры срежем позже), alt — из alt или data-image-title.
  turndown.addRule('wpImage', {
    filter: 'img',
    replacement: (_content, node) => {
      const src = node.getAttribute('src') ?? '';
      const alt = (node.getAttribute('alt') || node.getAttribute('data-image-title') || '').replace(
        /[[\]]/g,
        '',
      );
      return `![${alt}](${src})`;
    },
  });

  turndown.addRule('wpFigcaption', {
    filter: 'figcaption',
    replacement: (content) => {
      const caption = content.trim();
      return caption ? `\n\n*${caption}*\n\n` : '\n\n';
    },
  });

  return turndown;
}

function cleanHtml(html) {
  return html
    .replace(/<p[^>]*>(?:\s|&nbsp;|<br\s*\/?>)*<\/p>/gi, '') // пустые абзацы WordPress
    .replace(/<p([^>]*)>\s*(?:<br\s*\/?>\s*)+/gi, '<p$1>') // <br> в начале абзаца
    .replace(/(?:\s*<br\s*\/?>)+\s*<\/p>/gi, '</p>'); // <br> в конце абзаца
}

function transformOutsidePre(text, transform) {
  return text
    .split(/(<pre[^>]*>[\s\S]*?<\/pre>)/g)
    .map((part, index) => (index % 2 === 1 ? part : transform(part)))
    .join('');
}

function cleanupBody(markdown) {
  let body = transformOutsidePre(markdown, (text) =>
    text
      .replaceAll(`${WP_HOST}/wp-content/uploads/`, '/images/')
      .replaceAll('http://graninascom.wordpress.com', '')
      .replaceAll(WP_HOST, '')
      .replaceAll('\u00a0', ' '),
  );

  // Срезаем query-параметры у картинок (?w=817 и т. п.)
  body = body.replace(/(\/images\/[^\s)"'<>]+?)\?[^\s)"'<>]*/g, '$1');

  for (const [from, to] of BROKEN_LINKS) body = body.replaceAll(from, to);

  return body.replace(/\n{3,}/g, '\n\n').trim();
}

function buildFrontmatter(data) {
  const lines = ['---'];
  lines.push(`title: ${JSON.stringify(data.title)}`);
  lines.push(`date: ${data.date}`);
  lines.push(`slug: ${JSON.stringify(data.slug)}`);
  lines.push(`permalink: ${JSON.stringify(data.permalink)}`);
  lines.push(`kind: ${data.kind}`);
  if (data.cycle) lines.push(`cycle: ${JSON.stringify(data.cycle)}`);
  lines.push(`genres: ${JSON.stringify(data.genres)}`);
  lines.push(`lang: ${data.lang}`);
  if (data.section) lines.push(`section: ${JSON.stringify(data.section)}`);
  if (data.order) lines.push(`order: ${data.order}`);
  if (data.wpId) lines.push(`wpId: ${data.wpId}`);
  if (data.draft) lines.push('draft: true');
  lines.push('---');
  return lines.join('\n');
}


const options = readArgs(process.argv.slice(2));

const { posts } = await readSnapshot('posts.json');
const { pages } = await readSnapshot('pages.json');

const pagesById = new Map(pages.map((page) => [page.ID, page]));
const pageSources = PAGE_WORKS.map((config) => toPageSource(pagesById.get(config.id), config));
const sources = [...posts.map(toPostSource), ...pageSources];

// Проверка: permalink'и должны быть уникальными.
const knownPermalinks = new Set();
for (const source of sources) {
  if (knownPermalinks.has(source.permalink)) {
    throw new Error(`Дублирующийся permalink: ${source.permalink}`);
  }
  knownPermalinks.add(source.permalink);

  const expected = `/${source.date.replaceAll('-', '/')}/${source.slug}/`;
  if (source.permalink !== expected) {
    console.warn(
      `  ! permalink не совпадает с датой и слагом: ${source.permalink} (ожидалось ${expected})`,
    );
  }
}

const pagePermalinks = new Map(pageSources.map((source) => [source.wpId, source.permalink]));
const sections = parseCreationsSections(pages, knownPermalinks, pagePermalinks);
const turndown = createTurndown();

await mkdir(WORKS_PATH, { recursive: true });

const manifest = [];
let written = 0;
const skipped = [];

for (const source of sources) {
  const sectionInfo = sections.get(source.permalink);
  const poem =
    source.kind === 'poem' ||
    source.html.includes('wp-block-verse') ||
    (sectionInfo !== undefined && POETRY_SECTION_RE.test(sectionInfo.section.toUpperCase()));

  const kind = source.kind ?? (poem ? 'poem' : 'prose');
  const cycle = source.tags.map((tag) => CYCLE_TAGS.get(tag)).find(Boolean);
  const genres = source.genres ?? source.tags.filter((tag) => !CYCLE_TAGS.has(tag));
  const lang = source.lang ?? (/[А-Яа-яЁё]/.test(source.html.replace(/<[^>]+>/g, '')) ? 'ru' : 'en');

  const fileName = `${source.date}-${source.slug}.md`;
  const filePath = path.join(WORKS_PATH, fileName);

  const markdown = `${buildFrontmatter({
    title: source.title,
    date: source.date,
    slug: source.slug,
    permalink: source.permalink,
    kind,
    cycle,
    genres,
    lang,
    section: sectionInfo?.section,
    order: sectionInfo?.order,
    wpId: source.wpId,
  })}\n\n${cleanupBody(turndown.turndown(cleanHtml(source.html)))}\n`;

  manifest.push({
    wpId: source.wpId,
    type: source.type,
    file: `src/content/works/${fileName}`,
    permalink: source.permalink,
    title: source.title,
    kind,
    date: source.date,
    section: sectionInfo?.section ?? null,
    order: sectionInfo?.order ?? null,
  });

  // При --only обрабатываем только указанные записи, но manifest всегда содержит все.
  if (options.only && !options.only.has(source.wpId)) {
    skipped.push(fileName);
    continue;
  }

  if (!options.force && !options.only && (await fileExists(filePath))) {
    skipped.push(fileName);
    continue;
  }

  await writeFile(filePath, markdown, 'utf8');
  written += 1;
  console.log(`  ✓ ${fileName} [${kind}${sectionInfo ? `, ${sectionInfo.section} #${sectionInfo.order}` : ''}]`);
}

manifest.sort((a, b) => a.date.localeCompare(b.date) || a.wpId - b.wpId);
await writeFile(MANIFEST_FILE, `${JSON.stringify(manifest, null, 2)}\n`, 'utf8');

const withoutSection = manifest.filter((entry) => !entry.section).length;
console.log(
  `\nГотово: записано ${written}, пропущено (уже были) ${skipped.length}, всего в manifest ${manifest.length}`,
);
console.log(`Без раздела на /creations/: ${withoutSection}`);

