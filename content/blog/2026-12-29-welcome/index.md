---
title: "欢迎来到我的新主页与写作空间"
date: 2026-12-29
lang: zh
tags: ["Notes", "Meta"]
summary: "一篇用于演示 Markdown 排版、本地图片插入、代码高亮、数学公式与自动目录的示例文章，你随时可以修改或删除它。"
draft: false
---

这是一篇预置的示例文章，用来验证和展示博客的各项写作能力。当你准备好写自己的第一篇正式文章时，可以直接删掉 `content/blog/2026-12-29-welcome/` 文件夹，或者运行 `npm run new:post "你的文章标题"` 新建一篇。

## 本地配图示例

每篇博客都是一个独立文件夹，把图片直接放在 `index.md` 旁边，用相对路径 `./workflow.svg` 引用即可，点击图片还支持放大查看：

![写作与发布工作流示意图](./workflow.svg)

## 代码块与语法高亮

代码块会根据当前页面的 Light / Dark 主题自动切换低饱和度配色，并自带右上角一键复制按钮：

```bash
# 新建一篇博客（会自动在 content/blog/ 下创建目录和模板）
npm run new:post "我的第一篇正式博客"

# 本地预览（默认 http://localhost:4321）
npm run dev
```

## 数学公式（KaTeX）

写论文笔记或算法推导时，行内公式（如 $\mathcal{L}(\theta) = \mathbb{E}_{(x, y)}[\ell(f_\theta(x), y)]$）和块级公式都开箱即用：

$$
\operatorname{Attention}(Q, K, V) = \operatorname{softmax}\!\left(\frac{QK^\top}{\sqrt{d_k}}\right)V
$$

## 表格与引用

> Slow is Fast. 把平时零散的科研思考、工具实践与系统复盘沉淀成清晰可读的纯文本，长期来看是最省心的知识复利方式。

| 更新内容 | 编辑文件 | 生效方式 |
| :--- | :--- | :--- |
| 个人简介 / 链接 | `content/profile.yaml` | 保存即热更新 |
| 新动态 / 论文中稿 | `content/news.yaml` | 顶部追加 3 行 |
| 论文 / Preprint | `content/publications.yaml` | 顶部追加一个条目 |
| 博客文章与配图 | `content/blog/<日期-名称>/index.md` | 同目录放图片并引用 |
