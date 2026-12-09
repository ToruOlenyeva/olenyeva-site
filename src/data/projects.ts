export type ProjectCategory = "ai" | "mobile" | "network";
export type ProjectIcon = "server" | "zap" | "smartphone" | "sliders" | "shield" | "network";

export interface ProjectItem {
  id: string;
  name: string;
  repo: string;
  logo: string;
  category: ProjectCategory;
  icon: ProjectIcon;
  featured: boolean;
  span?: "wide" | "medium" | "standard";
  stars?: number;
  metrics?: {
    zh: string[];
    en: string[];
  };
  tags: string[];
  summary: {
    zh: string;
    en: string;
  };
  quickCmd: string;
  flow?: {
    zh: string[];
    en: string[];
  };
}

export const projects: ProjectItem[] = [
  {
    id: "antigravity-relay-server",
    name: "Antigravity Relay Server",
    repo: "https://github.com/ToruOlenyeva/antigravity-relay-server",
    logo: "/logos/antigravity-relay-server.svg",
    category: "ai",
    icon: "server",
    featured: true,
    span: "wide",
    metrics: {
      zh: ["0 外部 npm 依赖", "~22 MiB Alpine 容器", "ELF64 只读凭证解析", "AES-256-GCM 密库"],
      en: ["0 npm Dependencies", "~22 MiB Alpine Image", "ELF64 RO Extraction", "AES-256-GCM Vault"]
    },
    tags: ["Node.js 22", "Docker", "ACP", "Zero Deps"],
    summary: {
      zh: "专为 Google Antigravity CLI (agy acp) 打造的零依赖独立 Docker 多账号池、配额监控与 CloudCode 算力路由网关，彻底解耦上游宿主框架。",
      en: "Zero-dependency standalone Docker multi-account pool, quota monitor & CloudCode router for Google Antigravity CLI (agy acp), decoupled from any ACP host."
    },
    quickCmd: "docker compose up -d && agy acp --cloud_code_endpoint http://127.0.0.1:8091",
    flow: {
      zh: ["agy acp 客户端", "本地端口 8091", "配额选路与签名剥离", "上游 CloudCode"],
      en: ["agy acp Client", "Local Relay :8091", "Quota Router & Scrubbing", "Upstream CloudCode"]
    }
  },
  {
    id: "antigravity-relay",
    name: "Antigravity Relay",
    repo: "https://github.com/ToruOlenyeva/antigravity-relay",
    logo: "/logos/antigravity-relay.svg",
    category: "ai",
    icon: "zap",
    featured: true,
    span: "medium",
    stars: 3,
    metrics: {
      zh: ["免重载热切账号", "429 自动退避重试", "3 卡片行内额度"],
      en: ["Zero-Reload Switch", "429 Auto-Retry", "3-Card Inline Quota"]
    },
    tags: ["Antigravity 2.0", "Plugin", "Quota Routing"],
    summary: {
      zh: "Google Antigravity 2.0 多账号配额监控、3 卡片行内额度、SetCloudCodeURL 漂移自愈、429/网络自动重试与免重载算力路由中心。",
      en: "Zero-reload multi-account quota monitor, 3-card inline telemetry, SetCloudCodeURL drift self-healing, and automatic 429 retry router for Antigravity 2.0."
    },
    quickCmd: "git clone https://github.com/ToruOlenyeva/antigravity-relay.git",
    flow: {
      zh: ["IDE 侧边栏", "SetCloudCodeURL 自愈", "智能选路账号池", "无感重试续传"],
      en: ["IDE Sidecar", "Drift Self-Heal", "Smart Account Pool", "Seamless Retry"]
    }
  },
  {
    id: "android-credential-switcher",
    name: "Android Credential Switcher",
    repo: "https://github.com/ToruOlenyeva/android-credential-switcher",
    logo: "/logos/android-credential-switcher.svg",
    category: "mobile",
    icon: "smartphone",
    featured: true,
    span: "standard",
    stars: 1,
    metrics: {
      zh: ["免 Root / 免 Shizuku", "0 网络权限"],
      en: ["No Root / Shizuku", "0 Network Permissions"]
    },
    tags: ["Android 14-17", "HyperOS", "Passkey", "Java"],
    summary: {
      zh: "免 Root、免 Shizuku、零网络权限的 Android 14–17 与 HyperOS 通行密钥（Passkey）「首选 + 其他服务」永久离线切换面板。",
      en: "Rootless, Shizuku-free, zero-network Passkey & Credential Service manager for Android 14-17 and Xiaomi HyperOS."
    },
    quickCmd: "adb shell pm grant com.olenyeva.credswitcher android.permission.WRITE_SECURE_SETTINGS",
    flow: {
      zh: ["一次性 ADB 授权", "Settings.Secure 读写", "首选 + 备选同步校验", "永久离线生效"],
      en: ["One-Time ADB Grant", "Settings.Secure I/O", "Primary + Extra Sync", "Offline Forever"]
    }
  },
  {
    id: "antigravity-plugin-switcher",
    name: "Antigravity Plugin Switcher",
    repo: "https://github.com/ToruOlenyeva/antigravity-plugin-switcher",
    logo: "/logos/antigravity-plugin-switcher.svg",
    category: "ai",
    icon: "sliders",
    featured: true,
    span: "standard",
    tags: ["Antigravity 2.0", "Sidecar", "Workspace Isolation"],
    summary: {
      zh: "Google Antigravity 2.0 项目级插件独立隔离与实时热切换 Sidecar 控制台，消除闲置插件带来的上下文 Token 冗余消耗。",
      en: "Per-workspace plugin preset isolation & live toggle Sidecar console for Google Antigravity 2.0 to eliminate idle context bloat."
    },
    quickCmd: "git clone https://github.com/ToruOlenyeva/antigravity-plugin-switcher.git"
  },
  {
    id: "antigravity-plan-guard",
    name: "Antigravity Plan Guard",
    repo: "https://github.com/ToruOlenyeva/antigravity-plan-guard",
    logo: "/logos/antigravity-plan-guard.svg",
    category: "ai",
    icon: "shield",
    featured: true,
    span: "standard",
    tags: ["Antigravity 2.0", "Hooks", "Zero Trust"],
    summary: {
      zh: "Google Antigravity 2.0 方案先行零信任门禁钩子：只读调研全盘放行，写盘与跨区副作用须先解释方案并由用户授权。",
      en: "Plan-first zero-trust gatekeeper hook plugin allowing free read-only research while gating all disk and external writes behind explicit approval."
    },
    quickCmd: "git clone https://github.com/ToruOlenyeva/antigravity-plan-guard.git"
  },
  {
    id: "mihomo-rules",
    name: "Mihomo Rules",
    repo: "https://github.com/ToruOlenyeva/mihomo-rules",
    logo: "/logos/mihomo-rules.svg",
    category: "network",
    icon: "network",
    featured: true,
    span: "wide",
    metrics: {
      zh: [".yaml + .ini 双格式输出", "可视化分流编排", "远程订阅热托管"],
      en: ["Dual .yaml & .ini Export", "Visual Rule Composer", "Remote Profile Hosting"]
    },
    tags: ["Mihomo", "Clash", "Subconverter", "JavaScript"],
    summary: {
      zh: "可视化 Mihomo / Clash (.yaml) 与 Subconverter (.ini) 双格式分流规则构建器及远程订阅托管服务，统一多端策略组与分流边界。",
      en: "Visual Mihomo / Clash (.yaml) and Subconverter (.ini) dual-format routing rule builder with built-in remote subscription profile hosting."
    },
    quickCmd: "git clone https://github.com/ToruOlenyeva/mihomo-rules.git"
  }
];
