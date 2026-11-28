# 🔎 Meilisearch

Lightning-fast, typo-tolerant search for your websites and apps — [Meilisearch](https://www.meilisearch.com) on Pterodactyl.

| | |
| --- | --- |
| **Category** | Web / search |
| **Runtime image** | `ghcr.io/ptero-eggs/yolks:debian_trixie` |
| **Port** | Primary allocation (HTTP API) |
| **Recommended** | 1 GB RAM (more for large indexes), fast SSD |
| **Egg file** | [`egg-meilisearch.json`](./egg-meilisearch.json) |

---

## ✨ Features

- **Production mode** with a required master key
- **SHA-256 verified** releases (from GitHub's published digests)
- Indexing memory sized to ~⅔ of the server's limit — no OOM kills during big imports
- **In-place upgrades** — existing indexes are upgraded automatically when the version changes (dumpless upgrade)
- Telemetry disabled

---

## 📦 Installation

1. Import [`egg-meilisearch.json`](./egg-meilisearch.json). On 2.0, tag it `web`.
2. Create a server with a **Master Key** (16+ characters).
3. Start it.

---

## 🔧 Variables

| Variable | Env | Default | Description |
| --- | --- | --- | --- |
| Master Key | `MEILI_MASTER_KEY` | *(required)* | 16+ characters — keep it secret |
| Meilisearch Version | `MEILI_VERSION` | `latest` | Or pin e.g. `1.25.0` |
| Auto Update | `AUTO_UPDATE` | `0` | Upgrade on start — take a dump first |

---

## 🔑 Keys for your website

Never put the master key in a website. List the default keys and use the **Default Search API Key** in the browser:

```bash
curl -H "Authorization: Bearer <MASTER_KEY>" https://search.example.com/keys
```

---

## 💾 Backups

Create a dump (`POST /dumps`) or snapshot before upgrades; they are written to `dumps/` and `snapshots/`. For consistent panel backups, stop the server first.

---

## 🏗️ Part of Nimauria Eggs

Production-grade Pterodactyl eggs by [Nimauria Hosting](https://hosting.nimauria.co.uk). MIT licensed — see [`LICENSE`](../../../LICENSE).
