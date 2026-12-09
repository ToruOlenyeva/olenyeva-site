[English](README.en.md) | [简体中文](README.md)

<div align="center">
  <img src="public/favicon.svg" alt="Toru Olenyeva Site Logo" width="72" height="72" />
  <h1>Toru Olenyeva · 个人开源主页与技术博客</h1>
  <p>
    <b>基于 Astro 5 + Tailwind CSS v4 构建的中英双语纯静态门户（托管于 Cloudflare Pages）</b><br>
    集中展示个人开源项目矩阵、技术架构复盘、RSS 订阅与深浅系统三态主题切换
  </p>
  <p>
    <a href="https://olenyeva.top/"><img src="https://img.shields.io/badge/Live-olenyeva.top-2563EB?style=flat-square&logo=cloudflarepages&logoColor=white" alt="Live Site" /></a>
    <a href="https://astro.build/"><img src="https://img.shields.io/badge/Astro-5.x-BC52EE?style=flat-square&logo=astro&logoColor=white" alt="Astro 5" /></a>
    <a href="https://tailwindcss.com/"><img src="https://img.shields.io/badge/Tailwind%20CSS-v4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS v4" /></a>
    <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-orange?style=flat-square" alt="MIT License" /></a>
    <a href="https://github.com/ToruOlenyeva/olenyeva-site/stargazers"><img src="https://img.shields.io/github/stars/ToruOlenyeva/olenyeva-site?style=flat-square&logo=github" alt="GitHub Stars" /></a>
  </p>
</div>

> <b>纯静态边缘分发 · AI 友好的单源驱动网站</b>：采用 Astro 5 强类型 `Content Collections` 与纯静态输出托管于 Cloudflare Pages，将公开开源主页与私有内网设施物理隔离。新增文章只需在 `src/content/blog/zh/` 与 `en/` 提交成对 Markdown 并推送 `main` 分支即可自动上线。

---

## ✨ 核心特性

- <b>中英双语 1:1 路由与互链</b>：中文默认走 `/`（`/projects/`、`/blog/`、`/about/`），英文对应 `/en/` 路由树，支持顶栏与文章详情页一键互切及 `hreflang` 标记。
- <b>纯色扁平视觉与三态主题</b>：高对比度浅色 / 深色 / 跟随系统三态无闪烁切换，全站使用内联矢量 SVG 图标，零渐变色、零 Emoji 图标。
- <b>强类型内容集合与双语 RSS</b>：通过 Astro 5 `glob` 加载器与 Zod Schema 校验文章元数据，自动生成 `/rss.xml`、`/en/rss.xml` 与 `sitemap-index.xml`。
- <b>结构化开源项目矩阵</b>：项目卡片统一维护于 `src/data/projects.ts`，与首页精选区及 `/projects/` 列表页同源渲染。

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
| `src/data/projects.ts` | 开源项目卡片数据源（中英双语描述） |
| `src/content/blog/` | `zh/` 与 `en/` Markdown / MDX 技术博文 |
| `src/components/` | 双语页面视图、`Header`、`Footer` 与矢量 `Icon` |
| `src/i18n/ui.ts` | 双语 UI 词典与语言路径转换工具 |
| `src/styles/global.css` | Tailwind CSS v4 入口与浅色/深色排版变量 |

---

## 📄 开源协议

本项目基于 [<b>MIT License</b>](LICENSE) 开源。
