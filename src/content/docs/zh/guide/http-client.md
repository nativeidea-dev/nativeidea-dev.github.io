---
title: "HTTP 与 GraphQL 客户端"
description: "直接运行 .http/.rest 请求、粘贴转换 cURL、执行 GraphQL 查询与内省，并在 Services 中管理历史记录。"
eyebrow: "工具"
section: guides
---

## HTTP 客户端（`.http` 与 `.rest`）

在项目代码旁或 Scratch 临时文件中编写可纳入版本控制的 API 请求：

- **多环境切换**：执行前快速切换本地/测试/预发环境变量。
- **端点 URL 自动补全（`v0.1.5`）**：自动补全 [Endpoints 端点引擎](/zh/guide/endpoints/) 发现的项目路由路径。
- **cURL 粘贴转换**：将任意 `curl` 命令直接粘贴到 `.http` 文件中即可无 Shell 解析为标准请求语法。
- **响应查看与历史**：响应结果统一归档至 **Services**，支持正文/Header 检索与项目级最近 100 条历史记录；跨域重定向自动剥离 `Authorization`、`Cookie` 与 `Host` 敏感头。

## GraphQL 工作台

自动发现本地 `.graphql` / `.gql` Schema 与配置文件，支持运行选中 Operation 及 Fragment、通过 Introspection 生成或刷新 SDL，并提供 Schema 感知补全、诊断与声明跳转。两类客户端均遵循全局 **HTTP 代理** 设置。
