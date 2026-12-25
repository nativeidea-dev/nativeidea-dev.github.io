---
title: "编辑器与原生预览"
description: "多光标编辑、多栏分屏、基于 nsgo-rich 的原生 Markdown 公式/Mermaid 预览、图像/SVG 查看器与大文件分页十六进制查看器。"
eyebrow: "编辑"
section: guides
---

## 原生文本编辑体验

NativeIDEA 通过 NSGo 原生绘制文本缓冲区，完整支持系统输入法（IME）、多光标编辑、共享文档多栏分屏、`v0.1.5` 视口就绪后零跳滚会话恢复以及基于 `os.Root` 的原子安全保存。

- **编码与 `.editorconfig`**：内置支持 UTF-8、UTF-16LE/BE、GBK、GB18030、Big5、Shift_JIS、EUC-KR、Windows-1252、ISO-8859-1/15 与 KOI8-R，状态栏支持安全重载/转换并优先遵循 `.editorconfig` 字符集规则。
- **LightEdit 模式**：无需打开整个项目即可快速编辑独立文件，完整保留撤销栈、语法高亮与拼写检查。

## 原生 Markdown 预览（`nsgo-rich`）

Markdown 标签页支持 **仅编辑器**、**双栏同步预览** 与 **仅预览** 三种布局，内置同步滚动、选区联动、文本/正则搜索、标题与脚注跳转、粘贴/拖拽本地图片（单张上限 16 MiB）、原生数学公式渲染以及离线 **Mermaid PNG/SVG 导出**。

## 图像、SVG 与二进制 Hex 查看器

- **图像与 SVG**：支持拖拽平移、缩放、原始尺寸、自适应窗口、透明棋盘格背景与 SVG 源码切换编辑（编码体积上限 64 MiB）。
- **大文件与二进制**：二进制文件及超过 **50 MiB** 的文件默认以 64 KiB 分页只读 **Hex 查看器**打开；大文本文件最高支持 512 MiB 只读打开。
