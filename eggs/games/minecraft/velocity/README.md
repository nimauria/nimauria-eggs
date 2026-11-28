# 🚀 Minecraft: Velocity

PaperMC's modern, high-performance Minecraft proxy.

| | |
| --- | --- |
| **Category** | Minecraft (Java Edition proxy) |
| **Runtime images** | `java_25`, `java_21` |
| **Port** | Primary allocation |
| **Recommended** | 512 MB – 1 GB RAM |
| **Egg file** | [`egg-minecraft-velocity.json`](./egg-minecraft-velocity.json) |

---

## ✨ Features

- **Verified downloads** from the PaperMC Fill API (SHA-256)
- **Safe auto-updates** — new builds install on start; version changes are always your choice
- **Java check** — a clear message tells you which Java image to pick instead of a cryptic crash
- **OOM-safe memory** — the heap is sized below the container limit, leaving headroom for Java itself
- **Aikar's flags** — PaperMC-recommended G1 garbage-collector tuning (toggleable)
- **Lean backups** — caches, logs and re-downloadable libraries are excluded

---

## 📦 Installation

1. Import [`egg-minecraft-velocity.json`](./egg-minecraft-velocity.json) (*Admin → Eggs → Import*). On Pterodactyl 2.0, tag it `minecraft`.
2. Create a server and pick the **Java image** for your Minecraft version (see below).
3. Start it.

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
| Velocity Version | `VELOCITY_VERSION` | `latest` | latest installs the newest version on first install, then stays on it; or pin one such as 3.4.0-SNAPSHOT. |
| Build Number | `BUILD_NUMBER` | `latest` | latest uses the newest build number for the Minecraft version; or pin one such as 520. |
| Auto Update | `AUTO_UPDATE` | `1` | On every start, install new builds for the SAME Minecraft version (1 = on, 0 = off). Minecraft version changes are never automatic. |
| Optimised JVM Flags | `OPTIMISED_FLAGS` | `1` | Use Aikar's G1 garbage-collector flags, recommended by PaperMC (1 = on, 0 = off). |
| Extra JVM Flags | `JVM_FLAGS` | *(blank)* | Optional extra Java arguments, for example -Dfile.encoding=UTF-8. |
| Memory Headroom (%) | `JVM_OVERHEAD_PERCENT` | `12` | Share of the server memory kept free for Java itself (the heap gets the rest, minimum 256 MB headroom). Prevents out-of-memory kills. |

---

## 📝 Notes

- Velocity connects several backend servers (Paper, Purpur, Folia, Fabric with a proxy mod) into one network.
- The proxy listens on this server's allocation; edit `[servers]` in `velocity.toml` to add backends using the node IP and each backend's port.
- Set `player-info-forwarding-mode = "modern"` in `velocity.toml` and copy `forwarding.secret` into each Paper/Purpur/Folia backend's **Velocity Secret** variable (with **Velocity Forwarding** = `true`, **Online Mode** = `false`).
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
