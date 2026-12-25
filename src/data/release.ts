export interface ReleaseAsset {
  labelEn: string;
  labelZh: string;
  filename: string;
  sizeMiB: string;
  sizeBytes: number;
}

export interface PlatformDownloads {
  id: string;
  os: "macos" | "windows" | "linux";
  arch: "arm64" | "x64";
  archTag: string;
  titleEn: string;
  titleZh: string;
  descEn: string;
  descZh: string;
  assets: ReleaseAsset[];
}

export const RELEASE = {
  version: "0.1.5",
  tag: "v0.1.5",
  date: "2026-12-25",
  siteUrl: "https://nativeidea-dev.github.io",
  repoUrl: "https://github.com/nativeidea-dev/nativeidea",
  releasesUrl: "https://github.com/nativeidea-dev/nativeidea/releases/tag/v0.1.5",
  allReleasesUrl: "https://github.com/nativeidea-dev/nativeidea/releases",
  downloadBase: "https://github.com/nativeidea-dev/nativeidea/releases/download/v0.1.5",
  checksumsUrl: "https://github.com/nativeidea-dev/nativeidea/releases/download/v0.1.5/checksums.txt",
  homebrewCmd: "brew install --cask nativeidea-dev/tap/nativeidea",
  pluginsIndexUrl: "https://raw.githubusercontent.com/nativeidea-dev/nativeidea-plugins/main/index.json",
  pluginSdkVersion: "v0.4.0",
  benchmarks: {
    hardwareEn: "Apple M3 Pro · 18 GB unified memory · macOS 27.3 (Build 26C62)",
    hardwareZh: "Apple M3 Pro · 18 GB 统一内存 · macOS 27.3（Build 26C62）",
    measuredOn: "v0.1.4",
    welcomeColdStartMs: "383.7",
    welcomeColdStartRange: "366.4–700.3 ms",
    welcomeRssMiB: "190.1",
    welcomeRssRange: "152.9–190.2 MiB",
    welcomeFootprintMB: "76",
    goRepoColdStartMs: "390.9",
    goRepoColdStartRange: "381.0–451.8 ms",
    goRepoRssMiB: "139.5",
    goRepoRssRange: "137.1–149.9 MiB",
    goRepoFootprintMB: "153",
    goRepoFiles: "1,204",
    goRepoLoc: "532,338",
    tabSwitchBeforeMs: "104.82",
    tabSwitchAfterMs: "1.39",
    tabSwitchSpeedup: "75.4×",
    macosArm64DmgMiB: "52.3",
    macosArm64DmgMB: "54.8",
    ideaDmgGiB: "1.56",
    ideaDmgMiB: "1,597.2",
    ideaDmgRatio: "~30.5×",
  },
  counts: {
    fileTypes: 100,
    treeSitterGrammars: 64,
    lspServers: 73,
    dapAdapters: 12,
    desktopTargets: 6,
  },
} as const;

