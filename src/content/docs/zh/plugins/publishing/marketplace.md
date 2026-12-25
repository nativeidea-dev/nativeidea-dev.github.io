---
title: "发布到插件市场"
description: "在 nativeidea-dev/nativeidea-plugins 静态注册表中注册发布者 Ed25519 公钥并上架你的原生插件。"
eyebrow: "打包与发布"
section: plugins
---

## 开放静态注册表（`nativeidea-dev/nativeidea-plugins`）

NativeIDEA 插件市场基于公开可审计的静态 `index.json` 协议，托管于 [`nativeidea-dev/nativeidea-plugins`](https://github.com/nativeidea-dev/nativeidea-plugins)：

1. **注册发布者命名空间**：提交 PR，在 `index.json` 的 `publishers` 字段登记 `<publisher>` 名称与 Ed25519 公钥。
2. **发布 `.niplugin` 产物**：将签名后的各平台 `.niplugin` 文件发布至你仓库的 GitHub Releases。
3. **提交版本清单**：提交 PR，在 `index.json` 的 `plugins` 数组中添加插件描述（含 `description_locales["zh-Hans"]`）及各平台 `url`、`sha256`、`size`。

PR 合并后，IDE 内置插件市场与本官网 [插件市场](/zh/plugins/) 将自动同步上架。
