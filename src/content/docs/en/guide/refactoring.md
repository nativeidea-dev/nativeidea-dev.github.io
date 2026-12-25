---
title: "Refactoring"
description: "Version-checked multi-file semantic rename, conservative Tree-sitter local rename, code formatting, and organize imports."
eyebrow: "Editing"
section: guides
---

## Semantic Multi-File Refactoring

When a language server is active in a trusted project, **Rename (`⇧F6` / `Shift+F6`)** previews multi-file edits and verifies document versions before applying changes so concurrent edits are never silently overwritten.

## Conservative In-File Local Rename

Even in Restricted Mode or without a running language server, NativeIDEA's Tree-sitter syntax service provides scope-aware local rename across **20 local-query language sets** (including Go, TypeScript/TSX, JavaScript, Python, Java, Rust, Clojure, and more) with shadowing and collision checks applied as a single undoable edit.

## Formatting & Imports

- **Reformat Code** and **Optimize Imports** integrate with active LSP formatters and tools like `gofmt`, `ruff`, `biome`, and `eslint`, and can run automatically as **Before-Commit Checks** in the Commit tool window.
