#!/usr/bin/env node
/**
 * Проверяет собранный сайт (dist/):
 * 1. Каждый URL из старого sitemap WordPress либо собран, либо осознанно исключён,
 *    либо отдаётся редиректом на существующую страницу.
 * 2. Исключённые страницы действительно не собираются.
 * 3. Все внутренние ссылки и ресурсы в dist/**\/*.html ведут на существующие файлы.
 *
 * Старый sitemap кэшируется в migration/wp/sitemap.xml (скачивается при отсутствии).
 */
import { access, mkdir, readFile, readdir, stat, writeFile } from 'node:fs/promises';
import { constants } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = new URL('../', import.meta.url);
const DIST = fileURLToPath(new URL('dist/', ROOT));
const OLD_SITEMAP_URL = 'https://graninascom.wordpress.com/sitemap.xml';
const OLD_SITEMAP_CACHE = fileURLToPath(new URL('migration/wp/sitemap.xml', ROOT));

/** Осознанно не перенесённые страницы старого сайта (решения из site-impl.md). */
const EXCLUDED = new Map([
  ['/home/', 'удалённый русский дубль главной'],
  ['/contacts-and-cv/', 'удалённый русский дубль CV'],
  ['/talks/', 'удалённый русский дубль докладов'],
  ['/blog/', 'удалённая пустая страница «Блог»'],
  ['/подкаст-как-и-зачем-писать-технически/', 'страница подкаста убрана по решению автора'],
]);

/** Ожидаемые редиректы: старый путь → новый путь. */
const REDIRECTS = new Map([['/лунное-сияние/', '/2026/07/24/лунное-сияние/']]);

/** URL, которых не было в старом sitemap, но которые обязаны существовать. */
const EXTRA_EXPECTED = ['/2026/07/24/лунное-сияние/'];

async function exists(filePath) {
  try {
    await access(filePath, constants.F_OK);
    return true;
  } catch {
    return false;
  }
}

