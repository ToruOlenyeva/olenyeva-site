---
title: "Dual-Format Routing Composer: Generating Mihomo (.yaml) & Subconverter (.ini) Together"
description: "Why hand-editing proxy routing configs drifts across devices, and how a visual rule composer keeps native Mihomo YAML and Subconverter INI outputs synchronized."
pubDate: 2026-10-27
lang: en
translationKey: "mihomo-dual-format-rule-composer"
tags: ["Mihomo", "Clash", "Network", "Open Source"]
repo: "https://github.com/ToruOlenyeva/mihomo-rules"
draft: false
---

Maintaining proxy routing rules across multiple clients quickly forks into two incompatible config dialects: native Mihomo `.yaml` for local gateways and `.ini` templates for Subconverter-based mobile clients. Adjusting one service group means editing two files by hand and hoping rule precedence stays aligned.

To eliminate configuration drift, I open-sourced <b>Mihomo Rules</b>, compiling a single visual rule model into both targets simultaneously.

## 1. One Model, Two Clean Outputs

- <b>Native Mihomo `.yaml`</b>: emits valid `proxy-groups`, `rule-providers`, and deterministic ordered `rules` with zero indentation typos;
- <b>Subconverter `.ini`</b>: renders matching `custom_proxy_group` and `ruleset` directives from the exact same group and category definitions.

## 2. Precedence Ordering & Referential Integrity

Two subtle failure modes plague manual configs: misordered `DIRECT` vs proxy rules capturing AI or media traffic prematurely, and dangling group references left behind after renaming or deleting a group.

A visual composer lets you reorder rule priority directly and cascades group renames automatically across every dependent rule, while keeping personal subscription URLs strictly isolated from public rule templates.
