---
title: "Contribution Workflow"
description: "Core contributor conventions from AGENTS.md: UI threading, bilingual catalogs, single action dispatch, and PR CI checks."
eyebrow: "Start"
section: contribute
---

## Core Contributor Conventions

1. **Keep I/O Off the UI Engine**: Run file, Git, LSP, and network work off the NSGo engine goroutine; marshal UI updates back via `Scope.Post` and discard superseded results.
2. **One Implementation Per Action**: Wire menu items, toolbar buttons, context menus, and keyboard shortcuts to one stable action ID.
3. **Bilingual Catalogs**: Put all user-facing strings and accessibility labels in both `locales/en.yaml` and `locales/zh-Hans.yaml`, then run `go tool nsgo i18n .`.
4. **Coordinate Discipline**: Distinguish Go UTF-8 byte offsets from NSGo 0-based lines and UTF-16 columns at LSP/DAP adapter boundaries.
5. **CI Gate**: Every pull request runs full cross-target checks and sharded `-race` unit/workbench tests on GitHub Actions.
