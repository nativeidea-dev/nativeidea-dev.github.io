export type Locale = "en" | "zh";
export type SectionKey = "guides" | "languages" | "plugins" | "contribute" | "changelog";

export interface NavTab {
  key: SectionKey;
  labelEn: string;
  labelZh: string;
  hrefEn: string;
  hrefZh: string;
}

export interface SidebarItem {
  slug: string; // without leading locale prefix, e.g. "/introduction/"
  titleEn: string;
  titleZh: string;
  external?: boolean;
}

export interface SidebarGroup {
  groupEn: string;
  groupZh: string;
  items: SidebarItem[];
}

export const HEADER_TABS: NavTab[] = [
  { key: "guides", labelEn: "Guides", labelZh: "指南", hrefEn: "/introduction/", hrefZh: "/zh/introduction/" },
  { key: "languages", labelEn: "Languages", labelZh: "语言", hrefEn: "/languages/", hrefZh: "/zh/languages/" },
  { key: "plugins", labelEn: "Plugins", labelZh: "插件", hrefEn: "/plugins/overview/", hrefZh: "/zh/plugins/overview/" },
  { key: "contribute", labelEn: "Contributing", labelZh: "参与开发", hrefEn: "/contribute/setup/", hrefZh: "/zh/contribute/setup/" },
  { key: "changelog", labelEn: "Changelog", labelZh: "更新日志", hrefEn: "/changelog/", hrefZh: "/zh/changelog/" },
];

