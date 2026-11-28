# 🏔️ The Lord of the Rings: Return to Moria — Dedicated Server

The only survival crafting game set in the Fourth Age of Middle-earth. Reclaim the Dwarven homeland of Moria — explore, craft and build in procedurally generated worlds, solo or in co-op for up to 8 players.

| | |
| --- | --- |
| **Category** | Game |
| **Runtime image** | `ghcr.io/ptero-eggs/yolks:wine_latest` |
| **Steam App ID** | `3349480` (anonymous download) |
| **Port** | Primary allocation (default 7777) |
| **Recommended** | 8 GB RAM, 20 GB SSD |
| **Egg file** | [`egg-the-lord-of-the-rings-return-to-moria.json`](./egg-the-lord-of-the-rings-return-to-moria.json) |

---

## ✨ Features

- SteamCMD install with retries and a check that the server actually installed
- **Automatic updates on every start** (toggle with *Auto Update*)
- Runs the Windows server under Wine — no native Linux build exists
- World name, password, world type, difficulty presets and every custom difficulty slider from the panel
- DLC selection for new and existing worlds
- **Graceful stop** — the stop signal is forwarded to the game so the world saves
- Live log streaming into the panel console
- **Lean backups** — worlds and config only; game files are restored by *Reinstall Server*

---

## 📦 Installation

1. Import the egg JSON. On 2.0, tag it `games`.
2. Create a server with one allocation and configure the variables.
3. Start it — world settings are used when the world is first created.

---

## 🔧 Variables

### Core

| Variable | Env | Default | Description |
| --- | --- | --- | --- |
| World Name | `WORLD_NAME` | `MoriaServer` | Save to load or create |
| Server Password | `SERVER_PASSWORD` | *(blank)* | Optional, case-sensitive |
| World Type | `WORLD_TYPE` | `campaign` | `campaign` or `sandbox` |
| Difficulty Preset | `DIFFICULTY_PRESET` | `normal` | `story`, `solo`, `normal`, `hard`, `custom` |
| Auto Update | `AUTO_UPDATE` | `1` | Update from Steam on every start |

### Custom difficulty (preset = `custom`)

Each accepts `verylow`, `low`, `default`, `high`, `veryhigh`:

| Variable | Env |
| --- | --- |
| Combat Difficulty | `CUSTOM_COMBAT_DIFFICULTY` |
| Enemy Aggression | `CUSTOM_ENEMY_AGGRESSION` |
| Survival Difficulty | `CUSTOM_SURVIVAL_DIFFICULTY` |
| Mining Drops | `CUSTOM_MINING_DROPS` |
| World Drops | `CUSTOM_WORLD_DROPS` |
| Horde Frequency | `CUSTOM_HORDE_FREQUENCY` |
| Patrol Frequency | `CUSTOM_PATROL_FREQUENCY` |

### DLC

| Variable | Env | Description |
| --- | --- | --- |
| Optional DLC | `OPTIONAL_DLC` | `DurinsFolk` or blank — enabled on new worlds |
| Upgrade Existing World DLC | `UPGRADE_OPTIONAL_DLC` | `DurinsFolk` or blank — added to an existing world |

---

## 📁 File structure

```text
/home/container
├── Moria/
│   ├── Binaries/Win64/MoriaServer-Win64-Shipping.exe
│   └── Saved/            ← worlds and logs
├── MoriaServerConfig.ini ← updated from the panel on every start
├── steamcmd/
└── .pteroignore
```

---

## ⬆️ Upgrading from the previous Nimauria egg

After *Update From File*: set **Auto Update** to `1` on existing servers (the old `true`/`false` values never triggered updates), and clear the DLC variables if they were `none`. Then run *Reinstall Server* once.

---

## 🧰 Troubleshooting

| Symptom | Fix |
| --- | --- |
| Server not starting | Check the console; make sure the port is reachable and the image pulled |
| No logs appearing | Logs stream once `Moria/Saved/Logs/Moria.log` exists — usually within 20 seconds |
| World settings ignored | Type, difficulty and DLC only apply when a world is created — use a new World Name |
| Install ended early | SteamCMD is retried 3 times; just reinstall |

---

## 🏗️ Part of Nimauria Eggs

Production-grade Pterodactyl eggs by [Nimauria Hosting](https://hosting.nimauria.co.uk). MIT licensed — see [`LICENSE`](../../../LICENSE). Game assets belong to their respective owners.
