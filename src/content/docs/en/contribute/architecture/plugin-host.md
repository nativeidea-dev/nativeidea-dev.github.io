---
title: "Plugin Host & C-ABI"
description: "Inside internal/plugins: nativeext v1 registration, Ed25519 verification, read-only staging, and versioned host services."
eyebrow: "Architecture"
section: contribute
---

## Host Implementation (`internal/plugins`)

- **Discovery & Verification**: Validates `nativeidea-plugin.yaml`, `nativeext.yaml`, and Ed25519 `SIGNATURE.json` digests against publisher keys before staging.
- **Handle-Bound Ownership**: Every registered action, tool window, status bar item, theme, virtual document, and SSH tunnel binds to the plugin's `nativeext.Handle` so deactivation cleans up deterministically.
- **SDK Alignment**: Tracks `github.com/nativeidea-dev/nativeidea-plugin-sdk` (`v0.4.0` in `v0.1.4+`).
