---
title: "Themes, Icons & Settings"
description: "Contribute runtime UI themes, custom file icon themes, and schema-driven Settings › Plugins pages."
eyebrow: "Host Services (v0.4.0)"
section: plugins
---

## `nativeidea.themes.v1`
- `registerUITheme` and `registerFileIconTheme` register runtime UI themes and custom Project View / Editor Tab file icon overrides (such as MybatisX's Mapper bird file icons) with automatic fallback when disabled.

## `nativeidea.settings.v1`
- `registerPage`, `get`, and `set` mount declarative schema-driven settings pages directly under **Settings › Plugins** with scoped JSON persistence.