export const PLATFORMS: PlatformDownloads[] = [
  {
    id: "macos-arm64",
    os: "macos",
    arch: "arm64",
    archTag: "macos-arm64",
    titleEn: "macOS (Apple Silicon)",
    titleZh: "macOS（Apple Silicon）",
    descEn: "Native arm64 bundle with ML-DSA-65 + Ed25519 signed auto-updates.",
    descZh: "原生 arm64 应用包，内置 ML-DSA-65 + Ed25519 签名自动更新。",
    assets: [
      { labelEn: ".dmg Installer", labelZh: ".dmg 安装镜像", filename: "nativeidea-0.1.5-macos-arm64.dmg", sizeMiB: "52.3 MiB", sizeBytes: 54837760 },
      { labelEn: ".zip Archive", labelZh: ".zip 压缩包", filename: "NativeIDEA-0.1.5-macos-arm64.zip", sizeMiB: "62.5 MiB", sizeBytes: 65489961 },
    ],
  },
  {
    id: "macos-x64",
    os: "macos",
    arch: "x64",
    archTag: "macos-x64",
    titleEn: "macOS (Intel)",
    titleZh: "macOS（Intel）",
    descEn: "Native x86_64 bundle with signed auto-updates.",
    descZh: "原生 x86_64 应用包，内置签名校验自动更新。",
    assets: [
      { labelEn: ".dmg Installer", labelZh: ".dmg 安装镜像", filename: "nativeidea-0.1.5-macos-x64.dmg", sizeMiB: "56.9 MiB", sizeBytes: 59706880 },
      { labelEn: ".zip Archive", labelZh: ".zip 压缩包", filename: "NativeIDEA-0.1.5-macos-x64.zip", sizeMiB: "66.5 MiB", sizeBytes: 69772095 },
    ],
  },
  {
    id: "windows-x64",
    os: "windows",
    arch: "x64",
    archTag: "windows-x64",
    titleEn: "Windows (x64)",
    titleZh: "Windows（x64）",
    descEn: "Native desktop setup wizard or portable zip package.",
    descZh: "提供标准安装向导与绿色便携版压缩包。",
    assets: [
      { labelEn: "-setup.exe Installer", labelZh: "-setup.exe 安装包", filename: "nativeidea-0.1.5-windows-x64-setup.exe", sizeMiB: "70.2 MiB", sizeBytes: 73651142 },
      { labelEn: ".zip Portable", labelZh: ".zip 便携版", filename: "NativeIDEA-0.1.5-windows-x64.zip", sizeMiB: "64.5 MiB", sizeBytes: 67612264 },
    ],
  },
  {
    id: "windows-arm64",
    os: "windows",
    arch: "arm64",
    archTag: "windows-arm64",
    titleEn: "Windows (ARM64)",
    titleZh: "Windows（ARM64）",
    descEn: "Native ARM64 Windows setup wizard or portable archive.",
    descZh: "原生 ARM64 Windows 安装向导与便携压缩包。",
    assets: [
      { labelEn: "-setup.exe Installer", labelZh: "-setup.exe 安装包", filename: "nativeidea-0.1.5-windows-arm64-setup.exe", sizeMiB: "64.3 MiB", sizeBytes: 67392596 },
      { labelEn: ".zip Portable", labelZh: ".zip 便携版", filename: "NativeIDEA-0.1.5-windows-arm64.zip", sizeMiB: "58.8 MiB", sizeBytes: 61641321 },
    ],
  },
  {
    id: "linux-x64",
    os: "linux",
    arch: "x64",
    archTag: "linux-x64",
    titleEn: "Linux (x64)",
    titleZh: "Linux（x64）",
    descEn: "AppImage, Debian/Ubuntu .deb, Arch .pkg.tar.gz, and tarball.",
    descZh: "提供 AppImage、Debian/Ubuntu .deb、Arch .pkg.tar.gz 与独立归档包。",
    assets: [
      { labelEn: ".AppImage", labelZh: ".AppImage", filename: "nativeidea-0.1.5-linux-x64.AppImage", sizeMiB: "66.0 MiB", sizeBytes: 69249528 },
      { labelEn: ".deb Package", labelZh: ".deb 安装包", filename: "nativeidea-0.1.5-linux-x64.deb", sizeMiB: "64.6 MiB", sizeBytes: 67742566 },
      { labelEn: ".pkg.tar.gz (Arch)", labelZh: ".pkg.tar.gz (Arch)", filename: "nativeidea-0.1.5-linux-x64.pkg.tar.gz", sizeMiB: "64.6 MiB", sizeBytes: 67744021 },
      { labelEn: ".tar.gz Archive", labelZh: ".tar.gz 压缩包", filename: "NativeIDEA-0.1.5-linux-x64.tar.gz", sizeMiB: "64.1 MiB", sizeBytes: 67216374 },
    ],
  },
  {
    id: "linux-arm64",
    os: "linux",
    arch: "arm64",
    archTag: "linux-arm64",
    titleEn: "Linux (ARM64)",
    titleZh: "Linux（ARM64）",
    descEn: "AppImage, Debian/Ubuntu .deb, Arch .pkg.tar.gz, and tarball.",
    descZh: "提供 AppImage、Debian/Ubuntu .deb、Arch .pkg.tar.gz 与独立归档包。",
    assets: [
      { labelEn: ".AppImage", labelZh: ".AppImage", filename: "nativeidea-0.1.5-linux-arm64.AppImage", sizeMiB: "62.3 MiB", sizeBytes: 65317384 },
      { labelEn: ".deb Package", labelZh: ".deb 安装包", filename: "nativeidea-0.1.5-linux-arm64.deb", sizeMiB: "60.9 MiB", sizeBytes: 63837778 },
      { labelEn: ".pkg.tar.gz (Arch)", labelZh: ".pkg.tar.gz (Arch)", filename: "nativeidea-0.1.5-linux-arm64.pkg.tar.gz", sizeMiB: "60.9 MiB", sizeBytes: 63837935 },
      { labelEn: ".tar.gz Archive", labelZh: ".tar.gz 压缩包", filename: "NativeIDEA-0.1.5-linux-arm64.tar.gz", sizeMiB: "60.1 MiB", sizeBytes: 62972151 },
    ],
  },
];

