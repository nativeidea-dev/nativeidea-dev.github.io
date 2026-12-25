---
title: "Inspections & Spelling"
description: "Configurable inspection profiles, 0.75pt wavy diagnostic underlines, Problems tool window, and Hunspell + Tree-sitter spell checking."
eyebrow: "Editing"
section: guides
---

## Inspection Profiles

Manage **Default**, **Project Default**, and custom named profiles under **Settings › Editor › Inspections**. Profiles store rule enablement, severity overrides, and proofreading options; applying a draft immediately updates diagnostics in open editors and the **Problems** tool window.

- **Crisp Diagnostic Rendering**: Refined `0.75pt` wavy underlines paired with NSGo zigzag vector polylines make warnings, errors, and typos clear in both Islands Dark and Light themes.
- **Quick Fixes (`⌥↵` / `Alt+Enter`)**: Apply LSP code actions, spelling suggestions, or inspection suppressions directly from the caret.

## Natural Language & Code Spelling

Configure American/British English, programming vocabularies, plain UTF-8 word lists, and **Hunspell** dictionaries in **Settings › Editor › Natural Languages › Spelling**. Tree-sitter isolates comments, string literals, and declaration identifiers across 64 grammars so prose skips fenced code blocks and identifier typos offer safe rename fixes.
