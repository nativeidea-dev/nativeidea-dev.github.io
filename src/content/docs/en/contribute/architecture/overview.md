---
title: "Architecture Overview"
description: "How NativeIDEA combines an in-process Go backend (CGO_ENABLED=0) with NSGo native OS rendering and optional nativeext plugins."
eyebrow: "Architecture"
section: contribute
---

## Single-Binary In-Process Design

Unlike Electron/WebView or JVM-based IDEs, NativeIDEA compiles into a **single native Go executable (`CGO_ENABLED=0`)**:

- **UI Layer (NSGo)**: Renders native macOS, Windows, and Linux views directly using Islands semantic theme roles and reactive state bindings (`NSGo v0.7.0`).
- **In-Process Backend (`internal/*`)**: Project indexing, Git, Tree-sitter syntax/spelling, LSP/DAP clients, HTTP/GraphQL clients, and Services/Endpoints run directly in Go goroutines — zero localhost IDE server required for local projects.
- **External Tools & Remote**: Language servers (`gopls`, `jdtls`, etc.) and DAP debuggers run as project-owned child processes with explicit cancellation; remote workspaces run `cmd/nativeidea-server` over SSH, Containers, or WSL.
