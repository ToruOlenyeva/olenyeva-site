[English](README.en.md) | [简体中文](README.md)

<div align="center">
  <img src="public/favicon.svg" alt="Toru Olenyeva Site Logo" width="72" height="72" />
  <h1>Toru Olenyeva · 个人开源主页与技术博客</h1>
  <p>
    <b>基于 Astro 5 + Tailwind CSS v4 构建的中英双语纯静态门户（托管于 Cloudflare Pages）</b><br>
    仅展示已公开开源项目矩阵，配备交互式网格画布、Spotlight Bento 卡片、全局命令面板与技术深潜博客
  </p>
  <p>
    <a href="https://olenyeva.top/"><img src="https://img.shields.io/badge/Live-olenyeva.top-0284C7?style=flat-square&logo=cloudflarepages&logoColor=white" alt="Live Site" /></a>
    <a href="https://astro.build/"><img src="https://img.shields.io/badge/Astro-5.x-BC52EE?style=flat-square&logo=astro&logoColor=white" alt="Astro 5" /></a>
    <a href="https://tailwindcss.com/"><img src="https://img.shields.io/badge/Tailwind%20CSS-v4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS v4" /></a>
    <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-orange?style=flat-square" alt="MIT License" /></a>
    <a href="https://github.com/ToruOlenyeva/olenyeva-site/stargazers"><img src="https://img.shields.io/github/stars/ToruOlenyeva/olenyeva-site?style=flat-square&logo=github" alt="GitHub Stars" /></a>
  </p>
</div>

> <b>纯静态边缘分发 · 严格仅公开已开源项目</b>：采用 Astro 5 强类型 `Content Collections` 与纯静态输出托管于 Cloudflare Pages，将公开主页与任何私有内网或未开源研发项目物理隔离。新增文章只需在 `src/content/blog/zh/` 与 `en/` 提交成对 Markdown 并推送 `main` 分支即可。

---

## ✨ 核心特性

- <b>交互式工程视觉与鼠标动效</b>：默认黑曜石深空主题（支持深色 / 浅色 / 跟随系统三态切换），搭配随鼠标响应的 Hero 节点网格画布、Spotlight 聚光边框与 3D 微倾角 Bento 卡片、磁吸按钮以及 Hero 交互式指令切换台。
- <b>中英双语 1:1 路由与 `Ctrl+K` 命令面板</b>：中文默认走 `/`（`/projects/`、`/blog/`、`/about/`），英文对应 `/en/`，全站集成 `Ctrl+K` / `⌘K` 快捷检索面板、项目分类实时筛选与文章阅读进度条 / 代码一键复制。
- <b>强类型内容集合与双语 RSS</b>：通过 Astro 5 `glob` 加载器与 Zod Schema 校验文章元数据，自动生成 `/rss.xml`、`/en/rss.xml` 与 `sitemap-index.xml`。
- <b>严格对齐 GitHub 公开仓库</b>：项目卡片统一维护于 `src/data/projects.ts`，仅收录已在 `@ToruOlenyeva` 公开的仓库（当前 6 个）。

---

## 🚀 本地开发与部署

<b>1. 克隆并启动本地预览</b>：

```bash
git clone https://github.com/ToruOlenyeva/olenyeva-site.git
cd olenyeva-site
npm install
npm run dev
```

<b>2. 构建静态产物</b>：

```bash
npm run build
```

静态输出目录为 `dist/`，可直接接入 Cloudflare Pages（Build command: `npm run build`，Output directory: `dist`）或配置仓库 Secrets 后由 `.github/workflows/deploy.yml` 自动部署。

---

## 📚 目录结构

| 路径 | 职责说明 |
| :--- | :--- |
| `src/data/projects.ts` | 已公开开源项目卡片与实时架构演示数据 |
| `src/content/blog/` | `zh/` 与 `en/` Markdown / MDX 技术博文 |
| `src/components/` | `InteractiveEngine`、`CommandPalette`、Bento 卡片与双语视图 |
| `src/i18n/ui.ts` | 双语 UI 词典与语言路径转换工具 |
| `src/styles/global.css` | Tailwind CSS v4 入口、主题变量与交互动效样式 |

---

## 📄 开源协议

本项目基于 [<b>MIT License</b>](LICENSE) 开源。
