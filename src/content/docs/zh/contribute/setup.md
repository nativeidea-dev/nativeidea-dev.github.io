---
title: "开发环境"
description: "使用 Go 1.27.4+ 与 go tool nsgo 克隆并运行 NativeIDEA，并执行全部 6 个桌面目标的交叉检查。"
eyebrow: "开始"
section: contribute
---

## 前置条件

- **Go 1.27.4** 或更高版本（`go tool nsgo` 自动使用 `go.mod` 锁定的 NSGo 工具链版本）。
- Git 及各平台基础桌面构建工具（macOS 需安装 Xcode Command Line Tools）。

## 克隆并本地运行

```sh
git clone https://github.com/nativeidea-dev/nativeidea.git
cd nativeidea
go tool nsgo dev
```

## 静态检查与全 6 端交叉校验

```sh
go vet ./...
go test ./...
go tool nsgo check -jobs 1 -target macos_arm64,macos_x64,windows_x64,windows_arm64,linux_x64,linux_arm64
```
