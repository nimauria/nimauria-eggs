# 📈 Uptime Kuma

Self-hosted monitoring with status pages, notifications and certificate checks — [Uptime Kuma](https://github.com/louislam/uptime-kuma) on Pterodactyl.

| | |
| --- | --- |
| **Category** | Application |
| **Runtime images** | `ghcr.io/ptero-eggs/yolks:nodejs_24` (default), `nodejs_22` |
| **Port** | Primary allocation (web UI) |
| **Recommended** | 512 MB RAM, 1 GB disk (more for long history) |
| **Egg file** | [`egg-uptime-kuma.json`](./egg-uptime-kuma.json) |

---

## ✨ Features

- **Stable releases only** — installs the latest stable release (or a version you pin), never the development branch
- **Safe automatic upgrades** — with *Auto Update* on, new releases are installed on start and `data/kuma.db` is backed up before every version change
- **Native modules always match** — dependencies are installed with the runtime's own Node.js, so switching between Node 22 and 24 just works
- **Fast restarts** — dependencies are only reinstalled when the version, lockfile or Node.js version changes
- **Lean backups** — `node_modules` and the downloadable web UI are excluded

---

## 📦 Installation

1. Import [`egg-uptime-kuma.json`](./egg-uptime-kuma.json). On 2.0, tag it `monitoring`.
2. Create a server with one allocation.
3. Start it — the first start installs the release (a few minutes).
4. Open `http://<server IP>:<port>`, choose the database (SQLite is fine for most setups) and create the admin account.

---

## 🔧 Variables

| Variable | Env | Default | Description |
| --- | --- | --- | --- |
| Uptime Kuma Version | `UPTIME_KUMA_VERSION` | `latest` | `latest` or a release tag such as `2.5.12` |
| Auto Update | `AUTO_UPDATE` | `1` | Upgrade to new stable releases on start (only with `latest`) |

To roll back, set the version to the previous tag and restore `data/kuma.db.before-<version>.bak` over `data/kuma.db` while the server is stopped.

---

## ⬆️ Migrating from the previous Nimauria egg

1. Update the egg from file (*Admin → Eggs → Uptime Kuma → Update From File*).
2. On each server: *Settings → Reinstall Server*. Your `data/` folder is kept.
3. Start — the launcher switches to the selected release and backs up the database first.

> Upgrading from 1.x to 2.x runs a one-time database migration that can take a while on large databases. Let it finish.

---

## 🌍 Status pages on your domain

Use the [Cloudflare Tunnel egg](../cloudflare-tunnel) or a reverse proxy pointing at this server's port. Reverse proxies must forward WebSockets.

---

## 📁 Files

| Path | Purpose |
| --- | --- |
| `data/` | Database, uploads and settings — **this is what matters** |
| `data/kuma.db.before-*.bak` | Automatic pre-upgrade backups |
| `.nimauria/start.sh` | Launcher (refreshed by *Reinstall Server*) |

---

## 🧰 Troubleshooting

| Symptom | Fix |
| --- | --- |
| `Release X was not found` | Check the version tag on the [releases page](https://github.com/louislam/uptime-kuma/releases) |
| UI loads but stays disconnected | Your reverse proxy must forward WebSocket upgrades |
| Ping monitors fail | ICMP ping may be blocked inside containers by your node configuration — use TCP/HTTP monitors |
| `launcher missing` | *Settings → Reinstall Server* (data is kept) |

---

## 🏗️ Part of Nimauria Eggs

Production-grade Pterodactyl eggs by [Nimauria Hosting](https://hosting.nimauria.co.uk). MIT licensed — see [`LICENSE`](../../../LICENSE).
