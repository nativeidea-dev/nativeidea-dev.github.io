---
title: "密钥存储与 SSH 隧道"
description: "通过 nativeidea.secrets.v1 使用系统钥匙串，并通过 nativeidea.ssh.v1 建立零私钥暴露的本地回环 SSH 隧道。"
eyebrow: "宿主服务（v0.4.0）"
section: plugins
---

## `nativeidea.secrets.v1`（需声明 `secrets` 权限）

离引擎封装操作系统钥匙串，自动按 `plugin:<id>:` 前缀强隔离，任何插件均无法越权读取其他插件或 IDE 宿主凭据。

## `nativeidea.ssh.v1`（需声明 `ssh_tunnel` 权限）

直接复用 NativeIDEA 中已配置的 SSH Profile 建立本地回环 TCP 隧道（`127.0.0.1:<随机端口>`），全程不向插件暴露用户私钥与口令；内置单插件隧道配额控制，并在插件停用时自动回收连接。
