---
title: "双清单与包格式（.niplugin）"
description: "详解 .niplugin 压缩包内的 nativeidea-plugin.yaml、nativeext.yaml 与 SIGNATURE.json 规范。"
eyebrow: "核心概念"
section: plugins
---

`.niplugin` 是标准 ZIP 归档包，包含以下结构：

- **`nativeidea-plugin.yaml`（必需）**：声明插件元数据、懒加载触发事件、权限与静态贡献点，宿主在 `dlopen` 之前读取。
- **`nativeext.yaml`（含原生代码插件必需；纯主题/图标包可省略）**：由 `nativeext.ParseManifest` 严格解析（`KnownFields(true)`），禁止混入 IDE 字段。
- **`SIGNATURE.json`（官方与认证社区必需）**：对 `plugin_id`、`version`、`target` 及包内全部文件的排序 SHA-256 列表进行 Ed25519 签名。
- **`lib/`**：目标平台共享库文件（`.dylib`、`.so` 或 `.dll`）。

```yaml
# nativeidea-plugin.yaml
schema_version: 1
id: acme.hello
name: "Hello Plugin"
publisher: acme
version: "1.0.0"
min_ide_version: "0.1.4"
permissions: [host_service, log]
activation_events:
  - onCommand:acme.hello.run
```
