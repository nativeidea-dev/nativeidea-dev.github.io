---
title: "Vim 模式（NativeVim）"
description: "安装与配置 NativeVim —— 官方 Ed25519 签名的 IdeaVim 风格模式编辑原生插件。"
eyebrow: "编辑"
section: guides
---

## 安装 NativeVim

NativeIDEA 将 Vim 模式编辑作为官方第一方编译型原生插件 **`NativeVim`（`nativeidea.vim`）** 独立维护，基于 `nativeext` v1 C-ABI 进程内运行：

1. 打开 **设置 › 插件 › 插件市场**。
2. 搜索带 **官方认证** 标记的 **NativeVim** 并点击 **安装**。
3. NativeIDEA 自动完成 Ed25519 签名校验并热激活所有已打开编辑器标签页。

## 状态栏与配置

- 底部状态栏实时显示当前模式（`NORMAL`、`INSERT`、`VISUAL`）。
- 在 **设置 › 插件 › NativeVim** 中配置偏好，或通过 **查找操作（`⌘⇧A`）** 一键启停 Vim 模式。
- 可在 [插件市场](/zh/plugins/?plugin=nativeidea.vim) 查看离线包与 SHA-256 校验值。
