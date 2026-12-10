---
title: "给 AI 编程助手加装「插件隔离舱」与「零信任门禁」：Sidecar 与 Hook 状态机实战"
description: "当同时启用多个 MCP 与 AI 插件时，上下文膨胀与误操作风险陡增。分享我如何拆出轻量级插件热切换控制台与方案先行门禁。"
pubDate: 2026-11-18
lang: zh
translationKey: "antigravity-sidecar-and-plan-guard"
tags: ["Antigravity", "Plugins", "Hooks", "Zero Trust"]
repo: "https://github.com/ToruOlenyeva/antigravity-plan-guard"
draft: false
---

在日常深度使用 Google Antigravity IDE 协同写代码和运维时，很快会遇到两个工程矛盾：

1. <b>工具越多，每轮对话白烧的 Token 越贵</b>：做前端项目时不需要挂 HomeLab 与数据库插件，但在全局开关里来回折腾既麻烦又影响多个工作区并开；
2. <b>不能一刀切禁用工具，也不能放任裸写盘</b>：调研阶段希望 AI 自由读文件、查日志，一旦涉及修改文件或跑副作用命令，必须先说清方案并拿到人工确认。

针对这两个痛点，我陆续把对应的能力做成了两个零冗余依赖的独立插件。

## 一、 Plugin Switcher：按项目隔离、零重载热切换

通过原生免构建的 Sidecar 控制台，为不同工作区维护独立的插件/MCP 预设组：

- 切入对应项目时只加载当下真正用得上的插件，闲置上下文自动卸下；
- 通过与宿主运行时交互并在落盘阶段做校验防覆盖，避免重启 IDE 就能完成面板级热切换。

## 二、 Plan Guard：只读全放行 · 写操作与跨区必审批

基于 Antigravity 四事件 Hook 协议写了一层极简状态机：

- <b>只读调研免弹窗</b>：读文件、目录扫描、检索、无副作用查询全部直接放行，调研过程丝滑连贯；
- <b>副作用动作强拦截</b>：凡是写盘、改配置、派发执行子智能体或操作当前工作区之外的路径，PreToolUse 门禁会自动拦截裸调，强制先向用户解释清楚改什么、改哪里，拿到明确授权后再单次放行；
- 同时拦截回复与文档里的异常格式泄漏，确保每一条工程变更都可审、可控、可回溯。
