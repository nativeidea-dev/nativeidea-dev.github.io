---
title: "Language Support Matrix"
description: "100 built-in file types, 64 bundled Tree-sitter grammars, 73 managed LSP servers, and 12 DAP debuggers in NativeIDEA."
eyebrow: "Overview"
section: languages
---

NativeIDEA delivers instant syntax highlighting and structural editing out of the box via **64 explicitly bundled Tree-sitter grammars** across **100 recognized file types**, paired with **73 managed LSP servers** and **12 DAP debuggers**.

## Support Matrix (Core Languages)

| Language | Tree-sitter | Managed LSP Server(s) | DAP Debugger |
| --- | --- | --- | --- |
| **Go** | Built-in + Go AST | `gopls` | Delve (`dlv`) |
| **Java / Kotlin / Groovy** | Built-in | `jdtls`, `java-analyzer`, `kotlin-language-server`, `groovy-language-server` | `java-debug` (JDWP) |
| **Python** | Built-in | `basedpyright`, `pyright`, `pylsp`, `ruff` | `debugpy` |
| **JavaScript / TypeScript / Web** | Built-in (JS/TS/TSX/HTML/CSS/Vue/Svelte/Astro) | `vtsls`, `tsserver`, `deno`, `biome`, `eslint`, `tailwindcss`, `vue-ls`, `svelteserver`, `astro-ls` | `js-debug` |
| **Rust** | Built-in | `rust-analyzer` | CodeLLDB / `lldb-dap` |
| **C / C++ / Objective-C** | Built-in | `clangd` | CodeLLDB / `lldb-dap` |
| **C# / F# / .NET** | Built-in | `roslyn`, `omnisharp`, `fsautocomplete` | `netcoredbg` |
| **PHP** | Built-in | `intelephense`, `phpactor`, `phpantom` | PHP Debug (Xdebug) |
| **Ruby** | Built-in | `ruby-lsp`, `solargraph` | `rdbg` |
| **Swift** | Built-in | `sourcekit-lsp` | `lldb-dap` |
| **Dart / Flutter** | Built-in | `dart-language-server` | Dart Debug Adapter |
| **Zig** | Built-in | `zls` | CodeLLDB / `lldb-dap` |
| **SQL** | Built-in | `sqls` + Official `Database` plugin schema intelligence | — |

## One-Click Managed Installation

Open any file and click the **LSP Status** indicator in the status bar to install, update, or switch language servers. NativeIDEA `v0.1.5` includes hardened HTTPS redirect verification and Windows `.cmd`/`.bat` executable lookup across the entire catalog.
