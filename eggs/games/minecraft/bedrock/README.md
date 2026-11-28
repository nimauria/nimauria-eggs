# 🪨 Minecraft: Bedrock Edition

The official **Bedrock Dedicated Server** for players on Windows, Xbox, PlayStation, Switch, iOS and Android.

| | |
| --- | --- |
| **Category** | Minecraft (Bedrock Edition) |
| **Runtime image** | `ghcr.io/ptero-eggs/yolks:debian_trixie` |
| **Port** | Primary allocation (UDP) |
| **Recommended** | 1–2 GB RAM |
| **Egg file** | [`egg-minecraft-bedrock.json`](./egg-minecraft-bedrock.json) |

---

## ✨ Features

- Installs the latest (or a pinned) official release straight from minecraft.net
- **Update-safe** — new releases keep `worlds/`, `server.properties`, `permissions.json` and `allowlist.json`
- Game mode, difficulty, players, world name and seed, cheats, online mode and allowlist from the panel
- Clean `stop` so the world saves
- Lean backups — the server binary is re-downloaded instead of backed up

---

## 📦 Installation

1. Import [`egg-minecraft-bedrock.json`](./egg-minecraft-bedrock.json). On 2.0, tag it `minecraft`.
2. Create a server and start it. The server is downloaded on first start.

By installing the server you agree to the [Minecraft EULA](https://www.minecraft.net/eula) and the [Microsoft Privacy Policy](https://go.microsoft.com/fwlink/?LinkId=521839).

---

## 🔧 Variables

| Variable | Env | Default | Description |
| --- | --- | --- | --- |
| Server Name | `SERVER_NAME` | `Nimauria Bedrock Server` | Name in the server list |
| Game Mode | `GAMEMODE` | `survival` | `survival`, `creative`, `adventure` |
| Difficulty | `DIFFICULTY` | `normal` | `peaceful`, `easy`, `normal`, `hard` |
| Max Players | `MAX_PLAYERS` | `10` | 1–200 |
| World Name | `LEVEL_NAME` | `Bedrock level` | Folder in `worlds/` |
| World Seed | `LEVEL_SEED` | *(blank)* | For new worlds |
| Allow Cheats | `ALLOW_CHEATS` | `false` | Operator commands |
| Online Mode | `ONLINE_MODE` | `true` | Xbox Live authentication |
| Allow List | `ALLOW_LIST` | `false` | Only listed players may join |
| Bedrock Version | `BEDROCK_VERSION` | `latest` | Or pin e.g. `1.21.120.4` |
| Auto Update | `AUTO_UPDATE` | `1` | Update on start (clients must match the server version) |

---

## 🔌 Connecting

Add a server in Minecraft with the node's IP and this server's port. Consoles can't add custom servers directly — use a DNS-based workaround or a server-list app.

Useful console commands: `allowlist add <name>`, `op <name>`, `kick <name>`, `save hold` / `save resume`.

---

## 🧰 Troubleshooting

| Symptom | Fix |
| --- | --- |
| "Outdated server" / "Outdated client" | Keep **Auto Update** on, or pin the version that matches your players |
| Can't connect | Bedrock uses **UDP** — make sure UDP is allowed on the node firewall |
| Download fails | minecraft.net may be briefly unavailable — restart later, or pin a version |

---

## 🏗️ Part of Nimauria Eggs

Production-grade Pterodactyl eggs by [Nimauria Hosting](https://hosting.nimauria.co.uk). MIT licensed — see [`LICENSE`](../../../../LICENSE). Minecraft is a trademark of Mojang Studios; this project is not affiliated with Mojang or Microsoft.
