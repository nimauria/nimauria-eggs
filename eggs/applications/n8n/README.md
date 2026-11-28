# 🔁 n8n

Workflow automation with 400+ integrations, webhooks, AI nodes and a visual editor — [n8n](https://n8n.io) on Pterodactyl.

| | |
| --- | --- |
| **Category** | Application / automation |
| **Runtime image** | `ghcr.io/ptero-eggs/yolks:nodejs_24` |
| **Port** | Primary allocation (editor and webhooks) |
| **Recommended** | 1 GB RAM minimum (2 GB+ for heavy workflows), 3 GB disk |
| **Egg file** | [`egg-n8n.json`](./egg-n8n.json) |

---

## ✨ Features

- **Pinned or latest** — choose a version; upgrades are opt-in, with the SQLite database backed up first
- **Matched native modules** — n8n is installed with the runtime's own Node.js
- **Correct URLs for webhooks** — one **Public URL** variable sets the webhook and editor URLs and secure cookies
- **SQLite or PostgreSQL** — pair it with the [PostgreSQL egg](../../databases/postgresql) for heavier use
- **Privacy** — telemetry and version notifications are disabled; your timezone comes from the node

---

## 📦 Installation

1. Import [`egg-n8n.json`](./egg-n8n.json). On 2.0, tag it `automation`.
2. Create a server and set **Public URL** (e.g. `https://n8n.example.com/`).
3. Start it — the first start installs n8n (several minutes).
4. Open the URL and create the owner account.

---

## 🔧 Variables

| Variable | Env | Default | Description |
| --- | --- | --- | --- |
| Public URL | `N8N_PUBLIC_URL` | *(blank)* | Address of the editor and webhooks |
| n8n Version | `N8N_VERSION` | `latest` | `latest` or a version such as `2.49.8` |
| Auto Update | `AUTO_UPDATE` | `0` | Follow new releases on start (only with `latest`) |
| Database Type | `N8N_DB_TYPE` | `sqlite` | `sqlite` or `postgresdb` |
| Database Host / Port / Name / User / Password | `N8N_DB_*` | | PostgreSQL connection (postgresdb only) |

---

## 🔐 Encryption key

n8n encrypts stored credentials with a key generated on first start in `.n8n/config`. **Back this file up** — without it, saved credentials cannot be decrypted. It is included in panel backups.

---

## 📁 Files

| Path | Purpose |
| --- | --- |
| `.n8n/` | Database (SQLite), encryption key, settings |
| `.n8n/database.sqlite.before-*.bak` | Automatic pre-upgrade backups |
| `n8n-app/` | The n8n installation (excluded from backups, reinstalled automatically) |
| `.nimauria/start.sh` | Launcher (refreshed by *Reinstall Server*) |

---

## 🧰 Troubleshooting

| Symptom | Fix |
| --- | --- |
| Webhooks show `localhost` URLs | Set **Public URL** and restart |
| Can't log in over plain HTTP | Use HTTPS (tunnel/proxy) — or a `http://` Public URL, which disables secure cookies |
| Killed during install or runs | Give the server more RAM |

---

## 🏗️ Part of Nimauria Eggs

Production-grade Pterodactyl eggs by [Nimauria Hosting](https://hosting.nimauria.co.uk). MIT licensed — see [`LICENSE`](../../../LICENSE).
