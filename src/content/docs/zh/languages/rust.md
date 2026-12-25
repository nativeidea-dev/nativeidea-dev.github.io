---
title: "Rust"
description: "rust-analyzer 语言服务器、内置 Tree-sitter 语法、Cargo 运行测试与 CodeLLDB 调试。"
eyebrow: "主要语言"
section: languages
---

## 工具链集成

- **LSP**：集成 `rust-analyzer`，提供 Inlay Hints、宏展开诊断与快速修复。
- **DAP**：支持 CodeLLDB / `lldb-dap` 调试可执行程序与 `cargo test` 用例。
- **Tree-sitter**：内置语法实现零延迟高亮、折叠与拼写检查。
