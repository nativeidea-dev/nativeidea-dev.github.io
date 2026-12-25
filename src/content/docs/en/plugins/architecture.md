---
title: "Native C-ABI & Trust Tiers"
description: "How NativeIDEA loads nativeext v1 shared libraries, enforces trust tiers, and binds plugin resources to opaque handles."
eyebrow: "Concepts"
section: plugins
---

## In-Process C-ABI Architecture

NativeIDEA uses NSGo's versioned `nativeext` v1 C-ABI (`abi: { major: 1, minor: 0 }`). All host UI services execute on the NSGo engine goroutine using JSON payloads and opaque `nativeext.Handle` bindings (`BindHandle`), while I/O-heavy services (`nativeidea.secrets.v1`, `nativeidea.ssh.v1`) execute off-engine.

## Three Trust Tiers

| Tier | Verification Requirement |
| --- | --- |
| **Official** | Signed by a registered `nativeidea` publisher Ed25519 key in the registry. |
| **VerifiedCommunity** | Signed by a community publisher's registered Ed25519 key matching `<publisher>.*`. |
| **Unverified (Local Dev)** | Unsigned local plugin explicitly allowed in Settings for development. |
