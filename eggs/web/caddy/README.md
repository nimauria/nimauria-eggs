# 🔒 Caddy Web Server

A fast, modern web server and reverse proxy — [Caddy](https://caddyserver.com) on Pterodactyl. Host static websites (like Astro builds) or route traffic to your other servers.

| | |
| --- | --- |
| **Category** | Web |
| **Runtime image** | `ghcr.io/ptero-eggs/yolks:debian_trixie` |
| **Port** | Primary allocation |
| **Recommended** | 128 MB RAM |
| **Egg file** | [`egg-caddy.json`](./egg-caddy.json) |

---

## ✨ Features

- **SHA-512 verified** Caddy releases, pinned or auto-updated
- Production-ready starter `Caddyfile`: clean URLs, zstd/gzip compression, immutable caching for hashed assets, security headers, custom `404.html`
- **Console commands** — `reload` (zero-downtime config reload), `validate`, `fmt`, `version`
- Trusts `X-Forwarded-For` from private ranges, so real visitor IPs show up behind Cloudflare Tunnel or a proxy
- Graceful shutdown on stop

---

## 📦 Installation

1. Import [`egg-caddy.json`](./egg-caddy.json). On 2.0, tag it `web`.
2. Create a server and start it — you'll see the "Caddy is running" page on the server's port.
3. Upload your site to `public/` (or edit the `Caddyfile`), then type `reload` in the console.

---

## 🔧 Variables

| Variable | Env | Default | Description |
| --- | --- | --- | --- |
| Caddy Version | `CADDY_VERSION` | `latest` | Or pin e.g. `2.11.9` |
| Auto Update | `AUTO_UPDATE` | `1` | Update on start (only with `latest`) |

---

## 🧭 Recipes

**Static Astro site** — upload the contents of `dist/` into `public/`. That's it.

**Reverse proxy to another server on the node:**

```caddyfile
:{$SERVER_PORT} {
	reverse_proxy 172.18.0.1:3000
}
```

**Several sites by hostname** (behind a Cloudflare Tunnel pointing every hostname at this server):

```caddyfile
http://www.example.com:{$SERVER_PORT} {
	root * /home/container/public/www
	file_server
}

http://status.example.com:{$SERVER_PORT} {
	reverse_proxy 172.18.0.1:3001
}
```

`{$SERVER_PORT}` is filled in from the server's allocation automatically.

> Automatic HTTPS is off by default because servers sit behind a tunnel/proxy and don't own ports 80/443. If you do give this server ports 80 and 443, remove `auto_https off` and use real hostnames.

---

## 🧰 Troubleshooting

| Symptom | Fix |
| --- | --- |
| `reload` fails | Run `validate` to see the error; the running config stays active |
| 404 for every page | Check the `root` path and that files are in `public/` |
| `launcher missing` / Caddyfile missing | *Settings → Reinstall Server* (your files are kept) |

---

## 🏗️ Part of Nimauria Eggs

Production-grade Pterodactyl eggs by [Nimauria Hosting](https://hosting.nimauria.co.uk). MIT licensed — see [`LICENSE`](../../../LICENSE).
