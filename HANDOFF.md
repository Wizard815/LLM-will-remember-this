# Handoff: LLM will remember this (the household vault)

Written 2026-12-24. Read this first if you are a model or person picking the work up cold.

**Nothing is waiting to be merged.** `main` is the live vault. Start from `main`; the `handoff` branch only adds this file.

## What this is

An Obsidian vault that people and AI agents keep together: a shared wiki, short-term notes, and a private space per
person. Agents reach it over MCP through a plugin in `.obsidian/plugins/llmwiki-mcp-bridge`.

**A running Obsidian container commits and pushes `main` by itself** ("auto:" commits). So always pull before
working, keep edits small, and make code changes on a branch.

| Where | What |
|---|---|
| `schema/agents.md` | **The rules for any agent that writes here.** Read it before changing a note |
| `schema/family.md` | People, roles, tokens and who sees what |
| `household/wiki/` | The shared wiki: 1-projects, 2-areas, 3-resources, 4-archive |
| `.obsidian/plugins/llmwiki-mcp-bridge/` | The code: MCP tools, search, the graph, per-person tokens |
| `scripts/` | Tests and family setup |

## Check

```bash
for t in scripts/*.test.*; do node "$t" || echo "FAILED: $t"; done    # all 8 pass, 2026-12-24
```

## Rules and traps

- This repo is public. `people/` and `schema/.network-private.md` are ignored by git and must stay so. Use the
  placeholders already in the notes for addresses. No tokens anywhere.
- `GRAPH.md` is written by the plugin every hour. Do not edit it.
- Only the Ingest and Capture workflows may write to `household/wiki/`.
- Tabletop campaign content belongs in Alexandria, not here.
- Small cleanup: `deploy/swarmvault/compose.yml.bak-20261220` is a leftover backup file.
