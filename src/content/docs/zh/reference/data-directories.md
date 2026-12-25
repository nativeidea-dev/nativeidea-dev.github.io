---
title: "数据目录与安全边界"
description: "了解 NativeIDEA 配置、临时文件、插件隔离数据/缓存目录、HTTP 历史记录位置及核心安全边界。"
eyebrow: "参考"
section: guides
---

## 应用存储与权限隔离

NativeIDEA 将用户偏好、项目信任记录、Scratch 临时文件、HTTP 历史（每项目保留最近 100 条）、远程文件缓存及已安装插件存放在各操作系统标准用户应用数据目录中：

- **插件目录隔离（`v0.1.4+`）**：每个原生插件均分配 `0700` 防软链的专属 `data_dir` 与 `cache_dir`。
- **系统钥匙串存密**：HTTP 代理密码与插件密钥（`nativeidea.secrets.v1`）均加密存入操作系统钥匙串，并按 `plugin:<id>:` 前缀严格隔离。
- **`os.Root` 根约束文件操作**：所有项目读写与插件虚拟文档均经 Go 标准库 `os.Root` 执行，防止路径穿越与越界符号链接写入。

完整安全模型请参阅 [安全策略](/zh/contribute/security/)。
