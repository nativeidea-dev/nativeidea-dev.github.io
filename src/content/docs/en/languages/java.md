---
title: "Java, Kotlin & Groovy"
description: "Eclipse JDT.LS, java-analyzer, Java 8/Maven/Gradle/Spring Boot support, Spring Actuator Services, Dependency Analyzer, and MybatisX."
eyebrow: "Core Languages"
section: languages
---

## Language Servers & Debugger

- **Java**: `jdtls` and `java-analyzer`, paired with `java-debug` (JDWP) with automatic pre-build and `vmArgs` forwarding.
- **Kotlin & Groovy**: `kotlin-language-server` and `groovy-language-server` (managed resolution fixed in `v0.1.5`).

## Java 8, Maven, Gradle & Spring Boot

- Auto-matches target JDK from `pom.xml` / Gradle; disables `@argfile` for JDK <= 8 in favor of Classpath Manifest JAR.
- **Dependency Analyzer**: Inspect Maven/Gradle conflicts and apply safe `Exclude` edits.
- **Spring Boot Services (`v0.1.5`)**: Automatic routing into Services with live **Beans / Health / Mappings / Environment** Actuator tabs and Canvas perf monitor.
- **MybatisX Official Plugin**: Bidirectional Mapper ↔ XML jump, SmartJPA SQL gen, and SQL log restoration into the official Database Console.
