---
title: "小米 15 免 Root 切换 Passkey 通行密钥服务：Android 14–17 零权限实战手记"
description: "不解锁 Bootloader、不装 Shizuku、不申请任何网络权限，如何在 HyperOS / Android 17 上快速切换 Bitwarden 与 Keyguard 通行密钥提供程序。"
pubDate: 2026-11-22
lang: zh
translationKey: "android-passkey-without-root"
tags: ["Android", "Passkey", "Security", "Open Source"]
repo: "https://github.com/ToruOlenyeva/android-credential-switcher"
draft: false
---

自从把自建服务统一接入 Authentik 通行密钥（Passkey）免密登录后，日常同时用到多套密码管理器（例如系统自带服务、Bitwarden、Keyguard）成了高频刚需。

但在部分定制系统（尤其是开启强安全限制的 HyperOS / Android 14–17 机型）上，系统设置里的「密码、通行密钥与自动填充」入口埋得很深，甚至部分入口限制三方快捷切换。为了解决这个痛点，我写了轻量开源小工具 <b>Android Credential Switcher</b>。

## 一、 设计原则：越贴近底层权限，越要极简克制

处理系统级凭据配置最怕「黑盒权限膨胀」。因此这个应用从第一行代码起就定下了三条硬约束：

1. <b>绝不申请网络权限</b>：在 `AndroidManifest.xml` 里完全不声明 `INTERNET` 权限。一个管理通行密钥切换的开关面板，从根上就不该有联网发包的物理能力，任何用户反编译就能审计放心。
2. <b>不依赖 Root 与常驻 Shizuku 服务</b>：只需通过电脑端一行一次性 `adb shell pm grant ... android.permission.WRITE_SECURE_SETTINGS` 授权即可永久生效；此后哪怕关闭「开发者选项」和重启手机，系统级配置读写依然稳定工作。

```bash
adb shell pm grant com.olenyeva.credswitcher android.permission.WRITE_SECURE_SETTINGS
```
3. <b>零 Gradle 直编精简产物</b>：直接对接 Android SDK 工具链与 OpenJDK 编译轻量原生 APK，无多余第三方追踪 SDK。

## 二、 核心实现思路

- <b>系统默认提供程序读/写</b>：通过 `Settings.Secure` 安全读取并切换 `credential_service` 与 `credential_service_primary` 等关键键值，自动识别设备内已注册并实现标准 `CredentialProviderService` 接口的应用包名。
- <b>即时状态核验与回退</b>：切换目标服务后立即回读当前生效主提供程序与启停清单，避免系统拦截静默失败造成界面状态与系统真实行为不一致。
- <b>原生系统设置直达兜底</b>：对于极少数受 OEM 系统签名或特殊策略锁定的子项，提供一键拉起系统原生凭据管理页的回退动作，确保在任何固件版本下都不卡死。

## 三、 使用后最直观的收益

配合家庭环境自建的 `Vaultwarden` 与 `Authentik` Passkey 门禁，切出新测试账号、或者在本地测试不同密码管理器兼容性时，再也不用在系统设置层级里来回翻菜单，打开面板点一下即刻生效，也不用担心为这点小功能把主力手机 Root 或挂一堆常驻提权后台。
