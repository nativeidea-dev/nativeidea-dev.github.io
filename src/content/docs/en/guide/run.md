---
title: "Run Configurations"
description: "Create project-owned run configurations in .nativeidea/run.json and execute locally, over SSH, or inside Docker/Compose Run Targets."
eyebrow: "Run & Debug"
section: guides
---

## Project-Owned Run Configurations

NativeIDEA discovers runnable `main()` functions, Go packages, Spring Boot applications, Maven/Gradle goals, Python scripts, and Node targets automatically, and stores shared configurations in `.nativeidea/run.json`.

- **Gutter Run Icons**: Click the green play icon beside any main function or test to run or debug immediately.
- **Unified Console**: Run, Debug, Test, Build, Terminal, and Python Console share unified font resolution (`Tools › Terminal › Font`), dynamic line height, and synchronized whole-console horizontal scrolling.
- **Services Integration**: Running Spring Boot, Docker, Tomcat, and HTTP targets appear automatically in the [Services](/guide/services/) tool window.

## Run Targets (Local, SSH, Docker & Compose)

Execute Go and project tasks against:

- **Local Machine**
- **SSH Target**: Syncs workspace via `rsync` with metadata exclusions and runs remotely over OpenSSH.
- **Docker / Docker Compose Target**: Bind-mounts only the selected project directory against the local Docker daemon and injects environment variables cleanly without invoking a local shell.
