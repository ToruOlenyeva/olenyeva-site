---
title: "Switching Passkey Providers on Android 14–17 Without Root or Network Permissions"
description: "Building a zero-network, rootless Android credential provider switcher for HyperOS using a one-time WRITE_SECURE_SETTINGS ADB grant."
pubDate: 2026-11-22
lang: en
translationKey: "android-passkey-without-root"
tags: ["Android", "Passkey", "Security", "Open Source"]
repo: "https://github.com/ToruOlenyeva/android-credential-switcher"
draft: false
---

Once self-hosted dashboards move behind Passkey-based WebAuthn SSO, testing or switching between multiple credential managers—such as system defaults, Bitwarden, and Keyguard—quickly becomes a daily routine. On customized Android 14–17 builds like HyperOS, however, credential provider toggles are buried deep inside system menus.

To streamline this without rooting my daily driver, I built <b>Android Credential Switcher</b>.

## 1. Three Non-Negotiable Security Constraints

When an application touches system credential routing, minimalism is the strongest form of trust:

1. <b>Zero `INTERNET` Permission</b>: The manifest deliberately omits network access altogether. A local credential toggle has zero reason to touch sockets, making security auditing trivial.
2. <b>No Root and No Background Shizuku Daemon</b>: A single one-time ADB grant (`WRITE_SECURE_SETTINGS`) gives persistent access across reboots—even after disabling Developer Options afterwards.

```bash
adb shell pm grant com.olenyeva.credswitcher android.permission.WRITE_SECURE_SETTINGS
```
3. <b>Lean Native Packaging</b>: Built cleanly with the Android SDK and OpenJDK without bloated analytics dependencies.

## 2. How It Works Under the Hood

- <b>Direct `Settings.Secure` Orchestration</b>: Reads registered services implementing Android's `CredentialProviderService` contract and updates `credential_service` and `credential_service_primary` cleanly.
- <b>Read-After-Write Verification</b>: Re-reads active provider keys immediately after applying changes so OEM-enforced restrictions surface accurately rather than showing stale UI state.
- <b>Native Settings Fallback</b>: Provides one-tap intent shortcuts to the system credential settings panel if a firmware policy requires manual confirmation.

Paired with self-hosted `Vaultwarden` and `Authentik` Passkeys, switching active providers takes one tap with zero root trade-offs or background battery overhead.
