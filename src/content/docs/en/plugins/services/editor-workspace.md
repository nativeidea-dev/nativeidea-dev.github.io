---
title: "Editor, Virtual Docs & Workspace"
description: "Open virtual documents backed by os.OpenRoot(data_dir), add editor top toolbars, gutter markers, hover/formatting providers, and workspace queries."
eyebrow: "Host Services (v0.4.0)"
section: plugins
---

## `nativeidea.editor.v1`
- Open handle-bound **Virtual Documents** backed by `os.OpenRoot(data_dir)` with optional `ReadOnly` protection (used for SQL consoles and DDL previews).
- Attach **Editor Top Toolbars**, gutter navigation icons (e.g., MybatisX Mapper/XML bird markers), hover tooltips, and formatting providers.

## `nativeidea.workspace.v1`
- Inspect active project metadata, navigate to files/lines, register language providers, and stream run output directly into NativeIDEA consoles.
