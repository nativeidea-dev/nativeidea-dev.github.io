---
title: "Go"
description: "gopls、Delve 调试器、Go AST 拼写与重命名、多模块工作区、Build Tags 与远程 Go 调试。"
eyebrow: "主要语言"
section: languages
---

## 语言服务器与调试器

- **LSP**：`gopls`（语义补全、Code Vision、Inlay Hints、快速文档与跨文件重命名）。
- **DAP**：Delve（`dlv`），支持本地包、单元测试以及 SSH/容器/WSL 远程回环调试。

## Go 工作区特性

- 在 **设置 › 语言与框架 › Go** 中配置 `go.mod`、`go.work` 多模块工作区、Go SDK 与 Build Tags。
- `v0.1.5` **Endpoints** 工具窗自动发现 `net/http`、Gin、Echo、Fiber、Chi 等路由端点。
- 基于 Go Scanner 与 AST 的注释/字面量/标识符拼写校验及安全重命名。
