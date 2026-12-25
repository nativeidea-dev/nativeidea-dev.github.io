---
title: "Migrate from Another IDE"
description: "Bring your IntelliJ IDEA keymaps, .icls color schemes, .idea JDK/Maven hints, and VS Code/Eclipse muscle memory into NativeIDEA."
eyebrow: "Get Started"
section: guides
---

## Keymaps Out of the Box

NativeIDEA defaults to the **IntelliJ IDEA** keymap and bundles built-in **VS Code** and **Eclipse** schemes in **Settings › Keymap**.

### Importing Custom IntelliJ Keymap XML

Open **Settings › Keymap › Import…** and select an exported IntelliJ IDEA keymap `.xml` file (up to 8 MiB). NativeIDEA maps matching action IDs safely without executing embedded content, and you can export your resolved scheme back to XML anytime.

## Editor Color Schemes (`.icls` / `.xml`)

Open **Settings › Editor › Color Scheme › Import Scheme…** to import IntelliJ `.icls` or `.xml` editor color schemes. Imported attributes preserve foreground/background colors, font styles, effects, error-stripe colors, and language-scoped overrides, with a live syntax preview and one-click restore.

## Java / Maven `.idea/misc.xml` Compatibility

For Maven and Spring Boot projects previously opened in IntelliJ IDEA, NativeIDEA reads `.idea/misc.xml` **read-only** to detect configured JDK versions and default Maven Profiles without modifying your existing `.idea/` files.

## Recommended Official Plugins for Switchers

- **Database (`nativeidea.database`)**: Installs a full Database Explorer, SQL/Redis Console, and virtualized Data Grid from **Settings › Plugins**.
- **MybatisX (`nativeidea.mybatisx`)**: Brings familiar MyBatis Mapper ↔ XML bird navigation and SmartJPA generation.
- **NativeVim (`nativeidea.vim`)**: Brings IdeaVim-style modal editing.
