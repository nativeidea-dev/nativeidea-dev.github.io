---
title: "Data Directories & Security"
description: "Where NativeIDEA stores settings, scratch files, plugin data/cache directories, HTTP history, and security trust boundaries."
eyebrow: "Reference"
section: guides
---

## Application Storage & Isolation

NativeIDEA stores user preferences, Project Trust decisions, scratch files, HTTP Client history (latest 100 exchanges per project), remote file caches, and installed plugins in your platform's standard user application data directory.

- **Per-Plugin Isolation (`v0.1.4+`)**: Every installed native plugin receives symlink-safe `0700` `data_dir` and `cache_dir` paths.
- **OS Keychain Secrets**: HTTP Proxy passwords and plugin secrets (`nativeidea.secrets.v1`) are stored in the operating system credential store with `plugin:<id>:` key prefix isolation.
- **Rooted File Operations**: All project file reads, writes, and virtual documents execute through Go's `os.Root` to prevent path traversal or unintended symlink writes.

See the full [Security Policy](/contribute/security/) for complete trust-boundary documentation.
