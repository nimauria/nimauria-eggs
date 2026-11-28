# 🦊 Forgejo

A lightweight, self-hosted Git service — repositories, issues, pull requests, packages and CI — with [Forgejo](https://forgejo.org).

| | |
| --- | --- |
| **Category** | Application / developer tools |
| **Runtime image** | `ghcr.io/ptero-eggs/yolks:debian_trixie` |
| **Port** | Primary allocation (web UI and Git over HTTPS) |
| **Recommended** | 512 MB RAM, disk to suit your repositories |
| **Egg file** | [`egg-forgejo.json`](./egg-forgejo.json) |

---

## ✨ Features

- **No exposed web installer** — the admin account is created from the panel on first start, so nobody can claim your instance before you
- **Fresh secrets** — `SECRET_KEY`, `INTERNAL_TOKEN` and `JWT_SECRET` are generated on first start
- **Verified downloads** — binaries are checked against the published SHA-256
- **Controlled upgrades** — pin a version or follow `latest`; the database is backed up before every version change, and auto-update is off by default
- **Panel-managed settings** — public URL, port, registration and sign-in requirements are applied on every start
- **SQLite out of the box** — switch to MariaDB/PostgreSQL (see below) for larger installs

---

## 📦 Installation

1. Import [`egg-forgejo.json`](./egg-forgejo.json). On 2.0, tag it `development`.
2. Create a server and fill in **Public URL**, **Admin Username**, **Admin Password** and **Admin Email**.
3. Start it and sign in with the admin account.

---

## 🔧 Variables

| Variable | Env | Default | Description |
| --- | --- | --- | --- |
| Public URL | `FORGEJO_ROOT_URL` | *(blank)* | e.g. `https://git.example.com/` — used for clone URLs and links |
| Admin Username | `FORGEJO_ADMIN_USER` | *(required)* | Created on first start (`admin`, `root` and `forgejo` are reserved) |
| Admin Password | `FORGEJO_ADMIN_PASSWORD` | *(required)* | First start only — change it in Forgejo afterwards |
| Admin Email | `FORGEJO_ADMIN_EMAIL` | *(required)* | Admin account email |
| Disable Registration | `FORGEJO_DISABLE_REGISTRATION` | `1` | Only admins create accounts |
| Require Sign-in | `FORGEJO_REQUIRE_SIGNIN` | `0` | Hide everything from anonymous visitors |
| Forgejo Version | `FORGEJO_VERSION` | `latest` | `latest` or a version such as `17.0.2` |
| Auto Update | `AUTO_UPDATE` | `0` | Follow new releases on start (only with `latest`) |

---

## 🔌 Usage

- Web UI and HTTPS cloning: `https://git.example.com/` (via the [Cloudflare Tunnel egg](../cloudflare-tunnel) or a reverse proxy)
- SSH is disabled by default because it needs a second port. To enable it, add an allocation and set `START_SSH_SERVER = true`, `SSH_LISTEN_PORT` and `SSH_PORT` in `custom/conf/app.ini`.

### Using MariaDB or PostgreSQL

Create a database with the [MariaDB](../../databases/mariadb) or [PostgreSQL](../../databases/postgresql) egg, then edit the `[database]` section of `custom/conf/app.ini` **before** you create content (or migrate with `forgejo dump`):

```ini
[database]
DB_TYPE = postgres
HOST    = 172.18.0.1:5432
NAME    = forgejo
USER    = forgejo
PASSWD  = your-password
```

---

## 📁 Files

| Path | Purpose |
| --- | --- |
| `custom/conf/app.ini` | Configuration (panel-managed keys are rewritten on start) |
| `data/` | Database, repositories, LFS, attachments |
| `data/forgejo.db.before-*.bak` | Automatic pre-upgrade backups |
| `forgejo` | The binary |
| `.nimauria/start.sh` | Launcher (refreshed by *Reinstall Server*) |

---

## 🧰 Troubleshooting

| Symptom | Fix |
| --- | --- |
| Clone URLs show the wrong address | Set **Public URL** and restart |
| `Could not create the admin account` | It already exists — sign in, or reset it with `forgejo admin user change-password` |
| Upgrade warnings | Read the [release notes](https://codeberg.org/forgejo/forgejo/releases) before major upgrades; roll back by restoring the `.bak` file and pinning the old version |

---

## 🏗️ Part of Nimauria Eggs

Production-grade Pterodactyl eggs by [Nimauria Hosting](https://hosting.nimauria.co.uk). MIT licensed — see [`LICENSE`](../../../LICENSE).
