#!/usr/bin/env node
/**
 * Скачивает все изображения, упомянутые в постах и страницах WordPress,
 * в public/images/ с сохранением структуры wp-content/uploads/YYYY/MM/...
 *
 * Идемпотентно: существующие файлы пропускаются (--force — перезаписать).
 */
import { access, mkdir, readFile, writeFile } from 'node:fs/promises';
import { constants } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = new URL('../../', import.meta.url);
const SNAPSHOT_DIR = new URL('migration/wp/', ROOT);
const IMAGES_DIR = new URL('public/images/', ROOT);
const IMAGES_PATH = fileURLToPath(IMAGES_DIR);

const UPLOAD_MARKER = '/wp-content/uploads/';
const UPLOAD_URL_RE = /https?:\/\/[a-z0-9.-]+\.wordpress\.com\/wp-content\/uploads\/[^\s"'<>)]+/gi;

const force = process.argv.includes('--force');

async function readSnapshot(name) {
  const file = new URL(name, SNAPSHOT_DIR);
  try {
    return JSON.parse(await readFile(file, 'utf8'));
  } catch {
    throw new Error(`Не найден ${name} в migration/wp/. Сначала выполните: npm run migrate:fetch`);
  }
}

const { posts } = await readSnapshot('posts.json');
const { pages } = await readSnapshot('pages.json');

const urls = new Set();
for (const item of [...posts, ...pages]) {
  for (const match of (item.content ?? '').match(UPLOAD_URL_RE) ?? []) {
    const clean = match.replace(/&amp;/g, '&').split('?')[0];
    if (clean.includes(UPLOAD_MARKER)) urls.add(clean);
  }
}

const sorted = [...urls].sort();
let downloaded = 0;
let skipped = 0;
const failed = [];

for (const url of sorted) {
  const relative = url.slice(url.indexOf(UPLOAD_MARKER) + UPLOAD_MARKER.length);
  const target = path.join(IMAGES_PATH, relative);

  if (!force) {
    try {
      await access(target, constants.F_OK);
      skipped += 1;
      continue;
    } catch {
      // файла ещё нет — скачиваем
    }
  }

  const response = await fetch(url, { headers: { 'User-Agent': 'graninas-site-migration' } });
  if (!response.ok) {
    failed.push(`HTTP ${response.status}: ${url}`);
    continue;
  }

  const buffer = Buffer.from(await response.arrayBuffer());
  await mkdir(path.dirname(target), { recursive: true });
  await writeFile(target, buffer);
  downloaded += 1;
  console.log(`  ↓ /images/${relative}`);
}

console.log(
  `\nМедиа: найдено ${sorted.length}, скачано ${downloaded}, пропущено ${skipped}, ошибок ${failed.length}`,
);

if (failed.length > 0) {
  console.error(`Не скачаны:\n${failed.map((line) => `  ${line}`).join('\n')}`);
  process.exitCode = 1;
}
