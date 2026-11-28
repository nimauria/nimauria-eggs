# ☁️ Cloudflare Tunnel

Publish your websites and services on your own domain with HTTPS — **without opening ports or exposing the node's IP** — using [cloudflared](https://github.com/cloudflare/cloudflared).

| | |
| --- | --- |
| **Category** | Application / networking |
| **Runtime image** | `ghcr.io/ptero-eggs/yolks:debian_trixie` |
| **Port** | Primary allocation — metrics and the `/ready` health check |
| **Recommended** | 128 MB RAM, 100 MB disk |
| **Egg file** | [`egg-cloudflare-tunnel.json`](./egg-cloudflare-tunnel.json) |

---

## ✨ Features

- **Remotely-managed tunnels** — configure hostnames in the Cloudflare dashboard; just paste the token here
- **Token stays private** — read from the environment, never placed on the command line
- **Verified downloads** — every cloudflared binary is checked against the SHA-256 published with the release
- **Auto-update** (optional) or a pinned version
- **Health check** — `http://<server IP>:<port>/ready` returns 200 when connected (works with the Uptime Kuma egg)
- **QUIC or HTTP/2** — switch to HTTP/2 if your network blocks UDP

---

## 📦 Setup

1. In Cloudflare: **Zero Trust → Networks → Tunnels → Create a tunnel → Cloudflared**. Name it and copy the token (the long value after `--token`).
2. Import [`egg-cloudflare-tunnel.json`](./egg-cloudflare-tunnel.json) (on 2.0, tag it `networking`) and create a server with one allocation.
3. Paste the token into **Tunnel Token** and start the server. It shows as **Running** once a tunnel connection is registered.
4. Back in Cloudflare, add **Public Hostnames** for the tunnel, for example:

| Public hostname | Service |
| --- | --- |
| `www.example.com` | `http://<node IP>:<Astro server port>` |
| `status.example.com` | `http://<node IP>:<Uptime Kuma port>` |
| `git.example.com` | `http://<node IP>:<Forgejo port>` |

Use the node's IP address (or the Docker gateway, usually `172.18.0.1`) — not `localhost`, which is the tunnel container itself.

> One tunnel can serve every site on the node. Run two servers with the same token for high availability.

---

## 🔧 Variables

| Variable | Env | Default | Description |
| --- | --- | --- | --- |
| Tunnel Token | `TUNNEL_TOKEN` | *(required)* | Token of a remotely-managed tunnel |
| cloudflared Version | `CLOUDFLARED_VERSION` | `latest` | `latest` or a version such as `2026.11.2` |
| Auto Update | `AUTO_UPDATE` | `1` | Update on start (only with `latest`) |
| Protocol | `TUNNEL_PROTOCOL` | `auto` | `auto`, `quic`, `http2` |
| Log Level | `TUNNEL_LOGLEVEL` | `info` | `debug` … `fatal` |

---

## 🧰 Troubleshooting

| Symptom | Fix |
| --- | --- |
| `Provided Tunnel token is not valid` | Copy the whole token again from the dashboard |
| Stuck on *Starting*, QUIC timeouts | Set **Protocol** to `http2` (outbound UDP 7844 is blocked) |
| `502 Bad Gateway` on your hostname | The service URL is wrong or the target server is offline — use the node IP and the target's port |
| Origin is HTTPS with a self-signed cert | Enable *No TLS Verify* for that hostname in the dashboard |

---

## 🏗️ Part of Nimauria Eggs

Production-grade Pterodactyl eggs by [Nimauria Hosting](https://hosting.nimauria.co.uk). MIT licensed — see [`LICENSE`](../../../LICENSE).
