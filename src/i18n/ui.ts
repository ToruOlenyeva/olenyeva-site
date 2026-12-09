export type Locale = "zh" | "en";

export const uiText = {
  zh: {
    siteName: "Toru Olenyeva",
    siteTagline: "开源造物 · 折腾笔记 · 随时实验",
    nav: {
      home: "首页",
      projects: "开源项目",
      blog: "技术博客",
      about: "关于"
    },
    searchShortcut: "快速检索",
    hero: {
      eyebrow: "独立折腾玩家 · 开源造物与随笔",
      greeting: "你好，我是 ",
      name: "Toru Olenyeva",
      bio1: "平时喜欢把日常遇到的繁琐痛点，顺手打磨成轻量、趁手的小工具。无论是 AI 工作流周边、系统与移动端实用程序，还是自托管服务与一时兴起的新实验，只要做出好玩顺手的东西，就会整理开源出来。",
      bio2: "这里收纳我公开发布的开源造物，以及折腾过程中的踩坑与复盘笔记。你可以在右上角切换不同的全局鼠标互动背景，或随时一键关闭动效。",
      ctaProjects: "开源造物",
      ctaBlog: "折腾笔记",
      ctaGithub: "GitHub",
      ctaCycleFx: "换个背景动效"
    },
    fx: {
      label: "背景动效",
      random: "随机轮换",
      randomHint: "每次打开随机",
      lattice: "引力星网",
      compass: "磁感力场",
      ripples: "流光波纹",
      dots: "点阵呼吸",
      off: "关闭动效（省电流畅）"
    },
    sections: {
      featuredProjects: "近期开源造物",
      featuredSubtitle: "仅收录已在 GitHub 公开且实际跑通验证的工具与实验项目。",
      viewAllProjects: "分类浏览",
      latestPosts: "最新折腾笔记",
      latestSubtitle: "剥开框架黑盒，记录底层思路、安全边界与真实排障复盘。",
      viewAllPosts: "全部文章",
      allProjectsTitle: "全部开源项目",
      allProjectsSubtitle: "平时做出来的各类顺手工具与开源实验合集，持续随缘上新。",
      blogTitle: "技术博客",
      blogSubtitle: "记录已开源项目背后的底层原理、安全边界与真实排障复盘。",
      aboutTitle: "关于",
      aboutSubtitle: "关于这个站点、日常折腾方向与公开仓库。"
    },
    filters: {
      all: "全部项目",
      ai: "AI 基础设施",
      mobile: "Android 安全",
      network: "网络分流"
    },
    cmdk: {
      placeholder: "搜索开源项目、文章或切换动效/主题...",
      empty: "未找到匹配项目或文章",
      esc: "ESC 关闭",
      groupProjects: "开源项目",
      groupPosts: "折腾笔记",
      groupActions: "快捷操作",
      actionTheme: "切换外观主题（深色 / 浅色 / 系统）",
      actionLang: "切换为 English 英文界面",
      actionFxRandom: "随机切换一组全局背景动效",
      actionFxOff: "关闭全局动效（省电 / 低配模式）",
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
    siteTagline: "Open-Source Tinkering · Notes · Prototypes",
    nav: {
      home: "Home",
      projects: "Projects",
      blog: "Blog",
      about: "About"
    },
    searchShortcut: "Quick Jump",
    hero: {
      eyebrow: "Independent Tinkerer · Open-Source Works & Notes",
      greeting: "Hey, I'm ",
      name: "Toru Olenyeva",
      bio1: "I enjoy turning everyday friction into small, sharp tools. From AI workflow utilities and system helpers to self-hosted experiments and spontaneous prototypes — whenever something turns out genuinely useful, I polish and open-source it.",
      bio2: "This space collects my public open-source releases and engineering notes along the way. Feel free to switch the global interactive background in the top bar, or turn motion off anytime.",
      ctaProjects: "Projects",
      ctaBlog: "Notes",
      ctaGithub: "GitHub",
      ctaCycleFx: "Switch Effect"
    },
    fx: {
      label: "Background FX",
      random: "Randomize",
      randomHint: "New per visit",
      lattice: "Gravity Lattice",
      compass: "Magnetic Field",
      ripples: "Comet & Ripples",
      dots: "Reactive Matrix",
      off: "Motion Off (Low Power)"
    },
    sections: {
      featuredProjects: "Public Works",
      featuredSubtitle: "Strictly curated from publicly released and verified GitHub repositories.",
      viewAllProjects: "Filter View",
      latestPosts: "Latest Notes",
      latestSubtitle: "Architecture internals, security boundaries, and real debugging writeups.",
      viewAllPosts: "All Articles",
      allProjectsTitle: "Open-Source Matrix",
      allProjectsSubtitle: "Small, practical tools and experiments built from day-to-day curiosity.",
      blogTitle: "Engineering Blog",
      blogSubtitle: "Architecture breakdowns, security boundaries, and real-world debugging notes.",
      aboutTitle: "About",
      aboutSubtitle: "Tinkering philosophy, open-source principles, and public links."
    },
    filters: {
      all: "All",
      ai: "AI Infrastructure",
      mobile: "Android Security",
      network: "Network"
    },
    cmdk: {
      placeholder: "Search projects, notes, effects, or theme...",
      empty: "No matching projects or articles",
      esc: "ESC",
      groupProjects: "Open-Source Projects",
      groupPosts: "Engineering Notes",
      groupActions: "Quick Actions",
      actionTheme: "Cycle Theme (Dark / Light / System)",
      actionLang: "Switch to 中文 (Chinese)",
      actionFxRandom: "Randomize Global Background FX",
      actionFxOff: "Turn Off Motion FX (Low Power)",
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
