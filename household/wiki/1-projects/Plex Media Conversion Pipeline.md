---
title: "Plex Media Conversion Pipeline"
type: project
area: automation
project_status: active
tags: [wiki, project, homelab, raidlab]
created: 2026-06-21
updated: 2026-12-06
source: "live-check 2026-12-06"
status: draft
related: ["[[Automation]]", "[[RaidLab]]", "[[GitHub Repos]]"]
---

# Plex Media Conversion Pipeline

**Area:** [[Automation]]
**Finish line:** the whole Plex library is in H.265 (HEVC), with broken files repaired or replaced

## Current state (2026-12-06)

- **Runs on [[RaidLab]]** with **Unmanic** (`unmanic`, `:8888`) and Wizard's **Arbiter** (`arbiter`, status page `:8116`, repo `Arbiter` → [[GitHub Repos]]).
- **Transcode:** Unmanic libraries 1–6 (one per media kind) run the video transcoder. Arbiter finds files still in old codecs (H.264, VC-1, MPEG-4/2, WMV) and feeds them to Unmanic a few at a time; HEVC and AV1 are left alone.
- **Repair:** Arbiter's scanner checks files with **Media Doctor** (an Unmanic plugin in the Arbiter repo). Damaged files go to Unmanic's "Repair" library 7; if a repair fails, the file is quarantined in `_broken/` and Sonarr/Radarr search for a new copy. Reports go to Overseer.
- **GPU:** the Tesla P4 decodes (NVDEC) and encodes; the CPU is the backup.
- **Limits (Wizard's):** at most 4 Unmanic workers, whole-server CPU and GPU under 60 %, P4 VRAM under 50 %. When Plex is busy, Arbiter holds Unmanic at 0.
- **Auditor:** Arbiter also checks anime / cartoon / live-action placement in Sonarr and Radarr and moves a couple of shows per run.
- **Progress (2026-12-01):** about 5,170 H.264 files left, 4,840 already HEVC, 190 AV1, 80 VC-1.

> [!warning] Verify
> - Whether Dolby Vision → HDR10 stripping is still part of the goal, and how it's done now
> - The current count of H.264 files left

## Original design (June 2026)

- n8n + Redis + `ffmpeg-nvidia` (now stopped); tested on the old Codebox NUC. Replaced by Unmanic + Arbiter in Nov 2026.
