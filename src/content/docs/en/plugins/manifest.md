---
title: "Dual-Manifest (.niplugin)"
description: "Exact schema for nativeidea-plugin.yaml, nativeext.yaml, and SIGNATURE.json inside a .niplugin archive."
eyebrow: "Concepts"
section: plugins
---

A `.niplugin` archive is a standard ZIP package containing:

- **`nativeidea-plugin.yaml`** (required): IDE metadata, activation events, permissions, and static contributions read **before** `dlopen`.
- **`nativeext.yaml`** (required for native binaries; omitted for pure theme/icon packs): Strictly parsed with `KnownFields(true)` — never mix IDE fields into `nativeext.yaml`.
- **`SIGNATURE.json`** (required for Official & VerifiedCommunity): Canonical Ed25519 signature over `plugin_id`, `version`, `target`, and sorted SHA-256 digests of every file.
- **`lib/`**: Compiled target library (`.dylib`, `.so`, or `.dll`).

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
