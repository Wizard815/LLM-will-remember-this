---
title: "RaidLab"
type: resource
resource_kind: system
area: homelab
tags: [wiki, resource, homelab, raidlab]
created: 2026-10-27
updated: 2026-12-06
source: "live-check 2026-12-06"
status: reviewed
related: ["[[Homelab]]", "[[LLM Inference Stack]]", "[[T.I.T.A.N and A.U.T.O]]", "[[FAITH]]", "[[Odysseus]]", "[[LLMWIKI]]", "[[Codebox]]", "[[GitHub Repos]]"]
---

# RaidLab

Wizard's main server and the **production** box ([[Codebox]] is for testing). **Area:** [[Homelab]]

## Hardware

| Part | Detail |
|------|--------|
| Chassis | HPE ProLiant ML350 Gen10 (tower), managed through iLO |
| CPU | 2× Intel Xeon Gold 6152 (88 threads). Both kept after a power analysis showed little saving from downgrading. |
| RAM | 256 GB DDR4 ECC (8 × 32 GB) |
| GPUs | 2× AMD Instinct MI50 32 GB (PCI `88:00.0`, `b1:00.0`) + **Tesla P4** 8 GB (back in since Nov 2026) → [[LLM Inference Stack]] |
| Onboard video | Matrox G200eH3 (iLO) |
| Boot | Unraid USB |

## Software

- **Unraid 7.4.1** with a **custom kernel (6.18.64) that turns on PCIe P2P** for the MI50s. Installed 2026-11-29; the boot menu keeps a stock-kernel fallback. Every Unraid update needs the kernel (and the closed NVIDIA 580 driver for the P4) rebuilt first.
- LAN `<RAIDLAB_LAN_IP>`; a direct 10 GbE link to [[Codebox]]; Tailscale plugin.
- **External access:** Cloudflare Tunnel + Nginx Proxy Manager under `<PUBLIC_DOMAIN>`; local DNS in Technitium.
- **Fans:** `fan-bridge` sets the fan speed over iLO from the GPU temperatures (and knows what Argos has loaded).
- **Logs:** Unraid keeps no syslog across reboots by default; since the crashes of late Nov/early Dec it's mirrored to the flash and a health sampler runs.

## Storage

### Array (XFS, single parity)

| Slot | Drive | Size | Use (2026-12-06) |
|------|-------|------|------|
| parity | Toshiba MG07SCA14TE (SAS) | 14 TB | — |
| disk1 | Water Panther W7214A520ORA014T | 14 TB | 75 % |
| disk2 | Seagate Exos ST8000NM0075 (SAS) | 8 TB | 72 % |
| disk3 | Seagate Exos ST8000NM0075 (SAS) | 8 TB | 66 % |
| disk4 | Toshiba P300 HDWD130 | 3 TB | 56 % |
| disk5 | Seagate Exos ST8000NM0075 (SAS) | 8 TB | 56 % (added since October) |

### Pools (btrfs RAID1)

| Pool | Devices | Size | Used | Purpose |
|------|---------|------|------|---------|
| `cache` | 2× Dell P4510 1 TB NVMe | 932 G | 61 % | appdata, Docker |
| `light` | 2× Samsung 983 DCT 1.92 TB NVMe | 1.8 T | 65 % | model library `LLMBin` |

