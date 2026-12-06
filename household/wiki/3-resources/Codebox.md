---
title: "Codebox"
aliases: ["Test Box"]
type: resource
resource_kind: system
area: homelab
tags: [wiki, resource, homelab, ai]
created: 2026-10-27
updated: 2026-12-06
source: "live-check 2026-12-06"
status: draft
related: ["[[Homelab]]", "[[RaidLab]]", "[[LLM Inference Stack]]", "[[T.I.T.A.N and A.U.T.O]]", "[[GitHub Repos]]"]
---

# Codebox

Wizard's **test and workspace machine**. [[RaidLab]] is production; things are tried here first. **Area:** [[Homelab]]

> [!warning] Verify
> On the evening of 2026-12-06 Codebox didn't answer on the LAN or on the direct link (A.U.T.O last heard from it at 22:33 UTC). Check that it's back up and that its agents report again, then set `status: reviewed`.

## Hardware (rebuilt Dec 2026; the old Intel NUC is retired)

| | |
|---|---|
| Board / CPU | MSI PRO B760-P WIFI DDR4, Intel Core i5-12500 |
| RAM | 30 GB |
| GPUs | **AMD MI50** (runs the Radeon VII vBIOS; power capped at 90 W because the case can't cool more) + **NVIDIA T400** |
| Storage | 200 GB SSD (OS) · 2 TB NVMe at `/data` · 2-SSD btrfs pool at `/cache` (373 GB) |
| Network | 1 GbE to the LAN (`<CODEBOX_LAN_IP>`) + a **direct 10 GbE link to RaidLab** |
| OS | Ubuntu 26.04, kernel 7.0 |

- Fans: `fan-monitor` (ATX branch of `ilofanmonitorgpu`) drives the case fans from the MI50's temperature; its guard restarts the model engine at 95 °C.
- One M.2 slot is dead; the NVMe sits in the chipset slot.

## Layout

Compose apps in `/data/apps/<app>`, their data in `/data/appdata/<app>`, models in `/data/llmbin`, sources in `/data/src`, backups in `/data/archive`.

## What runs here

- **Model engines for Argos** → [[LLM Inference Stack]]: `llama-rocm` (MI50: Gemma 4 12B agentic, Ornith 9B) and `llama-cuda` (T400: Qwen3.5-2B no-think, Gemma 4 E2B, Qwen3 embedding), reached from RaidLab over the direct link. They stay out of RaidLab's MI50 pool.
- **Homelab "sister connectors"** → [[T.I.T.A.N and A.U.T.O]]: the A.U.T.O agent (machine `codebox`), a second `titan-hands`, an Overseer relay (spools events if RaidLab is away)
- **Titan-Admin:** a read-only admin dashboard for this box (`:9800`)
- **Forgejo runners** `codebox-1` and `codebox-gpu-1` → [[GitHub Repos]]
- **labs:** the stand-in homelab for trying the apps together; benchmark results go to the `labs` repo
- `hermes-upkeep` (UpstreamManager) still runs here

## History

- Oct 2026: an Intel NUC (i3-3217U, 16 GB) that ran Hermes Agent + Hermes Studio
- 2026-12-01/03: rebuilt on new hardware, storage and network redone
- 2026-12-02: **Hermes Agent and Studio moved to RaidLab** (one `hermes-studio` container); their Codebox services are disabled
