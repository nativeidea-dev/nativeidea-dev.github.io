---
title: "贡献流程"
description: "遵循 AGENTS.md 核心开发规范：离引擎线程模型、中英双语词条、统一 Action 分发与云端 CI 门禁。"
eyebrow: "开始"
section: contribute
---

## 核心开发约定

1. **严禁阻塞 NSGo 引擎协程**：所有文件读写、Git、LSP 与网络操作必须在后台协程执行，通过 `Scope.Post` 回传 UI 变更并丢弃过期请求结果。
2. **单一 Action 实现**：菜单项、工具栏按钮、右键菜单与快捷键统一绑定至同一个稳定 Action ID。
3. **双语词条同步**：所有可见文本与无障碍标签均写入 `locales/en.yaml` 与 `locales/zh-Hans.yaml`，并执行 `go tool nsgo i18n .` 重新生成访问器。
4. **坐标体系边界**：严格区分 Go UTF-8 字节偏移与 NSGo 0-based 行号 / UTF-16 列号，在 LSP/DAP 适配器层完成转换。
5. **云端 CI 门禁**：所有 PR 均须通过全 6 端交叉检查与分片 `-race` 测试。
