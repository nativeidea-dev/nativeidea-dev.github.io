---
title: "Search & Navigation"
description: "Search Everywhere (including v0.1.5 Endpoints tab), Find Action, Go to Class/File/Symbol/Line, Find in Files, and Find Usages."
eyebrow: "Editing"
section: guides
---

## Search Everywhere (`⇧⇧`)

Press **Double Shift** from anywhere in the workbench to search across:

- **All** (unified ranked results)
- **Classes**, **Files**, **Symbols**, and **Actions**
- **Endpoints (`v0.1.5`)**: Jump straight to any HTTP, WebSocket, GraphQL, gRPC, or OpenAPI route by URL path (`Go to URL Mapping`).

## Find Action (`⌘⇧A` / `Ctrl+Shift+A`)

Search all workbench, project, appearance, and plugin commands by English name, Simplified Chinese name, or action ID. Find Action shows active shortcuts, remembers your last 12 chosen commands, and explains prerequisites for disabled actions.

## Code & Text Navigation

- **Go to Declaration / Implementation / Usages**: Navigate across files and modules via active LSPs.
- **Go to Line:Column (`⌘L` / `Ctrl+G`)**: Accepts `line` or `line:col` using 1-based UTF-16 editor coordinates.
- **Find in Files (`⌘⇧F` / `Ctrl+Shift+F`)**: Project-wide text and regex search respecting `.gitignore`, excluded folders, and custom File Colors scopes.
