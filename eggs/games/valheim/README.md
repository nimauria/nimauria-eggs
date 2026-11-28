# 🪓 Valheim — Dedicated Server

A brutal exploration and survival game for 1–10 players, set in a procedurally generated purgatory inspired by Viking culture.

| | |
| --- | --- |
| **Category** | Game |
| **Runtime image** | `ghcr.io/ptero-eggs/steamcmd:debian` |
| **Steam App ID** | `896660` (anonymous download, native Linux) |
| **Ports** | Game port **and the next port** (UDP), e.g. 2456 + 2457 |
| **Recommended** | 4 GB RAM, 4 GB disk |
| **Egg file** | [`egg-valheim.json`](./egg-valheim.json) |

---

## ✨ Features

- Native Linux server — no Wine
- SteamCMD install with retries and an install check; **automatic updates on every start**
- **Crossplay** (Xbox / Microsoft Store) with one switch
- World presets (`casual`, `hard`, `hardcore`, `immersive`, …)
- Save interval and Valheim's own rotating world backups from the panel
- **Graceful stop** — the world is saved before shutdown
- Input validation that prevents the classic "password contains a quote / is too short" start failures
- Lean backups — worlds only; game files restored by *Reinstall Server*

---

## 📦 Installation

1. Import [`egg-valheim.json`](./egg-valheim.json). On 2.0, tag it `games`.
2. Create a server with **two consecutive allocations** (e.g. 2456 primary + 2457).
3. Set a **Server Password** (5+ characters, not part of the server name) and start.

---

## 🔧 Variables

| Variable | Env | Default | Description |
| --- | --- | --- | --- |
| Server Name | `SERVER_NAME` | `Nimauria Valheim Server` | Browser name |
| World Name | `WORLD_NAME` | `Dedicated` | World to load/create |
| Server Password | `SERVER_PASSWORD` | *(required)* | 5+ chars, not in the name |
| Public Server | `PUBLIC_SERVER` | `1` | List in the community browser |
| Crossplay | `CROSSPLAY` | `0` | Allow Xbox/MS Store players |
| World Preset | `WORLD_PRESET` | *(blank)* | `normal`, `casual`, `easy`, `hard`, `hardcore`, `immersive`, `hammer` |
| Save Interval | `SAVE_INTERVAL` | `1800` | Seconds between saves |
| World Backups | `BACKUP_COUNT` | `4` | Valheim's rotating backups |
| Auto Update | `AUTO_UPDATE` | `1` | Update from Steam on start |

---

## 🔌 Connecting

- **Steam:** *Join Game → Join IP* with `IP:PORT` (game port), or find it in the community list.
- **Crossplay:** players join with the **join code** printed in the console after start.

Admins: add Steam64 IDs (one per line) to `saves/adminlist.txt`; bans go in `saves/bannedlist.txt`.

---

## 📁 Paths

| Path | Purpose |
| --- | --- |
| `saves/worlds_local/` | World files (`.db` / `.fwl`) |
| `saves/adminlist.txt`, `bannedlist.txt`, `permittedlist.txt` | Access lists |

To import a world, upload its `.db` and `.fwl` to `saves/worlds_local/` and set **World Name** to match.

---

## 🧰 Troubleshooting

| Symptom | Fix |
| --- | --- |
| Server stops right away | The password is shorter than 5 characters or appears in the server name |
| Not in the server list | It can take 10+ minutes; join by IP meanwhile; make sure both ports are allocated |
| Crossplay players can't join | Use the join code from the console; crossplay and mods don't mix |

---

## 🏗️ Part of Nimauria Eggs

Production-grade Pterodactyl eggs by [Nimauria Hosting](https://hosting.nimauria.co.uk). MIT licensed — see [`LICENSE`](../../../LICENSE). Game assets belong to their respective owners.
