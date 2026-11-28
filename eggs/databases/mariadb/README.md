# 🦭 MariaDB

Run [MariaDB](https://mariadb.org) — the fast, MySQL-compatible open-source database — as a Pterodactyl server.

| | |
| --- | --- |
| **Category** | Database |
| **Runtime images** | `ghcr.io/ptero-eggs/yolks:mariadb_11.8` (11.8 LTS, default), `mariadb_11.4`, `mariadb_10.11` |
| **Port** | Primary allocation (MariaDB listens on it) |
| **Recommended** | 512 MB RAM minimum, 1 GB+ for production |
| **Egg file** | [`egg-mariadb.json`](./egg-mariadb.json) |

---

## ✨ Features

- **Application database in one step** — set a database name, user and password; they are created or updated on every start
- **Escaping done right** — passwords may contain any characters (quotes, `$`, backslashes)
- **Hardened by default** — the anonymous accounts and `test` database created by `mariadb-install-db` are removed automatically
- **utf8mb4 everywhere** — full Unicode (emoji included) as the server default
- **Live SQL console** — the panel console is a `mariadb` client logged in as the local admin
- **Clean shutdowns** — stopping sends `SHUTDOWN` through the console so InnoDB closes cleanly
- **LTS images** — 11.8, 11.4 and 10.11

---

## 📦 Installation

1. Import [`egg-mariadb.json`](./egg-mariadb.json). On 2.0, tag it `database`.
2. Create a server — optionally fill in **Database Name**, **Database User** and **Database Password**.
3. Start it. The data directory is created on first start.

---

## 🔧 Variables

| Variable | Env | Default | Description |
| --- | --- | --- | --- |
| Database Name | `DB_NAME` | *(blank)* | Created if missing (letters, numbers, `_`) |
| Database User | `DB_USER` | *(blank)* | Granted all privileges on the database |
| Database Password | `DB_PASSWORD` | *(blank)* | Re-applied on every start |
| Allowed Host | `DB_ALLOWED_HOST` | `%` | Host mask for the user — `%` = anywhere, or an IP |

Leave all three database fields blank to skip application setup and manage users yourself from the console.

---

## 🔌 Connecting

```text
mysql://<DB_USER>:<DB_PASSWORD>@<server IP>:<server port>/<DB_NAME>
```

From another server on the same node, use the node's IP (or the Docker gateway, usually `172.18.0.1`) and this server's port.

### Console examples

```sql
SHOW DATABASES;
SELECT user, host FROM mysql.user;
CREATE USER 'reporting'@'%' IDENTIFIED BY 'a-long-password';
GRANT SELECT ON shop.* TO 'reporting'@'%';
```

---

## ⚙️ Custom configuration

Edit `.my.cnf` in the server root. The panel manages `port`, `bind-address`, `socket`, `pid-file` and the client user; everything else is yours. For better performance set `innodb_buffer_pool_size` to about 50% of the server's memory.

---

## 💾 Backups & upgrades

- For consistent backups, stop the server first (schedule *Stop → Backup → Start*) or export with `mariadb-dump`.
- Moving to a **newer** image (e.g. 11.4 → 11.8) is supported — the system tables are upgraded automatically on start. **Downgrading is not supported**.

---

## 📁 Files

| Path | Purpose |
| --- | --- |
| `mysql/` | Data directory |
| `.my.cnf` | Server and client configuration |
| `log/mysql/` | General log (off by default) |
| `.nimauria/bootstrap.sh` | Creates the application database/user (refreshed by *Reinstall Server*) |

---

## 🧰 Troubleshooting

| Symptom | Fix |
| --- | --- |
| `Access denied for user` | Check **Allowed Host** and the password, then restart (the password is re-applied on start) |
| Server stuck on *Starting* | Read the console — usually a typo in `.my.cnf` |
| `mysql.user table already exists!` | Harmless message from the runtime image on every start |

---

## 🏗️ Part of Nimauria Eggs

Production-grade Pterodactyl eggs by [Nimauria Hosting](https://hosting.nimauria.co.uk). MIT licensed — see [`LICENSE`](../../../LICENSE).
