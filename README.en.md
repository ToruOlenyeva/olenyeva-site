[English](README.en.md) | [简体中文](README.md)

<div align="center">
  <img src="public/favicon.svg" alt="Toru Olenyeva Site Logo" width="72" height="72" />
  <h1>Toru Olenyeva · Open-Source Portfolio & Blog</h1>
  <p>
    <b>Bilingual Static Site Built with Astro 5 & Tailwind CSS v4 (Hosted on Cloudflare Pages)</b><br>
    Open-source project showcase, engineering deep dives, dual-language RSS feeds, and Light/Dark/System themes
  </p>
  <p>
    <a href="https://olenyeva.top/en/"><img src="https://img.shields.io/badge/Live-olenyeva.top-2563EB?style=flat-square&logo=cloudflarepages&logoColor=white" alt="Live Site" /></a>
    <a href="https://astro.build/"><img src="https://img.shields.io/badge/Astro-5.x-BC52EE?style=flat-square&logo=astro&logoColor=white" alt="Astro 5" /></a>
    <a href="https://tailwindcss.com/"><img src="https://img.shields.io/badge/Tailwind%20CSS-v4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS v4" /></a>
    <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-orange?style=flat-square" alt="MIT License" /></a>
    <a href="https://github.com/ToruOlenyeva/olenyeva-site/stargazers"><img src="https://img.shields.io/github/stars/ToruOlenyeva/olenyeva-site?style=flat-square&logo=github" alt="GitHub Stars" /></a>
  </p>
</div>

> <b>Edge-cached static publishing decoupled from self-hosted networks</b>: Built with Astro 5 typed `Content Collections` and served via Cloudflare Pages to isolate public traffic from private infrastructure. Publishing new articles only requires pushing paired Markdown files under `src/content/blog/zh/` and `en/`.

---

## ✨ Key Features

- <b>1:1 Bilingual Routing</b>: Serves Chinese at `/` (`/projects/`, `/blog/`, `/about/`) and English under `/en/`, with seamless page-level switching and `hreflang` links.
- <b>Flat High-Contrast UI & Tri-State Theme</b>: Supports Light, Dark, and System theme persistence without flash of unstyled content, using pure inline SVG icons with zero gradients or emoji icons.
- <b>Typed Content Layer & Dual RSS Feeds</b>: Validates article frontmatter with Astro 5 `glob` + Zod schemas and generates `/rss.xml`, `/en/rss.xml`, and `sitemap-index.xml`.
- <b>Single-Source Project Matrix</b>: All open-source cards live in `src/data/projects.ts` and feed both the featured home grid and `/projects/`.

---

## 🚀 Local Development & Deployment

<b>1. Clone and run the dev server</b>:

```bash
git clone https://github.com/ToruOlenyeva/olenyeva-site.git
cd olenyeva-site
npm install
npm run dev
```

<b>2. Build static output</b>:

```bash
npm run build
```

Static assets are emitted into `dist/`, ready for Cloudflare Pages (`npm run build`, output directory `dist`) or `.github/workflows/deploy.yml` when repository secrets are configured.

---

## 📚 Project Layout

| Path | Responsibility |
| :--- | :--- |
| `src/data/projects.ts` | Bilingual metadata registry for open-source cards |
| `src/content/blog/` | `zh/` and `en/` Markdown / MDX engineering articles |
| `src/components/` | Bilingual page views, `Header`, `Footer`, and SVG `Icon` |
| `src/i18n/ui.ts` | Translation dictionary and locale path helpers |
| `src/styles/global.css` | Tailwind CSS v4 entry and light/dark prose tokens |

---

## 📄 License

Open-sourced under the [<b>MIT License</b>](LICENSE).
