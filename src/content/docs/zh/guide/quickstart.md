---
title: "快速上手"
description: "在几分钟内打开项目、配置项目信任、一键安装托管语言服务器并运行调试你的首个程序。"
eyebrow: "开始"
section: guides
---

## 1. 打开或克隆项目

启动 NativeIDEA 后，在 **欢迎页（Welcome）** 可以快速完成以下操作：

- **打开（Open）**：选择任意本地目录（Go 模块、Java Maven/Gradle、Python、TypeScript、Rust、C/C++ 或多仓库工作区）。
- **新建项目（New Project）**：在暂存目录中安全脚手架初始化并支持 Git 初始化。
- **克隆仓库（Clone Repository）**：直接使用 Git 克隆远程仓库并支持子模块。
- **LightEdit**：无需创建项目即可快速编辑零散文本或配置文件。

## 2. 项目信任与受限模式

首次打开未知目录时，NativeIDEA 会弹出安全确认：

- **信任项目（Trust Project）**：允许启动语言服务器、构建工具、运行/调试任务与 Git 写入操作。
- **受限模式（Restricted Mode）**：仅允许浏览、搜索、阅读、编辑和保存文件，禁用所有外部命令与 Git Hook 执行。

可随时在 **设置 › 安全 › 项目信任** 中调整授权列表。

## 3. 沿用 IntelliJ IDEA 导航习惯

- 双按 **Shift**（`⇧⇧`）打开 **随处搜索（Search Everywhere）**，支持文件、类、符号、操作以及 `v0.1.5` **Endpoints** 端点标签页。
- 按 `⌘⇧A`（macOS）/ `Ctrl+Shift+A`（Windows/Linux）打开 **查找操作（Find Action）**。
- 按 `⌘1` / `Alt+1` 切换 **项目（Project）** 工具窗，按 `⌥↵` / `Alt+Enter` 唤出意图操作与快速修复。

## 4. 一键安装语言服务器与调试器

点击底部状态栏的 **LSP 状态图标**，即可查看当前文件绑定的语言服务并一键下载安装托管工具链（`gopls`、`jdtls`、`java-debug`、`basedpyright`、`vtsls`、`rust-analyzer`、`clangd` 等 70+ 服务）。

## 5. 运行、调试与 Services 运维

点击 `main()` 或测试函数左侧装订线的绿色运行图标，或打开 **Services 工具窗口** 实时监控 Spring Boot Actuator、Docker/Compose、Tomcat 与 HTTP 请求。
