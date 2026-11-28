# ⛏️ Minecraft Eggs

Every common Minecraft server type, built on one shared launcher so they behave the same way: verified downloads, safe updates, a Java-version check, OOM-safe memory and tuned JVM flags.

> Modpacks are intentionally not included here.

## Which one should I use?

| Egg | Use it for | Add-ons | Folder |
| --- | --- | --- | --- |
| 📄 **Paper** | Most servers — fast, stable, huge plugin ecosystem | Bukkit/Spigot/Paper plugins | [`paper`](./paper) |
| 🟣 **Purpur** | Paper plus extra gameplay options | Paper plugins | [`purpur`](./purpur) |
| 🧵 **Folia** | Very large player counts spread across the world | Folia-compatible plugins only | [`folia`](./folia) |
| 🟫 **Vanilla** | Pure, unmodified Minecraft | — | [`vanilla`](./vanilla) |
| 🧶 **Fabric** | Lightweight mods, performance mods, latest versions | Fabric mods | [`fabric`](./fabric) |
| ⚒️ **Forge** | Classic mods and older versions | Forge mods | [`forge`](./forge) |
| 🦊 **NeoForge** | Modern Forge-style mods (1.20.2+) | NeoForge mods | [`neoforge`](./neoforge) |
| 🚀 **Velocity** | A proxy that links several servers into one network | Velocity plugins | [`velocity`](./velocity) |
| 🪨 **Bedrock** | Players on consoles, mobile and Windows | Behaviour/resource packs | [`bedrock`](./bedrock) |

## What every Java egg does better

| | Typical stock egg | Nimauria |
| --- | --- | --- |
| Download integrity | Not checked | SHA-256 / SHA-1 / MD5 verified where published |
| Updates | Manual reinstall, or silently jumps versions | New builds for the same Minecraft version on start; version changes only when you choose |
| Wrong Java image | Cryptic `UnsupportedClassVersionError` | Clear message naming the image to pick |
| Memory | `-Xmx` = full container limit → OOM kills | Heap sized below the limit with headroom |
| JVM tuning | None | Aikar's G1 flags (toggleable) |
| Velocity forwarding | Edit YAML by hand | Panel variables |
| Backups | Include caches and libraries | Lean `.pteroignore` |

## Network setup with Velocity

1. Create a **Velocity** server (the public entry point).
2. Create one or more **Paper/Purpur/Folia** backends with **Velocity Forwarding** = `true`, **Online Mode** = `false` and the proxy's `forwarding.secret` in **Velocity Secret**.
3. In `velocity.toml`, set `player-info-forwarding-mode = "modern"` and list the backends under `[servers]` as `"<node IP>:<backend port>"`.
4. Keep backend ports closed to the public where possible — only the proxy should be reachable.
