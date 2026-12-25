---
title: "nativeidea-server Architecture"
description: "Technical overview of cmd/nativeidea-server: single-binary Go remote backend, JSON-RPC v2 multiplexing, SHA-256 baseline writes, and embedded Delve."
eyebrow: "Remote Development"
section: guides
---

## Single-Binary Go Remote Service

`cmd/nativeidea-server` is a lightweight, zero-JVM remote service binary embedded inside NativeIDEA desktop builds for Linux and macOS targets.

- **Transport**: Content-Length framed JSON-RPC v2 over `--stdio` (SSH exec, `docker exec`, or `wsl.exe --exec`), supporting per-request cancellation without tearing down the session.
- **Integrity**: Every remote write includes the client's read SHA-256 baseline, stages to a same-directory temporary file, syncs, re-verifies the baseline, and atomically renames into place.
- **Bounded Resources**: File RPCs cap at 16 MiB and command streams cap at 8 MiB per stream; closing the desktop window cleanly stops the remote service and removes temporary debug artifacts.
