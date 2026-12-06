---
title: "Homelab"
type: area
area: homelab
tags: [wiki, area, homelab, raidlab]
created: 2026-10-27
updated: 2026-12-06
source: "live-check 2026-12-06"
status: reviewed
related: ["[[RaidLab]]", "[[Codebox]]", "[[T.I.T.A.N and A.U.T.O]]", "[[GitHub Repos]]", "[[Local AI]]", "[[Automation]]"]
---

# Homelab

Self-hosted infrastructure built around [[RaidLab]] (Unraid). Goal: services stay up, are reachable under `<PUBLIC_DOMAIN>`, and are documented here.

## Current state (live check 2026-12-06)

- **Machines:**
  - [[RaidLab]]: the production server (HPE ML350 Gen10, 2× Xeon Gold 6152, 256 GB, 2× MI50 + Tesla P4), Unraid 7.4.1 with a custom P2P kernel, ≈110 containers
  - [[Codebox]]: the test and workspace machine (i5-12500, MI50 + T400), linked to RaidLab by a direct 10 GbE cable
  - VMs on RaidLab: `HA` (Home Assistant), `PonderingOrb` (RDP entry point)
- **Keeping it running** → [[T.I.T.A.N and A.U.T.O]]:
  - **T.I.T.A.N**: status board + help desk for everyone, self-heals services that go down
  - **A.U.T.O**: Wizard's own auditor for every machine, fixes after a Yes
  - **Overseer**: the homelab's memory (events from every app, searchable)
  - `fan-bridge`: fan control from GPU temperatures over iLO
- **Code** → [[GitHub Repos]]: GitHub is the source; **Forgejo** on RaidLab mirrors all 54 repos and runs CI (Godot and GPU runners too)
- **AI** → [[Local AI]]: every model call goes through Argos; [[FAITH]] is the family assistant
- **External access:** Cloudflare Tunnel + Nginx Proxy Manager; Tailscale; Guacamole; remote desktop via `PonderingOrb`
- **Network/infra:** Technitium DNS, Omada controller, VPN download clients (SABnzbd works; Deluge and Jackett have an old VPN password)
- **Media:** Plex Pass, Sonarr/Radarr/Prowlarr/Readarr, Bazarr, Tautulli, Seerr, Plex-Auto-Languages, Unmanic + Arbiter → [[Plex Media Conversion Pipeline]]
- **Household apps:** Immich (photos), Vaultwarden, Syncthing, Homebox, Mealie, ALLGlance + Vikunja, Firefly III + Coinpile, Cronicle, copyparty, Mattermost, audiobookshelf
- **House rules for the server:**
  - one folder per app in `appdata`, one container per app where it makes sense (all-in-one images since 2026-12-04)
  - shared Docker networks are only `ai_net` and `proxynat`; never let Docker pick a range that overlaps the LAN
  - one Docker image build at a time, prune between (the Docker image file filled up once)
  - secrets in `.env` files / Vaultwarden, never in this vault
- **Retired:** Nextcloud (Oct 2026; its `mariadb-NC` database still runs), Ollama, LiteLLM, Gitea (replaced by Forgejo), Wallos (folded into Firefly bills)

## Active projects

```dataview
LIST
FROM "household/wiki/1-projects"
WHERE area = "homelab"
```

## Resources

- [[RaidLab]] · [[Codebox]] · [[T.I.T.A.N and A.U.T.O]] · [[GitHub Repos]]

```dataview
LIST
FROM "household/wiki/3-resources"
WHERE area = "homelab"
```

## Archive

```dataview
LIST
FROM "household/wiki/4-archive"
WHERE area = "homelab"
```
