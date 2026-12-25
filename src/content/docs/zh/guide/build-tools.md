---
title: "构建工具与依赖分析"
description: "Go 模块、Maven 与 Gradle 深度集成、Java 8/Spring Boot 兼容、动态 Profile 图标与原生依赖冲突分析器。"
eyebrow: "运行与调试"
section: guides
---

## Maven 与 Gradle 依赖分析器

原生双栏 **依赖分析器（Dependency Analyzer）** 专为 Maven（`pom.xml`）与 Gradle（`build.gradle` / `.kts`）打造：

- **依赖冲突检测**：自动标记版本冲突与被覆盖的传递依赖。
- **依赖路径树**：清晰追踪任意三方库被引入模块的完整链路。
- **安全 Exclude 操作**：直接在分析器中对目标构建文件执行安全排除（Exclude）。
- **动态 Maven Profile 根图标**：切换 Maven Profile 时实时刷新项目树中 `Sources`、`Resources`、`Test Resources` 与 `Excluded` 目录根图标。

## Java 8、Maven 与 Spring Boot 深度兼容

- 自动解析 `pom.xml` / Gradle 目标 Java 版本并匹配同大版本 JDK。
- 对 JDK <= 8 自动禁用 `@argfile`，切换为 `-cp` / Classpath Manifest JAR 启动。
- 只读参考 `.idea/misc.xml` 中的 JDK 与默认 Maven Profile；macOS GUI 启动时自动加载登录 Shell 中的 `mvn` 与 `JAVA_HOME`。

## Go Modules、Cargo、npm 等构建工具

同样内置 Go 模块（`go.mod` / `go.work`）、Rust（`Cargo.toml`）、Node/TypeScript（`package.json`）、Python（`pyproject.toml`）、CMake 与 Makefile 构建任务发现。
