---
title: "FAITH"
aliases: ["F.A.I.T.H", "Faith"]
type: resource
resource_kind: system
area: ai
tags: [wiki, resource, ai, raidlab]
created: 2026-12-06
updated: 2026-12-06
source: "live-check 2026-12-06"
status: reviewed
related: ["[[Local AI]]", "[[LLMWIKI]]", "[[T.I.T.A.N and A.U.T.O]]", "[[LLM Inference Stack]]", "[[GitHub Repos]]"]
---

# FAITH

**Family Agent for Intelligent Tasks & Help**: one assistant the whole family talks to, by text or voice, on the homelab's own hardware. It is the family's front door: a home screen for every app and an agent that can use them. **Area:** [[Local AI]] · Repo: `F.A.I.T.H` → [[GitHub Repos]]

## Deployment

- Container `faith` on [[RaidLab]], web `:8097`, networks `ai_net` + `proxynat`. **One container since 2026-12-04** (image `faith-aio:local`): wake words (`:10400`) and speech-to-text (`:10300`) run inside it instead of a separate `faith-wake`.
- Files: `appdata/faith/` → `app/` (repo + compose + `.env`), `config/faith.yaml`, `data/faith.db`, `wake/`
- Health check: `docker exec faith faith doctor` lists each person's sources and tools and any problem.
- **Model:** `faith-qwen3.6-35b-a3b` through Argos (Qwen3.6-35B-A3B Q4_K_M with MTP, one MI50, 64K context) → [[LLM Inference Stack]]. T.I.T.A.N's and A.U.T.O's bigger model calls share it.

## Connectors (as of 2026-12-06)

Each source has a household token (shared view) and/or a per-person token. A source with no token for a view isn't offered there.

| Connector | Type | Who | State |
|---|---|---|---|
| `wiki` → [[LLMWIKI]] | MCP (`/family-mcp`) | household + Wizard | **working**. Wizard's own member token was added on 2026-12-06 (sees his own notes + `household/`); FAITH refuses an admin token because it would show other people's notes |
| `auto` → [[T.I.T.A.N and A.U.T.O]] | MCP | **Wizard only** (`roles: [admin]`) | **working**, added 2026-12-06 |
| `allglance` | MCP | household + Wizard | working |
| `homeassistant` | Home Assistant | household + Wizard | working (the HA VM) |
| `coinpile` | MCP | adults, per person | configured; waits for Wizard's own token |
| `orb` (Pondering Orb) | MCP | adults, per person | configured; waits for a token |
| `photos` (Immich) | Immich | per person | configured; waits for a key |

- Where tokens live: `appdata/faith/app/.env` on RaidLab (never in this vault).
- **T.I.T.A.N and FAITH:** T.I.T.A.N watches FAITH (a card, restart + logs through titan-hands, an "Ask FAITH" link for family). FAITH can't ask T.I.T.A.N anything yet: T.I.T.A.N has no MCP endpoint.

> [!note] Known quirk
> `faith doctor` reports "faith-qwen3.6-35b-a3b isn't in that list" because Argos now lists model ids with a prefix. FAITH's calls by the plain id work.
