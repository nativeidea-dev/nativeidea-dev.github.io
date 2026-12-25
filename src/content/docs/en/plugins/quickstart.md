---
title: "Plugin Quickstart"
description: "Scaffold, compile, link locally, and run your first Go native plugin in NativeIDEA using nativeidea-plugin-sdk v0.4.0."
eyebrow: "Get Started"
section: plugins
---

## 1. Install the Go SDK

```sh
mkdir nativeidea-hello && cd nativeidea-hello
go mod init example.com/nativeidea-hello
go get github.com/nativeidea-dev/nativeidea-plugin-sdk@v0.4.0
```

## 2. Export the C Header & Compile

Export `nsgo_nativeext.h` via `pluginapi.CHeader()` or the `nativeidea-plugin header` CLI, implement your `Activate()` handler using `pluginapi.NewClient(caller)`, and compile a shared library:

```sh
CGO_ENABLED=1 go build -buildmode=c-shared -o lib/libhello.dylib .
shasum -a 256 lib/libhello.dylib
```

## 3. Add Dual Manifests & Link Locally

Create `nativeidea-plugin.yaml` and `nativeext.yaml` (recording the SHA-256 hash), then open **Settings › Plugins**, enable **Allow unverified local plugins**, and click **Link Local Plugin…** to test immediately without repacking.