export const SIDEBARS: Record<SectionKey, SidebarGroup[]> = {
  guides: [
    {
      groupEn: "Get Started",
      groupZh: "开始",
      items: [
        { slug: "/", titleEn: "Home", titleZh: "首页" },
        { slug: "/introduction/", titleEn: "Introduction", titleZh: "介绍" },
        { slug: "/guide/install/", titleEn: "Install & Download", titleZh: "安装与下载" },
        { slug: "/guide/quickstart/", titleEn: "Quickstart", titleZh: "快速上手" },
        { slug: "/guide/migrate/", titleEn: "Migrate from Another IDE", titleZh: "从其他 IDE 迁移" },
        { slug: "/roadmap/", titleEn: "Roadmap & Scope", titleZh: "路线图与功能边界" },
      ],
    },
    {
      groupEn: "Editing",
      groupZh: "编辑",
      items: [
        { slug: "/guide/editor/", titleEn: "Editor & Native Viewers", titleZh: "编辑器与原生预览" },
        { slug: "/guide/code-intelligence/", titleEn: "Code Intelligence & LSP", titleZh: "代码智能与 LSP" },
        { slug: "/guide/refactoring/", titleEn: "Refactoring", titleZh: "重构" },
        { slug: "/guide/inspections/", titleEn: "Inspections & Spelling", titleZh: "代码检查与拼写" },
        { slug: "/guide/search/", titleEn: "Search & Navigation", titleZh: "搜索与导航" },
        { slug: "/guide/vim/", titleEn: "Vim Mode (NativeVim)", titleZh: "Vim 模式（NativeVim）" },
        { slug: "/guide/scratch-todo/", titleEn: "Scratch Files & TODO", titleZh: "临时文件与 TODO" },
      ],
    },
    {
      groupEn: "Run & Debug",
      groupZh: "运行与调试",
      items: [
        { slug: "/guide/run/", titleEn: "Run Configurations", titleZh: "运行配置" },
        { slug: "/guide/build-tools/", titleEn: "Build Tools & Dependencies", titleZh: "构建工具与依赖分析" },
        { slug: "/guide/testing/", titleEn: "Testing", titleZh: "测试运行器" },
        { slug: "/guide/debugging/", titleEn: "Debugging (DAP)", titleZh: "调试器（DAP）" },
      ],
    },
    {
      groupEn: "Tools",
      groupZh: "工具",
      items: [
        { slug: "/guide/services/", titleEn: "Services & Docker", titleZh: "Services 与 Docker" },
        { slug: "/guide/endpoints/", titleEn: "Endpoints Explorer", titleZh: "Endpoints 端点工具窗" },
        { slug: "/guide/vcs/", titleEn: "Git & Version Control", titleZh: "Git 与版本控制" },
        { slug: "/guide/github/", titleEn: "GitHub PR & Actions", titleZh: "GitHub 工作流" },
        { slug: "/guide/terminal/", titleEn: "Integrated Terminal", titleZh: "集成终端" },
        { slug: "/guide/database/", titleEn: "Database (Official Plugin)", titleZh: "数据库（官方插件）" },
        { slug: "/guide/http-client/", titleEn: "HTTP & GraphQL Client", titleZh: "HTTP 与 GraphQL 客户端" },
      ],
    },
    {
      groupEn: "Remote Development",
      groupZh: "远程开发",
      items: [
        { slug: "/guide/remote/ssh/", titleEn: "SSH Remote", titleZh: "SSH 远程开发" },
        { slug: "/guide/remote/containers/", titleEn: "Dev Containers", titleZh: "开发容器" },
        { slug: "/guide/remote/wsl/", titleEn: "WSL (Windows)", titleZh: "WSL 远程开发" },
        { slug: "/guide/remote/server/", titleEn: "nativeidea-server", titleZh: "nativeidea-server 架构" },
      ],
    },
    {
      groupEn: "Customize",
      groupZh: "定制",
      items: [
        { slug: "/guide/settings/", titleEn: "Settings & Project Trust", titleZh: "设置与项目信任" },
        { slug: "/guide/keymap/", titleEn: "Keymaps", titleZh: "键位映射" },
        { slug: "/guide/themes/", titleEn: "Islands Themes & File Colors", titleZh: "主题、配色与文件着色" },
        { slug: "/guide/locale/", titleEn: "Display Language & Encodings", titleZh: "界面语言与文件编码" },
        { slug: "/guide/mcp/", titleEn: "IDE MCP Server", titleZh: "IDE MCP 服务" },
      ],
    },
    {
      groupEn: "Reference",
      groupZh: "参考",
      items: [
        { slug: "/reference/shortcuts/", titleEn: "Keyboard Shortcuts", titleZh: "快捷键速查表" },
        { slug: "/reference/benchmarks/", titleEn: "Benchmarks & Comparison", titleZh: "实测性能与对比" },
        { slug: "/reference/data-directories/", titleEn: "Data Directories & Security", titleZh: "数据目录与安全边界" },
        { slug: "/reference/troubleshooting/", titleEn: "Troubleshooting", titleZh: "常见问题与排查" },
      ],
    },
  ],
  languages: [
    {
      groupEn: "Overview",
      groupZh: "总览",
      items: [
        { slug: "/languages/", titleEn: "Language Support Matrix", titleZh: "语言支持总览" },
      ],
    },
    {
      groupEn: "Core Languages",
      groupZh: "主要语言",
      items: [
        { slug: "/languages/go/", titleEn: "Go", titleZh: "Go" },
        { slug: "/languages/java/", titleEn: "Java, Kotlin & Groovy", titleZh: "Java、Kotlin 与 Groovy" },
        { slug: "/languages/python/", titleEn: "Python", titleZh: "Python" },
        { slug: "/languages/javascript/", titleEn: "JavaScript, TypeScript & Web", titleZh: "JavaScript、TypeScript 与 Web" },
        { slug: "/languages/rust/", titleEn: "Rust", titleZh: "Rust" },
        { slug: "/languages/cpp/", titleEn: "C, C++ & Objective-C", titleZh: "C、C++ 与 Objective-C" },
        { slug: "/languages/csharp/", titleEn: "C#, F# & .NET", titleZh: "C#、F# 与 .NET" },
        { slug: "/languages/php/", titleEn: "PHP", titleZh: "PHP" },
        { slug: "/languages/ruby/", titleEn: "Ruby", titleZh: "Ruby" },
        { slug: "/languages/swift/", titleEn: "Swift", titleZh: "Swift" },
        { slug: "/languages/dart/", titleEn: "Dart & Flutter", titleZh: "Dart 与 Flutter" },
        { slug: "/languages/zig/", titleEn: "Zig", titleZh: "Zig" },
        { slug: "/languages/sql/", titleEn: "SQL & Databases", titleZh: "SQL 与数据库" },
      ],
    },
    {
      groupEn: "Markup, DevOps & Extend",
      groupZh: "更多语言与扩展",
      items: [
        { slug: "/languages/more/", titleEn: "DevOps, Markup & 60+ Types", titleZh: "DevOps、文档与更多语言" },
        { slug: "/languages/adding/", titleEn: "Custom File Types & LSP", titleZh: "自定义文件类型与 LSP" },
      ],
    },
  ],
  plugins: [
    {
      groupEn: "Get Started",
      groupZh: "开始",
      items: [
        { slug: "/plugins/overview/", titleEn: "Overview", titleZh: "插件概览" },
        { slug: "/plugins/quickstart/", titleEn: "Quickstart", titleZh: "快速开始" },
        { slug: "/plugins/", titleEn: "Plugin Marketplace ↗", titleZh: "插件市场 ↗" },
      ],
    },
    {
      groupEn: "Concepts",
      groupZh: "核心概念",
      items: [
        { slug: "/plugins/architecture/", titleEn: "Native C-ABI & Trust Tiers", titleZh: "原生 ABI 与信任分级" },
        { slug: "/plugins/manifest/", titleEn: "Dual-Manifest (.niplugin)", titleZh: "双清单与包格式" },
        { slug: "/plugins/permissions/", titleEn: "Permissions, Keychain & SSH", titleZh: "权限、钥匙串与隧道" },
        { slug: "/plugins/lifecycle/", titleEn: "Lazy Activation & Rollback", titleZh: "懒加载、驻留与自动回滚" },
      ],
    },
    {
      groupEn: "Host Services (v0.4.0)",
      groupZh: "宿主服务（v0.4.0）",
      items: [
        { slug: "/plugins/services/actions-ui/", titleEn: "Actions, Rich Views & Dialogs", titleZh: "命令、富 UI 与弹窗" },
        { slug: "/plugins/services/editor-workspace/", titleEn: "Editor, Virtual Docs & Workspace", titleZh: "编辑器、虚拟文档与工作区" },
        { slug: "/plugins/services/secrets-ssh/", titleEn: "Secrets & SSH Tunnels", titleZh: "密钥存储与 SSH 隧道" },
        { slug: "/plugins/services/themes-settings/", titleEn: "Themes, Icons & Settings", titleZh: "主题、图标与设置页" },
      ],
    },
    {
      groupEn: "Publish",
      groupZh: "打包与发布",
      items: [
        { slug: "/plugins/publishing/signing/", titleEn: "Ed25519 Signing & Packaging", titleZh: "打包与 Ed25519 签名" },
        { slug: "/plugins/publishing/marketplace/", titleEn: "Publish to Registry", titleZh: "发布到插件市场" },
      ],
    },
  ],
  contribute: [
    {
      groupEn: "Start",
      groupZh: "开始",
      items: [
        { slug: "/contribute/setup/", titleEn: "Development Setup", titleZh: "开发环境" },
        { slug: "/contribute/workflow/", titleEn: "Contribution Workflow", titleZh: "贡献流程" },
        { slug: "/contribute/security/", titleEn: "Security Policy", titleZh: "安全策略" },
      ],
    },
    {
      groupEn: "Architecture",
      groupZh: "架构",
      items: [
        { slug: "/contribute/architecture/overview/", titleEn: "Architecture Overview", titleZh: "架构总览" },
        { slug: "/contribute/architecture/packages/", titleEn: "Package Map (internal/*)", titleZh: "核心包结构" },
        { slug: "/contribute/architecture/nsgo-ui/", titleEn: "NSGo UI & Engine Threading", titleZh: "NSGo 渲染与线程模型" },
        { slug: "/contribute/architecture/plugin-host/", titleEn: "Plugin Host & C-ABI", titleZh: "插件宿主架构" },
      ],
    },
    {
      groupEn: "Guidelines & Testing",
      groupZh: "规范与测试",
      items: [
        { slug: "/contribute/guidelines/design/", titleEn: "Islands Design Conventions", titleZh: "Islands 设计规范" },
        { slug: "/contribute/guidelines/i18n/", titleEn: "Localization (locales/)", titleZh: "国际化与词条" },
        { slug: "/contribute/testing/", titleEn: "Unit, Race & Native Tests", titleZh: "测试与验证" },
      ],
    },
  ],
  changelog: [
    {
      groupEn: "Releases",
      groupZh: "版本记录",
      items: [
        { slug: "/changelog/", titleEn: "Changelog", titleZh: "更新日志" },
      ],
    },
  ],
};

