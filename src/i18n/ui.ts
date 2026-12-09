export type Locale = "zh" | "en";

export const uiText = {
  zh: {
    siteName: "Toru Olenyeva",
    siteTagline: "AI 智能体基建 · 原生工具 · 网络架构",
    nav: {
      home: "首页",
      projects: "开源项目",
      blog: "技术博客",
      about: "关于"
    },
    searchShortcut: "快速检索",
    hero: {
      badge: "PUBLIC OPEN SOURCE · 6 REPOSITORIES",
      titleLead: "构建轻量、解耦、",
      titleAccent: "高鲁棒性的系统工具",
      subtitle: "专注于 AI Agent 算力路由与门禁、免 Root Android 底层通行密钥控制，以及 Mihomo 双格式网络分流编排基础设施。",
      ctaProjects: "探索开源矩阵",
      ctaBlog: "阅读技术深潜",
      ctaGithub: "GitHub @ToruOlenyeva",
      stats: [
        { value: "6", label: "公开开源仓库" },
        { value: "0-Bloat", label: "零依赖 / 免 Root" },
        { value: "ZH / EN", label: "全双语工程文档" }
      ],
      terminalTitle: "交互式架构与指令台",
      copyLabel: "复制指令",
      copiedLabel: "已复制",
      openRepo: "查看仓库"
    },
    sections: {
      featuredProjects: "开源项目矩阵",
      featuredSubtitle: "仅收录已正式公开且经过真实环境闭环验证的开源仓库。",
      viewAllProjects: "进入筛选视图",
      latestPosts: "最新实战文章",
      latestSubtitle: "剥开框架黑盒，记录架构拆解、安全边界与真实排障笔记。",
      viewAllPosts: "全部文章",
      allProjectsTitle: "全部开源项目",
      allProjectsSubtitle: "面向 AI 智能体运维、Android 底层安全与网络策略编排的公开工具集。",
      blogTitle: "技术博客",
      blogSubtitle: "记录已开源项目背后的底层原理、安全边界与真实排障复盘。",
      aboutTitle: "关于",
      aboutSubtitle: "工程实践方向、开源边界与公开渠道。"
    },
    filters: {
      all: "全部项目",
      ai: "AI 基础设施",
      mobile: "Android 安全",
      network: "网络分流"
    },
    cmdk: {
      placeholder: "搜索开源项目、文章或快捷操作...",
      empty: "未找到匹配项目或文章",
      esc: "ESC 关闭",
      groupProjects: "开源项目",
      groupPosts: "技术文章",
      groupActions: "快捷操作",
      actionTheme: "切换外观主题（深色 / 浅色 / 系统）",
      actionLang: "切换为 English 英文界面",
      actionGithub: "访问 GitHub @ToruOlenyeva",
      actionRss: "打开 RSS 订阅源"
    },
    post: {
      backToBlog: "返回博客列表",
      relatedRepo: "对应开源仓库",
      switchLang: "Read English Version",
      publishedOn: "发布于",
      copyCode: "复制",
      copiedCode: "已复制"
    },
    theme: {
      light: "浅色",
      dark: "深色",
      system: "系统",
      label: "切换主题模式"
    },
    langSwitchLabel: "EN",
    footerNote: "基于 Astro 5 + Tailwind v4 构建 · 托管于 Cloudflare Pages",
    siteSource: "站点源码",
    rssLabel: "RSS 订阅"
  },
  en: {
    siteName: "Toru Olenyeva",
    siteTagline: "AI Agent Infra · Android Security · Network Tooling",
    nav: {
      home: "Home",
      projects: "Projects",
      blog: "Blog",
      about: "About"
    },
    searchShortcut: "Quick Jump",
    hero: {
      badge: "PUBLIC OPEN SOURCE · 6 REPOSITORIES",
      titleLead: "Building Lean, Decoupled,",
      titleAccent: "Zero-Bloat Systems Tools",
      subtitle: "Engineering AI agent compute routers and zero-trust hooks, rootless Android Passkey utilities, and dual-format Mihomo network rule builders.",
      ctaProjects: "Explore Projects",
      ctaBlog: "Read Deep Dives",
      ctaGithub: "GitHub @ToruOlenyeva",
      stats: [
        { value: "6", label: "Public OSS Repos" },
        { value: "0-Bloat", label: "Zero-Dep & Rootless" },
        { value: "ZH / EN", label: "Bilingual Docs" }
      ],
      terminalTitle: "Live Topology & Quick Command",
      copyLabel: "Copy",
      copiedLabel: "Copied",
      openRepo: "Repository"
    },
    sections: {
      featuredProjects: "Open-Source Bento Matrix",
      featuredSubtitle: "Strictly curated from publicly released and hardware-verified GitHub repositories.",
      viewAllProjects: "Interactive Filter",
      latestPosts: "Latest Engineering Notes",
      latestSubtitle: "Architecture internals, security boundaries, and real-world debugging writeups.",
      viewAllPosts: "All Articles",
      allProjectsTitle: "Open-Source Matrix",
      allProjectsSubtitle: "Public developer utilities across AI agent operations, rootless Android security, and network orchestration.",
      blogTitle: "Engineering Blog",
      blogSubtitle: "Architecture breakdowns, security boundaries, and real-world debugging notes.",
      aboutTitle: "About",
      aboutSubtitle: "Engineering focus, open-source philosophy, and public channels."
    },
    filters: {
      all: "All",
      ai: "AI Infrastructure",
      mobile: "Android Security",
      network: "Network"
    },
    cmdk: {
      placeholder: "Search projects, posts, or quick actions...",
      empty: "No matching projects or articles",
      esc: "ESC",
      groupProjects: "Open-Source Projects",
      groupPosts: "Engineering Posts",
      groupActions: "Quick Actions",
      actionTheme: "Cycle Theme (Dark / Light / System)",
      actionLang: "Switch to 中文 (Chinese)",
      actionGithub: "Open GitHub @ToruOlenyeva",
      actionRss: "Open RSS Feed"
    },
    post: {
      backToBlog: "Back to Blog",
      relatedRepo: "Source Repository",
      switchLang: "阅读中文版",
      publishedOn: "Published",
      copyCode: "Copy",
      copiedCode: "Copied"
    },
    theme: {
      light: "Light",
      dark: "Dark",
      system: "System",
      label: "Toggle color theme"
    },
    langSwitchLabel: "中文",
    footerNote: "Built with Astro 5 + Tailwind v4 · Deployed on Cloudflare Pages",
    siteSource: "Site Source",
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
    return bare === "/" ? "/en/" : `/en${bare}/`;
  }
  return bare === "/" ? "/" : `${bare}/`;
}

export function postSlug(entryId: string): string {
  const idx = entryId.indexOf("/");
  const withoutLang = idx >= 0 ? entryId.slice(idx + 1) : entryId;
  return withoutLang.replace(/\.(md|mdx)$/i, "");
}
