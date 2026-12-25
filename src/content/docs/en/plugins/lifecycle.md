---
title: "Lazy Activation & Rollback"
description: "Deferred dlopen activation events, resident unload policy for Go c-shared libraries, hot-activation, and automatic first-launch rollback."
eyebrow: "Concepts"
section: plugins
---

## Lazy Activation

NativeIDEA never opens a plugin's shared library at startup unless an `activation_events` trigger matches (e.g., `onCommand:<id>`, `onView:<id>`, or workspace language match).

## Resident Unload Policy & Safe Upgrades

Go `-buildmode=c-shared` libraries embed a Go runtime and **must** declare `unload_policy: resident`.

- **Disable**: Calls `Deactivate()` and detaches every handle-bound UI contribution immediately.
- **Install**: Marketplace installs stream progress, verify Ed25519 + SHA-256 in the background, and hot-activate across open projects.
- **Upgrade / Remove**: Stages cleanly into read-only staging and prompts **Restart IDE** (`PendingRestart`), with automatic rollback if a new version fails first activation.
