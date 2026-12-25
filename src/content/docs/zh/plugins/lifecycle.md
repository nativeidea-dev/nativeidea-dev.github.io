---
title: "懒加载、驻留与自动回滚"
description: "了解按需延迟 dlopen 激活、Go 动态库驻留策略、热激活与首启失败自动回滚机制。"
eyebrow: "核心概念"
section: plugins
---

## 按需懒加载

NativeIDEA 启动时不预加载插件动态库，仅在命中 `activation_events`（如 `onCommand:<id>`、`onView:<id>` 或工作区语言命中）时才按需 `dlopen`。

## 驻留策略与安全升级

Go `-buildmode=c-shared` 共享库内嵌 Go 运行时，**必须**声明 `unload_policy: resident`：

- **禁用插件**：立即调用 `Deactivate()` 并解绑所有与 Handle 关联的 UI 贡献。
- **安装插件**：支持流式进度条、后台解包、Ed25519 签名校验与已打开项目热激活。
- **升级与卸载**：先写入只读暂存区并弹出 **Restart IDE** 提示（`PendingRestart`），若新版本首次激活失败将自动回滚至上一个健康版本。
