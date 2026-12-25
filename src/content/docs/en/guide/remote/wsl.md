---
title: "WSL (Windows)"
description: "Develop inside Windows Subsystem for Linux distributions with validated distro routing, nativeidea-server, and loopback port forwarding."
eyebrow: "Remote Development"
section: guides
---

## Windows WSL Integration

On Windows, NativeIDEA connects directly to your installed WSL distributions without requiring an SSH daemon inside WSL:

- Validates the selected distribution name and launches probes/server processes via `wsl.exe --exec`.
- Installs the bundled Linux `nativeidea-server` over stdin to the target distro and enforces identical `os.Root` confinement and project trust checks.
- Forwards container/WSL ports exclusively to local loopback via `nativeidea-server --connect`.
