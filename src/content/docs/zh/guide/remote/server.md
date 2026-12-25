---
title: "nativeidea-server 架构"
description: "了解 cmd/nativeidea-server 单二进制 Go 远程后端：JSON-RPC v2 多路复用、SHA-256 基线原子写入与内置 Delve。"
eyebrow: "远程开发"
section: guides
---

## 轻量级单二进制 Go 远程后端

`cmd/nativeidea-server` 是随 NativeIDEA 桌面端内置分发的纯 Go 远程服务程序，彻底告别远程 JVM 内存膨胀：

- **通信传输**：通过 `--stdio`（承载于 SSH exec、`docker exec` 或 `wsl.exe --exec`）运行 Content-Length 帧封装的 JSON-RPC v2 协议，支持单请求取消而不断开主连接。
- **原子安全写入**：每次远端写入均携带客户端读取时的 SHA-256 基线，先写入同目录临时文件、落盘同步、再次核对基线后再原子重命名替换。
- **资源边界**：单文件 RPC 上限 16 MiB，命令输出流上限 8 MiB；关闭桌面窗口时自动回收远程服务与临时调试目录。
