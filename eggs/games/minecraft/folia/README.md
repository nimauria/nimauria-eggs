# 🧵 Minecraft: Folia

PaperMC's regionised multithreading server for very large player counts.

| | |
| --- | --- |
| **Category** | Minecraft (Java Edition) |
| **Runtime images** | `java_25`, `java_21` |
| **Port** | Primary allocation |
| **Recommended** | 3 GB+ RAM |
| **Egg file** | [`egg-minecraft-folia.json`](./egg-minecraft-folia.json) |

---

## ✨ Features

- **Verified downloads** from the PaperMC Fill API (SHA-256)
- **Safe auto-updates** — new builds/loaders for the *same* Minecraft version install on start; the Minecraft version only changes when you change it (world upgrades are one-way)
- **Java check** — a clear message tells you which Java image to pick instead of a cryptic crash
- **OOM-safe memory** — the heap is sized below the container limit, leaving headroom for Java itself
- **Aikar's flags** — PaperMC-recommended G1 garbage-collector tuning (toggleable)
- **Velocity forwarding from the panel** — secret and settings written to `config/paper-global.yml`
- **Lean backups** — caches, logs and re-downloadable libraries are excluded

---

## 📦 Installation

1. Import [`egg-minecraft-folia.json`](./egg-minecraft-folia.json) (*Admin → Eggs → Import*). On Pterodactyl 2.0, tag it `minecraft`.
2. Create a server and pick the **Java image** for your Minecraft version (see below).
3. Start it. Accept the **Minecraft EULA** when the panel asks.

### Which Java image?

| Minecraft | Java |
| --- | --- |
| 26.x | 25 |
| 1.20.5 – 1.21.x | 21 |
| 1.18 – 1.20.4 | 17 |
| 1.17 | 16/17 |
| 1.16.5 and older | 8 (11 for some modded setups) |

If you pick an image that is too old, the console says exactly which one to use.

---

## 🔧 Variables

| Variable | Env | Default | Description |
| --- | --- | --- | --- |
| Minecraft Version | `MINECRAFT_VERSION` | `latest` | latest installs the newest stable version on first install, then stays on it. Set a version such as 1.21.8 to install or switch to it (worlds cannot be downgraded). |
| Build Number | `BUILD_NUMBER` | `latest` | latest uses the newest build number for the Minecraft version; or pin one such as 6. |
| Online Mode | `ONLINE_MODE` | `true` | Verify players with Mojang. Only set false behind a proxy that does it for you. |
| Velocity Forwarding | `VELOCITY_FORWARDING` | `false` | Set to true when this server sits behind a Velocity proxy (modern forwarding). Also set Online Mode to false. |
| Velocity Secret | `VELOCITY_SECRET` | *(blank)* | The forwarding secret from the proxy (forwarding.secret file). |
| Auto Update | `AUTO_UPDATE` | `1` | On every start, install new builds for the SAME Minecraft version (1 = on, 0 = off). Minecraft version changes are never automatic. |
| Optimised JVM Flags | `OPTIMISED_FLAGS` | `1` | Use Aikar's G1 garbage-collector flags, recommended by PaperMC (1 = on, 0 = off). |
| Extra JVM Flags | `JVM_FLAGS` | *(blank)* | Optional extra Java arguments, for example -Dfile.encoding=UTF-8. |
| Memory Headroom (%) | `JVM_OVERHEAD_PERCENT` | `12` | Share of the server memory kept free for Java itself (the heap gets the rest, minimum 256 MB headroom). Prevents out-of-memory kills. |

---

## 📝 Notes

- **Only Folia-compatible plugins work** — most Bukkit plugins do not. Check each plugin first.
- Folia shines with many players spread across the world; for typical servers use Paper.
- Folia only exists for a few recent Minecraft versions.
- Add-ons go in `plugins/` — upload them with the File Manager or SFTP and restart.
- Switching between server types (for example Paper → Fabric) on the same server is not supported — create a new server.

---

## 🧰 Troubleshooting

| Symptom | Fix |
| --- | --- |
| `needs Java N+` | Change the Docker image in the Startup tab |
| Killed / `OutOfMemoryError` | Give the server more memory or raise **Memory Headroom (%)** |
| `Could not install ...` | Check the version variables — the version/build must exist for this server type |
| Players can't join after changing version | Clients must use the same Minecraft version |
| `launcher missing` | *Settings → Reinstall Server* (worlds are kept) |

---

## 🏗️ Part of Nimauria Eggs

Production-grade Pterodactyl eggs by [Nimauria Hosting](https://hosting.nimauria.co.uk). MIT licensed — see [`LICENSE`](../../../../LICENSE). Minecraft is a trademark of Mojang Studios; this project is not affiliated with Mojang or Microsoft.
