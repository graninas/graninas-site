#!/usr/bin/env node
/**
 * Скачивает посты и страницы старого сайта WordPress.com в migration/wp/.
 * Публичный REST API WordPress.com не требует авторизации.
 */
import { mkdir, writeFile } from 'node:fs/promises';

const SITE = 'graninascom.wordpress.com';
const API_BASE = `https://public-api.wordpress.com/rest/v1.1/sites/${SITE}/posts/`;
const FIELDS = 'ID,slug,title,content,date,URL,status,categories,tags';
const PAGE_SIZE = 100;
const OUT_DIR = new URL('../../migration/wp/', import.meta.url);

async function requestPage(type, page) {
  const url = new URL(API_BASE);
  url.searchParams.set('type', type);
  url.searchParams.set('number', String(PAGE_SIZE));
  url.searchParams.set('page', String(page));
  url.searchParams.set('order', 'ASC');
  url.searchParams.set('fields', FIELDS);

  const response = await fetch(url, { headers: { 'User-Agent': 'graninas-site-migration' } });
  if (!response.ok) {
    throw new Error(`WP API ${type} page ${page}: HTTP ${response.status} ${response.statusText}`);
  }
  return response.json();
}

async function fetchAll(type) {
  const items = [];
  for (let page = 1; ; page += 1) {
    const data = await requestPage(type, page);
    items.push(...data.posts);
    if (data.posts.length < PAGE_SIZE) break;
  }
  return items;
}

const posts = await fetchAll('post');
const pages = await fetchAll('page');

await mkdir(OUT_DIR, { recursive: true });
await writeFile(
  new URL('posts.json', OUT_DIR),
  JSON.stringify({ found: posts.length, posts }, null, 2),
);
await writeFile(
  new URL('pages.json', OUT_DIR),
  JSON.stringify({ found: pages.length, pages }, null, 2),
);

console.log(
  `Сохранено: ${posts.length} постов, ${pages.length} страниц → migration/wp/{posts,pages}.json`,
);
