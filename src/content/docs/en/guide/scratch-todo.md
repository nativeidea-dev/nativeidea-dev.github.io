---
title: "Scratch Files & TODO"
description: "Create persistent scratch buffers and HTTP drafts outside your Git tree, and scan project-wide TODO comments."
eyebrow: "Editing"
section: guides
---

## Scratch Files

Create temporary notes, JSON/SQL snippets, or ad-hoc code drafts stored safely in NativeIDEA's application data directory — never polluting your Git working tree.

- Open via **File › New › Scratch File** or **Find Action**.
- Pick a language from the chooser (remembers recent selections) for full syntax highlighting and formatting.
- Scratches appear under **Scratches** in the Project tree and persist tabs and caret positions across restarts.
- Use **Tools › New HTTP Request** to create a scratch `.http` file instantly.

## TODO Scanner

The **TODO** tool window scans workspace files for `TODO` / `FIXME` markers while honoring `.gitignore` and excluded directories, and can run pre-commit TODO checks in the Commit tool window.