function decode(value) {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

/** Нормализует путь URL: декодирует, добавляет ведущий и замыкающий слэши. */
function normalizeUrlPath(rawPath) {
  let urlPath = decode(rawPath.split('#')[0].split('?')[0]);
  if (!urlPath.startsWith('/')) urlPath = `/${urlPath}`;
  const lastSegment = urlPath.split('/').pop() ?? '';
  if (!urlPath.endsWith('/') && !lastSegment.includes('.')) urlPath += '/';
  return urlPath;
}

/** Ищет файл в dist для URL-пути; возвращает путь к файлу или null. */
async function findInDist(urlPath) {
  const relative = urlPath.replace(/^\//, '');
  const candidates =
    relative === ''
      ? [path.join(DIST, 'index.html')]
      : [path.join(DIST, relative), path.join(DIST, relative, 'index.html')];

  for (const candidate of candidates) {
    if (!(await exists(candidate))) continue;
    if ((await stat(candidate)).isFile()) return candidate;
  }
  return null;
}

async function loadOldSitemap() {
  let xml;
  if (await exists(OLD_SITEMAP_CACHE)) {
    xml = await readFile(OLD_SITEMAP_CACHE, 'utf8');
  } else {
    const response = await fetch(OLD_SITEMAP_URL, {
      headers: { 'User-Agent': 'graninas-site-migration' },
    });
    if (!response.ok) throw new Error(`Не удалось скачать старый sitemap: HTTP ${response.status}`);
    xml = await response.text();
    await mkdir(path.dirname(OLD_SITEMAP_CACHE), { recursive: true });
    await writeFile(OLD_SITEMAP_CACHE, xml, 'utf8');
  }
  return [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1].trim());
}

const errors = [];

// --- 1. Старый sitemap ------------------------------------------------------

const oldUrls = await loadOldSitemap();
const oldPaths = [...new Set(oldUrls.map((url) => normalizeUrlPath(new URL(url).pathname)))].sort();

let migrated = 0;
let redirected = 0;
let excluded = 0;

for (const urlPath of oldPaths) {
  if (EXCLUDED.has(urlPath)) {
    excluded += 1;
    if (await findInDist(urlPath)) {
      errors.push(`Исключённая страница не должна собираться: ${urlPath}`);
    }
    continue;
  }

  if (REDIRECTS.has(urlPath)) {
    redirected += 1;
    const redirectTarget = REDIRECTS.get(urlPath);
    const file = await findInDist(urlPath);
    if (!file) {
      errors.push(`Нет страницы-редиректа: ${urlPath}`);
      continue;
    }
    const html = await readFile(file, 'utf8');
    const match = html.match(/http-equiv="refresh"[^>]*url=([^">]+)"/i);
    if (!match) {
      errors.push(`Файл есть, но это не редирект: ${urlPath}`);
      continue;
    }
    const actualTarget = normalizeUrlPath(match[1]);
    if (actualTarget !== redirectTarget) {
      errors.push(`Редирект ${urlPath} ведёт на ${actualTarget}, ожидалось ${redirectTarget}`);
    }
    if (!(await findInDist(redirectTarget))) {
      errors.push(`Цель редиректа отсутствует в сборке: ${redirectTarget}`);
    }
    continue;
  }

  if (await findInDist(urlPath)) migrated += 1;
  else errors.push(`URL из старого sitemap отсутствует в сборке: ${urlPath}`);
}

for (const urlPath of EXTRA_EXPECTED) {
  if (!(await findInDist(urlPath))) {
    errors.push(`Ожидаемая страница отсутствует в сборке: ${urlPath}`);
  }
}


// --- 2. Внутренние ссылки и ресурсы -----------------------------------------

const distFiles = (await readdir(DIST, { recursive: true }))
  .map((entry) => path.join(DIST, entry))
  .filter((entry) => entry.endsWith('.html'));

let checkedLinks = 0;
const broken = [];

for (const file of distFiles) {
  const html = await readFile(file, 'utf8');
  const pageRelative = path.relative(DIST, file);
  const pageUrl = `/${pageRelative.replaceAll(path.sep, '/').replace(/index\.html$/, '')}`;
  const baseUrl = pageUrl.endsWith('/') ? pageUrl : pageUrl.replace(/[^/]+$/, '');

  for (const match of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    const raw = match[1].trim();
    if (!raw || raw.startsWith('#')) continue;
    if (/^(https?:|mailto:|tel:|data:|javascript:)/i.test(raw)) continue;
    if (raw.startsWith('//')) continue;

    const resolvedPath = raw.startsWith('/')
      ? normalizeUrlPath(raw)
      : normalizeUrlPath(new URL(raw, `https://graninas.com${baseUrl}`).pathname);

    checkedLinks += 1;
    if (!(await findInDist(resolvedPath))) {
      broken.push({ page: pageRelative, href: raw, resolved: resolvedPath });
    }
  }
}

for (const item of broken) {
  errors.push(`Битая ссылка на ${item.page}: ${item.href} → ${item.resolved}`);
}

// --- 3. Отчёт ---------------------------------------------------------------

console.log(`Старый sitemap: ${oldPaths.length} уникальных URL`);
console.log(`  ✓ перенесено:  ${migrated}`);
console.log(`  ↪ редиректы:   ${redirected}`);
console.log(`  ⊘ исключено:   ${excluded}`);
for (const [urlPath, reason] of EXCLUDED) console.log(`      ${urlPath} — ${reason}`);

console.log(`\nВнутренние ссылки: проверено ${checkedLinks}, битых ${broken.length}`);

if (errors.length > 0) {
  console.error(`\nОшибок: ${errors.length}`);
  for (const error of errors) console.error(`  ✗ ${error}`);
  process.exitCode = 1;
} else {
  console.log('\nOK: все проверки пройдены.');
}

