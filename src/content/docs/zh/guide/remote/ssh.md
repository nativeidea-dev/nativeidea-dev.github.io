---
title: "SSH 远程开发"
description: "通过内置 nativeidea-server 连接远程 Linux/macOS 主机，支持断线草稿恢复、远程语言服务与 Delve 调试隧道。"
eyebrow: "远程开发"
section: guides
---

## 工作原理

在欢迎页或远程开发入口选择已完成主机密钥校验的 SSH 配置。NativeIDEA 会通过 SFTP 将内置的 `nativeidea-server` 二进制原子上传并缓存至远端 `~/.nativeidea/server/<version>/<os>-<arch>/<sha256>/`，随后通过 SSH exec 通道启动 `nativeidea-server --stdio`，采用 Content-Length 帧封装的 JSON-RPC v2 协议多路复用通信。

## 核心特性与安全保障

- **`os.Root` 路径隔离**：所有远端目录列表与文件读写均严格限制在项目 `os.Root` 内，不跟随根目录外符号链接（单文件读写上限 16 MiB）。
- **本地草稿缓存与恢复**：未保存的远端修改会连同远端 SHA-256 基线保存在本地受限权限快照中，网络波动或断线重连绝不丢失草稿。
- **远程语言服务与调试**：在受信任远程会话中自动调用远端 `gopls` 并通过加密 SSH 隧道转发绑定在远端回环地址上的内置 Delve DAP 调试器。
- **远程 PTY 终端**：一键在远端项目根目录打开交互式终端。
