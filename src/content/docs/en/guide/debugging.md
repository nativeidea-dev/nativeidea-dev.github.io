---
title: "Debugging (DAP)"
description: "12 built-in Debug Adapter Protocol integrations, Method Breakpoints, Field Watchpoints, Variables inspection, and remote Delve tunnels."
eyebrow: "Run & Debug"
section: guides
---

## 12 Integrated DAP Debuggers

NativeIDEA ships native Debug Adapter Protocol (DAP) integration for 12 runtimes with one-click managed installation:

| Language / Runtime | Debug Adapter |
| --- | --- |
| **Go** | Delve (`dlv`) — local & embedded remote loopback |
| **Java** | Java Debug Adapter (`java-debug` / JDWP) with Maven/Gradle pre-build & `vmArgs` |
| **Python** | `debugpy` |
| **JavaScript / TypeScript / Node** | `js-debug` (`pwa-node`) |
| **Rust / C / C++ / Objective-C / Zig** | CodeLLDB / `lldb-dap` |
| **Swift** | `lldb-dap` |
| **.NET (C# / F#)** | `netcoredbg` |
| **PHP** | PHP Debug (`Xdebug`) |
| **Ruby** | `rdbg` |
| **Dart / Flutter** | Dart Debug Adapter |

## Method Breakpoints & Field Watchpoints

- **Line & Conditional Breakpoints**: Toggle in the editor gutter with hit-count and expression conditions.
- **Method Breakpoints (`v0.1.3`)**: Break on function/method entry via DAP function breakpoints with dedicated gutter icons.
- **Field Watchpoints (`v0.1.3`)**: Right-click any struct/object field in the **Variables** view and choose **Watch Field** to break when memory changes via DAP data breakpoints.
- **Grouped Breakpoints Dialog**: Review, mute, filter, and manage all breakpoints across your workspace in one place.
