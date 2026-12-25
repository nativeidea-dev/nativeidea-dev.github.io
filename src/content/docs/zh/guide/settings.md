---
title: "设置与项目信任"
description: "浏览 NativeIDEA 树形设置中心、管理受限模式与项目信任列表，并配置全局 HTTP 代理与下载镜像。"
eyebrow: "定制"
section: guides
---

## 树形设置中心架构

通过 `⌘,`（macOS）或 `Ctrl+Alt+S`（Windows / Linux）打开 **设置（Settings）**，所有页面均遵循统一的草稿应用/取消生命周期：

- **外观与行为**：Islands 主题、系统设置（更新、HTTP 代理、项目信任）、作用域（Scopes）与文件着色（File Colors）。
- **键位映射（Keymap）**：内置 IDEA / VS Code / Eclipse 方案及 IntelliJ XML 导入导出。
- **编辑器（Editor）**：字体、配色方案（`.icls` 导入）、文件类型、文件编码、代码风格、代码检查与自然语言拼写。
- **语言与框架**：Go、Java/Maven/Gradle、Python、JS/TS、Rust 及托管 LSP/DAP 工具链。
- **工具（Tools）**：终端、SSH 配置、下载镜像与外部 Diff 工具。
- **插件（Plugins）**：插件市场、已安装管理、Ed25519 信任分级与本地插件链接。

## 下载镜像与 HTTP 代理

统一配置 **HTTP 代理**（密码存于系统钥匙串）与 **工具 › 下载镜像** 后，应用自动更新、托管 LSP/DAP 下载以及插件市场 `.niplugin` 下载均自动生效。
