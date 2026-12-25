---
title: "Database (Official Plugin)"
description: "Install the official Database plugin for NativeIDEA: pure-Go PostgreSQL, MySQL/MariaDB, SQLite, and Redis explorer, SQL Console, virtualized Data Grid, and SSH tunnels."
eyebrow: "Tools"
section: guides
---

## Official Pure-Go Database Workbench

Database tooling in NativeIDEA is delivered as the official Ed25519-signed first-party plugin **`Database` (`nativeidea.database` `v0.1.0`)**, built on `nativeidea-plugin-sdk v0.4.0` (requires NativeIDEA `>= 0.1.4`).

Install it in seconds via **Settings › Plugins › Marketplace** → search **Database** (or browse offline artifacts in the [Plugin Marketplace](/plugins/?plugin=nativeidea.database)).

## Supported Engines (Zero External Drivers Required)

- **PostgreSQL**
- **MySQL / MariaDB**
- **SQLite**
- **Redis**

All drivers are compiled in pure Go inside the native plugin — no JDBC JAR downloads required.

## Core Capabilities

- **Database Explorer**: Lazy-loading schema tree with tables, views, columns, indexes, keys, and environment color tags (Dev / Staging / Production).
- **SQL & Redis Query Console**: Multi-result sets, **Explain Plan**, query history, and schema-aware SQL completion, hover, and formatting.
- **Virtualized Data Grid & Table/Key Editor**: Powered by `nativeidea.views.v1` virtualized `DataTable` with paging, sorting, inline transactional DML editing + SQL preview, Redis Key Inspector, and streaming **CSV / TSV / JSON / SQL / Markdown** export.
- **Import & Security**: Connection URL / JDBC / `.env` import, OS Keychain password storage (`nativeidea.secrets.v1`), zero-key-exposure SSH tunnels (`nativeidea.ssh.v1`), and three-layer Read-Only & Restricted Mode protection.
- **Bidirectional MybatisX Integration**: With `MybatisX v0.3.0+`, send restored SQL logs from the MybatisX SQL Log tool window directly into a live Database Query Console with one click.
