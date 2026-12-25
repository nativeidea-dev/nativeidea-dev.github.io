---
title: "打包与 Ed25519 签名"
description: "为发布者命名空间生成 Ed25519 密钥对，使用 pluginapi.SignDirectory 签名并打包全 6 端 .niplugin 产物。"
eyebrow: "打包与发布"
section: plugins
---

## 为每个目标平台构建并签名

每个发布者命名空间（`<publisher>.*`）仅需生成一次 Ed25519 密钥对；打包 `.niplugin` 前使用 SDK 对各平台暂存目录生成 `SIGNATURE.json`：

```go
sig, err := pluginapi.SignDirectory(
    stageDir,
    "acme.hello",
    "1.0.0",
    "macos_arm64",
    "acme-2026",
    privKey,
    true,
)
```

建议同时为 `macos_arm64`、`macos_x64`、`windows_x64`、`windows_arm64`、`linux_x64` 与 `linux_arm64` 打包（纯主题/图标包可使用 `universal`）。
