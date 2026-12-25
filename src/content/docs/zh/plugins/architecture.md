---
title: "原生 ABI 与信任分级"
description: "了解 nativeext v1 动态库加载机制、Handle 生命周期绑定与三级签名信任体系。"
eyebrow: "核心概念"
section: plugins
---

## 进程内 C-ABI 架构

NativeIDEA 采用 NSGo 版本化 `nativeext` v1 C-ABI（`abi: { major: 1, minor: 0 }`）。UI 类宿主服务在 NSGo 引擎协程执行并通过不透明 `nativeext.Handle`（`BindHandle`）绑定生命周期；密钥与 SSH 隧道等阻塞/系统调用服务则在离引擎协程异步执行。

## 三级信任体系

| 信任等级 | 校验要求 |
| --- | --- |
| **Official（官方认证）** | 由注册表中 `nativeidea` 官方 Ed25519 公钥签名。 |
| **VerifiedCommunity（认证社区）** | 由注册表中 `<publisher>.*` 命名空间绑定的社区发布者 Ed25519 公钥签名。 |
| **Unverified（本地开发）** | 仅在设置中显式开启「允许未验证本地插件」后允许本地链接加载。 |
