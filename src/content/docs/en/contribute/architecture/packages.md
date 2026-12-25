---
title: "Package Map (internal/*)"
description: "Directory-by-directory map of the NativeIDEA Go repository."
eyebrow: "Architecture"
section: contribute
---

| Package | Responsibility |
| --- | --- |
| `app.go` | Desktop executable entry point |
| `internal/workbench` | Window & dock composition, project/editor state, command dispatch, native views, and interaction tests |
| `internal/docking` | Six tool-window areas, placement, ordering, visibility, and saved layout snapshots |
| `internal/workspace` | Local project services, Git/GitHub, HTTP/GraphQL, SSH/Container/WSL remote clients, rooted saves |
| `internal/filetypes` | 100-language catalog, filename/hashbang rules, per-file overrides, ignored-path matching |
| `internal/syntax` | 64 bundled Tree-sitter grammars, syntax spelling regions, and 20 local-rename query sets |
| `internal/spelling` | English/programming dictionaries, Hunspell support, and atomic custom-dictionary saves |
| `internal/lsp`, `internal/dap` | 73 managed LSP server specs & 12 DAP debug adapters (plus `internal/gols`, `internal/godebug`) |
| `internal/plugins` | `nativeext` v1 plugin host, Ed25519 trust tiers, staging, lifecycle, and static marketplace client |
| `internal/markdown`, `internal/merge`, `internal/viewer` | Native `nsgo-rich` Markdown preview, three-way merge, image/SVG/Hex viewers |
| `internal/toolchain`, `internal/updates` | Toolchain management and mirror-aware signed auto-updates |
| `cmd/nativeidea-server` | Embedded remote SSH / Container / WSL Go server |
