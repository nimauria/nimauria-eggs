# 🐘 PostgreSQL

Run [PostgreSQL](https://www.postgresql.org) — the powerful open-source relational database — as a Pterodactyl server.

| | |
| --- | --- |
| **Category** | Database |
| **Runtime images** | `ghcr.io/ptero-eggs/yolks:postgres_17` (default), `postgres_16`, `postgres_15` |
| **Port** | Primary allocation (PostgreSQL listens on it) |
| **Recommended** | 512 MB RAM minimum, 1 GB+ for production · disk to suit your data |
| **Egg file** | [`egg-postgresql.json`](./egg-postgresql.json) |

---

## ✨ Features

- **Version always matches the image** — the cluster is created on first start by the runtime image you pick, never by a mismatched installer
- **No default passwords** — the superuser password is required at server creation and re-applied on every start, so changing it in the panel just works
- **Application database in one step** — set a database, user and password and they are created (or updated) on start, with the user as owner
- **Console that speaks SQL** — type a statement or a psql meta-command (`\l`, `\dt`, `\du`) into the panel console
- **Secure defaults** — SCRAM-SHA-256 password authentication for network connections, UTF-8 encoding
- **Clean shutdowns** — stopping the server performs a PostgreSQL fast shutdown (no crash recovery on next start)
- **Version-mismatch guard** — refuses to start a v16 data directory with a v17 image instead of failing obscurely

---

## 📦 Installation

1. Import [`egg-postgresql.json`](./egg-postgresql.json) (*Admin → Eggs → Import*). On 2.0, tag it `database`.
2. Create a server — set **Superuser Password** (required) and optionally the application database/user.
3. Start it. The first start initialises the cluster.

---

## 🔧 Variables

| Variable | Env | Default | Description |
| --- | --- | --- | --- |
| Superuser Name | `PG_SUPERUSER` | `postgres` | Set on first start; cannot be changed later (admin only) |
| Superuser Password | `PG_SUPERUSER_PASSWORD` | *(required)* | Applied on every start |
| Application Database | `PG_DATABASE` | *(blank)* | Created if missing |
| Application User | `PG_USER` | *(blank)* | Login role that owns the database |
| Application User Password | `PG_PASSWORD` | *(blank)* | Applied on every start |
| Max Connections | `PG_MAX_CONNECTIONS` | `100` | `max_connections` |

---

## 🔌 Connecting

```text
postgresql://<PG_USER>:<PG_PASSWORD>@<server IP>:<server port>/<PG_DATABASE>
```

From another server on the **same node**, use the node's IP address (or the Docker gateway, usually `172.18.0.1`) and this server's port.

### Console examples

```sql
SELECT version();
\l
\du
CREATE EXTENSION IF NOT EXISTS pg_trgm;
```

Each line is run as its own statement.

---

## ⚙️ Custom configuration

Edit `postgres_db/postgresql.conf` for tuning (for example `shared_buffers`, `work_mem`). `port`, `listen_addresses`, `unix_socket_directories` and `max_connections` are set from the panel on the command line and override the file. Access rules live in `postgres_db/pg_hba.conf`.

A good starting point for `shared_buffers` is 25% of the server's memory.

---

## 💾 Backups & upgrades

- Panel backups copy the data directory. For a guaranteed-consistent backup, **stop the server first** (a schedule can run *Stop → Backup → Start*) or keep regular `pg_dump` exports.
- **Major upgrades** (e.g. 16 → 17) need a dump and restore: `pg_dumpall` on the old version, create a fresh server on the new image, restore. Switching the image on an existing data directory is blocked on purpose.

---

## 📁 Files

| Path | Purpose |
| --- | --- |
| `postgres_db/` | Data directory (`postgresql.conf`, `pg_hba.conf`) |
| `.nimauria/start.sh` | Launcher (refreshed by *Reinstall Server*) |

---

## 🧰 Troubleshooting

| Symptom | Fix |
| --- | --- |
| `data directory is PostgreSQL 16 but this image runs PostgreSQL 17` | Switch the Docker image back (Startup tab) or dump/restore to upgrade |
| `password authentication failed` | Check the user/password variables and restart — passwords are re-applied on start |
| Can't connect from another server | Use the node IP and this server's port, and check the node firewall |
| `launcher missing` | *Settings → Reinstall Server* (data is kept) |

---

## 🏗️ Part of Nimauria Eggs

Production-grade Pterodactyl eggs by [Nimauria Hosting](https://hosting.nimauria.co.uk). MIT licensed — see [`LICENSE`](../../../LICENSE).
