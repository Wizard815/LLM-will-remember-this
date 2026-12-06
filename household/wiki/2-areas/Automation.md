---
title: "Automation"
type: area
area: automation
tags: [wiki, area, homelab]
created: 2026-10-27
updated: 2026-12-06
source: "live-check 2026-12-06"
status: reviewed
related: ["[[Plex Media Conversion Pipeline]]", "[[T.I.T.A.N and A.U.T.O]]", "[[GitHub Repos]]", "[[Homelab]]"]
---

# Automation

Things that run on their own.

## Current state (2026-12-06)

- **Media:** Unmanic + Arbiter scan, repair and transcode the Plex library → [[Plex Media Conversion Pipeline]]
- **Self-healing and checks:** T.I.T.A.N restarts services that go down by themselves; A.U.T.O audits every machine and offers fixes → [[T.I.T.A.N and A.U.T.O]]
- **CI:** Forgejo Actions runners on RaidLab and Codebox; GPU jobs check the GPU is free first → [[GitHub Repos]]
- **n8n** (`:5678`) on RaidLab, files in `OnePiece/HomeLab/N8N-Files`. It can read the `Keeper` vault. `n8n-mcp` is stopped.
- **Cronicle** (`croniclev2`) for scheduled jobs; Unraid **User Scripts** for host jobs (mover fix, container icons)
- **Hermes Agent** (in `hermes-studio` on RaidLab) runs scheduled jobs from Studio
- **Overseer** embeds the day's events every night at 03:00
- Retired: [[ReMarkable OCR Pipeline]] (2026-10-27)

> [!note] Still planned
> An LLMWIKI ingest/maintenance workflow (see [[agents]]) hasn't been built.

## Active projects

```dataview
LIST
FROM "household/wiki/1-projects"
WHERE area = "automation"
```

## Archive

```dataview
LIST
FROM "household/wiki/4-archive"
WHERE area = "automation"
```
