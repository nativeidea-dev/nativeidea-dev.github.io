---
title: "测试与验证"
description: "运行 Go 单元测试、-race 竞态检测以及真实 macOS NSGo 桌面窗口交互测试。"
eyebrow: "规范与测试"
section: contribute
---

## 无头单元测试与竞态检测

```sh
go vet ./...
go test ./...
go test -race ./internal/...
```

## 真实 macOS 原生窗口交互测试

NativeIDEA 内置真实桌面窗口测试，覆盖启动、系统文件夹弹窗取消、编辑/保存/重新打开、Islands 主题、工具窗边栏与保存布局：

```sh
go tool nsgo test -target macos -run '^(TestWorkbenchStarts|TestCancelNativeFolderPanel|TestEditSaveReopen|TestIslandsWindow|TestToolWindowStripeAndLayout|TestToolWindowViewModes|TestSavedToolWindowLayouts)$' ./internal/workbench
```

所有涉及文件写入的测试必须隔离在 `t.TempDir()` 中执行，严禁修改用户真实配置目录。
