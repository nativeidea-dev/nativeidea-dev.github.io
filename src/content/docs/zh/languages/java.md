---
title: "Java, Kotlin & Groovy"
description: "Eclipse JDT.LS、Java 8/Maven/Gradle/Spring Boot 深度支持、Actuator 服务监控、依赖分析器与官方 MybatisX 插件。"
eyebrow: "主要语言"
section: languages
---

## 语言服务器与调试器

- **Java**：支持 `jdtls` 与 `java-analyzer`，搭配 `java-debug`（JDWP）调试器（含自动预构建与 `vmArgs` 透传）。
- **Kotlin 与 Groovy**：支持 `kotlin-language-server` 与 `groovy-language-server`（`v0.1.5` 已修复托管资产解析）。

## Java 8、Maven、Gradle 与 Spring Boot

- 自动从 `pom.xml` / Gradle 解析目标 Java 版本并匹配同大版本 JDK；JDK <= 8 自动改用 Classpath Manifest JAR。
- **依赖分析器**：可视化排查 Maven / Gradle 版本冲突并执行安全 Exclude。
- **Spring Boot Services（`v0.1.5`）**：自动归入 Services，提供 **Beans / Health / Mappings / Environment** 实时 Actuator 页签与 Canvas 监控。
- **官方 MybatisX 插件**：Mapper ↔ XML 双向小鸟跳转、SmartJPA 生成与 SQL 日志还原联动官方 Database 插件。
