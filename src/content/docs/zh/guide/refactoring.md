---
title: "重构"
description: "支持版本校验的跨文件语义重命名、受限模式下可用的 Tree-sitter 局部安全重命名、代码格式化与导入优化。"
eyebrow: "编辑"
section: guides
---

## 跨文件语义重构

在受信任项目中启动语言服务器后，**重命名（`⇧F6` / `Shift+F6`）** 会先预览跨文件变更并在应用前比对文档版本，避免覆盖中途产生的并发修改。

## 局部安全重命名（Tree-sitter）

即使在受限模式或未启动语言服务器时，NativeIDEA 的进程内 Tree-sitter 服务也支持覆盖 **20 套局部查询语言集**（含 Go、TypeScript/TSX、JavaScript、Python、Java、Rust、Clojure 等）的作用域感知局部重命名，包含遮蔽与命名冲突检查，并以单次可撤销事务写入编辑器。

## 格式化与导包优化

**格式化代码** 与 **优化导入** 对接活跃 LSP 与 `gofmt`、`ruff`、`biome`、`eslint` 等工具，也可在 Commit 工具窗口中勾选为提交前自动检查项。
