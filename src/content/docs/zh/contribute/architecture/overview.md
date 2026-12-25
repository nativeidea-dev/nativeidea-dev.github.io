---
title: "架构总览"
description: "解析 NativeIDEA 如何将进程内 Go 后端（CGO_ENABLED=0）、NSGo 原生渲染与 nativeext 插件融为一体。"
eyebrow: "架构"
section: contribute
---

## 单一二进制进程内架构

与 Electron/WebView 或 JVM 架构截然不同，NativeIDEA 编译为**单一纯 Go 原生可执行程序（`CGO_ENABLED=0`）**：

- **界面层（NSGo）**：基于 `NSGo v0.7.0` 响应式绑定与 Islands 语义主题角色，直接调用 macOS、Windows 与 Linux 原生控件绘制界面。
- **进程内后端（`internal/*`）**：项目索引、Git、Tree-sitter 语法与拼写、LSP/DAP 客户端、HTTP/GraphQL 客户端及 Services/Endpoints 全部运行在 Go 协程中，本地项目无需启动任何外部 IDE 服务进程。
- **外部工具与远程开发**：语言服务器（`gopls`、`jdtls` 等）与调试器作为带取消句柄的子进程托管；远程工作区通过 SSH/容器/WSL 运行轻量级 `cmd/nativeidea-server`。
