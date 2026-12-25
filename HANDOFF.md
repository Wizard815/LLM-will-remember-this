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

The owner's rule, 2026-12-25: **`handoff` is the place to work from. Finished work goes from `handoff` to `main`.**

- **Local models build this project from now on.** Claude joins only when the owner asks.
- **Working:** make a branch from `handoff` for each task. Merge it into `handoff` yourself and push, with no need to wait for
  anyone. Half-done work may sit there, but it must not break the build or the tests. Never force-push `handoff`.
- **Finished** means the whole task is done and its tests pass. Then open a pull request into `main`. **The owner merges it.** Never
  push to `main`, never merge into it yourself, and never go around the review rule.
- **Keep half-done work out of that pull request.** Do not open it from `handoff` itself, because that would bring everything in
  `handoff` along. Make a clean branch and copy over only the finished task's commits:

  ```bash
  git fetch origin
  git log --oneline --no-merges origin/main..origin/handoff   # find the task's commits
  git checkout -b finished/<task> origin/main
  git cherry-pick -x <commit> <commit>                       # oldest first
  git diff --stat origin/main                                 # only this task's files may show
  ```

  Run the tests again on this branch, then push it. If a commit does not apply because it needs other unfinished work, finish
  that work first. To make this easy, name the task in every commit message, and put changes to this file in commits
  of their own.
- **After the owner merges,** bring `handoff` level: `git checkout handoff && git pull && git merge origin/main`, then push.
- **`handoff` falls behind here**, because the vault commits its notes to `main` all the time. Merge `main` into your branch
  first. Notes themselves are written in the live vault, following `schema/agents.md`, not through pull requests.
- No checks run on GitHub here: run the tests below and put the result in the pull request.

## What to do next

No code task is open here. One small cleanup: remove `deploy/swarmvault/compose.yml.bak-20261220`, a leftover backup file.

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
