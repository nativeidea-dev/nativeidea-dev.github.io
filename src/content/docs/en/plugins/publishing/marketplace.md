---
title: "Publish to Registry"
description: "Register your publisher Ed25519 public key and publish versioned .niplugin releases to nativeidea-dev/nativeidea-plugins."
eyebrow: "Publish"
section: plugins
---

## Static GitHub Registry (`nativeidea-dev/nativeidea-plugins`)

NativeIDEA's marketplace uses an open, auditable static `index.json` registry hosted at [`nativeidea-dev/nativeidea-plugins`](https://github.com/nativeidea-dev/nativeidea-plugins):

1. **Register Publisher Namespace**: Open a PR adding your `<publisher>` entry and Ed25519 public key(s) under `publishers` in `index.json`.
2. **Upload `.niplugin` Releases**: Publish signed per-target `.niplugin` archives to your repository's GitHub Releases.
3. **Add Version Metadata**: Open a PR adding your plugin entry and per-target `url`, `sha256`, and `size` under `plugins` in `index.json`.

Once merged, NativeIDEA's in-IDE Marketplace and this website's [Plugin Marketplace](/plugins/) automatically pick up your plugin.
