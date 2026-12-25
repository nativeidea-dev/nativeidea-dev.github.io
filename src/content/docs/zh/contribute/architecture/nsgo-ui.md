---
title: "NSGo 渲染与线程模型"
description: "了解 NSGo 响应式绑定、Scope.Post 跨线程回传、防并发重挂载与焦点/IME 稳定性约定。"
eyebrow: "架构"
section: contribute
---

## 引擎线程契约

- 所有 UI 状态变更必须在 NSGo 引擎协程通过 `Scope.Post` 执行。
- 严禁在引擎协程执行阻塞锁、外部命令调用或网络 I/O。
- 使用稳定容器、keyed `core.Each`、`core.Show` 与快照相等性记忆化，确保后台刷新（如 LSP 状态或 Git 轮询）不会重挂载交互按钮或丢弃 `EventPress` 点击事件。
- 多项目 Tab 切换（`v0.1.5`）复用既有视图子树避免节点重建，将切换耗时降至 `1.39 ms`。
