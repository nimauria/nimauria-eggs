# 📊 Umami Analytics

Simple, fast, privacy-focused website analytics — no cookies, GDPR-friendly — [Umami](https://umami.is) on Pterodactyl.

| | |
| --- | --- |
| **Category** | Web / analytics |
| **Runtime images** | `ghcr.io/ptero-eggs/yolks:nodejs_22` (default), `nodejs_24` |
| **Port** | Primary allocation |
| **Recommended** | 2 GB RAM for builds (1 GB when running), 2 GB disk |
| **Requires** | A PostgreSQL database — use the [PostgreSQL egg](../../databases/postgresql) |
| **Egg file** | [`egg-umami.json`](./egg-umami.json) |

---

## ✨ Features

- Pinned or latest release; **builds only when the version changes** (restarts are fast)
- Database migrations run automatically during the build
- Persistent auto-generated `APP_SECRET`
- **Ad-blocker friendly** — rename the tracker script and collect endpoint
- Telemetry disabled
- Nothing important on disk — all data lives in PostgreSQL

---

## 📦 Installation

1. Create a **PostgreSQL** server with an application database, user and password (e.g. `umami`).
2. Import [`egg-umami.json`](./egg-umami.json) (on 2.0, tag it `web`) and create a server with:
   `DATABASE_URL = postgresql://umami:<password>@<node IP>:<postgres port>/umami`
3. Start it — the first start builds Umami (several minutes).
4. Sign in with **admin / umami** and **change the password immediately**.

---

## 🔧 Variables

| Variable | Env | Default | Description |
| --- | --- | --- | --- |
| Database URL | `DATABASE_URL` | *(required)* | PostgreSQL connection string |
| Tracker Script Name | `TRACKER_SCRIPT_NAME` | *(blank)* | e.g. `stats` → `/stats.js` |
| Collect API Endpoint | `COLLECT_API_ENDPOINT` | *(blank)* | e.g. `/api/stats` |
| Umami Version | `UMAMI_VERSION` | `latest` | Or pin e.g. `2.19.0` |
| Auto Update | `AUTO_UPDATE` | `0` | Upgrade on start |

---

## 🌐 Adding it to an Astro site

```astro
<script defer src="https://stats.example.com/script.js" data-website-id="YOUR-WEBSITE-ID"></script>
```

Put it in your base layout. Serve Umami on your own subdomain with the [Cloudflare Tunnel egg](../../applications/cloudflare-tunnel).

---

## 🧰 Troubleshooting

| Symptom | Fix |
| --- | --- |
| Build killed | Give the server 2 GB RAM for the build, then you can lower it |
| `P1001: Can't reach database` | Check the Database URL — use the node IP and the PostgreSQL server's port |
| Tracking blocked | Set a custom **Tracker Script Name** |

---

## 🏗️ Part of Nimauria Eggs

Production-grade Pterodactyl eggs by [Nimauria Hosting](https://hosting.nimauria.co.uk). MIT licensed — see [`LICENSE`](../../../LICENSE).
