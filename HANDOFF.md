# Handoff: LLM will remember this (the household vault)

Written 2026-12-24. Read this first if you are a model or person picking the work up cold.

**Which branch to start from:** `handoff` for code and docs work, after merging the latest `main` into your branch. `main` is the live
vault and moves by itself. See "Branches and pull requests". Nothing is waiting to be merged.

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

## Branches and pull requests

The owner's rule, 2026-12-25:

- **Start from `handoff`.** Make a new branch from it and open your pull request into `handoff`, not `main`.
- **Claude merges, local models do not.** Claude merges pull requests into `handoff`, and the next work builds on that.
- **`main` gets only what the owner has approved.** Claude takes an approved pull request there, then brings `handoff` level
  with `main` again. `handoff` can hold work that is not approved yet, so approving one pull request does not move the rest of
  it: Claude carries over only that pull request's own commits. Keep each pull request to one change, so this stays easy.
- Never push straight to `handoff` or `main`, and never go around the review rule.
- **`handoff` falls behind here**, because the vault commits its notes to `main` all the time. Merge `main` into your branch
  first. Notes themselves are written in the live vault, following `schema/agents.md`, not through pull requests.
- No checks run on GitHub here: run the tests below and put the result in the pull request.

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
