---
title: "WSL 远程开发（Windows）"
description: "在 Windows 上免 SSH 守护进程直连 WSL 发行版，内置 nativeidea-server 隔离访问与本地回环端口转发。"
eyebrow: "远程开发"
section: guides
---

## Windows WSL 深度集成

在 Windows 平台上，NativeIDEA 无需在 WSL 内额外部署 SSH 服务即可直连本地 WSL 发行版：

- 校验发行版名称后通过 `wsl.exe --exec` 启动探针与服务端进程。
- 通过标准输入将内置 Linux 版 `nativeidea-server` 安装至目标发行版，执行与 SSH 远程完全一致的 `os.Root` 隔离与项目信任校验。
- 端口转发通过 `nativeidea-server --connect` 严格绑定本地回环地址。
