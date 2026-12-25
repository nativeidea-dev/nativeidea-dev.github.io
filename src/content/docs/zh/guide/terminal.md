---
title: "集成终端"
description: "基于 NSGo 原生 PTY 的集成终端，支持 Shell 集成、命令完成通知、统一字体配置与远程 SSH 终端。"
eyebrow: "工具"
section: guides
---

## 原生 PTY 终端会话

**Terminal 工具窗口** 直接运行由 NSGo 托管的真实原生 PTY，默认定位到当前项目根目录，完整支持交互式命令行程序、窗口自适应缩放、多标签页与 `Ctrl+C` 中断。

- **Shell 集成与通知**：在私有临时目录生成启动包装脚本加载你的默认 Shell 配置，上报命令起止与退出码以触发长任务完成通知。
- **统一控制台字体**：在 **设置 › 工具 › 终端（Terminal）** 中统一配置字体、字号与动态行高，同时作用于 Terminal、Run、Debug、Test 与 Build 控制台。
- **远程 SSH 终端**：打开远程 SSH 项目时，终端自动在远端主机项目目录中启动远程 PTY。
