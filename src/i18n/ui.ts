export type Locale = "zh" | "en";

export const uiText = {
  zh: {
    siteName: "Toru Olenyeva",
    siteTagline: "系统架构 · 原生工具 · AI 自动化流水线",
    nav: {
      home: "首页",
      projects: "开源项目",
      blog: "技术博客",
      about: "关于"
    },
    hero: {
      badge: "独立开发者 · HomeLab 架构实践",
      title: "构建轻量、解耦、可落地的系统工具",
      subtitle: "专注于 AI Agent 基础设施、无依赖跨平台原生工具、Android 底层切换器与高可用 HomeLab 网络架构。",
      ctaProjects: "浏览开源项目",
      ctaBlog: "阅读技术文章",
      ctaGithub: "GitHub 主页"
    },
    sections: {
      featuredProjects: "精选开源项目",
      viewAllProjects: "查看全部项目",
      latestPosts: "最新实战文章",
      viewAllPosts: "查看全部文章",
      allProjectsTitle: "全部开源项目",
      allProjectsSubtitle: "聚焦零冗余依赖、明确协议边界与开箱即用的个人开源工具矩阵。",
      blogTitle: "技术博客",
      blogSubtitle: "记录开源项目背后的底层原理、安全边界与真实排障复盘。",
      aboutTitle: "关于我",
      aboutSubtitle: "工程实践方向、基础设施与开源理念。"
    },
    post: {
      backToBlog: "返回博客列表",
      relatedRepo: "对应开源仓库",
      switchLang: "Read English Version",
      publishedOn: "发布于"
    },
    theme: {
      light: "浅色",
      dark: "深色",
      system: "系统",
      label: "切换主题模式"
    },
    langSwitchLabel: "EN",
    footerNote: "基于 Astro 构建 · 托管于 Cloudflare Pages",
    rssLabel: "RSS 订阅"
  },
  en: {
    siteName: "Toru Olenyeva",
    siteTagline: "Systems Architecture · Native Tools · AI Workflows",
    nav: {
      home: "Home",
      projects: "Projects",
      blog: "Blog",
      about: "About"
    },
    hero: {
      badge: "Independent Builder · HomeLab Engineering",
      title: "Building Lean, Decoupled Systems & Native Tools",
      subtitle: "Focused on AI agent infrastructure, zero-dependency cross-platform utilities, Android system tooling, and resilient self-hosted networks.",
      ctaProjects: "Explore Projects",
      ctaBlog: "Read Engineering Blog",
      ctaGithub: "GitHub Profile"
    },
    sections: {
      featuredProjects: "Featured Open-Source Projects",
      viewAllProjects: "All Projects",
      latestPosts: "Latest Engineering Notes",
      viewAllPosts: "All Articles",
      allProjectsTitle: "Open-Source Matrix",
      allProjectsSubtitle: "Zero-bloat developer utilities, protocol gateways, and system extensions with clear boundaries.",
      blogTitle: "Engineering Blog",
      blogSubtitle: "Architecture breakdowns, security boundaries, and real-world debugging notes.",
      aboutTitle: "About",
      aboutSubtitle: "Engineering focus, infrastructure philosophy, and public channels."
    },
    post: {
      backToBlog: "Back to Blog",
      relatedRepo: "Source Repository",
      switchLang: "阅读中文版",
      publishedOn: "Published"
    },
    theme: {
      light: "Light",
      dark: "Dark",
      system: "System",
      label: "Toggle color theme"
    },
    langSwitchLabel: "中文",
    footerNote: "Built with Astro · Deployed on Cloudflare Pages",
    rssLabel: "RSS Feed"
  }
} as const;

export function localePrefix(lang: Locale): string {
  return lang === "en" ? "/en" : "";
}

export function switchLocalePath(pathname: string, targetLang: Locale): string {
  const clean = pathname.replace(/\/+$/, "") || "/";
  const isEnPath = clean === "/en" || clean.startsWith("/en/");
  const bare = isEnPath ? (clean.slice(3) || "/") : clean;
  if (targetLang === "en") {
    return bare === "/" ? "/en/" : `/en${bare}`;
  }
  return bare === "/" ? "/" : bare;
}

export function postSlug(entryId: string): string {
  const idx = entryId.indexOf("/");
  const withoutLang = idx >= 0 ? entryId.slice(idx + 1) : entryId;
  return withoutLang.replace(/\.(md|mdx)$/i, "");
}
