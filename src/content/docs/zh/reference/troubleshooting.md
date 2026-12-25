---
title: "常见问题与排查"
description: "快速排查托管 LSP/DAP 下载、macOS GUI 环境变量识别、更新镜像与插件重启提示等常见问题。"
eyebrow: "参考"
section: guides
---

## 托管语言服务器或调试器下载失败

1. 若网络访问 GitHub Releases 受限，请在 **设置 › 外观与行为 › 系统设置 › HTTP 代理** 或 **设置 › 工具 › 下载镜像** 中配置代理或镜像源。
2. 请确保升级至 **NativeIDEA `v0.1.5`**，该版本已修复 `java-debug`、`jdtls` 与 `groovy` 等全目录下载解析并加固了 Windows `.cmd`/`.bat` 定位。

## macOS 桌面启动后找不到 `mvn`、`go` 或 `JAVA_HOME`

NativeIDEA 自 `v0.1.1` 起在 macOS GUI 启动时自动加载登录 Shell 环境变量。如使用 `sdkman`、`mise`、`asdf` 或 `jenv`，请确保在 `~/.zprofile`（或 `~/.bash_profile`）中完成初始化，或在 **设置 › 语言与框架** 中显式指定 SDK 路径。

## 插件升级或卸载后提示 `PendingRestart`

Go `-buildmode=c-shared` 编译型插件遵循 `unload_policy: resident` 策略：禁用时会立即卸载全部宿主视图与动作；升级或删除时则会安全暂存变更并在顶部显示高亮 **Restart IDE** 按钮，重启后即刻切换至新版本。
