---
title: "Security Policy"
description: "NativeIDEA's trust boundaries, rooted file saves, Restricted Mode guarantees, remote server confinement, and vulnerability reporting."
eyebrow: "Start"
section: contribute
---

## Core Trust Boundaries

- **Restricted Mode vs Trusted Projects**: Opening any local folder performs read-only inspection first; builds, LSPs, debuggers, Git writes, and Dev Container lifecycle scripts require explicit Project Trust.
- **Rooted File Operations**: Project files and plugin virtual documents are accessed through Go's `os.Root`, preventing symlink escapes and staging saves atomically with original-byte verification.
- **No Shell Interpolation**: External tools (`git`, `go`, `docker`, `devcontainer`, `wsl.exe`, OpenSSH) receive explicit executable paths and argument vectors (`argv`) rather than shell strings.
- **Cryptographic Verification**: Auto-updates verify **ML-DSA-65 + Ed25519** manifests + SHA-256; official & community plugins verify **Ed25519** `SIGNATURE.json` digests.

## Reporting a Vulnerability

Please report security issues privately through GitHub's **Security › Report a vulnerability** channel on `nativeidea-dev/nativeidea` with affected version, OS/arch, and a redacted minimal reproduction.
