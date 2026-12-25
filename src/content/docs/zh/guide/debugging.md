---
title: "调试器（DAP）"
description: "内置 12 款主流语言 DAP 调试适配器、方法断点、字段监视断点、变量树与远程 Delve 调试隧道。"
eyebrow: "运行与调试"
section: guides
---

## 内置 12 款 DAP 调试适配器

NativeIDEA 原生集成 12 款调试适配器协议（DAP）实现，并支持一键托管下载安装：

| 语言 / 运行时 | 调试适配器 |
| --- | --- |
| **Go** | Delve（`dlv`）—— 支持本地与远程内置回环调试 |
| **Java** | Java Debug Adapter（`java-debug` / JDWP），支持 Maven/Gradle 预构建与 `vmArgs` 透传 |
| **Python** | `debugpy` |
| **JavaScript / TypeScript / Node** | `js-debug`（`pwa-node`） |
| **Rust / C / C++ / Objective-C / Zig** | CodeLLDB / `lldb-dap` |
| **Swift** | `lldb-dap` |
| **.NET（C# / F#）** | `netcoredbg` |
| **PHP** | PHP Debug（`Xdebug`） |
| **Ruby** | `rdbg` |
| **Dart / Flutter** | Dart Debug Adapter |

## 方法断点与字段监视断点

- **行断点与条件断点**：点击装订线添加断点，支持条件表达式与命中计数。
- **方法断点（Method Breakpoints）**：通过 DAP 函数断点拦截方法调用，配专用 Gutter 图标。
- **字段监视断点（Field Watchpoints）**：在 **Variables** 变量视图中右键任意字段点击 **Watch Field**，通过 DAP 数据断点监控值变更。
- **分组 Breakpoints 对话框**：集中管理、静默与筛选全项目各类断点。
