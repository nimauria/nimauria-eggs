# 🟥 Redis

Run [Redis](https://redis.io) — the in-memory data store for caching, sessions, queues and real-time data — as a Pterodactyl server.

| | |
| --- | --- |
| **Category** | Database |
| **Runtime images** | `ghcr.io/ptero-eggs/yolks:redis_8` (default), `redis_7` |
| **Port** | Primary allocation |
| **Recommended** | 256 MB+ RAM (Redis keeps data in memory) |
| **Egg file** | [`egg-redis.json`](./egg-redis.json) |

---

## ✨ Features

- **Password required** — no default password; the password is passed through a private config file, never on the command line
- **OOM-safe memory cap** — `maxmemory` is set to a percentage of the server's memory limit (default 80%), leaving headroom for background saves
- **Pick your eviction policy** — `noeviction` for queues/data, `allkeys-lru` for caches
- **Durable by default** — append-only file plus RDB snapshots; a final save on every stop
- **redis-cli console** — type commands such as `INFO memory` or `KEYS session:*` in the panel
- **Your own settings** — `redis.conf` is yours; panel settings are layered on top

---

## 📦 Installation

1. Import [`egg-redis.json`](./egg-redis.json). On 2.0, tag it `database`.
2. Create a server and set **Redis Password**.
3. Start it.

---

## 🔧 Variables

| Variable | Env | Default | Description |
| --- | --- | --- | --- |
| Redis Password | `REDIS_PASSWORD` | *(required)* | `AUTH` password, 12+ characters |
| Eviction Policy | `REDIS_EVICTION_POLICY` | `noeviction` | What happens when the memory cap is hit |
| Memory Cap (%) | `REDIS_MEMORY_PERCENT` | `80` | Share of the server memory limit for data |
| Append-Only File | `REDIS_APPENDONLY` | `yes` | AOF persistence (`yes`/`no`) |

---

## 🔌 Connecting

```text
redis://:<REDIS_PASSWORD>@<server IP>:<server port>
```

From another server on the same node, use the node's IP (or the Docker gateway, usually `172.18.0.1`) and this server's port.

---

## ⚙️ Custom configuration

Edit `redis.conf` for snapshot schedules, client limits and other settings. Port, bind address, password, memory cap, eviction policy and AOF come from the panel (via `.nimauria/runtime.conf`) and always win.

---

## 📁 Files

| Path | Purpose |
| --- | --- |
| `data/` | `dump.rdb` and the AOF directory |
| `redis.conf` | Your configuration |
| `.nimauria/runtime.conf` | Generated each start from the panel (private, not backed up) |
| `.nimauria/start.sh` | Launcher (refreshed by *Reinstall Server*) |

---

## 🧰 Troubleshooting

| Symptom | Fix |
| --- | --- |
| `OOM command not allowed` | The memory cap was reached with `noeviction` — raise server memory, raise the cap, or use an `allkeys-*` policy for caches |
| `NOAUTH Authentication required` | Clients must send the password |
| Container killed during saves | Lower **Memory Cap (%)** to leave more room for the save fork |

---

## 🏗️ Part of Nimauria Eggs

Production-grade Pterodactyl eggs by [Nimauria Hosting](https://hosting.nimauria.co.uk). MIT licensed — see [`LICENSE`](../../../LICENSE).
