---
title: "NSGo UI & Engine Threading"
description: "Reactive bindings, Scope.Post UI marshaling, avoiding remounts during concurrent refreshes, and focus/IME stability."
eyebrow: "Architecture"
section: contribute
---

## Engine Threading Contract

- UI state mutations must happen on the NSGo engine goroutine via `Scope.Post`.
- Never hold blocking locks or run `exec.Command` / network I/O on the engine goroutine.
- Use stable keyed containers (`core.Each`), `core.Show`, and snapshot equality memoization so background refreshes (such as LSP status updates or Git polling) never remount interactive buttons or drop `EventPress` clicks.
- When switching multi-project tabs (`v0.1.5`), retain view subtrees instead of reconstructing nodes (`104.82 ms` → `1.39 ms`).
