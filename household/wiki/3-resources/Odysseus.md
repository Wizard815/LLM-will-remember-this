---
title: "Odysseus"
type: resource
resource_kind: system
area: ai
tags: [wiki, resource, ai, raidlab]
created: 2026-10-27
updated: 2026-12-06
source: "live-check 2026-12-06"
status: reviewed
related: ["[[Local AI]]", "[[LLM Inference Stack]]", "[[LLMWIKI]]"]
---

# Odysseus

Wizard's self-hosted AI workspace on [[RaidLab]]. **Area:** [[Local AI]]

## Deployment (2026-12-06)

- **Source:** `Wizard815/odysseus`, a fork of `odysseus-dev/odysseus` set up for AMD and NVIDIA GPUs → [[GitHub Repos]]. The clone runs on its `dev` branch from `appdata/odysseus`.
- Compose stack `odysseus`, network `ai_net`:
  - `odysseus-odysseus-1`: image `odysseus-fork:local` (built locally), web on **`:7005`**
  - `odysseus-searxng-1`: web search
  - `odysseus-ntfy-1`: notifications
  - `odysseus-chromadb-1`: vector store
- Models come through **Argos**, which also uses Odysseus's model profiles (`odysseus.generated.yaml`) → [[LLM Inference Stack]]. Shared model library `/mnt/light/LLMBin`.
- Mounts the Docker socket, so it can manage containers
- Connected to [[LLMWIKI]]

> [!note] History
> In June it ran a prebuilt frontend image from Docker Hub.
