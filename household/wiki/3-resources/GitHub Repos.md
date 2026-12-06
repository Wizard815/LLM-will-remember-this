---
title: "GitHub Repos"
type: resource
resource_kind: guide
area: homelab
tags: [wiki, resource, homelab, ai]
created: 2026-10-27
updated: 2026-12-06
source: "live-check 2026-12-06"
status: reviewed
related: ["[[Homelab]]", "[[Local AI]]", "[[RaidLab]]", "[[Codebox]]", "[[T.I.T.A.N and A.U.T.O]]", "[[FAITH]]", "[[LLM Inference Stack]]"]
---

# GitHub Repos

Every repo under **github.com/Wizard815**: **54 repos** (32 of Wizard's own, 22 forks), checked 2026-12-06 with the GitHub API. **Area:** [[Homelab]]

## Where the code lives: GitHub + Forgejo

- **GitHub is the source of truth.** Code is written and pushed there.
- **Forgejo** on [[RaidLab]] (container `Forgejo`, web `:3030`, SSH `:222`, `repo.<PUBLIC_DOMAIN>` on the LAN) is the **build and download hub**: CI runners, release builds, and a local copy of everything.
  - Org `Wizard815` in Forgejo holds a **pull mirror of every GitHub repo** (all 54, re-synced every 8 h). On 2026-12-06 `S.C.R.E.E.N` and `argos-builder` were added and every mirror's default branch was checked equal to GitHub.
  - A mirror can't be pushed to. To pull a new GitHub push right away: `POST /api/v1/repos/Wizard815/<repo>/mirror-sync` with a Forgejo token that has repo write.
  - Forgejo's search with `q=` doesn't find dotted names (`T.I.T.A.N`); page through `/api/v1/repos/search?limit=50&page=N` instead.
  - Runners: `forgebot-1` (general, Docker), `forgebot-2` (GPU: Tesla P4 + the second MI50; checks the GPU is free first), `forgeplay-1` (Godot, for B.M.O), plus `codebox-1` / `codebox-gpu-1` on [[Codebox]].
  - Mirrors keep Actions **off** until a repo has its own `.forgejo/workflows`, so upstream `.github` workflows don't run here.
  - Tokens for Forgejo live in `_devtools/` on RaidLab (and should move to Vaultwarden), never in this vault.

## Homelab apps (Wizard's own) → [[Homelab]]

The dotted names are Wizard's family of homelab apps. C.E.N.T.E.R explains how they fit together.

| Repo | What it is | Runs as |
|------|-----------|---------|
| `T.I.T.A.N` | status board + help desk for everyone who uses the lab | `titan` + `titan-hands` on RaidLab → [[T.I.T.A.N and A.U.T.O]] |
| `A.U.T.O` | Wizard's own auditor and fixer for every machine | `auto` on RaidLab, agents on each machine → [[T.I.T.A.N and A.U.T.O]] |
| `F.A.I.T.H` | the family assistant: home screen + agent, text or voice | `faith` on RaidLab → [[FAITH]] |
| `overseer` (private) | the homelab's memory: collects what every app does, embeds it for search | `overseer` on RaidLab |
| `C.E.N.T.E.R` | the map of how the apps fit together (docs) | — |
| `A.T.L.A.S` | the truck's homelab: a Pi that wakes, finds home and syncs the trip | not deployed at home |
| `D.A.S.H` | pocket ESP32 companion: hold a button, talk to the agent stack (was PocketAgent) | device |
| `S.C.R.E.E.N` | ESP32-S3 touchscreen in the truck's dash, D.A.S.H's sibling | device |
| `B.M.O` | Godot test lab: agents start throwaway game test runs over MCP | `bmo` + `bmo-docker` + `forgeplay-1` on RaidLab |
| `pondering-orb` | homelab command center styled as a wizard's tower, with the Golem assistant | `pondering-orb` (`:8095`) |
| `ALLGlance` | calendar, tasks, life events with MCP (Glance apps + Vikunja) | `allglance*` stack on RaidLab |
| `coinpile` | friendly view of Firefly III with a money agent | `coinpile` (`:8190`) |
| `plaid-firefly-connector` | holds Plaid bank links and forwards approved data to Firefly III | `plaid-proxy-*` |
| `Arbiter` | Unmanic plugins (Media Doctor) + governor, scanner, auditor | `arbiter` (`:8116`) → [[Plex Media Conversion Pipeline]] |
| `ilofanmonitorgpu` | fan control from GPU temperatures (iLO on RaidLab; ATX branch for Codebox) | `fan-bridge` (`:5000`) |
| `LLM-will-remember-this` | **this vault** | `LLMWIKI` → [[LLMWIKI]] |
| `WidgetForge`, `widgetforge-widgets` | desktop widgets from small YAML files, and their catalog | desktop app |
| `UpstreamManager` | manage upstreams and branches of forks, with an IDE and chat | — |
| `MangaMerger` | merge manga chapter PDFs/CBZs into one file | — |
| `labs` (private) | a stand-in homelab for trying the apps together | on [[Codebox]] |
| `madison` (private) | a small one-day event site | — |

## AI: models and agents → [[Local AI]]

| Repo | Own / fork | What it is | Runs as |
|------|-----------|-----------|---------|
| `argos` | own | model router + scheduler in front of every engine (was "launch command builder") | `argos` (`:8081`) → [[LLM Inference Stack]] |
| `argos-builder` | own | Argos's profile builder: makes llama.cpp profiles and explains them | part of Argos |
| `alexandria` | own | TTRPG desktop and mobile app | `alexandria` (`:8094`) |
| `book-scribe` | own | book-writing assistant you talk to | — |
| `odysseus` | fork of odysseus-dev/odysseus | AI workspace, set up for AMD + NVIDIA | [[Odysseus]] (`:7005`) |
| `hermes-agent` | fork of NousResearch/hermes-agent | the Hermes agent | inside `hermes-studio` on RaidLab |
| `hermes-studio` | fork of EKKOLearnAI/ekko-studio | web dashboard for Hermes | `hermes-studio` (`:6060`) on RaidLab |
| `omi-local` | fork of BasedHardware/omi | Omi run locally | `omi-local` + `omi-audio` |
| `milaclone-mcp` | fork of ellshep/milaclone | Milanote-style canvas with MCP | `milaclone` (`:4321` board, `:8383` MCP) |
| `herdr` | fork of herdrdev/herdr | runtime for coding agents | — |
| `codex` | fork of openai/codex | terminal coding agent | — |
| `OpenHands`, `OpenHands-CLI` | forks | AI coding agent + CLI | — |
| `open-webui-Filetree` | fork of open-webui | Open WebUI with a file-tree chat | retired |
| `hydrate` | fork of hydrateagent/hydrate | Obsidian writing/research plugin | — |

## AI: gfx906 / MI50 toolchain → [[LLM Inference Stack]]

Upstream ROCm dropped the MI50 (gfx906), so Wizard keeps ROCm 10 builds alive in these.

| Repo | Own / fork | What it is |
|------|-----------|-----------|
| `mx-llama.cpp-Rocm10` | fork of mxxm-t/mx-llama.cpp | llama.cpp for ROCm 10; the main engine behind Argos |
| `RockComp` (private) | own | Docker build/deploy of mx-llama.cpp on the custom ROCm 10 |
| `TheRock-gfx906` | fork of ROCm/TheRock | ROCm/HIP build system, gfx906 focus |
| `ML-gfx906` | fork of mixa3607/ML-gfx906 | llama.cpp / ComfyUI / vLLM builds for gfx906 |
| `whisper.cpp-rocm10-gfx906` | fork of ggml-org/whisper.cpp | Whisper for ROCm 10 |
| `colibri-gfx906` | fork of JustVugg/colibri | MoE models with experts streamed from disk |
| `llama-swap-rescan` | fork of mostlygeek/llama-swap | model swapping (Argos grew out of this setup) |
| `MI50_gfx906_Codex` | own | MI50 server info (was `Mi50`, renamed 2026-11-27) |

## TTRPG

| Repo | Own / fork | What it is |
|------|-----------|-----------|
| `DNDWORLDAPP` (private) | own | self-hosted worldbuilding app (LegendKeeper-style tree, Kanka-style footing, API + MCP) |
| `DND-Spell-Tree` | own | only a licence so far |
| `theearthbleeds` (private) | own | campaign material (lives in the campaign tool, rule 10) |
| `mcp-kanka` | fork of twistymaze/mcp-kanka | Kanka MCP server with Wizard's nesting fix; `mcp-kanka` on RaidLab |

## Money, media, hardware, other

| Repo | Own / fork | What it is |
|------|-----------|-----------|
| `firefly-iii` | fork | Firefly III personal finance (`firefly-iii` on RaidLab) |
| `seerr` | fork of seerr-team/seerr | media requests; RaidLab runs the upstream image |
| `deej-Linux` | fork of omriharel/deej | Arduino hardware volume mixer, Linux support |
| `ESP32-Task-Manager` (private) | own | work task tracker on a Freenove 4" ESP32 |
| `remarkable-obsidian-sync` | fork | ReMarkable → Excalidraw; **legacy**, the ReMarkable is gone ([[ReMarkable OCR Pipeline]]) |

> [!note] Patterns
> - The newest work (Nov–Dec 2026) is the dotted app family: T.I.T.A.N, A.U.T.O, F.A.I.T.H, C.E.N.T.E.R, A.T.L.A.S, D.A.S.H, S.C.R.E.E.N, B.M.O, plus Overseer and Argos.
> - Most active on 2026-12-06: argos, argos-builder, alexandria, D.A.S.H, C.E.N.T.E.R, hermes-studio, mx-llama.cpp-Rocm10, odysseus, TheRock-gfx906, ilofanmonitorgpu.
> - Commits use the GitHub noreply address.
