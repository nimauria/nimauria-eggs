# 🍃 MongoDB

Run [MongoDB](https://www.mongodb.com) — the document database — as a Pterodactyl server, with authentication always on.

| | |
| --- | --- |
| **Category** | Database |
| **Runtime images** | `ghcr.io/ptero-eggs/yolks:mongodb_8` (default), `mongodb_7` |
| **Port** | Primary allocation |
| **Recommended** | 1 GB RAM minimum · **CPU with AVX** (required by MongoDB 5+) |
| **Egg file** | [`egg-mongodb.json`](./egg-mongodb.json) |

---

## ✨ Features

- **Auth from the first second** — the root user is created on first start on a private localhost-only instance, then MongoDB always runs with `--auth`
- **Credentials never on the command line** — passwords are read from the environment inside `mongosh`
- **Container-aware cache** — the WiredTiger cache is sized to ~40% of the server's memory limit (MongoDB would otherwise size it from the host's RAM and get OOM-killed)
- **Application user in one step** — set a database, user and password for a `readWrite` user
- **mongosh console** — type commands such as `db.stats()` or `db.users.find().limit(5)` in the panel
- **Clean shutdowns** on stop

---

## 📦 Installation

1. Import [`egg-mongodb.json`](./egg-mongodb.json). On 2.0, tag it `database`.
2. Create a server and set **Root Password** (and optionally the application database/user).
3. Start it.

---

## 🔧 Variables

| Variable | Env | Default | Description |
| --- | --- | --- | --- |
| Root Username | `MONGO_ROOT_USER` | `admin` | Created on first start (role `root`) |
| Root Password | `MONGO_ROOT_PASSWORD` | *(required)* | Set on first start — see below to change it |
| Application Database | `MONGO_DATABASE` | *(blank)* | Database for the application user |
| Application User | `MONGO_USER` | *(blank)* | `readWrite` on the application database |
| Application User Password | `MONGO_PASSWORD` | *(blank)* | Re-applied on every start |

### Changing the root password

Run this in the console, then update **Root Password** to match and restart:

```js
db.getSiblingDB('admin').changeUserPassword('admin', 'new-long-password')
```

---

## 🔌 Connecting

```text
mongodb://<MONGO_USER>:<MONGO_PASSWORD>@<server IP>:<server port>/<MONGO_DATABASE>?authSource=<MONGO_DATABASE>
mongodb://<MONGO_ROOT_USER>:<MONGO_ROOT_PASSWORD>@<server IP>:<server port>/?authSource=admin
```

---

## 💾 Backups

For consistent backups stop the server first (schedule *Stop → Backup → Start*) or use `mongodump`.

---

## 📁 Files

| Path | Purpose |
| --- | --- |
| `mongodb/` | Data directory |
| `.nimauria/initialised` | Marks that the root user was created |
| `.nimauria/start.sh` | Launcher (refreshed by *Reinstall Server*) |

---

## 🧰 Troubleshooting

| Symptom | Fix |
| --- | --- |
| Exits immediately with `Illegal instruction` | The CPU lacks AVX — on VMs set the CPU type to `host` |
| `Could not log in as 'admin'` | The Root Password variable was changed without changing it in MongoDB — see above |
| `Authentication failed` from an app | Use `authSource=<database the user was created in>` |

---

## 🏗️ Part of Nimauria Eggs

Production-grade Pterodactyl eggs by [Nimauria Hosting](https://hosting.nimauria.co.uk). MIT licensed — see [`LICENSE`](../../../LICENSE).
