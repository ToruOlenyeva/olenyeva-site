---
title: "彻底解耦 ACP 运行时：我为什么把 Antigravity 算力网关拆成独立 Docker 微服务"
description: "如何用零外部依赖的 Node.js 22 容器接管 Antigravity CLI 多账号池、ELF64 只读提取与无感故障转移，同时严格遵守官方合规边界。"
pubDate: 2026-12-08
lang: zh
translationKey: "antigravity-relay-server-architecture"
tags: ["Antigravity", "ACP", "Docker", "Node.js", "Architecture"]
repo: "https://github.com/ToruOlenyeva/antigravity-relay-server"
draft: false
---

很多时候，我们在服务端部署 Web Agent 终端（例如 `Open-Terminal`、Zed 或 JetBrains ACP 客户端）时，都会遇到同一个尴尬问题：一旦想把多账号配额监测和选路塞进 Web 框架里，就不得不打补丁、挂 `docker.sock`、改启动脚本，升级一次上游镜像全盘推翻。

于是我把原本服务于桌面端的技术积累抽离出来，做成了完全独立于任何 ACP 宿主的轻量级微服务——<b>Antigravity Relay Server</b>。

## 一、 为什么一定要和 ACP 宿主物理隔离？

1. <b>零侵入接入任意客户端</b>：只要目标客户端能以官方原版 `agy acp` 启动，只需多传一个 `--cloud_code_endpoint http://relay-host:8091` 参数，代理层就会无缝接管上游 CloudCode 请求，与 `open-terminal` 或任何界面框架完全解耦。

```bash
docker compose up -d
agy acp --cloud_code_endpoint http://127.0.0.1:8091
```
2. <b>平等账号池，零账号即透明直通</b>：去掉「主号 / 副号 / 槽位 ID」的人为约束，所有账号直接以邮箱标识平等入池。即使账号池清空到 `0` 个，代理依然保持稳态，自动切换为透明直通上游。
3. <b>极低资源开销</b>：全仓纯 Node.js 22 ESM 实现，<b>零外部 npm 依赖</b>，基于 `node:22-alpine` 构建的容器常驻内存仅约 20–25 MiB。

## 二、 关键工程难点拆解

### 1. ELF64 `.rodata` + `.text` RIP 相对寻址动态提取

服务端如果把第三方客户端凭证硬编码进源码，极不安全且一旦客户端更新就会失效。Linux Go 编译产物通常会按字符串长度把常量拆分放进 `.rodata` 的不同偏移池中，Client ID 与对应的密钥相距可能超过 800 KB，传统的邻近字节扫描根本无法配对。

最终解决方案是只读挂载宿主机原版 `agy` 二进制（`:ro`），先流式索引 `.rodata` 中的候选地址，再扫描 `.text` 段里的 x86-64 RIP 相对寻址 `LEA` 指令，在 `<= 256` 字节的同一初始化指令窗口内精确完成配对，彻底消除硬编码。

### 2. Go `proto3` 零值省略还原与双层路由

上游配额探测响应采用 Go `proto3` 序列化，当某一项配额彻底归零时，`remainingFraction` 字段会被默认省略。若不单独判断，极易把 `0%` 耗尽账号误判为 `100%` 满额。

在探针矩阵中，只要桶内存在有效的 `resetTime` 却缺少 `remainingFraction`，即显式还原为 `0%`；同时在路由层按模型粒度结合「5 小时余量阈值」「周限额最晚重置时间」与「5 小时重置时间」排序选路，并流式剥离跨号切换时错配的 `thoughtSignature` 字段。

### 3. AES-256-GCM 密库与双认证门禁

- 所有 OAuth Refresh Token 均通过首次启动生成的 32 字节随机密钥配合独立随机 12 字节 IV 以 <b>AES-256-GCM</b> 加密持久化，落盘走临时文件与原子重命名。
- 管理控制台（`8089`）与代理数据面（`8091`）物理拆端口：控制面支持前置反代 Passkey 门禁（`AUTH_MODE=proxy`）与内置 `HMAC-SHA256` HttpOnly 会话鉴权（`AUTH_MODE=password`），代理端口则强烈建议仅保留在 `127.0.0.1` 或 Docker 私有内网，绝不直接暴露公网。

## 三、 安全与官方合规红线

在设计阶段就必须把合规边界划清：本工具仅面向个人在<b>官方原版未修改的 `agy acp`</b> 下管理自有配额与异常重试。

依据 Google Antigravity 服务条款，将个人订阅 OAuth 凭据抽离并接入不被官方允许的第三方 Harness、套壳适配器（如 `dsh`、`OpenClaw`）或用于多人共享与商业转售均属违规行为，极易触发 `403` 风控校验乃至账号权限封禁。把边界写进架构文档和首页公告，比单纯堆功能更重要。
