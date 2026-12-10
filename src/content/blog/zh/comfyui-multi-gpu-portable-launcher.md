---
title: "混合显卡 ComfyUI 绿色便携启动器：SQLite 锁隔离、纯相对路径与便携 MinGit"
description: "在同一台 Windows 主机上混插 NVIDIA 与外接 AMD/Intel 显卡双开 ComfyUI 时，如何彻底解决 SQLite 死锁、路径写死与便携 Git 找不到的问题。"
pubDate: 2026-07-18
lang: zh
translationKey: "comfyui-multi-gpu-portable-launcher"
tags: ["ComfyUI", "Python", "Windows", "Desktop"]
draft: false
---

笔记本自带独立显卡、桌面再接一块外置 GPU 跑图时，最让人头疼的不是模型加载慢，而是两套 ComfyUI 实例抢同一个配置文件和数据库，一双开就直接报错锁死。

为了让不同显卡环境都能做到「拷到任意盘符即开即用」，我写了这套轻量的便携启动器，核心只解决四件底层小事。

## 一、 双开 SQLite 死锁隔离

新版 ComfyUI 与 ComfyUI-Manager 默认共用固定位置的 SQLite 数据库文件。两个实例同时写入时，立刻会因为 `comfyui.db.lock` 争抢而崩溃。

解法非常直接：启动器按当前选中的显卡平台（如 `nvidia` / `amd` / `intel`）动态注入独立的 `--database-url sqlite:///user_{platform}/comfyui.db` 参数，从进程启动入口把状态文件与插件缓存彻底拆开。

## 二、 100% 纯相对路径与便携 MinGit

很多一键包只能在作者原本的盘符下运行，一旦整包拷贝到移动硬盘或换个目录就报错：

1. <b>批处理自适应定位</b>：所有动态生成的启动脚本统一在首行注入 `cd /d "%~dp0"`，并把虚拟环境、模型映射和日志缓存全部改写为相对路径。
2. <b>免安装便携 Git 挂载</b>：目标机器如果没装全局 Git，管理器一键更新会直接抛出 `WinError 2`。启动器会在初始化阶段自动挂载便携版 MinGit，并在调用更新子进程前修补环境 `PATH` 与 `CreateProcess` 寻址逻辑，确保零环境依赖也能顺利拉取节点更新。

## 三、 托盘常驻与轻量前端

为了避免 GUI 框架桥接阻塞标准输出流：

- 后端采用轻量的 Python 3.12 + 本地 Flask 服务接管进程生命周期，前端用纯原生 HTML/JS 做 HTTP 轮询与 `DEBUG / INFO / WARNING / ERROR` 分级过滤；
- 窗口通过 `pywebview` 承载并配合 `pystray` 收进系统托盘——点击关闭默认最小化后台运行，只有右键「彻底退出」时才会把所有由启动器拉起的 Python 子进程树一并回收，不留僵尸后台。
