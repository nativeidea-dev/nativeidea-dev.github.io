---
title: "插件概览"
description: "基于 NSGo nativeext v1 C-ABI 与 Ed25519 签名体系，使用纯 Go（或 C/C++/Rust/Zig/Swift）开发 NativeIDEA 编译型原生插件。"
eyebrow: "开始"
section: plugins
---

NativeIDEA 通过 NSGo 版本化 **`nativeext` v1 C-ABI**（`nsgo_nativeext_entry_v1`）在进程内加载编译型原生扩展，既保持宿主严格 `CGO_ENABLED=0`，又使插件贡献的所有界面直接使用 Islands 深/浅色原生组件渲染。

## 核心优势

- **原生速度与原生界面**：告别 WebView 嵌入与跨进程序列化开销，直接使用 NSGo 组件构建虚拟化 `DataTable`、交互树、工具栏与自定义 Editor Tab。
- **Go 优先，多语言兼容**：推荐使用 Go（`-buildmode=c-shared`）配合 [`nativeidea-plugin-sdk v0.4.0`](https://github.com/nativeidea-dev/nativeidea-plugin-sdk)，同时支持任何可导出 `nsgo_nativeext.h` 的语言（C、C++、Rust、Zig、Swift）。
- **零信任安全体系**：双清单 `.niplugin` 格式、Ed25519 签名信任分级（`Official` / `VerifiedCommunity` / `Unverified`）、`0700` 隔离数据目录以及密钥存储与 SSH 隧道显式权限门控。

前往 [插件市场](/zh/plugins/) 体验官方原生插件。
