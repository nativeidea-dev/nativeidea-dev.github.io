---
title: "Permissions, Keychain & SSH"
description: "Declare least-privilege plugin permissions, isolated 0700 data/cache directories, OS Keychain secrets, and zero-key SSH tunnels."
eyebrow: "Concepts"
section: plugins
---

## Available Permissions (`v0.1.4+`)

| Permission | Capability Granted |
| --- | --- |
| `host_service` | Call core versioned host services (actions, views, editor, workspace, settings, notifications). |
| `log` | Emit structured plugin diagnostic logs. |
| `secrets` | Store and retrieve credentials in the OS Keychain isolated under `plugin:<id>:`. |
| `ssh_tunnel` | Open local loopback SSH tunnels reusing IDE SSH profiles with zero private-key exposure. |

## Isolated Directories

NativeIDEA provisions symlink-safe `0700` per-plugin `data_dir` and `cache_dir` paths automatically and exposes virtual documents strictly through `os.OpenRoot(data_dir)`.
