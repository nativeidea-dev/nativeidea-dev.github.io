---
title: "从其他 IDE 迁移"
description: "将 IntelliJ IDEA 键位 XML、.icls 编辑器配色、.idea JDK/Maven 配置与 VS Code/Eclipse 习惯无缝带入 NativeIDEA。"
eyebrow: "开始"
section: guides
---

## 开箱即用的键位方案

NativeIDEA 默认使用 **IntelliJ IDEA** 键位映射，并在 **设置 › 键位映射（Keymap）** 内置 **VS Code** 与 **Eclipse** 方案。

### 导入自定义 IntelliJ Keymap XML

进入 **设置 › 键位映射 › 导入…**，选择导出的 IntelliJ IDEA `.xml` 键位文件（最大 8 MiB）。NativeIDEA 会自动映射已知操作 ID，并支持随时导出当前已解析的完整键位配置。

## 导入编辑器配色方案（`.icls` / `.xml`）

进入 **设置 › 编辑器 › 配色方案 › 导入方案…** 可直接导入 IntelliJ `.icls` 或 `.xml` 配色方案。导入后完整保留前景色、背景色、字形样式、错误条颜色与语言级覆写，并提供实时预览与一键恢复默认值。

## 只读兼容 Java / Maven `.idea/misc.xml`

打开已有 IntelliJ IDEA 配置的 Java / Maven / Spring Boot 项目时，NativeIDEA 会以**只读方式**参考 `.idea/misc.xml` 中的 JDK 版本与默认 Maven Profile，不会污染或改写你原有的 `.idea/` 目录。

## 迁移用户推荐官方插件

- **Database（`nativeidea.database`）**：在 **设置 › 插件** 中一键安装，提供 PostgreSQL / MySQL / SQLite / Redis 完整数据库工作台。
- **MybatisX（`nativeidea.mybatisx`）**：提供熟悉的 Mapper ↔ XML 双向小鸟跳转、SmartJPA 与 SQL 日志还原。
- **NativeVim（`nativeidea.vim`）**：提供 IdeaVim 风格的模式编辑体验。
