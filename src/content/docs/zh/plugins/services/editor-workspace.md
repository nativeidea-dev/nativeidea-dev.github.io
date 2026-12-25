---
title: "编辑器、虚拟文档与工作区"
description: "通过 os.OpenRoot(data_dir) 打开插件虚拟文档，挂载编辑器顶栏、Gutter 图标、悬停/格式化提供器与工作区查询。"
eyebrow: "宿主服务（v0.4.0）"
section: plugins
---

## `nativeidea.editor.v1`
- 创建基于 `os.OpenRoot(data_dir)` 隔离的 **虚拟文档**，支持 `ReadOnly` 只读保护（适用于 SQL 控制台与代码生成预览）。
- 挂载 **编辑器顶栏（Editor Top Bar）**、Gutter 跳转图标（如 MybatisX 双向小鸟图标）、Hover 提示与格式化提供器。

## `nativeidea.workspace.v1`
- 读取活跃项目元数据、执行文件与行号跳转、注册语言扩展能力以及向工作台控制台流式写入输出。
