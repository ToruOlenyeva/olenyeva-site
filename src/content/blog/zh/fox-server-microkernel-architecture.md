---
title: "Fox Server 架构手记：Rust 微内核、单源硬件遥测与开放式插件插槽"
description: "如何用 Tauri v2 + React 19 构建跨平台服务器运维中枢，把 WebGL 多开终端、SFTP/Monaco 编辑器与可插拔运维模块收拢进统一架构。"
pubDate: 2026-04-12
lang: zh
translationKey: "fox-server-microkernel-architecture"
tags: ["Tauri", "Rust", "Architecture", "Plugins"]
draft: false
---

管多台云主机和 HomeLab 节点时，最常见的痛点是工具割裂：SSH 客户端开一排窗口、文件传输切去另一款 SFTP、看容器和硬件温度还得再开网页面板。早在今年 4 月，我从最开始的 `VPS_Cockpit` 原型一路重构演进，搭出了这套尚未正式开源的跨平台运维桌面端——<b>Fox Server</b>（Tauri v2 + Rust 2024 + React 19）。

## 一、 三大全局工作区与 8 个单机运维模块

- <b>全局多主机协同</b>：终端多开（WebGL 渲染 + Tmux 自动附加 + 分屏）、SFTP 文件中枢（流式传输 + 内置 Monaco 编辑器）、以及带人工确认门禁的 AI 运维终端；
- <b>单机深水区模块</b>：把系统概览、存储块设备、进程、Docker/Podman 容器、systemd 服务、防火墙与网络诊断拆成正交模块，按需挂载。

## 二、 单源硬件遥测总线（`telemetryStore`）

早期版本最容易出性能毛病的地方，是概览页、状态栏、磁盘监控各自起一条定时 SSH 命令去轮询远端 `/proc`，同一台主机每秒被重复探测好几次。

后来重构出统一的 `telemetryStore`：所有硬件传感器温度、CPU/内存/磁盘/网络曲线与盘健康状态由<b>唯一数据源</b>集中采样与缓存，再向多个界面组件广播快照——既消除了冗余 SSH 信道开销，也让切换视图时数据完全对齐。

## 三、 开放式插槽插件与严格资产隔离

为了让第三方或个人定制功能不污染核心仓库，我在架构期就定义了 `PluginManifest` 与三态生命周期插槽契约（支持热加载、按主机独立显隐与拖拽排序）；同时在工程规范里强制划分三层资产边界：公共骨架开源安全、私有环境配置彻底外置隔离，不让任何个人主机指纹混进代码历史。
