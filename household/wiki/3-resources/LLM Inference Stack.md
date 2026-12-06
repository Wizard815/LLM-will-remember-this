---
title: "LLM Inference Stack"
type: resource
resource_kind: system
area: ai
tags: [wiki, resource, ai, raidlab]
created: 2026-10-27
updated: 2026-12-06
source: "live-check 2026-12-06"
status: reviewed
related: ["[[Local AI]]", "[[RaidLab]]", "[[Codebox]]", "[[FAITH]]", "[[T.I.T.A.N and A.U.T.O]]", "[[AMD Instinct MI50 Build]]"]
---

# LLM Inference Stack

How models are served on [[RaidLab]] (and [[Codebox]]). **Area:** [[Local AI]]

## The short version

Every model call from every app goes through **Argos** (`argos`, `:8081`, Wizard's own repo). Apps ask Argos for a model name; Argos decides where it runs, loads it if needed, and unloads it when idle. Nothing talks to an engine directly. Calls are logged (who, which model, tokens, speed) in Argos's Postgres, and Overseer reads that log.

## Hardware

| GPU | Where | Used for |
|---|---|---|
| 2× AMD Instinct **MI50 32 GB** (gfx906) | RaidLab, PCI `88:00.0` and `b1:00.0` | the main model pool (Argos plans 31 GiB per card, 62 GiB together, 2 GiB kept free). MI50 #2 is shared with the GPU CI runner, which checks it's idle first |
| **Tesla P4** 8 GB | RaidLab (back since Nov 2026) | small always-ready models (Qwen3.5-2B for T.I.T.A.N's guard and A.U.T.O's decisions, embeddings), plus Plex/Unmanic NVDEC/NVENC |
| MI50 + T400 | [[Codebox]] | test engines, reached over the direct link |

- RaidLab runs a **custom Unraid kernel with PCIe P2P** turned on, so the two MI50s can talk directly. A stock Unraid update silently drops it; it is rebuilt for each Unraid release (7.4.1 since 2026-11-29). The P4 needs the closed NVIDIA 580 driver.
- **Heat:** `fan-bridge` drives the server fans from the GPU temperatures over iLO (targets around 90 °C junction / 88 °C HBM) and watches what Argos has loaded. It is the safety net when a big model runs hard.
- MI50 tuning from the build (V420 VBIOS, lower TDP) → [[AMD Instinct MI50 Build]]

## Engines behind Argos ("servers")

| Server | What |
|---|---|
| **mx-llama** (default) | llama.cpp for ROCm 10 from Wizard's `mx-llama.cpp-Rocm10` fork, in `mx-llamacpp-ssh`; most models run here |
| P4 CUDA | llama.cpp CUDA build on the Tesla P4 (`mx-llamacpp-cuda`) |
| Bonsai | ternary Bonsai models (`mx-llamacpp-bonsai`) |
| quartz, llaminar, maya | sidecar engines for big models that use both MI50s (Qwen3.8-27B is 2–2.6× faster on quartz than on mx-llama) |
| sd.cpp, whisper.cpp | images and speech-to-text |
| codebox llama-rocm / llama-cuda | [[Codebox]]'s MI50 and T400 |

Argos reaches each engine over SSH and starts `llama-server` on demand.

## How Argos schedules

- **Pool router:** it knows each model's measured VRAM and places it on a card with room; to fit a new one it unloads the least-needed model.
- **Idle unload** after 30 min. **Persistent** models stay loaded (pinned from the Schedule page; on 2026-12-06 the D&D Gemma and the CPU embedder were pinned for a test session). A model that just loaded is protected for 10 min.
- **Selectors:** stable names for apps, pointing at real models (`titan-guard`, `titan-agent`, `auto-decide`, `auto-chat`, …). `warm` strategy = use whichever target is already loaded. Hand-written in Argos's `config.d/selectors.apps.yaml`; change the target there, never in the app.
- **Profiles** (`<model>--<profile>`): a model file plus launch settings (context, slots, MTP, vision), made with the profile builder (`argos-builder`).
- **Outside callers** (through the public address) only see profiled or hand-listed models; bare scanned models answer 404.
- Request header `X-Argos-Intent: interactive | prefill | batch` lets a caller say what a request is. Only interactive vs. prefill does anything today; `batch` is accepted and ignored (the hook for an "off-hours" queue).
- Other switches: a serving switch and per-app caller switch (instead of stopping the container), a loop guard against runaway callers, a CPU fallback list.

## Model library

- GGUFs in `/mnt/light/LLMBin` on the `light` NVMe pool (HF cache in `LLMBin/HFCache`). Argos scans it; the scan sends files to an engine by name pattern.
- Models in daily use (2026-12-06): Qwen3.6-35B-A3B (FAITH, T.I.T.A.N, A.U.T.O), Qwen3.5-2B no-think (P4), Ornith 1.5 9B (fallback), Gemma 4 26B A4B (Alexandria D&D), Qwen3-Embedding-0.6B (Overseer, CPU 8 threads), Bonsai (Alexandria).
- **Rule:** download with the `hf` CLI, never `huggingface-cli`.

## Legacy

- **Ollama** (`ollama-mi50`) stopped around Sept 2026; the never-used container was removed on 2026-12-06.
- LiteLLM and llama-swap were replaced by Argos (`postgreslitellm` is still on disk, stopped).
