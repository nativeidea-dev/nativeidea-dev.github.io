---
title: "Editor & Native Viewers"
description: "Multi-caret editing, split panes, native Markdown math & Mermaid preview, Image/SVG viewer, and paged Hex viewer for large files."
eyebrow: "Editing"
section: guides
---

## Native Text Editing

NativeIDEA renders text buffers natively through NSGo with full OS IME composition, multi-caret editing, synchronized split editors, deferred session scroll restoration (`v0.1.5`), and atomic rooted saves (`os.Root`).

- **Encodings & `.editorconfig`**: Supports UTF-8, UTF-16LE/BE, GBK, GB18030, Big5, Shift_JIS, EUC-KR, Windows-1252, ISO-8859-1/15, and KOI8-R with status-bar reload/convert and `.editorconfig` charset precedence.
- **LightEdit**: Open standalone files outside a project with full undo, syntax highlighting, and spelling support.

## Native Markdown Preview (`nsgo-rich`)

Markdown files offer **Editor Only**, **Editor and Preview**, and **Preview Only** modes with configurable split orientation, Sticky Lines, synchronized scrolling, text/regex search, heading/footnote links, local image paste/drop (up to 16 MiB), native math formulas, and offline **Mermaid PNG & SVG export**.

## Image, SVG & Binary Hex Viewers

- **Images & SVG**: Pan, zoom, actual size, fit-to-view, transparency chessboard, and direct SVG source editing (64 MiB encoded limit).
- **Large & Binary Files**: Binary files and files over **50 MiB** open in a read-only **Hex Viewer** with 64 KiB paged reads and keyboard byte navigation. Large UTF-8 text files up to 512 MiB can be opened read-only.
