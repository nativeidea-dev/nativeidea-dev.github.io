---
title: "Integrated Terminal"
description: "Native OS PTY terminal with shell integration, command completion notifications, unified font settings, and SSH terminal sessions."
eyebrow: "Tools"
section: guides
---

## Native PTY Sessions

The **Terminal** tool window runs a real native PTY owned by NSGo rooted at your active project directory, supporting interactive CLI tools, terminal resizing, multiple tabs/splits, and `Ctrl+C` interruption.

- **Shell Integration**: Automatically creates owner-only temporary startup wrappers that load your standard shell profile and report command start, completion, and exit codes for notifications.
- **Unified Console Typography**: Configure font family, size, and line height once under **Settings › Tools › Terminal** — applied consistently across Terminal, Run, Debug, Test, and Build consoles.
- **Remote SSH PTY**: When connected to an SSH profile, opening a terminal opens a remote PTY directly in the remote project directory.
