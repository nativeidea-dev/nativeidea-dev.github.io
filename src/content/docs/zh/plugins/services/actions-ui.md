---
title: "命令、富 UI 与弹窗"
description: "使用 nativeidea.actions.v1、nativeidea.views.v1（虚拟化 DataTable、交互树与自定义 Editor Tab）与 nativeidea.ui.v1 有状态弹窗。"
eyebrow: "宿主服务（v0.4.0）"
section: plugins
---

## `nativeidea.actions.v1`
- 向查找操作、菜单与键位映射注册命令，支持 `Args` 参数透传与 `hasAction` 跨插件探测（例如 MybatisX 探测可选 Database 插件实现双向联动）。

## `nativeidea.views.v1`
- 声明式 NSGo 原生 UI，支持 `LayoutMode: "fill"`、Header Toolbar、清洗 SVG 图标及完整组件库（`tabs`、`split`、`toolbar`、`input`、`select`、`checkbox`、`code`、`spinner`、`progress`）。
- **虚拟化 `DataTable`**：底层接入 NSGo `base/datatable.DataTable`，支持就地 `updateDataTable` 流畅渲染海量结果集。
- **升级版交互树**（支持右键 `MenuItemID` 路由）与 **Handle 绑定自定义 Editor Tab**。

## `nativeidea.ui.v1` 与 `nativeidea.notifications.v1`
- 支持多标签有状态模态弹窗（`KeepOpen`、`StatusBanner`、`updateModalDialog`、`closeModalDialog`）、原生文件打开/保存选择器以及右下角通知气泡。
