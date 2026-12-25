---
title: "Plugin SDK Overview"
description: "Build compiled native plugins in Go (or C/C++/Rust/Zig/Swift) over NSGo's versioned nativeext v1 C-ABI with Ed25519 signing."
eyebrow: "Get Started"
section: plugins
---

NativeIDEA loads compiled native desktop extensions **in-process** over NSGo's versioned **`nativeext` v1 C-ABI** (`nsgo_nativeext_entry_v1`), keeping the IDE host strictly `CGO_ENABLED=0` and rendering all contributed UI natively with Islands Light/Dark primitives.

## Key Advantages

- **Native Speed & Native UI**: No WebView iframes or IPC serialization bottlenecks — plugins render directly with NSGo components (including virtualized `DataTable`, interactive trees, toolbars, and custom Editor Tabs).
- **Go First, Multi-Language Capable**: Go (`-buildmode=c-shared`) with [`nativeidea-plugin-sdk v0.4.0`](https://github.com/nativeidea-dev/nativeidea-plugin-sdk) is recommended, and any language exporting `nsgo_nativeext.h` (C, C++, Rust, Zig, Swift) is equally supported.
- **Zero-Trust Security**: Dual-manifest `.niplugin` packages, Ed25519 signature verification (`Official` / `VerifiedCommunity` / `Unverified`), `0700` isolated `data_dir` / `cache_dir`, and explicit permission gating for OS Keychain secrets and SSH tunnels.

Browse live official plugins in the [Plugin Marketplace](/plugins/).
