---
title: "开发容器（Dev Containers）"
description: "在受信任的本地项目中通过 Dev Containers CLI 与内置 Linux 版 nativeidea-server 一键在 Docker 容器内开发。"
eyebrow: "远程开发"
section: guides
---

## 在开发容器中重新打开项目

1. 打开包含 `.devcontainer/devcontainer.json` 的本地项目并确认 **信任项目**（避免在未授权前执行容器初始化钩子脚本）。
2. NativeIDEA 使用托管 Dev Containers CLI（或 `PATH` 中的 `devcontainer`）调用本地 Docker 运行 `devcontainer up`。
3. 容器就绪后，通过 `docker exec` 注入并启动内置 Linux 版 `nativeidea-server`，端口转发严格绑定本地回环地址。
