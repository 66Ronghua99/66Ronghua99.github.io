# Ronghua (Cory) Li — Academic Profile & Blog

极简低饱和度双语个人学术主页与博客（基于 Astro 静态生成），支持 **Light / Dark 主题**、**EN / 中文瞬时切换**，所有日常内容集中管理在 `content/` 目录。

---

## 日常更新速查（只改 `content/` 目录）

| 你想更新什么 | 编辑位置 | 操作方式 |
| :--- | :--- | :--- |
| 个人简介、头衔、研究方向、社交链接 | `content/profile.yaml` | 直接修改对应 `en` / `zh` 字段 |
| 新动态（论文录用、答辩、获奖等） | `content/news.yaml` | 在文件最顶部粘贴一个 `- date / en / zh` 条目 |
| 新论文或预印本 | `content/publications.yaml` | 粘贴一个论文块，`status` 填 `published` 或 `preprint` |
| 教育背景、实习/访问经历、审稿、荣誉 | `content/cv.yaml` | 对应区块中增删条目 |
| 更换头像 | `public/images/cory.jpg` | 直接替换同名图片，或在 `profile.yaml` 修改路径 |
| 写新博客与插图 | `content/blog/<日期-slug>/index.md` | 运行 `npm run new:post "标题"` 自动生成目录；图片放同目录并用 `./xxx.png` 引用 |

---

## 本地预览与常用命令

```bash
# 安装依赖（首次使用）
npm install

# 启动本地预览（支持热更新，默认 http://localhost:4321）
npm run dev

# 一键新建一篇博客模板
npm run new:post "我的新文章标题"
# 或指定英文与自定义 URL slug
npm run new:post "My New Post" -- --lang en --slug my-new-post

# 类型检查 + 静态构建（输出到 dist/）
npm run build
```

---

## 写博客小贴士

每篇博客位于 `content/blog/<日期-slug>/index.md`，顶部 frontmatter 示例：

```yaml
---
title: "文章标题"
date: 2026-12-30
lang: zh           # zh 或 en（单语文章在另一种语言界面下也会保留展示）
tags: ["AI", "Systems"]
summary: "显示在博客列表页的一句话摘要。"
draft: false       # 设为 true 时不会发布到线上
---
```

- **插入图片**：把图片放进同一篇文章的文件夹里，直接写 `![图注](./fig1.png)`，点击图片自动放大预览。
- **数学公式**：支持行内 `$E=mc^2$` 和块级 `$$...$$`（KaTeX 渲染）。
- **代码块**：自动随 Light / Dark 主题切换语法高亮，并自带一键复制按钮。
- **自动目录**：正文包含 2 个以上 `##` / `###` 标题时，桌面端右侧自动出现文章目录。

---

## 发布到 GitHub Pages（`66Ronghua99.github.io`）

本项目已内置 `.github/workflows/deploy.yml`：

1. 在目标仓库的 **Settings → Pages → Build and deployment → Source** 选择 **GitHub Actions**。
2. 每次将更新推送到 `main` 分支，GitHub Actions 会自动执行 `npm run build` 并部署 `dist/`。
