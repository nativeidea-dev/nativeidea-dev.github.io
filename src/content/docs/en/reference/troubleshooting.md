---
title: "Troubleshooting"
description: "Quick fixes for managed LSP/DAP downloads, macOS PATH/JAVA_HOME detection, auto-update mirrors, and plugin verification."
eyebrow: "Reference"
section: guides
---

## Managed LSP or Debugger Download Fails

1. Configure **Settings › Appearance & Behavior › System Settings › HTTP Proxy** or **Settings › Tools › Download Mirrors** if GitHub Releases are slow or firewalled on your network.
2. Upgrade to **NativeIDEA `v0.1.6`**, which isolates managed LSP/DAP directories, adds automatic project-aware managed installation and upgrades (including `java-analyzer`), and includes the `v0.1.5` fixes for `java-debug`, `jdtls`, `groovy`, and Windows `.cmd`/`.bat` executable lookup.

## macOS GUI App Cannot Find `mvn`, `go`, or `JAVA_HOME`

NativeIDEA loads your login-shell environment automatically on macOS GUI launch (`v0.1.1+`). If you use a version manager (`sdkman`, `asdf`, `mise`, `jenv`), ensure it initializes in your login shell profile (`~/.zprofile` or `~/.bash_profile`) or set an explicit SDK path in **Settings › Languages & Frameworks**.

## Plugin Shows `PendingRestart` After Upgrade or Removal

Go `-buildmode=c-shared` plugins declare `unload_policy: resident`. Disabling detaches all UI contributions immediately; upgrading or removing stages the change cleanly and shows a **Restart IDE** banner so the new binary loads cleanly on restart.
