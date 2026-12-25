---
title: "Unit, Race & Native Tests"
description: "Run headless Go unit tests, race-detector suites, and real macOS NSGo desktop window interaction tests."
eyebrow: "Guidelines & Testing"
section: contribute
---

## Headless Unit & Race Tests

```sh
go vet ./...
go test ./...
go test -race ./internal/...
```

## Real macOS Native Window Tests

NativeIDEA includes real desktop window tests exercising startup, folder picker cancellation, editing/save/reopen, Islands themes, tool window stripes, view modes, and saved layouts:

```sh
go tool nsgo test -target macos -run '^(TestWorkbenchStarts|TestCancelNativeFolderPanel|TestEditSaveReopen|TestIslandsWindow|TestToolWindowStripeAndLayout|TestToolWindowViewModes|TestSavedToolWindowLayouts)$' ./internal/workbench
```

Always isolate file-writing tests in `t.TempDir()` and never mutate the user's real home or config directories.
