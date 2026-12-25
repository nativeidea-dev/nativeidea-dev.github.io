---
title: "搜索与导航"
description: "随处搜索（含 v0.1.5 端点标签）、查找操作、类/文件/符号/行跳转、全项目检索与查找用法。"
eyebrow: "编辑"
section: guides
---

## 随处搜索（`⇧⇧`）

在工作台任意位置双按 **Shift**，即可跨维度高速检索：

- **全部（All）**：综合排序展示匹配结果。
- **类（Classes）**、**文件（Files）**、**符号（Symbols）** 与 **操作（Actions）**。
- **端点（Endpoints，`v0.1.5` 新增）**：直接按 URL 路径检索 HTTP、WebSocket、GraphQL、gRPC 与 OpenAPI 接口（支持 **Go to URL Mapping**）。

## 查找操作（`⌘⇧A` / `Ctrl+Shift+A`）

同时支持中文名称、英文名称与内部 Action ID 搜索所有工作台命令与插件动作，展示当前绑定快捷键、记住最近 12 条常用命令，并为当前不可用操作说明前置条件。

## 代码与文本导航

- **跳转到声明 / 实现 / 查找用法（Find Usages）**：基于活跃 LSP 跨文件与跨模块精准跳转。
- **跳转到行:列（`⌘L` / `Ctrl+G`）**：支持输入 `行号` 或 `行号:列号`（1-based UTF-16 坐标）。
- **在文件中查找（`⌘⇧F` / `Ctrl+Shift+F`）**：全项目文本与正则搜索，自动遵循 `.gitignore`、排除目录与自定义作用域。
