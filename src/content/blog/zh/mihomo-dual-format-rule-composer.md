---
title: "统一多端分流边界：Mihomo (.yaml) 与 Subconverter (.ini) 双格式规则构建器"
description: "手搓 YAML 策略组极易写漏依赖与分流优先级。我如何用可视化编排器同时生成原生 Mihomo 配置与 Subconverter INI 模板。"
pubDate: 2026-10-27
lang: zh
translationKey: "mihomo-dual-format-rule-composer"
tags: ["Mihomo", "Clash", "Network", "Open Source"]
repo: "https://github.com/ToruOlenyeva/mihomo-rules"
draft: false
---

只要手里同时用着不同客户端或第三方订阅转换服务，分流规则就很容易分裂成两套：本地路由想用完整原生 Mihomo YAML，移动端又常依赖 Subconverter 读取 `.ini` 模板，每次增删一个域名或改一遍地区分组都要同步改两头。

为此我做了开源项目 <b>Mihomo Rules</b>，核心思路是把「节点与策略逻辑」收口为同一份结构化模型，再在导出阶段双格式编译输出。

## 一、 单一数据源编译双格式

- <b>Mihomo 原生 `.yaml`</b>：直接输出完整可用的 `proxy-groups`、`rule-providers` 与排好序的 `rules`，避免手改缩进出错；
- <b>Subconverter `.ini`</b>：将同一批策略组、分流集合与默认兜底策略映射为 `custom_proxy_group` 与 `ruleset`，让多端拿到的最终策略行为严格一致。

## 二、 分流顺序与防漏校验

手写规则最容易踩两个隐形坑：一是上层直连/屏蔽规则顺序放反导致流媒体或 AI 域名命中错误分支；二是删除某个策略组后，下层规则里还残留旧名称导致客户端校验报错。

在可视化编排器中，规则优先级支持直接拖拽重排，重命名或移除策略组时会自动联动刷新下游引用；同时把常用节点和私有订阅彻底留在本地渲染与私有存储侧，公开仓库里只保留干净的通用规则骨架与示例占位。
