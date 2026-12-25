---
title: "权限、钥匙串与隧道"
description: "声明最小权限集、0700 隔离数据/缓存目录、系统钥匙串密钥存储与零私钥暴露 SSH 隧道。"
eyebrow: "核心概念"
section: plugins
---

## 权限清单（`v0.1.4+`）

| 权限标识 | 授予能力 |
| --- | --- |
| `host_service` | 调用版本化宿主服务（动作、视图、编辑器、工作区、设置、通知）。 |
| `log` | 输出结构化插件诊断日志。 |
| `secrets` | 通过系统钥匙串按 `plugin:<id>:` 隔离存取密钥。 |
| `ssh_tunnel` | 复用 IDE 既有 SSH 配置建立零私钥暴露的本地回环隧道。 |

## 隔离存储目录

NativeIDEA 为每个插件自动预置 `0700` 防软链 `data_dir` 与 `cache_dir`，所有插件虚拟文档均经 `os.OpenRoot(data_dir)` 严格限制范围。
