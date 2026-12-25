---
title: "Islands 设计规范"
description: "遵循 DESIGN.md 中的语义主题角色、ExpUI 深/浅色矢量图标、工具栏密度间距与无障碍交互规范。"
eyebrow: "规范与测试"
section: contribute
---

## 视觉与交互约定

- **语义主题角色**：视图样式禁止硬编码单一主题色值，须绑定至 Islands 语义角色以无缝适配深色、浅色、Solarized 与高对比度主题。
- **ExpUI 矢量图标**：在 `internal/icons` 中成对注册深/浅色 SVG 图标（如 `v0.1.5` 新增的 24 枚 Endpoints 图标与全套 Services 图标）。
- **工具栏密度度量**：右侧主工具栏保持 `10pt` 间距（常规 `30pt`/`20pt`、紧凑 `26pt`/`16pt`），设置按钮与右侧边栏居中对齐。
- **无障碍可达性**：所有交互控件均须具备本地化无障碍名称与完整键盘焦点流转。
