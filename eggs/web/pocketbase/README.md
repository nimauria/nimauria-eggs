# 🗄️ PocketBase

An open-source backend in one file — realtime database, authentication, file storage and an admin dashboard — [PocketBase](https://pocketbase.io) on Pterodactyl.

| | |
| --- | --- |
| **Category** | Web / backend |
| **Runtime image** | `ghcr.io/ptero-eggs/yolks:debian_trixie` |
| **Port** | Primary allocation (API + admin UI at `/_/`) |
| **Recommended** | 256 MB RAM |
| **Egg file** | [`egg-pocketbase.json`](./egg-pocketbase.json) |

---

## ✨ Features

- **SHA-256 verified** releases, pinned or auto-updated
- **Superuser from the panel** — created or updated on every start (no open setup page)
- **Pre-upgrade backup** of `pb_data/data.db` before every version change
- JS hooks (`pb_hooks/`), migrations (`pb_migrations/`) and a static site (`pb_public/`) supported out of the box
- CORS origins from the panel

---

## 📦 Installation

1. Import [`egg-pocketbase.json`](./egg-pocketbase.json). On 2.0, tag it `web`.
2. Create a server with **Superuser Email** and **Superuser Password**.
3. Start it and open `http://<server IP>:<port>/_/`.

---

## 🔧 Variables

| Variable | Env | Default | Description |
| --- | --- | --- | --- |
| Superuser Email | `PB_ADMIN_EMAIL` | *(required)* | Admin login |
| Superuser Password | `PB_ADMIN_PASSWORD` | *(required)* | 10+ characters, applied on start |
| Allowed Origins (CORS) | `PB_ORIGINS` | *(blank)* | e.g. `https://example.com` |
| Dev Mode | `PB_DEV_MODE` | `0` | Verbose SQL logging |
| PocketBase Version | `POCKETBASE_VERSION` | `latest` | Or pin e.g. `0.30.0` |
| Auto Update | `AUTO_UPDATE` | `0` | Upgrade on start (pre-1.0 — read release notes) |

---

## 🌐 Using it from an Astro site

```js
import PocketBase from 'pocketbase';
const pb = new PocketBase('https://api.example.com');
const posts = await pb.collection('posts').getList(1, 20);
```

Expose it on your domain with the [Cloudflare Tunnel egg](../../applications/cloudflare-tunnel).

---

## 📁 Files

| Path | Purpose |
| --- | --- |
| `pb_data/` | Database and uploaded files — **back this up** |
| `pb_hooks/` | JavaScript hooks (`*.pb.js`) |
| `pb_migrations/` | Migrations |
| `pb_public/` | Static files served at `/` |

---

## 🏗️ Part of Nimauria Eggs

Production-grade Pterodactyl eggs by [Nimauria Hosting](https://hosting.nimauria.co.uk). MIT licensed — see [`LICENSE`](../../../LICENSE).
