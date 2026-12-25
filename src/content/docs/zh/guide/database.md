---
title: "数据库（官方插件）"
description: "安装 NativeIDEA 官方 Database 原生插件：内置纯 Go 驱动支持 PostgreSQL、MySQL/MariaDB、SQLite 与 Redis，提供模式树、SQL 控制台、虚拟化数据表编辑与 SSH 隧道。"
eyebrow: "工具"
section: guides
---

## 官方纯 Go 数据库工作台

NativeIDEA 的数据库工具窗口以官方第一方 Ed25519 签名原生插件 **`Database`（`nativeidea.database` `v0.1.0`）** 形式交付，基于 `nativeidea-plugin-sdk v0.4.0` 构建（要求 NativeIDEA `>= 0.1.4`）。

在 IDE 内打开 **设置 › 插件 › 插件市场** 搜索 **Database** 即可一键安装（或在 [插件市场](/zh/plugins/?plugin=nativeidea.database) 查看离线 `.niplugin` 包与校验值）。

## 内置纯 Go 驱动（无需下载 JDBC）

- **PostgreSQL**
- **MySQL / MariaDB**
- **SQLite**
- **Redis**

全部数据库驱动均以纯 Go 编译进原生插件中，开箱即用。

## 核心能力

- **Database Explorer**：懒加载模式树，展示表、视图、字段、索引与键结构，支持开发/测试/生产环境色标区分。
- **SQL 与 Redis 查询控制台**：支持多结果集、**执行计划（Explain Plan）**、查询历史以及 Schema 感知的 SQL 自动补全、悬停提示与格式化。
- **虚拟化数据表与 Redis 键值编辑器**：基于 `nativeidea.views.v1` 虚拟化 `DataTable`，支持分页、排序、事务性行内编辑与 DML 预览，以及流式 **CSV / TSV / JSON / SQL / Markdown** 导出。
- **导入与安全防护**：支持连接串 / JDBC / `.env` 一键导入、系统钥匙串存密（`nativeidea.secrets.v1`）、零私钥暴露 SSH 隧道（`nativeidea.ssh.v1`）与三层只读及受限模式保护。
- **与 MybatisX 双向联动**：配合 `MybatisX v0.3.0+`，可将 MyBatis SQL 日志还原结果一键送入 Database 查询控制台直接执行。