export function localizePath(slug: string, lang: Locale): string {
  const normalized = slug.startsWith("/") ? slug : `/${slug}`;
  if (lang === "zh") {
    return normalized === "/" ? "/zh/" : `/zh${normalized}`;
  }
  return normalized;
}

export function switchLocalePath(pathname: string, targetLang: Locale): string {
  const clean = pathname.endsWith("/") ? pathname : `${pathname}/`;
  if (targetLang === "zh") {
    if (clean === "/zh/" || clean.startsWith("/zh/")) return clean;
    return clean === "/" ? "/zh/" : `/zh${clean}`;
  }
  if (clean === "/zh/") return "/";
  if (clean.startsWith("/zh/")) return clean.slice(3);
  return clean;
}

export function detectActiveNav(pathname: string): SectionKey | "marketplace" | "home" {
  const stripped = pathname.startsWith("/zh/") ? pathname.slice(3) : pathname === "/zh" ? "/" : pathname;
  const clean = stripped.endsWith("/") ? stripped : `${stripped}/`;
  if (clean === "/") return "home";
  if (clean === "/plugins/") return "marketplace";
  if (clean.startsWith("/plugins/")) return "plugins";
  if (clean.startsWith("/languages/")) return "languages";
  if (clean.startsWith("/contribute/")) return "contribute";
  if (clean.startsWith("/changelog/")) return "changelog";
  return "guides";
}

export function getPrevNext(section: SectionKey, currentSlug: string, lang: Locale) {
  const groups = SIDEBARS[section] ?? [];
  const flat = groups.flatMap((g) => g.items).filter((item) => item.slug !== "/" && item.slug !== "/plugins/");
  const norm = currentSlug.endsWith("/") ? currentSlug : `${currentSlug}/`;
  const idx = flat.findIndex((item) => item.slug === norm);
  if (idx === -1) return { prev: null, next: null };
  const mapItem = (item: SidebarItem | undefined) =>
    item ? { title: lang === "zh" ? item.titleZh : item.titleEn, href: localizePath(item.slug, lang) } : null;
  return {
    prev: mapItem(flat[idx - 1]),
    next: mapItem(flat[idx + 1]),
  };
}
