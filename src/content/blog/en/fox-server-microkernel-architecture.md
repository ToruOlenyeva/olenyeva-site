---
title: "Fox Server Architecture Notes: Rust Microkernel, Single-Source Telemetry & Plugin Slots"
description: "Designing a cross-platform server ops workbench with Tauri v2 and React 19—unifying WebGL multi-terminals, SFTP/Monaco editing, and slot-based extensions."
pubDate: 2026-04-12
lang: en
translationKey: "fox-server-microkernel-architecture"
tags: ["Tauri", "Rust", "Architecture", "Plugins"]
draft: false
---

Managing several cloud VPS instances alongside local lab nodes quickly fragments across separate SSH tabs, standalone SFTP windows, and browser monitoring dashboards. Starting back in April with my earliest `VPS_Cockpit` prototype and refactoring upward, I designed <b>Fox Server</b> (an internal Tauri v2 + Rust 2024 + React 19 workbench) to unify daily operations in one fast native shell.

## 1. Multi-Host Workspaces & Built-In Host Modules

- <b>Three top-level workspaces</b>: WebGL-accelerated multi-tab terminals (with automatic Tmux attach and splits), a streaming SFTP manager paired with an embedded Monaco code editor, and an AI ops assistant gated behind explicit confirmation;
- <b>Eight modular host panes</b>: system overview, block storage, processes, Docker/Podman containers, systemd units, firewall rules, network diagnostics, and user security.

## 2. Single-Source Hardware Telemetry (`telemetryStore`)

Early iterations polled remote `/proc` metrics independently from header widgets, overview cards, and disk panels—multiplying SSH channel overhead for identical data.

Consolidating collection into one centralized `telemetryStore` means CPU, memory, disk, network throughput, and thermal sensors are sampled once per interval and fanned out to every subscriber synchronously.

## 3. Slot-Based Plugins & Asset Isolation

To keep extensions modular without bloating core code, the workbench defines a declarative `PluginManifest` contract with mount slots, per-server visibility toggles, and custom ordering—paired with strict separation between shareable core code and private host inventories.
