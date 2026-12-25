---
title: "语言支持总览"
description: "NativeIDEA 内置 100 种文件类型、64 套 Tree-sitter 语法、73 款托管 LSP 语言服务器与 12 款 DAP 调试器。"
eyebrow: "总览"
section: languages
---

NativeIDEA 通过 **64 套内置 Tree-sitter 语法**为 **100 种文件类型**提供零延迟语法高亮、折叠与语法感知编辑，并集成 **73 款托管 LSP 语言服务器**与 **12 款 DAP 调试适配器**。

## 核心语言支持矩阵

| 语言 | Tree-sitter 语法 | 托管 LSP 语言服务器 | DAP 调试器 |
| --- | --- | --- | --- |
| **Go** | 内置 + Go AST | `gopls` | Delve（`dlv`） |
| **Java / Kotlin / Groovy** | 内置 | `jdtls`、`java-analyzer`、`kotlin-language-server`、`groovy-language-server` | `java-debug`（JDWP） |
| **Python** | 内置 | `basedpyright`、`pyright`、`pylsp`、`ruff` | `debugpy` |
| **JS / TS / Web** | 内置（JS/TS/TSX/HTML/CSS/Vue/Svelte/Astro） | `vtsls`、`tsserver`、`deno`、`biome`、`eslint`、`tailwindcss`、`vue-ls`、`svelteserver`、`astro-ls` | `js-debug` |
| **Rust** | 内置 | `rust-analyzer` | CodeLLDB / `lldb-dap` |
| **C / C++ / Objective-C** | 内置 | `clangd` | CodeLLDB / `lldb-dap` |
| **C# / F# / .NET** | 内置 | `roslyn`、`omnisharp`、`fsautocomplete` | `netcoredbg` |
| **PHP** | 内置 | `intelephense`、`phpactor`、`phpantom` | PHP Debug（Xdebug） |
| **Ruby** | 内置 | `ruby-lsp`、`solargraph` | `rdbg` |
| **Swift** | 内置 | `sourcekit-lsp` | `lldb-dap` |
| **Dart / Flutter** | 内置 | `dart-language-server` | Dart Debug Adapter |
| **Zig** | 内置 | `zls` | CodeLLDB / `lldb-dap` |
| **SQL** | 内置 | `sqls` + 官方 `Database` 插件 Schema 智能补全 | — |

## 一键托管安装

打开任意源码文件后点击底部状态栏 **LSP 状态图标**，即可一键安装、切换或重启语言服务器。NativeIDEA `v0.1.5` 已对全目录下载解析、脚本转义与非回环 HTTPS 重定向完成安全加固。
