---
title: "Development Setup"
description: "Clone nativeidea-dev/nativeidea, run in native desktop development mode with Go 1.27.4+ and go tool nsgo, and cross-check all 6 targets."
eyebrow: "Start"
section: contribute
---

## Prerequisites

- **Go 1.27.4** or newer (`go tool nsgo` resolves the NSGo version pinned in `go.mod` automatically).
- Git and standard OS desktop SDKs (Xcode Command Line Tools on macOS).

## Clone & Run Locally

```sh
git clone https://github.com/nativeidea-dev/nativeidea.git
cd nativeidea
go tool nsgo dev
```

## Verify Across All 6 Desktop Targets

```sh
go vet ./...
go test ./...
go tool nsgo check -jobs 1 -target macos_arm64,macos_x64,windows_x64,windows_arm64,linux_x64,linux_arm64
```
