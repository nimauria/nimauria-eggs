# ⚙️ Factorio — Headless Server

Build and maintain factories together — the official Factorio headless server.

| | |
| --- | --- |
| **Category** | Game |
| **Runtime image** | `ghcr.io/ptero-eggs/yolks:debian_trixie` |
| **Port** | Primary allocation (UDP, default 34197) |
| **Recommended** | 2 GB RAM (more for megabases), 2 GB disk |
| **Egg file** | [`egg-factorio.json`](./egg-factorio.json) |

---

## ✨ Features

- Official headless server, **SHA-256 verified** against factorio.com
- Stable or experimental branch, pinned or auto-updated on start
- Save created on first start — drop in `map-gen-settings.json` / `map-settings.json` for custom maps
- Name, description, password, player limit, public listing, autosaves and auto-pause from the panel
- Admin list and optional whitelist
- Clean `/quit` on stop (the game saves)
- Lean backups — game files are re-downloaded; saves, mods and settings are kept

---

## 📦 Installation

1. Import [`egg-factorio.json`](./egg-factorio.json). On 2.0, tag it `games`.
2. Create a server and start it.
3. Optional: for a public listing, set **Public Server** = `true` plus your factorio.com **Username** and **Token** (from your profile page).

---

## 🔧 Variables

| Variable | Env | Default | Description |
| --- | --- | --- | --- |
| Server Name | `SERVER_NAME` | `Nimauria Factorio Server` | Browser name |
| Server Description | `SERVER_DESCRIPTION` | `Hosted by Nimauria Hosting` | Browser description |
| Save Name | `SAVE_NAME` | `world` | `factorio/saves/<name>.zip` |
| Max Players | `MAX_PLAYERS` | `0` | 0 = unlimited |
| Game Password | `SERVER_PASSWORD` | *(blank)* | Optional |
| Public Server | `PUBLIC_SERVER` | `false` | Needs username + token |
| factorio.com Username / Token | `FACTORIO_USERNAME` / `FACTORIO_TOKEN` | *(blank)* | For public listing |
| Autosave Interval | `AUTOSAVE_INTERVAL` | `10` | Minutes |
| Autosave Slots | `AUTOSAVE_SLOTS` | `5` | Rotating autosaves |
| Auto Pause | `AUTO_PAUSE` | `true` | Pause when empty |
| Use Whitelist | `USE_WHITELIST` | `0` | Only listed players |
| Factorio Version | `FACTORIO_VERSION` | `latest` | Or pin e.g. `2.1.25` |
| Release Branch | `FACTORIO_BRANCH` | `stable` | `stable` or `experimental` |
| Auto Update | `AUTO_UPDATE` | `1` | Clients must match the server version |

---

## 📁 Paths

| Path | Purpose |
| --- | --- |
| `factorio/saves/` | Saves (upload your own `.zip` and set **Save Name**) |
| `factorio/mods/` | Mods and `mod-list.json` |
| `server-settings.json` | Server settings (panel-managed keys are rewritten on start) |
| `server-adminlist.json` | Admin usernames, e.g. `["alice", "bob"]` |
| `map-gen-settings.json`, `map-settings.json` | Optional, used when creating a new save |

**Space Age:** the expansion is part of the headless server. Players who own it can enable `space-age`, `quality` and `elevated-rails` in `factorio/mods/mod-list.json`.

---

## 🧰 Troubleshooting

| Symptom | Fix |
| --- | --- |
| Not in the public list | Set username + token and **Public Server** = `true` |
| "Version mismatch" for players | Keep **Auto Update** on or pin the version players use |
| Can't connect | Factorio uses **UDP** — allow it on the node firewall |

---

## 🏗️ Part of Nimauria Eggs

Production-grade Pterodactyl eggs by [Nimauria Hosting](https://hosting.nimauria.co.uk). MIT licensed — see [`LICENSE`](../../../LICENSE). Game assets belong to their respective owners.
