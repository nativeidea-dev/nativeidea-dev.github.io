---
title: "核心包结构（internal/*）"
description: "NativeIDEA 主仓库各核心 Go 包的职责划分一览。"
eyebrow: "架构"
section: contribute
---

| 目录 / 包 | 核心职责 |
| --- | --- |
| `app.go` | 桌面可执行程序入口 |
| `internal/workbench` | 窗口与停靠区组合、项目/编辑器状态、命令分发、原生功能视图与交互测试 |
| `internal/docking` | 六大工具窗区域、停靠位置、顺序、可见性与布局快照保存 |
| `internal/workspace` | 本地项目服务、Git/GitHub、HTTP/GraphQL、SSH/容器/WSL 远程客户端与 `os.Root` 安全存储 |
| `internal/filetypes` | 100 种文件类型目录、文件名/Hashbang 规则、单文件覆写与忽略路径匹配 |
| `internal/syntax` | 64 套内置 Tree-sitter 语法、语法拼写区域与 20 套局部安全重命名查询集 |
| `internal/spelling` | 英文/编程词库、Hunspell 支持与原子化自定义词典写入 |
| `internal/lsp`、`internal/dap` | 73 款托管 LSP 规范与 12 款 DAP 调试适配器（含 `internal/gols`、`internal/godebug`） |
| `internal/plugins` | `nativeext` v1 插件宿主、Ed25519 信任分级、暂存、生命周期与插件市场客户端 |
| `internal/markdown`、`internal/merge`、`internal/viewer` | 原生 `nsgo-rich` Markdown 预览、三方合并引擎、图像/SVG/Hex 查看器 |
| `internal/toolchain`、`internal/updates` | 工具链检测安装与支持镜像加速的签名自动更新 |
| `cmd/nativeidea-server` | 内置远程 SSH / 容器 / WSL 开发服务端 |
