# 🌊 Windrose — Dedicated Server

A PvE survival adventure in the Age of Piracy. Fight on land and sea, solo or with friends; build, craft and explore a vast open world full of dark secrets. Master soulslike combat, command your ship and plunder unspoken treasures.

| | |
| --- | --- |
| **Category** | Game |
| **Runtime image** | `ghcr.io/ptero-eggs/yolks:wine_latest` |
| **Steam App ID** | `4129620` (anonymous download) |
| **Port** | Primary allocation (direct-IP mode); invite codes use NAT punch-through |
| **Egg file** | [`egg-windrose.json`](./egg-windrose.json) |

---

## ✨ Features

- SteamCMD install with retries and a check that the server actually installed
- **Automatic updates on every start** (toggle with *Auto Update*)
- Runs the Windows server under Wine — no native Linux build exists yet
- Server name, invite code, player limit, password, region and direct-IP mode from the panel
- **Graceful stop** — the stop signal is forwarded to the game so the world saves
- Live log streaming into the panel console
- **Lean backups** — worlds and config only; game files are restored by *Reinstall Server*

---

## 🧠 Requirements

| Players | RAM | Storage |
| --- | --- | --- |
| 2 | 8 GB | 35 GB SSD |
| 4 | 12 GB | 35 GB SSD |
| up to 10 | 16 GB | 35 GB SSD |

On virtual machines set the CPU type to `host`/passthrough.

---

## 📦 Installation

1. Import [`egg-windrose.json`](./egg-windrose.json). On 2.0, tag it `games`.
2. Create a server (see requirements) — install takes a while (~30 GB download).
3. Start it once: the first start generates `R5/ServerDescription.json` and an invite code.
4. Restart — from now on the panel settings are applied on every start.

---

## 🔧 Variables

| Variable | Env | Default | Description |
| --- | --- | --- | --- |
| Server Name | `SERVER_NAME` | `Windrose Server` | Display name |
| Invite Code | `INVITE_CODE` | *(blank)* | 6–32 letters/numbers, case-sensitive. Blank = keep the generated code |
| Max Players | `MAX_PLAYERS` | `4` | 1–32 (4 recommended) |
| Enable Password | `IS_PASSWORD_PROTECTED` | `false` | `true`/`false` |
| Server Password | `SERVER_PASSWORD` | *(blank)* | Used when the password is enabled |
| Use Direct IP Connection | `USE_DIRECT_CONNECTION` | `false` | Connect with `IP:port` instead of an invite code |
| Server Region | `USER_SELECTED_REGION` | *(blank)* | `auto`, `eu`, `na`, `asia` (invite mode) |
| Auto Update | `AUTO_UPDATE` | `1` | Update from Steam on every start |

Hidden admin variables: Steam login (`STEAM_USER`, `STEAM_PASS`, `STEAM_AUTH`), `SRCDS_APPID`, `WINDOWS_INSTALL=1`, `WINETRICKS_RUN`, `WINEARCH`, `WINEDEBUG`, `DIRECT_CONNECTION_PROXY_ADDRESS`.

---

## 🔌 Connecting

- **Invite code (recommended)** — share the code from the *Invite Code* variable (or `R5/ServerDescription.json`). Works without port forwarding in most networks.
- **Direct IP** — set *Use Direct IP Connection* to `true` and connect with `IP:PORT` of the primary allocation. The port must be reachable from the internet.

---

## 📁 Important paths

| Path | Purpose |
| --- | --- |
| `R5/ServerDescription.json` | Server configuration (written by the game, updated by the panel) |
| `R5/Saved/SaveProfiles/` | World data |
| `R5/Saved/Logs/R5.log` | Server log (streamed to the console) |

---

## ⬆️ Upgrading from the previous Nimauria egg

After *Update From File*, change **Auto Update** on existing servers to `1` (the old value `true` is no longer valid) and run *Reinstall Server* once. The old `.pteroignore` (which used an allow-list) is kept if it exists — delete it before reinstalling to get the new backup rules.

---

## 🧰 Troubleshooting

| Symptom | Fix |
| --- | --- |
| Crash / `Illegal instruction` | VM CPU type must be `host`/passthrough |
| Settings not applied | They apply from the second start; stop the server before editing `ServerDescription.json` by hand (the game rewrites it on shutdown) |
| Players can't join with invite code | Check the code, disable VPNs, make sure UPnP/NAT punch-through isn't blocked |
| Players can't join with direct IP | Forward/allow the game port; check the firewall |
| Install ended early | Read the install log — SteamCMD is retried 3 times; just reinstall |

There are no in-game admin commands yet.

---

## 🏗️ Part of Nimauria Eggs

Production-grade Pterodactyl eggs by [Nimauria Hosting](https://hosting.nimauria.co.uk). MIT licensed — see [`LICENSE`](../../../LICENSE). Game assets belong to their respective owners.
