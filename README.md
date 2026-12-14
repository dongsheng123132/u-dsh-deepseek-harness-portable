# U-DSH Portable — DeepSeek Harness Portable / USB Edition (Windows + macOS, exFAT-ready)

<div align="center">

**A full DeepSeek AI assistant in your pocket: unzip and run on any Windows or Mac, with credit out of the box.**

**作者 / Author：He Fangsheng (贺方升 / 贺去病; also known as Dosen) · [hequbing.com](https://www.hequbing.com)** — 开源项目总览：[hequbing.com](https://www.hequbing.com/#p-u-dsh) · 全部仓库：[GitHub @dongsheng123132](https://github.com/dongsheng123132)

[![Latest Release](https://img.shields.io/github/v/release/dongsheng123132/u-dsh-deepseek-harness-portable)](../../releases/latest)
[![Release Date](https://img.shields.io/github/release-date/dongsheng123132/u-dsh-deepseek-harness-portable)](../../releases)
[![GitHub Downloads](https://img.shields.io/github/downloads/dongsheng123132/u-dsh-deepseek-harness-portable/total)](../../releases)
[![Tests](https://img.shields.io/github/actions/workflow/status/dongsheng123132/u-dsh-deepseek-harness-portable/ci.yml?label=tests)](../../actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Platform](https://img.shields.io/badge/platform-Windows%20x64%20%2B%20macOS-lightgrey)](#scope)

[简体中文](README.zh-CN.md) · [Download latest](../../releases/latest) · [Beginner's guide (中文)](docs/新手教程.md) · [FAQ](#faq)

</div>

---

> **No-install portable build of DeepSeek Harness (DSH)**: unzip and run. **No Node.js, no npm, no
> kernel download.** Drop it on a USB stick or external drive, double-click on any Windows PC or Mac,
> and your sessions, credentials and workspace travel with the folder — nothing lands on the system disk.

## Which build should I download?

| | **v0.4.1 WebUI (recommended)** | v0.2.0 Electron (desktop app) |
|---|---|---|
| Interface | Browser UI (auto-opens) | Desktop app (`U-DSH Portable.exe`) |
| OS | **Windows x64 + macOS arm64** (Apple Silicon) | Windows x64 only |
| USB filesystem | **exFAT or NTFS** (exFAT verified — works on the same stick for Windows and Mac) | NTFS only |
| Launch | Double-click `启动 U-DSH Web.bat` (Win) / `启动 U-DSH Web.command` (Mac) | Double-click `U-DSH Portable.exe` |
| Download | `U-DSH-WebUI-Portable-0.4.1-mac.zip` / `-win.zip` ([latest release](../../releases/latest)) | `U-DSH-DeepSeek-Harness-Portable-0.2.0-Windows-x64.zip` ([v0.2.0 release](../../releases/tag/v0.2.0)) |

**Pick the WebUI build** if you want one download that runs on both Windows and Mac and works from an
exFAT-formatted USB drive (the format both systems can read/write). The Electron build is kept for
users who prefer a desktop window on Windows/NTFS.

## Why U-DSH?

| | U-DSH Portable | Other DSH desktop / portable builds |
|---|---|---|
| Install | Unzip, double-click — nothing to install | Installer, or a DIY Node + npm setup |
| API key | **Credit included**, no signup (Xiapan Cloud device wallet) — both WebUI and Electron builds | Register at platform.deepseek.com → top up → copy & paste a key |
| Portability | Sessions/config/credentials live in the folder; move between compatible PCs (don't run two PCs on one stick at once) | Data scattered across each PC's `%USERPROFILE%` |
| Offline | Kernel ships inside the package; first launch needs no network | Usually downloads a runtime or kernel first |
| System footprint | No registry writes, no env changes; delete the folder = clean uninstall | Regular installs write the registry and leave caches |

**What makes it different: the Electron build comes with credit — no API key signup.**

Every other DSH portable/desktop build asks you to register at platform.deepseek.com, top up, copy an
API key and paste it back — the steepest drop-off in the whole funnel. The **Electron desktop build**
ships the **Xiapan Cloud device wallet**: on first launch it issues a key for this device and wires it
up automatically, so you can just start chatting. Top up with one click, or swap in your own key.

**Since v0.4.0 the WebUI portable build ships the same device wallet**: the first launch claims a
Xiapan Cloud key and wires up the models automatically, and opens the top-up page when the balance
is zero. Double-click **钱包 (Wallet)** any time to check balance, rotate the key, or paste your own.

### What "easy on the USB stick" actually means

The engine never runs from the stick: on first launch it is installed to the host machine
(`%LOCALAPPDATA%\U-DSH\engine\<version>` / `~/Library/Caches/U-DSH/engine/<version>`), and only user
data stays on the stick. Measured: while the kernel runs, its executable and dependencies are all on
the host; the stick has 17 open files, all under `data/dsh-home`; an idle 90-second run writes **224 KB**.

So it is **not zero writes**. The stick still takes data writes, and exFAT has no journaling — pulling
the stick mid-write can corrupt session files. Back up regularly with
`node scripts/backup-dsh-home.mjs --root <package root> --to <host dir>`, eject safely, and never run
the same stick on two PCs at once (the launcher warns if it detects that).

## Features

- ✅ **Zero-install portable** — bundled Node.js runtime plus the complete `@deepseek-ai/dsh`
  dependency closure; the target machine needs nothing preinstalled
- ✅ **Works offline** — the kernel ships inside the package; first launch needs no network
- ✅ **Credit out of the box** — device wallet, no signup, no API key hunting
- ✅ **USB portable** — sessions, settings, credentials and workspace all live next to the executable
- ✅ **Leaves no trace** — no registry writes, no environment changes, nothing in `%USERPROFILE%`
- ✅ **Headless-callable** — every business action has a stable Action ID for CLI / MCP / API
  (ActionParity AP-2)
- ✅ **MIT licensed** — the client is fully auditable and self-buildable

## Quick start

**WebUI build (v0.4.1, recommended):**

1. Grab `U-DSH-WebUI-Portable-0.4.1-mac.zip` (macOS) or `-win.zip` (Windows) from [Releases](../../releases/latest)
2. Unzip to a USB stick, external drive or local folder (**exFAT or NTFS both work**)
3. Windows: double-click `启动 U-DSH Web.bat` · macOS: double-click `启动 U-DSH Web.command`
4. Your browser opens the DeepSeek Harness web UI; data lives in `u-dsh/data/dsh-home` on the drive

**Electron build (v0.2.0):**

1. Grab `U-DSH-DeepSeek-Harness-Portable-0.2.0-Windows-x64.zip` from the [v0.2.0 release](../../releases/tag/v0.2.0) — this build is not part of the newer releases, so `releases/latest` does not carry it
2. Unzip to a USB stick, external drive or local folder (**USB drives must be NTFS** — see [FAQ](#faq))
3. Double-click `U-DSH Portable.exe`

> 📖 First time? The [beginner's guide](docs/新手教程.md) walks through download → USB prep → first chat, step by step (in Chinese).

> ⏳ **First unzip is slow.** The package contains tens of thousands of small files; on a slow drive
> this can take upwards of ten minutes. Startup afterwards is instant. Unzip to a local disk first,
> confirm it runs, then copy the folder to your USB drive.

## Scope

**WebUI build (v0.4.1): Windows x64 + macOS arm64 (Apple Silicon)** — one package, dual platform.
**Electron build (v0.2.0): Windows x64 only.** Intel Macs are not supported yet: the macOS package
ships an arm64 Node runtime only, and an Intel Mac cannot run an arm64 binary. Linux is not
supported; those build targets are gated off so a kernel-less package can never be produced by accident.

U-DSH Portable is unofficial. It does not modify the DSH Web UI or duplicate its business logic; it
reuses the official [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) and the
community [deepseek-harness-desktop](https://github.com/steven-kid/deepseek-harness-desktop), adding
only portable data boundaries, the vendored kernel, the device wallet and a headless action interface.

## Thin shell, replaceable kernel

The kernel (a pinned Node runtime plus the full `@deepseek-ai/dsh` dependency closure) ships inside the
release package. **On first launch it installs itself to the host computer** (default), so later
launches are fast local-disk starts — the USB stick only carries data. Durable data always stays on
the USB drive:

| Location | Contents | Travels with USB |
|---|---|---|
| `U-DSH/data/dsh-home/` | DSH config, sessions, skills, and state | Yes |
| `U-DSH/data/u-dsh-state/device-wallet.json` | Five-field wallet transaction state | Yes |
| `%LOCALAPPDATA%/U-DSH/engine/<dsh-version>/` · `~/Library/Caches/U-DSH/engine/<dsh-version>/` | Installed Node runtime + DSH closure | No |
| `%LOCALAPPDATA%/U-DSH/` | Electron cache and logs | No |

Where the engine goes is configurable via `UDSH_ENGINE_MODE`:

- `auto` (default) — always install to the host (`%LOCALAPPDATA%` / `Library/Caches`); it never guesses from drive capacity. Use `drive` (or `UDSH_FORCE_DRIVE_ENGINE=1`) to keep the engine on the stick.
- `host` — always install to the host (`%LOCALAPPDATA%` / `Library/Caches`).
- `drive` — install to `<drive>/engine/<dsh-version>` (portable HDD/SSD).
- `temp` — copy to the system temp dir and remove on exit (install-sensitive machines).
- `usb` — run straight from the USB stick (slowest, zero install); with the single-archive package it falls back to `temp`.

Every install is version-isolated and atomic (`engine/<dsh-version>/`; reuses on the second launch).
End-user machines never run npm and never download a byte: startup resolves the bundled kernel and
copies it locally once (package identity/version/entry/required-peer checks, fully offline).
[`config/runtime-channel.json`](config/runtime-channel.json) is the single version source; the Node
archive is SHA-256 verified and the DSH root package integrity is checked against official npm
metadata — both at build time. Update checking reports npm tags but never installs anything; when the
network is unreachable it degrades to "unknown" without failing startup. See
[`docs/vendored-kernel.md`](docs/vendored-kernel.md).

## Device wallet

The first online launch requests a random Xiapan Cloud key, stores wallet state on the USB drive, and configures DSH through one `.credentials.yaml`/`settings.yaml` adapter. The wallet UI supports balance checks, copy, recharge, verified key adoption, two-phase key rotation, and local-only wallet removal.

Xiapan Cloud is the ready-to-use default for new users, not an exclusive provider. The official DSH provider settings remain available for DeepSeek's official API or other OpenAI-compatible services, and an existing non-Xiapan default provider is never overwritten.

Storage corruption, a read-only USB drive, or temporary network failure does not block DSH startup. Administrative secrets and balance authority must remain server-side because all client code is inspectable.

## Machine interface (ActionParity)

GUI and CLI share one headless action core. The Windows package includes `U-DSH-CLI.cmd` at its root:

```powershell
.\U-DSH-CLI.cmd list --json
.\U-DSH-CLI.cmd wallet.status --json
```

Secrets are rejected in command-line flags and ordinary JSON output. Adopt a key through stdin or a file:

```powershell
'{"apiKey":"sk-..."}' | .\U-DSH-CLI.cmd wallet.key.adopt --input-json - --json
```

Destructive CLI actions require an explicit `--yes`.

## Develop and build

Node.js 22+ is required:

```powershell
npm install
npm test
npm run action-parity:check-generated
npm run action-parity:verify
npm run shadowfork:contract
npm run prepare:vendor   # build machine only: stages the Node runtime + DSH closure into vendor/
npm run dist:portable    # gated by prepare-vendor --check; refuses to build a shell without the kernel
```

The result is `dist/U-DSH-DeepSeek-Harness-Portable-<version>-Windows-x64.zip`. Building the vendor closure requires network access on the build machine; the packaged app runs fully offline (device-wallet features excepted).

## Forking with ShadowFork

- [`.shadowfork/profile.yaml`](.shadowfork/profile.yaml) records U-DSH's customizations relative to the community desktop upstream.
- [`.shadowfork/upstream.yaml`](.shadowfork/upstream.yaml) publishes U-DSH's downstream derivation contract: identity fields, protected boundaries, extension points, and attribution.

Prefer additions under [`src/extensions/`](src/extensions/), change the pinned kernel only when building a new release, and regenerate rather than manually edit ActionParity outputs.

## FAQ

<details>
<summary><b>Why must the USB drive be NTFS? Won't exFAT work?</b></summary>

It depends on the build you use. The **Electron desktop build (v0.2.0)** needs NTFS: DSH creates a
directory junction under its data directory on every launch, and exFAT/FAT32 cannot hold one — it
fails with <code>EISDIR</code>. The Electron build probes for this before starting and tells you to switch
to NTFS instead of throwing a raw error at you.

The **WebUI build (v0.4.1)** runs from **exFAT or NTFS** — verified on an exFAT-formatted USB drive
(Windows). exFAT is what lets one USB stick work on both Windows and Mac without reformatting.
Back up the drive before reformatting.
</details>

<details>
<summary><b>Why is the first unzip so slow?</b></summary>

The package carries DSH's full dependency closure — tens of thousands of small files. The bottleneck
is file count, not size, so a slow drive can take ten minutes or more. That is the price of "nothing
to install, works offline": we ran the install at build time so you never have to. Every launch after
that is instant.
</details>

<details>
<summary><b>Can I use my own API key instead of your credit?</b></summary>

Yes. The wallet page has a "use an existing key" option, and you can switch back at any time.
</details>

<details>
<summary><b>Does it write anything to my machine?</b></summary>

No registry writes, no environment changes. Sessions, settings, credentials and workspace all live
next to the executable — deleting the folder is a complete uninstall. (Electron's own window cache and
logs go to the system cache directory and contain no credentials.)
</details>

<details>
<summary><b>Something broke — how do I report it? Where are the logs?</b></summary>

Right-click the tray icon -> "Report a problem", or use the button on the wallet page. It gathers
the version, kernel status and a log excerpt (<b>keys redacted</b>) and opens a pre-filled GitHub
issue; just add a sentence describing what happened. To read the logs yourself: <code>Win + R</code> ->
<code>%LOCALAPPDATA%\U-DSH\logs</code>. They live in the system cache directory and do <b>not</b> travel with the USB drive
(they contain no credentials).
</details>

<details>
<summary><b>Is this official?</b></summary>

No. This is an independent community distribution, not affiliated with DeepSeek.
</details>

## Sources and licenses

U-DSH Portable is **MIT licensed** — use, modify, sell and redistribute the client freely.
The desktop base and official DSH are MIT-licensed; the vendored ActionParity snapshot is retained
under Apache-2.0. The release package includes libvips (LGPL-3.0-or-later), shipped as replaceable
standalone DLLs. See [NOTICE.md](NOTICE.md) and [third-party-licenses](third-party-licenses) for full
attribution and verbatim license texts.

### Trademarks

The MIT license covers the **code**, not the names or logos.
**U-DSH**, **U-Claw**, **Xiapan Cloud / 虾盘云** and the associated icons are project trademarks and
are *not* granted along with the code license.

Fork it, modify it, sell it — but please **ship under your own name and icon**. Don't distribute your
build as U-DSH or Xiapan Cloud: users would mistake it for this project and send you our support load
(and us yours). Xiapan Cloud credit is served only to official builds.

<!-- xlink:related -->

## 相关项目

- [U-Claw 虾盘](https://github.com/dongsheng123132/u-claw): 便携 U 盘工作空间，让配置、记忆与会话随身带走。公开源码，持续迭代。
- [CliFleet](https://github.com/dongsheng123132/clifleet): 原名 OpenCodex。以项目文件夹为起点，在同一工作台分屏运行 AI 编程终端；轻量原生桌面应用，持续迭代中。
- [Harness Doctor](https://github.com/dongsheng123132/harness-doctor): 只读检查 DSH、Claude Code、Codex 与 OpenClaw 的路径、版本和环境，生成脱敏支持包。

全部项目见[官网项目索引](https://www.hequbing.com/#p-u-dsh)。
