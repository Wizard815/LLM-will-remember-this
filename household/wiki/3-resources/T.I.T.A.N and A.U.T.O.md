---
title: "T.I.T.A.N and A.U.T.O"
aliases: ["TITAN", "AUTO", "T.I.T.A.N", "A.U.T.O"]
type: resource
resource_kind: system
area: homelab
tags: [wiki, resource, homelab, raidlab]
created: 2026-12-06
updated: 2026-12-06
source: "live-check 2026-12-06"
status: reviewed
related: ["[[Homelab]]", "[[RaidLab]]", "[[Codebox]]", "[[FAITH]]", "[[LLM Inference Stack]]", "[[GitHub Repos]]"]
---

# T.I.T.A.N and A.U.T.O

Two of Wizard's own apps that keep the homelab running. **Area:** [[Homelab]] · Repos: `T.I.T.A.N`, `A.U.T.O` → [[GitHub Repos]]

| | **T.I.T.A.N** | **A.U.T.O** |
|---|---|---|
| Name | Timely Intelligence for Tasks, Answers, and Navigation | Autonomous Upkeep & Troubleshooting Officer |
| For | everyone who uses the lab (friends, family, Wizard) | Wizard alone |
| Does | status board + help desk with a chat that can fix common things | audits every machine, decides what a problem needs, offers fixes |
| Where | RaidLab: `titan` (`:8130`) + `titan-hands` | RaidLab: `auto` (`:8140`), one container (hub + the Unraid agent) |
| Code / data | `appdata/titan/{src,config,data}` | `appdata/auto/{src,data,agent}` |

Both were deployed 2026-12-02 and updated to upstream `main` on 2026-12-06.

## T.I.T.A.N

- **Cards** for every service: Docker containers found automatically, plus hand-written services in `titan.yaml` (Plex via Tautulli, Seerr, Sonarr/Radarr, SABnzbd, Argos, Kuma, LLMWIKI, FAITH, the codebox model engines). Friends and family only see the services meant for them.
- **titan-hands** is the only part that can change anything (restart a container, read logs). It has its own allowlist. A second titan-hands on [[Codebox]] dials home over the direct link.
- **Self-heal:** a service that goes down by itself is restarted (at most once an hour each). It has to stay down for `heal_wait` (3 min) first, so restarts, updates and recreates never reach the model. `down_ok` lists things that may be down (omi-audio).
- **Models** (all through Argos, by stable selector names → [[LLM Inference Stack]]):
  - `titan-guard`: reads every chat message first (allow / ask owner / refuse) → Qwen3.5-2B, thinking off, on the Tesla P4 (~3 s)
  - `titan-agent`: the helper that answers and offers fixes → FAITH's Qwen3.6-35B-A3B, so it is usually already loaded; triage answers are short (300 tokens, no thinking)
  - `titan-fallback`: a different model on purpose → Ornith 9B
- **Connections set up 2026-12-06:**
  - **A.U.T.O tab** for owners, through A.U.T.O's run gateway (its own key, scopes read/run/approve)
  - **house_history:** the helper can look back through Overseer ("when did Plex last restart?") with a lookup-only token
  - Overseer already reads T.I.T.A.N's event feed (pseudonyms, never names)

## A.U.T.O

- **Agents** report from each machine: `RaidLab` (inside the `auto` container) and `codebox` (a systemd service). New machines join with a one-day code from `auto code`.
- **How it decides, cheapest first:**
  1. a note-level finding → rule, no model
  2. the same finding seen this week → remembers the last decision, no model
  3. failing drive, or a fix that keeps coming back → straight to Wizard
  4. anything else → `auto-decide`, one short JSON answer from Qwen3.5-2B on the P4
  5. "needs a closer look" → `auto-chat` investigates with tools on the 35B (fallback `auto-fallback` = Ornith 9B)
- **Model calls are OFF** (since 2026-12-02, set in the compose override and saved in its DB). New problems go straight to Wizard. Before turning them back on, step 5 needs a length/thinking cap; Wizard wants small warnings to stay on the small model unless they keep coming back.
- **Fixes** only from each machine's own list in `agent.yaml` (on RaidLab: restart core containers; no reboots, updates or prunes), and only after Wizard's Yes.
- **Who talks to it:** its own page; T.I.T.A.N's A.U.T.O tab (run gateway); [[FAITH]] for Wizard only, and Hermes Studio (MCP: `auto_fleet`, `auto_problems`, `auto_machine`, `auto_history`, `auto_look`, `auto_propose_fix`; a proposed fix still waits for Wizard's Yes); Overseer gets every decision as training data for a future house-trained `auto-decide`.

## Shared plumbing

- **Run gateway** (`run-gateway/1`): the same small "start a run, follow it, stop it" API in A.U.T.O, T.I.T.A.N and Overseer, one key per caller, from env vars.
- **Overseer** (`overseer`, `:8099`): the homelab's memory. It collects events (Docker, Argos, Unmanic, T.I.T.A.N, A.U.T.O), embeds them once a night (03:00) and answers searches. Apps get their own tokens (ingest, read or lookup).
- **Heat:** the MI50s are kept in check by `fan-bridge` (iLO fan control from GPU temperatures, with an Argos watcher), not by these apps.
- Secrets (gateway keys, Overseer and Argos tokens) live in each app's `.env` on RaidLab, never here.

> [!note] Open items (2026-12-06)
> - A.U.T.O's model calls: off until the tiering and caps above are added.
> - The codebox agent and titan-hands depend on [[Codebox]] being reachable (it wasn't on the evening of 2026-12-06).
> - T.I.T.A.N's Argos card sends no key, so it shows 401.
