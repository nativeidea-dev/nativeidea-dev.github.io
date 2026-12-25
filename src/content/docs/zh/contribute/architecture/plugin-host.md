---
title: "插件宿主架构"
description: "深入 internal/plugins：nativeext v1 注册、Ed25519 校验、只读暂存与版本化宿主服务实现。"
eyebrow: "架构"
section: contribute
---

## 宿主实现（`internal/plugins`）

- **发现与签名校验**：在暂存与加载前完整校验 `nativeidea-plugin.yaml`、`nativeext.yaml` 与 `SIGNATURE.json` Ed25519 摘要。
- **Handle 确定性回收**：每个插件注册的动作、工具窗口、状态栏项、主题、虚拟文档与 SSH 隧道均绑定至插件 `nativeext.Handle`，停用时自动彻底解绑。
- **SDK 对齐**：当前主干对接 `github.com/nativeidea-dev/nativeidea-plugin-sdk` `v0.4.0`。
