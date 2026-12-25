---
title: "Secrets & SSH Tunnels"
description: "Store plugin credentials in the OS Keychain via nativeidea.secrets.v1 and open zero-key-exposure loopback tunnels via nativeidea.ssh.v1."
eyebrow: "Host Services (v0.4.0)"
section: plugins
---

## `nativeidea.secrets.v1` (Requires `secrets` Permission)

Off-engine host service wrapping the operating system keychain with automatic `plugin:<id>:` namespace isolation so plugins can never read each other's credentials or IDE tokens.

## `nativeidea.ssh.v1` (Requires `ssh_tunnel` Permission)

Reuses NativeIDEA's existing SSH profiles to open authenticated local loopback TCP tunnels (`127.0.0.1:<ephemeral>`) without ever exposing user private keys or passphrases to the plugin. Includes per-plugin tunnel quotas and automatic teardown on deactivation.
