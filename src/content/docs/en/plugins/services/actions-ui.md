---
title: "Actions, Rich Views & Dialogs"
description: "Use nativeidea.actions.v1, nativeidea.views.v1 (virtualized DataTable, interactive tree, custom Editor Tabs), and nativeidea.ui.v1 stateful dialogs."
eyebrow: "Host Services (v0.4.0)"
section: plugins
---

## `nativeidea.actions.v1`
- Register commands in Find Action, menus, and Keymap with `Args` forwarding and `hasAction` cross-plugin discovery (used by MybatisX to detect the optional Database plugin).

## `nativeidea.views.v1`
- Declarative native NSGo UI with `LayoutMode: "fill"`, header toolbars, sanitized SVG icons, layout/form widgets (`tabs`, `split`, `toolbar`, `input`, `select`, `checkbox`, `code`, `spinner`, `progress`).
- **Virtualized `DataTable`** backed by NSGo `base/datatable.DataTable` with in-place `updateDataTable` for tens of thousands of rows.
- **Interactive Trees** with context-menu `MenuItemID` routing and **Handle-bound custom Editor Tabs**.

## `nativeidea.ui.v1` & `nativeidea.notifications.v1`
- Multi-tab stateful modal dialogs (`KeepOpen`, `StatusBanner`, `updateModalDialog`, `closeModalDialog`), native file open/save pickers, and bottom-right notification balloons.
