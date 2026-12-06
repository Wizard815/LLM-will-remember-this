---
title: "Local AI"
type: area
area: ai
tags: [wiki, area, ai, raidlab]
created: 2026-10-27
updated: 2026-12-06
source: "live-check 2026-12-06"
status: reviewed
related: ["[[LLM Inference Stack]]", "[[FAITH]]", "[[Odysseus]]", "[[RaidLab]]", "[[Codebox]]", "[[LLMWIKI]]"]
---

# Local AI

Running models on the homelab's own GPUs, and the apps built on top of them.

## Current state (verified 2026-12-06)

- **GPUs:** 2× AMD Instinct **MI50 32 GB** (gfx906) and a **Tesla P4** in [[RaidLab]]; an MI50 + T400 in [[Codebox]]. The original single-MI50 build is archived in [[AMD Instinct MI50 Build]].
- **Argos** is the front door for every model call: it routes, loads and unloads models across the cards, logs every call, and gives apps stable names (selectors). Details: [[LLM Inference Stack]]
- **Keeping gfx906 alive:** Wizard maintains ROCm 10 forks (mx-llama.cpp, TheRock, ML builds, whisper.cpp, colibri) and a custom P2P Unraid kernel → [[GitHub Repos]]
- **Models:** GGUFs in `/mnt/light/LLMBin`. The workhorse is Qwen3.6-35B-A3B (FAITH, T.I.T.A.N, A.U.T.O); small jobs use Qwen3.5-2B on the P4.
- **Apps:**
  - [[FAITH]]: the family assistant (text and voice), the family's front door
  - **Hermes Studio + Hermes Agent**: one `hermes-studio` container on RaidLab since 2026-12-02
  - [[Odysseus]]: AI workspace
  - **Alexandria**: Wizard's TTRPG app; uses a D&D-tuned Gemma 4 26B profile (Dec 2026)
  - **Omi** (local): conversation memory, LLM/embeddings/speech through Argos
  - **milaclone**: Milanote-style canvas with MCP
  - **B.M.O**: Godot test lab for agents
  - **Overseer**: embeds what every app does for search (Qwen3-Embedding on the CPU)
  - [[LLMWIKI]]: this vault, the agents' long-term memory
  - Ops apps that use models only when needed → [[T.I.T.A.N and A.U.T.O]]
- **Gone:** Ollama, LiteLLM, Open WebUI, llama-swap (Argos took over)
- **Convention:** use the `hf` CLI, never `huggingface-cli`

## Active projects

```dataview
LIST
FROM "household/wiki/1-projects"
WHERE area = "ai"
```

## Resources

- [[LLM Inference Stack]] · [[FAITH]] · [[Odysseus]]

```dataview
LIST
FROM "household/wiki/3-resources"
WHERE area = "ai"
```

## Archive

```dataview
LIST
FROM "household/wiki/4-archive"
WHERE area = "ai"
```
