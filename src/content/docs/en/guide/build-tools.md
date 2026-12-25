---
title: "Build Tools & Dependency Analyzer"
description: "Go modules, Maven & Gradle integration, Java 8/Spring Boot support, dynamic Maven Profile icons, and native Dependency Analyzer."
eyebrow: "Run & Debug"
section: guides
---

## Maven & Gradle Dependency Analyzer

Introduced in `v0.1.3`, the native dual-pane **Dependency Analyzer** inspects Maven (`pom.xml`) and Gradle (`build.gradle` / `.kts`) dependency graphs:

- **Conflict Detection**: Highlights version conflicts and shadowed transitive dependencies immediately.
- **Dependency Path Tree**: Trace every path pulling a library into your module.
- **Safe Exclude Action**: Exclude unwanted transitive dependencies directly from the analyzer with build-file safety checks.
- **Dynamic Maven Profile Icons**: Switching Maven Profiles dynamically updates Project Tree root icons for `Sources`, `Resources`, `Test Resources`, and `Excluded` folders.

## Java 8, Maven & Spring Boot Compatibility

- Automatically resolves target Java version from `pom.xml` / Gradle to match a same-major JDK.
- Disables `@argfile` for JDK <= 8 in favor of `-cp` / Classpath Manifest JAR.
- Reads `.idea/misc.xml` read-only for JDK and default Maven Profile hints, and loads macOS GUI login-shell `PATH` / `JAVA_HOME` automatically.

## Go Modules, Cargo, npm & More

NativeIDEA also provides first-class build and task detection for Go modules (`go.mod` / `go.work`), Rust (`Cargo.toml`), Node/TypeScript (`package.json`), Python (`pyproject.toml`), CMake, and Make.
