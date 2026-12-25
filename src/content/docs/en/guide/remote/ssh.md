---
title: "SSH Remote Development"
description: "Connect to Linux/macOS remote hosts over SSH using NativeIDEA's embedded nativeidea-server with local draft recovery and remote debugging."
eyebrow: "Remote Development"
section: guides
---

## How SSH Remote Works

Select a host-key-verified SSH profile from Welcome or Remote Development. NativeIDEA uploads its embedded `nativeidea-server` binary via SFTP to `~/.nativeidea/server/<version>/<os>-<arch>/<sha256>/` using atomic temp-file staging, then launches `nativeidea-server --stdio` over an SSH exec channel using Content-Length framed JSON-RPC v2.

## Features & Security

- **Rooted File Access**: All remote file reads/writes are confined inside a single `os.Root` without following symlinks outside the project root (16 MiB file limit).
- **Local Draft Cache & Recovery**: Dirty remote files are written to bounded owner-only recovery snapshots with SHA-256 baselines so disconnects never lose unsaved edits.
- **Remote Go Tooling & Delve**: Runs remote `gopls` and an embedded Delve DAP server bound exclusively to remote IPv4 loopback over the authenticated SSH tunnel.
- **Remote PTY Terminal**: Opening Terminal connects directly to the remote project directory.
