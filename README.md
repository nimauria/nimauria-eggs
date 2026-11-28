# Nimauria Eggs

**Production-grade Pterodactyl eggs, built to a higher standard than the stock ones.**

Nimauria Eggs is the egg collection behind [Nimauria Hosting](https://hosting.nimauria.co.uk): games, Minecraft, databases, web hosting and self-hosted apps. They share one set of conventions, so they behave predictably and are easy to maintain.

[![Validate eggs](https://github.com/nimauria/nimauria-eggs/actions/workflows/validate-eggs.yml/badge.svg)](https://github.com/nimauria/nimauria-eggs/actions/workflows/validate-eggs.yml)
![Eggs](https://img.shields.io/badge/eggs-29-blue)
![Pterodactyl](https://img.shields.io/badge/Pterodactyl-1.11%2B%20%7C%202.0-0e4688)
![License](https://img.shields.io/badge/license-MIT-green)

---

## ✨ Why Nimauria eggs?

| | Typical community egg | Nimauria egg |
| --- | --- | --- |
| **Downloads** | Fetched blindly | Checksum-verified (SHA-256/512, SHA-1 or MD5) wherever upstream publishes one |
| **Updates** | Manual, or silently jumps versions | `latest` or a pinned version, optional auto-update, and a backup before every version change |
| **Secrets** | Default passwords, tokens on the command line | No default passwords; secrets come from the environment and never appear in the startup line or on disk |
| **Stopping** | Process killed, data at risk | The stop signal reaches the app: databases shut down cleanly, games save |
| **Memory** | Uses the whole container limit, then gets OOM-killed | Heap and caches sized below the server limit |
| **Native modules** | Built in the installer, broken after an image switch | Installed by the runtime image, so they always match |
| **Console** | Often useless | SQL, `redis-cli`, `mongosh` and Caddy commands straight from the panel |
| **Backups** | Include caches and re-downloadable files | Lean `.pteroignore` rules per egg |
| **Docs** | Sparse | Every egg has a README: variables, connecting, files, troubleshooting |
| **Quality gate** | None | CI validates every egg on every push |

---

## 📦 Catalogue

### 🌐 Web

| Egg | What it does |
| --- | --- |
| [Astro Website](./eggs/web/astro) | Static or SSR Astro sites from Git: smart rebuilds, last-good-build fallback, built-in static server |
| [Caddy](./eggs/web/caddy) | Static hosting and reverse proxy with a production-ready Caddyfile and console `reload` |
| [Directus](./eggs/web/directus) | Headless CMS and data platform (SQLite, PostgreSQL or MySQL) |
| [PocketBase](./eggs/web/pocketbase) | Backend in one file: database, auth, files, admin UI |
| [Meilisearch](./eggs/web/meilisearch) | Fast, typo-tolerant site search |
| [Umami Analytics](./eggs/web/umami) | Privacy-friendly website analytics (uses PostgreSQL) |

### 🗄️ Databases

| Egg | What it does |
| --- | --- |
| [PostgreSQL](./eggs/databases/postgresql) | v15–17, app database/user from the panel, SQL console, version-mismatch guard |
| [MariaDB](./eggs/databases/mariadb) | 10.11/11.4/11.8 LTS, app database/user, hardened defaults, SQL console |
| [Redis](./eggs/databases/redis) | v7/8, password required, OOM-safe memory cap, AOF, `redis-cli` console |
| [MongoDB](./eggs/databases/mongodb) | v7/8, auth from the first start, container-sized cache, `mongosh` console |

### 🧩 Applications

| Egg | What it does |
| --- | --- |
| [Cloudflare Tunnel](./eggs/applications/cloudflare-tunnel) | Publish any server on your domain with HTTPS, no open ports |
| [Uptime Kuma](./eggs/applications/uptime-kuma) | Monitoring and status pages, safe auto-upgrades |
| [Forgejo](./eggs/applications/forgejo) | Self-hosted Git service, admin from the panel, no exposed installer |
| [n8n](./eggs/applications/n8n) | Workflow automation, SQLite or PostgreSQL |

### ⛏️ Minecraft ([overview](./eggs/games/minecraft))

| Egg | What it does |
| --- | --- |
| [Paper](./eggs/games/minecraft/paper) · [Purpur](./eggs/games/minecraft/purpur) · [Folia](./eggs/games/minecraft/folia) | Plugin servers |
| [Vanilla](./eggs/games/minecraft/vanilla) | Official Mojang server |
| [Fabric](./eggs/games/minecraft/fabric) · [Forge](./eggs/games/minecraft/forge) · [NeoForge](./eggs/games/minecraft/neoforge) | Mod loaders |
| [Velocity](./eggs/games/minecraft/velocity) | Proxy for server networks |
| [Bedrock](./eggs/games/minecraft/bedrock) | Official Bedrock Dedicated Server |

### 🎮 Games

| Egg | What it does |
| --- | --- |
| [Valheim](./eggs/games/valheim) | Native Linux server, crossplay, world presets |
| [Factorio](./eggs/games/factorio) | Official headless server, verified downloads, Space Age ready |
| [Windrose](./eggs/games/windrose) | SteamCMD + Wine, invite code or direct IP |
| [Return to Moria](./eggs/games/the-lord-of-the-rings-return-to-moria) | SteamCMD + Wine, full difficulty and DLC control |

### ⚙️ Runtimes

| Egg | What it does |
| --- | --- |
| [Node.js App](./eggs/runtimes/nodejs-app) | Any Node.js app or bot from Git: npm, pnpm, yarn or bun |
| [Python App](./eggs/runtimes/python-app) | Any Python app or bot from Git, in a virtualenv |

---

## 🚀 Quick start

1. Download the egg's `egg-*.json` from its folder.
2. **Pterodactyl 1.x:** *Admin → Nests → (nest) → Import Egg*.
   **Pterodactyl 2.0:** *Admin → Eggs → Import Egg*, then add the tags suggested in the egg's README (2.0 groups eggs by tags instead of nests).
3. Create a server with the egg, fill in the variables, and start it.

Every egg's README lists its variables, ports, recommended resources and troubleshooting steps.

---

## 🌍 Recommended stack: Astro websites

```text
          Internet (HTTPS)
                │
      ┌─────────▼─────────┐
      │ Cloudflare Tunnel │  no open ports, TLS at Cloudflare
      └─────────┬─────────┘
   ┌────────────┼──────────────┬───────────────┐
   ▼            ▼              ▼               ▼
 Astro       Directus /      Umami         Uptime Kuma
 Website     PocketBase      Analytics     (status page)
 (SSR or     (content)          │
  static)        │              │
                 └──────┬───────┘
                        ▼
              PostgreSQL / Redis
```

1. **[Astro Website](./eggs/web/astro):** point it at your repository; it builds and serves on start.
2. **[Cloudflare Tunnel](./eggs/applications/cloudflare-tunnel):** route `www.example.com` to `http://<node IP>:<astro port>`.
3. Optional: **[Directus](./eggs/web/directus)** or **[PocketBase](./eggs/web/pocketbase)** for content, **[Meilisearch](./eggs/web/meilisearch)** for search, **[Umami](./eggs/web/umami)** for analytics, all backed by **[PostgreSQL](./eggs/databases/postgresql)** and **[Redis](./eggs/databases/redis)**.

> Servers on the same node reach each other through the node's IP (or the Docker gateway, usually `172.18.0.1`) and the target server's port.

---

## 🧭 Compatibility

- **Pterodactyl Panel 1.11+** and **Pterodactyl 2.0** (beta). Eggs use the `PTDL_v2` format, which 2.0 imports unchanged.
- **Wings 1.11+**
- Runtime images come from [ptero-eggs/yolks](https://github.com/ptero-eggs/yolks).
- Most eggs keep a small launcher in `.nimauria/start.sh`. **Settings → Reinstall Server** refreshes it, and your data is always kept.

---

## 🛠️ Contributing

Read the [egg standard](./docs/EGG-STANDARD.md), then run the validator before opening a pull request:

```bash
node tools/validate-eggs.mjs eggs
```

CI runs the same check plus `bash -n` and ShellCheck on every install script. See [`CHANGELOG.md`](./CHANGELOG.md) for what has changed.

---

## 📜 License

MIT. See [`LICENSE`](./LICENSE). Game and software names are trademarks of their respective owners; Nimauria Hosting is not affiliated with them.