export const ECOSYSTEM_REPOS = [
  {
    slug: "nativeidea-dev/nativeidea",
    url: "https://github.com/nativeidea-dev/nativeidea",
    titleEn: "Desktop IDE Host",
    titleZh: "桌面 IDE 主仓库",
    descEn: "Pure Go + NSGo desktop workbench, multi-language LSP/DAP, Services/Endpoints, Git, SSH server, and signed updater.",
    descZh: "纯 Go + NSGo 桌面工作台、多语言 LSP/DAP、Services/Endpoints、Git、SSH 远程开发与签名自动更新。",
  },
  {
    slug: "nativeidea-dev/nativeidea-plugin-sdk",
    url: "https://github.com/nativeidea-dev/nativeidea-plugin-sdk",
    titleEn: "Native Plugin SDK",
    titleZh: "原生插件 SDK",
    descEn: "Official Go SDK (v0.4.0), versioned host-service protocol, Ed25519 signing CLI, and nsgo_nativeext.h C-ABI contract.",
    descZh: "官方 Go 插件 SDK（v0.4.0）、版本化宿主服务协议、Ed25519 签名 CLI 与 nsgo_nativeext.h C-ABI 契约。",
  },
  {
    slug: "nativeidea-dev/nativeidea-official-plugins",
    url: "https://github.com/nativeidea-dev/nativeidea-official-plugins",
    titleEn: "Official First-Party Plugins",
    titleZh: "官方第一方插件",
    descEn: "Compiled native plugins built on the SDK: Database, MybatisX, and NativeVim across all 6 desktop targets.",
    descZh: "基于 SDK 构建的官方编译型原生插件：Database、MybatisX 与 NativeVim，全 6 端支持。",
  },
  {
    slug: "nativeidea-dev/nativeidea-plugins",
    url: "https://github.com/nativeidea-dev/nativeidea-plugins",
    titleEn: "Plugin Marketplace Registry",
    titleZh: "插件市场注册表",
    descEn: "Static index.json marketplace registry with publisher Ed25519 keys for verifiable plugin installation.",
    descZh: "基于静态 index.json 与发布者 Ed25519 公钥的社区插件市场注册表。",
  },
  {
    slug: "nativeidea-dev/homebrew-tap",
    url: "https://github.com/nativeidea-dev/homebrew-tap",
    titleEn: "Homebrew Cask Tap",
    titleZh: "Homebrew Cask 仓库",
    descEn: "Official macOS Homebrew Cask formulas for one-command installation and upgrades.",
    descZh: "macOS 官方 Homebrew Cask 配方，支持命令行一键安装与升级。",
  },
] as const;
