---
title: "插件快速开始"
description: "使用 nativeidea-plugin-sdk v0.4.0 创建、编译、本地链接并运行你的首个 Go 原生插件。"
eyebrow: "开始"
section: plugins
---

## 1. 引入 Go 插件 SDK

```sh
mkdir nativeidea-hello && cd nativeidea-hello
go mod init example.com/nativeidea-hello
go get github.com/nativeidea-dev/nativeidea-plugin-sdk@v0.4.0
```

## 2. 导出 C 头文件并编译动态库

通过 `pluginapi.CHeader()` 或 `nativeidea-plugin header` 导出 `nsgo_nativeext.h`，使用 `pluginapi.NewClient(caller)` 注册命令或工具窗口，然后编译当前平台共享库：

```sh
CGO_ENABLED=1 go build -buildmode=c-shared -o lib/libhello.dylib .
shasum -a 256 lib/libhello.dylib
```

## 3. 编写双清单并本地链接调试

编写 `nativeidea-plugin.yaml` 与 `nativeext.yaml`（填入动态库 SHA-256），在 NativeIDEA 中打开 **设置 › 插件**，启用 **允许未验证的本地插件** 并点击 **链接本地插件…** 即可免打包实时调试。
