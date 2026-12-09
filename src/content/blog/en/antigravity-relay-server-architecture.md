---
title: "Decoupling the ACP Runtime: Designing Antigravity Relay Server as a Zero-Dependency Gateway"
description: "How a pure Node.js 22 Docker microservice handles multi-account CloudCode routing, ELF64 OAuth extraction, and failover without touching ACP host containers."
pubDate: 2026-12-08
lang: en
translationKey: "antigravity-relay-server-architecture"
tags: ["Antigravity", "ACP", "Docker", "Node.js", "Architecture"]
repo: "https://github.com/ToruOlenyeva/antigravity-relay-server"
draft: false
---

When deploying web-based agent runtimes such as Open-Terminal, Zed, or JetBrains ACP harnesses on Linux servers, bundling account switching logic inside the host container quickly turns into a maintenance burden. Every upstream container upgrade breaks custom patches, and mounting `docker.sock` introduces unnecessary privilege risks.

To keep runtimes clean and replaceable, I extracted account pooling and quota routing into a standalone microservice: <b>Antigravity Relay Server</b>.

## 1. Why Strict Decoupling Matters

1. <b>Works with Any ACP Host</b>: Any process running the official unmodified `agy acp` binary integrates immediately via `--cloud_code_endpoint http://relay-host:8091`. Zero framework patches required.

```bash
docker compose up -d
agy acp --cloud_code_endpoint http://127.0.0.1:8091
```
2. <b>Equal Pool with Transparent Passthrough</b>: There are no primary or secondary slot hierarchies. When all accounts are removed from the pool, port `8091` transparently forwards traffic directly to upstream Google CloudCode.
3. <b>Minimal Footprint</b>: Written in pure Node.js 22 ESM with <b>zero external npm dependencies</b>, using roughly 20 to 25 MiB of container memory on `node:22-alpine`.

## 2. Core Engineering Mechanics

### Dynamic ELF64 OAuth Discovery

Hardcoding OAuth client credentials in open-source code is fragile. In Go binaries, string literals are grouped by length inside `.rodata`, often separating a client ID and its 35-character secret by over 800 KB. Instead of brittle byte-window heuristics, the server mounts the host `agy` binary read-only (`:ro`), indexes candidate strings in `.rodata`, and scans `.text` for x86-64 RIP-relative `LEA` instructions within a `256`-byte initialization window to pair them accurately.

### Go `proto3` Zero-Value Recovery & Dual-Layer Routing

When upstream quota buckets drop to zero, Go `proto3` omits `remainingFraction` entirely from JSON responses. The prober detects buckets carrying a valid `resetTime` with an omitted fraction and resolves them explicitly as `0%` instead of mistaking exhaustion for `100%`.

On the proxy path, each model can follow auto-polling, tier preference (`Paid Pro`, `Trial Pro`, `Free`), or account pinning, while recursively stripping mismatched `thoughtSignature` fields across account hops.

### Encrypted Vault & Port Isolation

- Refresh tokens are encrypted at rest with <b>AES-256-GCM</b> using a CSPRNG 32-byte key (`0600`) and atomic file renames.
- Control plane (`8089`) and data plane (`8091`) run on separate listeners: the UI supports forward-auth proxies (`AUTH_MODE=proxy`) or timing-safe HMAC-SHA256 session cookies (`AUTH_MODE=password`), while proxy port `8091` stays strictly confined to loopback or private Docker networks.

## 3. Terms of Service & Compliance Boundary

Just as critical as engineering resilience is respecting platform boundaries. This gateway is intended strictly for personal quota monitoring with the <b>official unmodified `agy` CLI (`agy acp`)</b>. Repurposing personal OAuth credentials inside unsupported third-party harnesses or proxy bridges (such as `dsh` or `OpenClaw`), or sharing and reselling consumer entitlements, violates Google Antigravity Terms of Service and risks `403` enforcement or account suspension.
