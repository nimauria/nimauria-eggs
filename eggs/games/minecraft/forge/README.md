# ⚒️ Minecraft: Forge

Minecraft Forge, the classic mod loader.

| | |
| --- | --- |
| **Category** | Minecraft (Java Edition) |
| **Runtime images** | `java_25`, `java_21`, `java_17`, `java_11`, `java_8` |
| **Port** | Primary allocation |
| **Recommended** | 4 GB+ RAM (depends on mods) |
| **Egg file** | [`egg-minecraft-forge.json`](./egg-minecraft-forge.json) |

---

## ✨ Features

- **Verified downloads** from the Official Forge installer (recommended build by default)
- **Safe auto-updates** — new builds/loaders for the *same* Minecraft version install on start; the Minecraft version only changes when you change it (world upgrades are one-way)
- **Java check** — a clear message tells you which Java image to pick instead of a cryptic crash
- **OOM-safe memory** — the heap is sized below the container limit, leaving headroom for Java itself
- **Aikar's flags** — PaperMC-recommended G1 garbage-collector tuning (toggleable)
- **Lean backups** — caches, logs and re-downloadable libraries are excluded

---

## 📦 Installation

1. Import [`egg-minecraft-forge.json`](./egg-minecraft-forge.json) (*Admin → Eggs → Import*). On Pterodactyl 2.0, tag it `minecraft`.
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
| Minecraft Version | `MINECRAFT_VERSION` | `latest` | latest installs the newest stable version on first install, then stays on it. Set a version such as 1.21.1 to install or switch to it (worlds cannot be downgraded). |
| Forge Version | `FORGE_VERSION` | `latest` | latest uses the newest forge for the Minecraft version; or pin one such as 52.1.0. |
| Online Mode | `ONLINE_MODE` | `true` | Verify players with Mojang. Only set false behind a proxy that does it for you. |
| Auto Update | `AUTO_UPDATE` | `1` | On every start, install new builds for the SAME Minecraft version (1 = on, 0 = off). Minecraft version changes are never automatic. |
| Optimised JVM Flags | `OPTIMISED_FLAGS` | `1` | Use Aikar's G1 garbage-collector flags, recommended by PaperMC (1 = on, 0 = off). |
| Extra JVM Flags | `JVM_FLAGS` | *(blank)* | Optional extra Java arguments, for example -Dfile.encoding=UTF-8. |
| Memory Headroom (%) | `JVM_OVERHEAD_PERCENT` | `12` | Share of the server memory kept free for Java itself (the heap gets the rest, minimum 256 MB headroom). Prevents out-of-memory kills. |

---

## 📝 Notes

- Put mods in `mods/`.
- With `latest`, the **recommended** Forge build for your Minecraft version is used (or the latest build if none is recommended).
- The official installer runs on first start and whenever the Forge version changes.
- Add-ons go in `mods/` — upload them with the File Manager or SFTP and restart.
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
