---
title: "Quickstart"
description: "Open a project, trust it safely, install language servers, and run or debug your first target in NativeIDEA."
eyebrow: "Get Started"
section: guides
---

## 1. Open or Clone a Project

Launch NativeIDEA from Applications (macOS), Start Menu (Windows), or your desktop launcher (Linux). From the **Welcome** screen you can:

- **Open** any local folder (Go module, Maven/Gradle Java project, Python, TypeScript, Rust, C/C++, or multi-repo workspace).
- **New Project** to scaffold a repository with staged directory validation and Git initialization.
- **Clone Repository** directly via Git with submodule support.
- **LightEdit** to edit loose files quickly without creating a project.

## 2. Project Trust & Restricted Mode

On the first open of an unfamiliar folder, NativeIDEA prompts you to choose:

- **Trust Project** (or trust its parent folder): Enables language servers, build tools, run/debug targets, and Git write operations.
- **Restricted Mode**: Lets you browse, search, read, edit, and save files safely while blocking external tool launches and repository hooks.

You can adjust decisions anytime in **Settings › Security › Project Trust**.

## 3. Navigate Like IntelliJ IDEA

- Press **Double Shift** (`⇧⇧`) to open **Search Everywhere** (files, classes, symbols, actions, and v0.1.5 **Endpoints**).
- Press `⌘⇧A` (macOS) / `Ctrl+Shift+A` (Windows/Linux) for **Find Action**.
- Press `⌘1` / `Alt+1` to toggle the **Project** tool window, or `⌥↵` / `Alt+Enter` for intentions and quick fixes.

## 4. Install Language Servers & Debuggers

Click the **LSP Status** indicator in the bottom status bar to inspect active servers for the open file and install missing managed toolchains (`gopls`, `jdtls`, `java-debug`, `basedpyright`, `vtsls`, `rust-analyzer`, `clangd`, and 70+ more) with one click.

## 5. Run, Debug & Inspect Services

Click any gutter run icon next to `main()` or a test function, or open the **Services** tool window to monitor Spring Boot Actuator, Docker/Compose, Tomcat, and HTTP requests.
