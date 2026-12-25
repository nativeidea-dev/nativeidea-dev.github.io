---
title: "Go"
description: "gopls, Delve DAP, Go AST spelling/rename, multi-module workspaces, Go build tags, and remote Go debugging."
eyebrow: "Core Languages"
section: languages
---

## Language Server & Debugger

- **LSP**: `gopls` (completion, Code Vision, inlay hints, Quick Documentation, semantic multi-file rename).
- **DAP**: Delve (`dlv`) for local packages, tests, and remote SSH/Container/WSL loopback sessions.

## Go Workspace Features

- Supports `go.mod`, `go.work` multi-module workspaces, custom Go SDK paths, and build tags in **Settings › Languages & Frameworks › Go**.
- HTTP route discovery in the `v0.1.5` **Endpoints** tool window (`net/http`, Gin, Echo, Fiber, Chi).
- Go scanner + AST spelling checks with semantic rename quick fixes.
