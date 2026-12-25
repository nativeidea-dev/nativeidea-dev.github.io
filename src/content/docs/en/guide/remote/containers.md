---
title: "Dev Containers"
description: "Reopen trusted local projects inside Docker Dev Containers using the Dev Containers CLI and embedded Linux nativeidea-server."
eyebrow: "Remote Development"
section: guides
---

## Reopen in Dev Container

1. Open a local repository containing a `.devcontainer/devcontainer.json` configuration and **Trust** the project (required before NativeIDEA runs container lifecycle hooks).
2. NativeIDEA invokes `devcontainer up` against your local Docker runtime (using the IDE-managed Dev Containers CLI or `devcontainer` on `PATH`).
3. Once running, NativeIDEA installs its embedded Linux `nativeidea-server` via `docker exec`, launches it as the configured remote user, and maps forwarded ports strictly to local loopback.
