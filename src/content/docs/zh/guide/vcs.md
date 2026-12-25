---
title: "Git 与版本控制"
description: "Commit 与跨 Merge Commit 净变更 Push 审查、三方合并编辑器、Git Log、编辑器 Gutter 行内 Diff、Blame、Stash/Shelf 与 Worktree。"
eyebrow: "工具"
section: guides
---

## Commit、Push 与真实提交前检查

- **Commit 工具窗口**：支持 Changelist 分组、按文件或 Hunk 暂存、Amend 与提交历史，以及真实 **提交前检查**（Reformat、Optimize Imports、Cleanup、Ruff fix-only、Staging Area 全量提交、TODO 检查与 Run Tests 闭环）。
- **Push Commits 净变更（`v0.1.5`）**：基于 `<remoteTarget>..HEAD` 与 `--cc` 组合差异精准展示跨 Merge Commit 的待推净变更，并缓存文件列表消除切换提交时的闪屏。
- **VCS 操作弹窗（`Ctrl+V` / `` Alt+` ``）**：带数字快捷键的一站式 Git 快捷操作菜单。

## 编辑器 Gutter 差异、Blame 与三方合并

- **Gutter 变更色条与行内 Diff**：实时显示新增/修改色条与删除行三角标记（与 Overview Ruler 同步），支持行内 Diff 浮层与上一/下一处变更导航。
- **Blame 追溯**：支持按版本切换 Blame 与在 Diff 视图中查看 Blame。
- **三方合并冲突编辑器**：提供整文件保留或三栏合并视图，支持逐块采纳、撤销/重做与四版本比对。

## Git Log、分支、Stash/Shelf 与 Worktrees

- **Git Log**：可筛选提交图谱、分支/提交右键菜单、目录分组变更树、Interactive Rebase 预览与受保护分支 Drop 防护。
- **Smart Checkout 与 Worktree**：切换分支冲突时自动暂存并恢复本地更改；内置停靠式 **Stash / Shelf** 与 **Worktrees** 并行检出管理。
