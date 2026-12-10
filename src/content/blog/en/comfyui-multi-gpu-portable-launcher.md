---
title: "Portable Multi-GPU ComfyUI Launcher: SQLite Isolation, Relative Paths & MinGit"
description: "Running multiple ComfyUI instances across hybrid NVIDIA and external AMD/Intel GPUs without database lock crashes, hardcoded paths, or system Git dependencies."
pubDate: 2026-07-18
lang: en
translationKey: "comfyui-multi-gpu-portable-launcher"
tags: ["ComfyUI", "Python", "Windows", "Desktop"]
draft: false
---

Running two ComfyUI instances side by side on a hybrid GPU setup (for example, an internal NVIDIA GPU paired with an external desktop card) usually breaks before the first workflow even starts. Both instances fight over the same SQLite database and relative environment assumptions.

To keep every setup genuinely portable across drives and machines, I built a compact Windows launcher focused on four practical fixes.

## 1. Per-GPU SQLite Lock Isolation

Modern ComfyUI and ComfyUI-Manager share a default SQLite database path. Launching two instances concurrently triggers immediate `comfyui.db.lock` contention and crashes startup.

The launcher isolates each backend profile (`nvidia`, `amd`, `intel`) by injecting `--database-url sqlite:///user_{platform}/comfyui.db` at launch time, separating user state, workflows, and manager caches cleanly per GPU target.

## 2. True Relative Portability & Embedded MinGit

Most community bundles break as soon as the folder moves to another drive letter:

1. <b>Relative working directory anchoring</b>: every generated launch script starts with `cd /d "%~dp0"`, keeping Python virtual environments, caches, and extra model configs purely relative.
2. <b>Zero-install portable Git</b>: on clean Windows machines without global `git.exe`, ComfyUI-Manager fails with `WinError 2`. The launcher auto-mounts portable MinGit and injects its binary paths before spawning update subprocesses.

## 3. Clean Process Supervision & Log Filtering

Instead of heavy desktop toolkits that stall on COM bridges while streaming logs:

- A minimal Python 3.12 + local Flask service manages subprocess lifecycles, while a zero-framework web UI polls logs with quick `DEBUG / INFO / WARNING / ERROR` level filters;
- Wrapped with `pywebview` and `pystray` so closing the window minimizes to the system tray, while an explicit exit cleanly terminates the entire child ComfyUI process tree.
