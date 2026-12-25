---
title: "主题、图标与设置页"
description: "贡献运行期 UI 主题、自定义文件图标覆写以及声明式插件设置页面。"
eyebrow: "宿主服务（v0.4.0）"
section: plugins
---

## `nativeidea.themes.v1`
- 通过 `registerUITheme` 与 `registerFileIconTheme` 注册运行期界面主题与项目树/标签页文件图标覆写（如 MybatisX 专属小鸟文件图标），停用插件时自动平滑回退。

## `nativeidea.settings.v1`
- 通过 `registerPage`、`get` 与 `set` 在 **设置 › 插件** 下挂载声明式表单配置页，并自动完成插件作用域配置持久化。
