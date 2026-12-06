---
title: "LLMWIKI"
type: resource
resource_kind: system
area: knowledge
tags: [wiki, resource, ai, homelab]
created: 2026-10-27
updated: 2026-12-06
source: "live-check 2026-12-06"
status: reviewed
related: ["[[Knowledge]]", "[[agents]]", "[[LLMWIKI Git Backup]]", "[[FAITH]]"]
---

# LLMWIKI

This vault: an AI-maintained knowledge base for the family. **Area:** [[Knowledge]] · Rules: [[agents]] · Dashboard: [[HOME]] · Repo: `LLM-will-remember-this` (public) → [[GitHub Repos]]

## Deployment

- Container `LLMWIKI` (`lscr.io/linuxserver/obsidian`) on [[RaidLab]], network `ai_net`; vault folder `OnePiece/HomeLab/LLMWIKI/Desktop/LLMWIKI`
- Web UI: `<RAIDLAB_LAN_IP>:3010` / `:3011`
- Local REST API: `:27123` (http) / `:27124` (https); MCP at `/mcp` with the master key (the admin's door, whole vault)
- **Family endpoints** (LLMWIKI MCP Bridge, per-person tokens): `/family-mcp` (MCP) and `/family/vault/…` (REST). Only hashes of the tokens are stored, in the bridge's `data.json` (gitignored). Tokens are made with `scripts/family-setup.mjs` (needs Node; the container has none, so run it in a throwaway `node` container as uid 99).
- The SMB share is read-only for existing notes.

## Who uses it (2026-12-06)

| Caller | Token | Sees |
|---|---|---|
| [[FAITH]], shared view | shared agent `faith` | `household/` |
| FAITH, when Wizard is signed in | Wizard's **member** token (made 2026-12-06) | Wizard's own notes + `household/` |
| Hermes (in `hermes-studio`) | master key on `/mcp` | everything |

T.I.T.A.N and A.U.T.O don't use the wiki (T.I.T.A.N only shows a status card for the container).

## Features

- **PARA layout**: `1-projects`, `2-areas`, `3-resources`, `4-archive`
- **Family layout** (since 2026-11-16): shared `household/` + a private `people/<id>/` per person. Registry: [[family]]
- Memory tools (`memory_log`, `memory_capture`, `memory_rollover`), semantic search (`query_wiki`) and graph tools (`graph_report` …; `GRAPH.md` rebuilt hourly)
- Dataview dashboard ([[HOME]]) + Bases table (`Projects.base`)
- **Git:** Obsidian Git commits every 10 min and pushes to the public repo → [[LLMWIKI Git Backup]]. `people/` is gitignored.
- SwarmVault graph viewer trial (`swarmvault` container)

## History

- 2026-06-21: first ingest; 2026-07-06: consolidation, dashboard
- 2026-10-27: rebuilt in PARA, facts re-checked against the live server
- 2026-11-16: one wiki for the family (`household/` + `people/`)
- 2026-12-06: Wizard's own member token for FAITH; household notes refreshed
