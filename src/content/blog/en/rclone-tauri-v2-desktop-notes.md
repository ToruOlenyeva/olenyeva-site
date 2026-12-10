---
title: "Wrapping Rclone with Tauri v2 & React 19: Subprocess Orchestration Notes"
description: "Lessons from building a lightweight desktop client around Rclone—keeping CLI execution, log throttling, and remote credentials cleanly isolated in Rust."
pubDate: 2026-07-22
lang: en
translationKey: "rclone-tauri-v2-desktop-notes"
tags: ["Tauri", "Rust", "React", "Rclone"]
draft: false
---

`rclone` is unmatched for cross-cloud object storage and sync workflows, yet typing repetitive flags and juggling multiple remotes in a terminal quickly wears thin. To make daily sync tasks effortless without sacrificing native footprint, I prototyped a Tauri v2 + React 19 desktop wrapper (OmniSync).

## 1. Why Tauri v2 Over a Bundled Python Runtime

While local Python + `pywebview` wrappers work well for launcher utilities, a filesystem-heavy sync manager benefits directly from Rust on the backend:

- React 19 + Vite stays strictly responsible for presentation, keeping memory usage and bundle size minimal;
- All `rclone` subprocesses (`lsjson`, `sync`, `mount`) live behind typed Tauri commands in Rust instead of passing raw shell strings across UI boundaries.

## 2. Streaming Stats Without Freezing the UI

The first bottleneck in any CLI wrapper is pushing raw verbose stdout lines straight into React state:

1. <b>Structured throttling in Rust</b>: running `rclone` with `--use-json-log` and bounded `--stats` intervals lets the Rust layer parse transfer speeds, ETA, and file counts, emitting compact throttled snapshots to the webview.
2. <b>Clean task cancellation</b>: each running transfer tracks an explicit child handle so aborting a job or quitting the app terminates underlying workers cleanly without leaving orphaned background transfers.

## 3. Keeping Secrets Out of Frontend State

Remote storage credentials remain confined to local `rclone.conf` files read exclusively by the Rust side; the frontend only receives sanitized remote names, backend types, and progress telemetry.
