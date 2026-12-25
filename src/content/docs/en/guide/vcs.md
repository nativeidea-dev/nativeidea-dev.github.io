---
title: "Git & Version Control"
description: "Commit & net-diff Push review, three-way merge conflict editor, Git Log, Editor Gutter inline diffs, Blame, Stash/Shelf, and Worktrees."
eyebrow: "Tools"
section: guides
---

## Commit, Push & Before-Commit Checks

- **Commit Tool Window**: Changelists, file & hunk staging, Amend history, and real **Before-Commit Checks** (Reformat, Optimize Imports, Cleanup, Ruff fix-only, full Staging Area commits, TODO checks, and Run Tests).
- **Push Commits Net Diff (`v0.1.5`)**: Computes accurate outgoing net changes across pull-merge commits using `<remoteTarget>..HEAD` and `--cc` combined diffs with cached file trees and directory grouping.
- **VCS Operations Popup (`Ctrl+V` / `` Alt+` ``)**: Numbered keyboard menu for Commit, Push, Update Project, Branches, Rollback, Stash, and Create Git Repository.

## Editor Gutter Diff, Blame & Three-Way Merge

- **Gutter Indicators & Inline Diff**: Added/modified change bars, deleted-line triangle markers synced to the Overview Ruler, inline diff popups, and prev/next change navigation.
- **Blame Annotations**: Inline revision blame with revision chooser and Diff-view Blame.
- **Three-Way Merge Editor**: Resolve conflicts with whole-file choices or a three-pane merge editor with per-hunk decisions, undo/redo, and four-version comparison.

## Git Log, Branches, Stash/Shelf & Worktrees

- **Git Log**: Filterable commit graph, branch/commit context menus, directory-grouped changed-files tree, Interactive Rebase preview, and Commit Drop protection.
- **Smart Checkout & Worktrees**: Smart Checkout stashes and restores local work automatically; manage parallel checkouts in the **Worktrees** tab and docked **Stash / Shelf** views.
