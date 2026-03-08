---
title: "个人博客系统"
demo: "https://your-username.github.io/my-blog"
repo: "https://github.com/your-username/my-blog"
description: "基于 Astro 构建的个人博客系统，支持书籍、算法、笔记、项目等内容分类。"
tags: ["Astro", "博客", "GitHub Pages"]
category: "projects"
---

# 个人博客系统

这是一个基于 Astro 静态站点生成器构建的个人博客系统。

## 项目特点

### 内容分类管理

- 📚 **书籍**：分享和收藏优质技术书籍
- 🧮 **算法**：记录常用算法和数据结构
- 📝 **笔记**：日常学习与思考记录
- 🚀 **项目**：个人项目和作品展示

### 技术栈

- **Astro**：现代化静态站点生成器
- **Markdown**：内容编写格式
- **GitHub Pages**：免费托管服务
- **GitHub Actions**：自动化部署

### 工作流程

1. 创建分支
2. 添加/修改 Markdown 内容
3. 提交 Pull Request
4. 代码审查通过后合并
5. 自动构建并部署

## 快速开始

```bash
# 克隆仓库
git clone https://github.com/your-username/my-blog.git

# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build
```

## 添加新内容

### 添加书籍

在 `src/content/books/` 目录下创建 Markdown 文件：

```markdown
---
title: "书名"
author: "作者"
pdf: "/files/books/book.pdf"
description: "书籍简介"
tags: ["标签1", "标签2"]
---

# 书籍介绍...

内容...
```

### 添加算法

在 `src/content/algorithms/` 目录下创建 Markdown 文件。

### 添加笔记

在 `src/content/notes/` 目录下创建 Markdown 文件。

### 添加项目

在 `src/content/projects/` 目录下创建 Markdown 文件。

## 部署

项目使用 GitHub Pages 自动部署，合并到 main 分支后会自动触发构建和发布。

## 扩展性

系统设计支持轻松扩展新的内容分类：

1. 在 `src/content/` 下创建新目录
2. 在 `src/content/config.ts` 中添加分类配置
3. 创建对应的页面模板

## 后续计划

- [ ] 添加搜索功能
- [ ] 支持代码高亮
- [ ] 添加评论系统
- [ ] 支持 RSS 订阅
- [ ] 添加暗色模式
- [ ] 集成统计分析
