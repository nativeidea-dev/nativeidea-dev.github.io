---
title: "临时文件与 TODO"
description: "在 Git 工作树之外创建持久化的 Scratch 草稿与 HTTP 请求，并扫描全项目 TODO 注释。"
eyebrow: "编辑"
section: guides
---

## 临时文件（Scratch Files）

在 NativeIDEA 应用数据目录中创建临时笔记、JSON/SQL 片段或试验代码，绝不污染项目 Git 工作树：

- 通过 **文件 › 新建 › Scratch File** 或 **查找操作** 创建。
- 语言选择器自动记住最近常用语言，提供完整语法高亮与格式化。
- 所有临时文件归类展示在项目树 **Scratches** 节点下，重启后自动恢复打开标签页与光标位置。
- 可通过 **工具 › 新建 HTTP 请求** 快速创建临时 `.http` 文件。

## TODO 扫描

**TODO 工具窗口** 自动扫描工作区中的 `TODO` / `FIXME` 标记（严格遵循 `.gitignore` 与排除路径规则），并支持在 Commit 提交前执行新增 TODO 检查。