Shares: `OnePiece` (main data; `HomeLab/` holds this vault's container home, docs, backups), `LLMBin`, `appdata`, `AMP`, `Anderson`, `Transcode`, `Nextcloud` (old data), `backups`, `domains`/`isos`/`system`, `lightspeed`, `lxc`, `minicomputers`, `temp`.

## VMs

| VM | State | Purpose |
|----|-------|---------|
| HA | running | Home Assistant (updated 2026-12-04) |
| PonderingOrb | running | RDP machine, the remote-access entry into the homelab |
| GlaDOS, WindowsServer2025 | off | |

## Docker (≈110 containers, ≈95 running on 2026-12-06)

- **Networks:** `ai_net` (AI and the apps that talk to them) and `proxynat` (behind the proxy) are the only shared networks; every other app gets its own small network. Docker must never auto-pick a range that overlaps the LAN (it once swallowed part of it).
- **One folder per app:** code (a git clone + compose) in `appdata/<app>/`, data beside it or in `appdata/_data/<app>`.
- **All-in-one containers (since 2026-12-04):** FAITH, Overseer (Postgres inside), Milaclone and A.U.T.O each run as one container instead of a stack of sidecars.
- **Autostart:** Unraid's own ordered autostart list holds every container that should start at boot, including compose ones (restart policies alone failed at boot on 2026-12-01).
- **Folders:** FolderView2 groups the containers in the Docker tab.

| Category | Running containers (host port) |
|----------|------------------------|
| **AI / agents** | `argos` (8081) + `argos-postgres` · engines `mx-llamacpp-ssh`, `mx-llamacpp-cuda`, `mx-llamacpp-bonsai`, `quartz`, `llaminar`, `maya`, `whisper-ssh`, `kokoro-tts`, `sc-image-cpp` → [[LLM Inference Stack]] · [[FAITH]] `faith` (8097) · `hermes-studio` (6060, Studio + Hermes agent) · [[Odysseus]] stack (7005) · `alexandria` (8094) · `omi-local` + `omi-audio` · `milaclone` (4321/8383) · `mcp-kanka` · `legendkeepermcp` · `LLMWIKI` (3010/3011, 27123/27124) → [[LLMWIKI]] · `SearXNG` |
| **Homelab ops** | `titan` (8130) + `titan-hands` · `auto` (8140) → [[T.I.T.A.N and A.U.T.O]] · `overseer` (8099) + `overseer-grafana` · `fan-bridge` (5000) · `gpu-status` (8071) · `pondering-orb` (8095) + `uptime-kuma` · `swarmvault` |
| **Code / CI** | `Forgejo` (3030, SSH 222) · runners `forgebot-1`, `forgebot-2` (GPU), `forgeplay-1` · `bmo` + `bmo-docker` → [[GitHub Repos]] |
| **Media** | `binhex-plexpass` · `binhex-sonarr` · `binhex-radarr` · `binhex-readarr` · `binhex-prowlarr` · `bazarr` · `tautulli` · `Seerr` · `Plex-Auto-Languages` · `unmanic` (8888) + `arbiter` (8116) → [[Plex Media Conversion Pipeline]] · `audiobookshelf` · `Tachidesk-Docker` |
| **Downloads / VPN** | `sabnzbdvpn` · `binhex-delugevpn` · `jackettvpn` · `GluetunVPN` (unused) |
| **Network / infra** | `Nginx-Proxy-Manager-Official` · `Unraid-Cloudflared-Tunnel` · `dns-server` (Technitium) · `omada-controller` · `ApacheGuacamole` · `binhex-code-server` · `qdirstat` |
| **Household apps** | `immich` + DB/redis · `vaultwarden` · `binhex-syncthing` · `Homebox` · `mealiev1` · `allglance` + dayglance/lastglance/lifeglance/vikunja · `firefly-iii` + `coinpile` + `plaid-proxy` · `croniclev2` · `copyparty` · `mattermost` · `Obsidian-Livesync` · `manyfold` · `epicgames-freegames` · `birthday` |
| **Automation** | `n8n` |
| **Games** | `AMP` (game servers) |

### Stopped or removed

- **Removed 2026-12-06** (installed 2026-11-29, never started): `requestrr`, `homarrmain`, `ollama-mi50`, `Nextcloud-ffmpeg`, `Boxarr`, `synclounge`, `ArchiveBox`. Their Unraid templates are kept.
- **Stopped, kept for now:** `Hermes-Agent` (the agent now lives in `hermes-studio`), `obsidian`, `n8n-mcp`, `postgreslitellm`, `Portainer-Agent`, `TeamSpeak3`, the old Omi helpers (`omi-app-hermes-agent`, `omi-apps-gateway`, `omi-firestore-ui-proxy`), `mcp-vault`, `ffmpeg-nvidia`, `dv-probe-helper`, `Cleanarr`, `Huntarr`, `Membarr`.
- `mariadb-NC` still runs and holds the old Nextcloud database although Nextcloud was retired in Oct 2026.

## Unraid plugins

Community Applications, Compose Manager, Unassigned Devices, User Scripts (+ Enhanced), CA Mover Tuning, Tailscale, Folder View 2, File Activity, unBALANCE, LXC, GPU Statistics, RadeonTop, NVIDIA driver (built for the custom kernel), Tips & Tweaks, Custom SMB Shares, RAM-Disk Docker log, btop, unraid-management-agent, dwdvm, dwpython. Wizard's own add-ons on the flash: `amp-licence` and `plex-autoclaim` (gets Plex a fresh claim code each start).

> [!note] Config gotcha
> A `#` comment in `/boot/config/*.cfg` makes Unraid show a false "boot drive corrupted" banner.
