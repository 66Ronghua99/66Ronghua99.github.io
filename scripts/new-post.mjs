#!/usr/bin/env node
/**
 * 快速新建一篇博客文章：
 *   npm run new:post "文章标题"
 *   npm run new:post "My English Post" -- --lang en --slug my-english-post
 */
import fs from 'node:fs';
import path from 'node:path';

const args = process.argv.slice(2);
const titleParts = [];
let lang = 'zh';
let customSlug = '';

for (let i = 0; i < args.length; i++) {
  const arg = args[i];
  if (arg === '--lang' && args[i + 1]) {
    lang = args[++i] === 'en' ? 'en' : 'zh';
  } else if (arg === '--slug' && args[i + 1]) {
    customSlug = args[++i];
  } else if (!arg.startsWith('--')) {
    titleParts.push(arg);
  }
}

const title = titleParts.join(' ').trim();

if (!title) {
  console.error('用法 / Usage: npm run new:post "你的文章标题" [-- --lang zh|en --slug custom-slug]');
  process.exit(1);
}

const now = new Date();
const yyyy = now.getFullYear();
const mm = String(now.getMonth() + 1).padStart(2, '0');
const dd = String(now.getDate()).padStart(2, '0');
const dateStr = `${yyyy}-${mm}-${dd}`;

function slugify(input) {
  const ascii = input
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
  return ascii || 'post';
}

const slugBase = customSlug ? slugify(customSlug) : slugify(title);
const folderName = `${dateStr}-${slugBase}`;
const postDir = path.resolve(process.cwd(), 'content', 'blog', folderName);
const filePath = path.join(postDir, 'index.md');

if (fs.existsSync(filePath)) {
  console.error(`文章已存在: ${filePath}`);
  process.exit(1);
}

fs.mkdirSync(postDir, { recursive: true });

const template = `---
title: "${title.replace(/"/g, '\\"')}"
date: ${dateStr}
lang: ${lang}
tags: []
summary: ""
draft: false
---

在这里开始写作。需要插图时，直接把图片放到当前文件夹（\`content/blog/${folderName}/\`），然后用 \`![图片说明](./example.png)\` 引用即可。
`;

fs.writeFileSync(filePath, template, 'utf-8');
console.log(`已创建新博客: ${path.relative(process.cwd(), filePath)}`);
