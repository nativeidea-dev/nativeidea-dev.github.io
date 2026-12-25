---
title: "安全策略"
description: "了解 NativeIDEA 的受限模式信任边界、os.Root 原子保存、无 Shell 拼接原则、签名校验与漏洞披露渠道。"
eyebrow: "开始"
section: contribute
---

## 核心安全边界

- **受限模式与项目信任**：首次打开任意本地目录仅执行只读扫描；构建、语言服务器、调试器、Git 写入与 Dev Container 生命周期脚本均须显式授予项目信任。
- **`os.Root` 根约束文件读写**：项目文件与插件虚拟文档均经 Go `os.Root` 执行，拒绝越界符号链接，保存时先写入同目录临时文件并在校验原文件基线后原子替换。
- **拒绝 Shell 字符串拼接**：所有外部工具（`git`、`go`、`docker`、`devcontainer`、`wsl.exe`、OpenSSH）均以显式可执行路径与参数数组（`argv`）调用。
- **密码学完整性校验**：应用自动更新验证 **ML-DSA-65 + Ed25519** 签名与 SHA-256；官方与认证社区插件均校验 **Ed25519** `SIGNATURE.json`。

## 漏洞报告

如发现安全漏洞，请通过 `nativeidea-dev/nativeidea` 仓库的 **Security › Report a vulnerability** 私密通道提交，附上受影响版本、操作系统/架构及脱敏最小复现步骤。
