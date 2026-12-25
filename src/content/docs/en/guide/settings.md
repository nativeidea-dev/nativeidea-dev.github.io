---
title: "Settings & Project Trust"
description: "Navigate NativeIDEA's hierarchical Settings tree, manage Restricted Mode and Project Trust, and configure proxies and download mirrors."
eyebrow: "Customize"
section: guides
---

## Settings Architecture

Open **Settings** (`⌘,` on macOS / `Ctrl+Alt+S` on Windows & Linux) to configure application-level and project-scoped preferences with shared Apply/Cancel draft semantics:

- **Appearance & Behavior**: Islands themes, System Settings (Updates, HTTP Proxy, Project Trust), Scopes, File Colors.
- **Keymap**: IDEA / VS Code / Eclipse schemes + IntelliJ XML import/export.
- **Editor**: Fonts, Color Scheme (`.icls` import), File Types, File Encodings, Code Style, Inspections, Natural Languages & Spelling.
- **Languages & Frameworks**: Go, Java/Maven/Gradle, Python, JS/TS, Rust, and managed LSP/DAP toolchains.
- **Tools**: Terminal, SSH Configurations, Download Mirrors, External Diff Tools.
- **Plugins**: Marketplace browser, Installed manager, Ed25519 trust tiers, and Local Plugin linking.

## Download Mirrors & HTTP Proxy

Configure **HTTP Proxy** (passwords stored in the OS credential store) and **Tools › Download Mirrors** once; NativeIDEA automatically routes auto-updates, managed LSP/DAP downloads, and Plugin Marketplace `.niplugin` downloads through them.
