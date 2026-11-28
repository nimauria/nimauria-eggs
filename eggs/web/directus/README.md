# 🐰 Directus

An open-source headless CMS and data platform with a no-code admin app and REST/GraphQL APIs — [Directus](https://directus.io) on Pterodactyl. A great content backend for Astro sites.

| | |
| --- | --- |
| **Category** | Web / CMS |
| **Runtime images** | `ghcr.io/ptero-eggs/yolks:nodejs_22` (default), `nodejs_24` |
| **Port** | Primary allocation |
| **Recommended** | 1 GB RAM, 2 GB disk + uploads |
| **Egg file** | [`egg-directus.json`](./egg-directus.json) |

---

## ✨ Features

- Pinned or latest release, installed with the runtime's own Node.js
- **Admin account from the panel**, persistent auto-generated `SECRET`
- Database bootstrap and migrations on every start
- SQLite by default; **PostgreSQL or MySQL/MariaDB** via the Nimauria database eggs
- SQLite backed up before every version change
- Local uploads in `uploads/`, extensions in `extensions/`, extra settings via `.env`
- Telemetry disabled

---

## 📦 Installation

1. Import [`egg-directus.json`](./egg-directus.json). On 2.0, tag it `web`.
2. Create a server with **Public URL**, **Admin Email** and **Admin Password** (and database settings if not using SQLite).
3. Start it — the first start installs Directus (a few minutes).

---

## 🔧 Variables

| Variable | Env | Default | Description |
| --- | --- | --- | --- |
| Public URL | `DIRECTUS_PUBLIC_URL` | *(blank)* | e.g. `https://cms.example.com` |
| Admin Email / Password | `DIRECTUS_ADMIN_EMAIL` / `DIRECTUS_ADMIN_PASSWORD` | *(required)* | First admin |
| CORS Origin | `DIRECTUS_CORS_ORIGIN` | *(blank)* | Sites allowed to call the API |
| Database | `DIRECTUS_DB` | `sqlite` | `sqlite`, `postgres`, `mysql` |
| Database Host / Port / Name / User / Password | `DIRECTUS_DB_*` | | External database |
| Directus Version | `DIRECTUS_VERSION` | `latest` | Or pin e.g. `11.12.0` |
| Auto Update | `AUTO_UPDATE` | `0` | Upgrade on start |

Any other [Directus setting](https://directus.io/docs/configuration/general) can be added to `/home/container/.env` (for example email/SMTP).

---

## 🌐 Using it from Astro

```js
import { createDirectus, rest, readItems } from '@directus/sdk';
const client = createDirectus('https://cms.example.com').with(rest());
const posts = await client.request(readItems('posts'));
```

---

## 📁 Files

| Path | Purpose |
| --- | --- |
| `data/database.sqlite` | SQLite database (when used) |
| `uploads/` | Uploaded files |
| `extensions/` | Custom extensions |
| `.env` | Extra configuration |
| `.nimauria/directus.secret` | Persistent secret — keep it with your backups |

---

## 🏗️ Part of Nimauria Eggs

Production-grade Pterodactyl eggs by [Nimauria Hosting](https://hosting.nimauria.co.uk). MIT licensed — see [`LICENSE`](../../../LICENSE).
