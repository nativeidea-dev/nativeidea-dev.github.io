---
title: "Vim Mode (NativeVim)"
description: "Install and configure NativeVim — the official Ed25519-signed IdeaVim-style modal editing plugin for NativeIDEA."
eyebrow: "Editing"
section: guides
---

## Installing NativeVim

Vim emulation in NativeIDEA is maintained as the official first-party compiled native plugin **`NativeVim` (`nativeidea.vim`)** over NSGo's `nativeext` v1 C-ABI.

1. Open **Settings › Plugins › Marketplace**.
2. Search for **NativeVim** (`Official` badge) and click **Install**.
3. NativeIDEA verifies the Ed25519 signature and activates modal editing across open editors.

## Status Bar & Settings

- The bottom status bar displays the active Vim mode (`NORMAL`, `INSERT`, `VISUAL`).
- Configure Vim preferences under **Settings › Plugins › NativeVim**, or toggle Vim emulation quickly via **Find Action (`⌘⇧A`)**.
- Browse package artifacts and SHA-256 hashes in the [Plugin Marketplace](/plugins/?plugin=nativeidea.vim).
