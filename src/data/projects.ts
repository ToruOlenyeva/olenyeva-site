export interface ProjectItem {
  id: string;
  name: string;
  repo: string;
  category: "ai" | "desktop" | "mobile";
  featured: boolean;
  tags: string[];
  summary: {
    zh: string;
    en: string;
  };
}

export const projects: ProjectItem[] = [
  {
    id: "antigravity-relay-server",
    name: "Antigravity Relay Server",
    repo: "https://github.com/ToruOlenyeva/antigravity-relay-server",
    category: "ai",
    featured: true,
    tags: ["Node.js 22", "Docker", "ACP", "Zero Deps"],
    summary: {
      zh: "面向 Google Antigravity CLI (agy acp) 的零依赖独立 Docker 多账号算力路由与 CloudCode 协议网关，支持 ELF64 只读提取与 AES-256-GCM 密库。",
      en: "Zero-dependency standalone Docker account pool and CloudCode router for Google Antigravity CLI (agy acp), featuring ELF64 extraction and AES-256-GCM vault."
    }
  },
  {
    id: "antigravity-relay",
    name: "Antigravity Relay",
    repo: "https://github.com/ToruOlenyeva/antigravity-relay",
    category: "ai",
    featured: true,
    tags: ["Antigravity 2.0", "Plugin", "Quota Routing"],
    summary: {
      zh: "Google Antigravity 2.0 桌面端原生侧边栏多账号配额监控与免重载算力路由插件，支持思维签名无损剥离与 429 自动退避重试。",
      en: "Native sidebar multi-account quota monitor and zero-reload compute router plugin for Google Antigravity 2.0 with signature scrubbing and 429 auto-retry."
    }
  },
  {
    id: "fox-server",
    name: "Fox Server",
    repo: "https://github.com/ToruOlenyeva/fox-server",
    category: "desktop",
    featured: true,
    tags: ["Tauri v2", "Rust", "React", "SSH/Docker"],
    summary: {
      zh: "基于 Tauri v2 与 Rust 的跨平台 SSH / SFTP / Docker 与家庭集群桌面管理控制台，支持分屏终端、代理编排与远程遥测。",
      en: "Cross-platform SSH, SFTP, Docker, and homelab management desktop suite built on Tauri v2 and Rust with split terminals and live telemetry."
    }
  },
  {
    id: "android-credential-switcher",
    name: "Android Credential Switcher",
    repo: "https://github.com/ToruOlenyeva/android-credential-switcher",
    category: "mobile",
    featured: true,
    tags: ["Android 14-17", "Zero Root", "Passkey"],
    summary: {
      zh: "免 Root、免 Shizuku、零网络权限的 Android 14–17 / HyperOS 凭据提供程序与 Passkey 通行密钥一键切换面板。",
      en: "Rootless, Shizuku-free, zero-network Android 14-17 / HyperOS credential provider and Passkey switcher dashboard."
    }
  },
  {
    id: "antigravity-plan-guard",
    name: "Antigravity Plan Guard",
    repo: "https://github.com/ToruOlenyeva/antigravity-plan-guard",
    category: "ai",
    featured: true,
    tags: ["Antigravity 2.0", "Hooks", "Zero Trust"],
    summary: {
      zh: "Google Antigravity 2.0 方案先行零信任门禁钩子：强制只读调研免拦截，写盘与跨区操作先解释并弹窗授权。",
      en: "Zero-trust pre-execution gatekeeper hooks for Google Antigravity 2.0 allowing free read-only research while gating writes behind explicit user approval."
    }
  },
  {
    id: "antigravity-plugin-switcher",
    name: "Antigravity Plugin Switcher",
    repo: "https://github.com/ToruOlenyeva/antigravity-plugin-switcher",
    category: "ai",
    featured: true,
    tags: ["Antigravity 2.0", "Sidecar", "Workspace Isolation"],
    summary: {
      zh: "按工作区动态切换启用 Antigravity 插件预设的双端口可视化控制台，消除无关插件带来的上下文冗余消耗。",
      en: "Per-workspace plugin preset manager and dual-port Sidecar console for Google Antigravity 2.0 to eliminate idle prompt bloat."
    }
  }
];
