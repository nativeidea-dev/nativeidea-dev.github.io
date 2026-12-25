---
title: "HTTP & GraphQL Client"
description: "Run .http/.rest requests with environments and cURL paste, inspect GraphQL schemas and introspection, and view responses in Services."
eyebrow: "Tools"
section: guides
---

## HTTP Client (`.http` & `.rest`)

Write version-controlled API requests right next to your code in `.http` or `.rest` files (or scratch HTTP files):

- **Environment Variables**: Select Dev/Staging/Prod environments before executing.
- **Endpoints Autocompletion (`v0.1.5`)**: Autocompletes URL paths discovered by the [Endpoints](/guide/endpoints/) engine.
- **cURL Paste**: Paste any `curl` command directly into an `.http` buffer to convert it cleanly without executing a shell.
- **Response Viewer & History**: Responses appear in **Services** with header/body inspection, search, and project-scoped history (retains latest 100 exchanges). Cross-origin redirects automatically strip `Authorization`, `Cookie`, and `Host` headers.

## GraphQL Workbench

Discovers local `.graphql` / `.gql` schemas and config files, runs queries or selected operations with fragments, generates or refreshes SDL via introspection, and provides schema-backed completion, diagnostics, and declaration jumps. Both clients respect **HTTP Proxy** settings.
