---
title: "Ed25519 Signing & Packaging"
description: "Generate an Ed25519 publisher keypair, sign staged plugin directories with pluginapi.SignDirectory, and package 6-target .niplugin archives."
eyebrow: "Publish"
section: plugins
---

## Signing Every Target Build

Generate an Ed25519 key pair once per publisher namespace (`<publisher>.*`) and sign each staged platform directory before zipping into `.niplugin`:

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

Build and sign for `macos_arm64`, `macos_x64`, `windows_x64`, `windows_arm64`, `linux_x64`, and `linux_arm64` (or `universal` for pure theme/icon asset packs).
