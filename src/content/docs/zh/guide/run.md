---
title: "运行配置"
description: "通过 .nativeidea/run.json 管理项目级运行配置，并支持在本地、SSH 或 Docker/Compose 运行目标上执行。"
eyebrow: "运行与调试"
section: guides
---

## 项目级运行配置

NativeIDEA 自动发现项目中的 `main()` 入口、Go 包、Spring Boot 应用、Maven/Gradle 任务、Python 脚本与 Node 目标，并将可共享配置保存在 `.nativeidea/run.json` 中。

- **Gutter 运行图标**：点击主函数或测试函数左侧的绿色图标即可一键运行或调试。
- **统一控制台体验**：Run、Debug、Test、Build、Terminal 与 Python Console 共享统一字体解析（与 `Tools › Terminal › Font` 对齐）、动态行高与整体水平滚动。
- **Services 联动**：Spring Boot、Docker、Tomcat 与 HTTP 任务自动归集至 [Services 工具窗口](/zh/guide/services/)。

## 运行目标（本地 / SSH / Docker / Compose）

在受信任项目中可将任务定向执行到：

- **本地主机**
- **SSH 目标**：通过 `rsync` 排除缓存与元数据后在远端执行。
- **Docker / Docker Compose 目标**：仅挂载当前项目目录至本地 Docker 守护进程，以参数数组传递环境变量，不经本地 Shell 拼接。
