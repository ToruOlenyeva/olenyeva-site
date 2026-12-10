---
title: "Plugin Isolation & Zero-Trust Gatekeeping for AI Coding Agents"
description: "Fighting context bloat and unreviewed file mutations with a zero-build Sidecar plugin switcher and a read-first PreToolUse approval hook."
pubDate: 2026-11-18
lang: en
translationKey: "antigravity-sidecar-and-plan-guard"
tags: ["Antigravity", "Plugins", "Hooks", "Zero Trust"]
repo: "https://github.com/ToruOlenyeva/antigravity-plan-guard"
draft: false
---

Power users of AI coding environments run into two opposing tensions quickly:

1. <b>Context bloat</b>: keeping infrastructure, browser, and database MCP servers enabled globally burns tokens on every turn when you only need local web tooling;
2. <b>Read vs. write trust boundaries</b>: disabling tools outright cripples codebase exploration, yet letting an agent execute unreviewed writes or shell side effects across workspaces invites silent mistakes.

I split those concerns into two focused, lightweight plugins for Google Antigravity 2.0.

## 1. Per-Workspace Plugin Presets (`antigravity-plugin-switcher`)

A zero-build Sidecar panel isolates plugin presets per workspace so unrelated MCP servers stay unloaded during regular coding sessions, switching cleanly without heavy project reloads.

## 2. Read-Freely, Gate-All-Writes Hook (`antigravity-plan-guard`)

Implemented as a compact state machine over the IDE hook lifecycle:

- <b>Zero friction during research</b>: file reads, searches, and read-only inspection commands run without interruption;
- <b>Explicit gate before mutations</b>: any disk write, stateful command, or cross-workspace action is blocked unless the user has approved the exact change scope in advance—keeping fast exploration intact while guaranteeing zero surprise edits.
