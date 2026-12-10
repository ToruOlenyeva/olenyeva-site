---
title: "Event-Driven Dashboard Sync: Watching Reverse Proxy Configs with systemd.path"
description: "Keeping a self-hosted dashboard panel automatically synchronized with panel site groups, container telemetry badges, and LAN fallback URLs using zero-dependency Python."
pubDate: 2026-12-10
lang: en
translationKey: "homelab-event-driven-dashboard-sync"
tags: ["HomeLab", "1Panel", "Linux", "Automation"]
draft: false
---

Once a home lab grows past a dozen containerized services, keeping a start-page dashboard in sync by hand becomes tedious. Every new reverse-proxy site requires copying public domains, LAN fallback ports, and binding live container metrics—while retired services quietly rot into dead links.

Treating the host panel's website groups as the single source of truth solves this cleanly with ~400 lines of standard-library Python.

## 1. Event-Driven Triggers via `systemd.path`

Instead of burning CPU polling APIs every minute, a `systemd.path` unit watches the host reverse-proxy configuration directory directly. Creating, stopping, or deleting a site triggers an immediate one-shot sync, backed up by a 30-minute timer to refresh container IDs after image upgrades.

## 2. First-Push Defaults Without Clobbering Manual Tweaks

The cardinal rule of dashboard automation is never overwriting customizations you made by hand:

1. <b>Smart first-push defaults</b>: sites backed by a running container (matched by upstream port, hostname, or app name) initialize as `1×2` live container-metric cards, while standalone URLs initialize as `1×1` cards with auto-parsed LAN fallback links;
2. <b>Non-destructive updates</b>: subsequent runs only reconcile URLs, group placement, and rotated container hashes—preserving custom icons, titles, and layout sizes untouched.

## 3. Safe Cleanup Scoped Strictly to Managed Entries

Only cards explicitly tagged as auto-managed are soft-cleaned when a site stops or moves to an archive group, leaving hand-crafted router and hypervisor bookmarks safely intact.
