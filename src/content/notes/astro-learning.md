---
title: "Astro 框架学习笔记"
date: "2025-03-09"
tags: ["Astro", "前端", "静态网站"]
category: "notes"
---

# Astro 框架学习笔记

## 什么是 Astro？

Astro 是一个现代化的静态网站构建器，专注于**内容优先**的网站。它的核心理念是"默认零 JavaScript"。

## 核心特性

### 1. 岛屿架构（Islands Architecture）

Astro 默认发送零 JavaScript 到浏览器。只有当你明确需要交互性时，才加载相应的 JavaScript 块（岛屿）。

### 2. 框架无关

你可以在同一个 Astro 项目中使用 React、Vue、Svelte 等多个前端框架。

### 3. 内容集合

提供了强大的内容管理 API，特别适合博客、文档网站等内容密集型项目。

## 项目结构

```
my-project/
├── src/
│   ├── pages/        # 路由页面
│   ├── layouts/      # 布局组件
│   ├── components/   # 可复用组件
│   └── content/      # Markdown 内容
├── public/           # 静态资源
└── astro.config.mjs  # 配置文件
```

## 基础语法

Astro 组件使用类似 HTML 的语法：

```astro
---
// 服务器端代码（不会发送到浏览器）
const title = "Hello Astro";
---

<!-- HTML 模板 -->
<h1>{title}</h1>
```

## 性能优势

- **更小的包体积**：默认零 JS
- **更快的加载速度**：静态 HTML
- **更好的 SEO**：完全服务端渲染
- **更优的用户体验**：核心内容无需等待 JS

## 适合使用场景

✅ 博客和内容网站
✅ 文档站点
✅ 营销页面
✅ 产品官网

❌ 复杂的单页应用
❌ 高度交互的 Web 应用

## 学习资源

- [官方文档](https://docs.astro.build)
- [Astro 主题市场](https://astro.build/themes)
- [Discord 社区](https://astro.build/chat)
