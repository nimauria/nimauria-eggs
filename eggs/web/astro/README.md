# 🚀 Astro Website

Host [Astro](https://astro.build) websites on Pterodactyl — static sites and server-rendered (SSR) sites — straight from a Git repository.

| | |
| --- | --- |
| **Category** | Web |
| **Runtime images** | `ghcr.io/ptero-eggs/yolks:nodejs_24` (default), `nodejs_22` |
| **Port** | Primary allocation (the site is served on it) |
| **Recommended** | 1 GB RAM for small sites, 2 GB+ for large builds · 2 GB disk |
| **Egg file** | [`egg-astro.json`](./egg-astro.json) |

---

## ✨ Features

- **Git deploys** — public or private repositories (token passed at run time, never written to disk), any branch, pulled on every start
- **Any package manager** — npm, pnpm, yarn (classic and berry) or bun, auto-detected from `packageManager` or the lockfile; pnpm/yarn versions are honoured via corepack
- **Smart rebuilds** — dependencies reinstall only when package files, the lockfile or the Node.js version change; the site rebuilds only when the source changes
- **Never down on a bad commit** — if a build fails, the previous successful build is restored and served, with a warning in the console
- **SSR or static, automatically** — `@astrojs/node` standalone builds run as an SSR server; everything else is served by a built-in static server
- **Production static server** (zero dependencies): clean URLs (`/about` → `about.html` / `about/index.html`), your `404.html`, immutable caching for hashed `/_astro/*` assets, ETag/304 revalidation, brotli/gzip (pre-compressed `.br`/`.gz` files are used when present), path-traversal protection, optional access log
- **Monorepo support** — point *Project Directory* at the app folder; lockfiles in parent folders are found
- **Lean backups** — `node_modules`, caches and build artefacts are excluded

---

## 📦 Installation

1. Import [`egg-astro.json`](./egg-astro.json) into your panel (*Admin → Eggs → Import*). On Pterodactyl 2.0, give it the `web` tag afterwards.
2. Create a server with the egg and a single allocation.
3. Set **Git Repository** (and **Git Access Token** for private repos) — or leave it blank and upload your project with the File Manager / SFTP.
4. Start the server. The first start clones, installs and builds — allow a minute or two.

The panel shows the server as **Running** once the site is listening (`Server listening on`).

---

## 🔧 Variables

| Variable | Env | Default | Description |
| --- | --- | --- | --- |
| Git Repository | `GIT_ADDRESS` | *(blank)* | HTTPS URL of the project. Blank = upload files yourself |
| Git Branch | `GIT_BRANCH` | *(blank)* | Branch to deploy. Blank = repository default |
| Git Username | `GIT_USERNAME` | *(blank)* | Only needed by some Git hosts |
| Git Access Token | `GIT_ACCESS_TOKEN` | *(blank)* | Read-only token for private repositories |
| Auto Update | `AUTO_UPDATE` | `1` | Pull the latest commit on every start |
| Discard Local Changes | `GIT_FORCE_RESET` | `0` | Reset to the remote branch on update (handles force-pushes). Untracked files like `.env` are kept |
| Project Directory | `APP_DIR` | *(blank)* | Subfolder containing `package.json` (e.g. `apps/web`) |
| Package Manager | `PACKAGE_MANAGER` | `auto` | `auto`, `npm`, `pnpm`, `yarn`, `bun` |
| Install Command | `INSTALL_COMMAND` | *(blank)* | Override the dependency install command |
| Build Command | `BUILD_COMMAND` | *(blank)* | Override the build command (default: `<pm> run build`) |
| Output Directory | `OUTPUT_DIR` | `dist` | Astro `outDir`, relative to the project |
| Rebuild | `REBUILD` | `auto` | `auto` (on change), `always`, `never` |
| Serve Mode | `SERVE_MODE` | `auto` | `auto`, `static`, `ssr` |
| Access Log | `ACCESS_LOG` | `0` | Log each request in static mode |

---

## 🌐 Static vs SSR

**Static (default output)** — nothing to configure. The build in `dist/` is served by the bundled server.

**SSR / on-demand rendering** — add the Node adapter in standalone mode:

```bash
npx astro add node
```

```js
// astro.config.mjs
import { defineConfig } from 'astro/config';
import node from '@astrojs/node';

export default defineConfig({
  output: 'server',               // or keep 'static' and opt pages in with `export const prerender = false`
  adapter: node({ mode: 'standalone' }),
});
```

The egg detects `dist/server/entry.mjs` and starts it with `HOST=0.0.0.0` and `PORT` set to your allocation. Prerendered pages and assets are served by the adapter too.

> `mode: 'middleware'` builds don't listen on a port by themselves — use the **Node.js App** egg with your own server entry for those.

---

## 🔐 Environment variables & secrets

Create a `.env` file in the project directory with the File Manager. Astro reads it at build time (`PUBLIC_*` values are inlined into the client) and SSR code reads it at run time. Because `.env` is untracked, Git updates never overwrite it.

---

## 🌍 Putting it on your domain

Pick one:

- **Cloudflare Tunnel (recommended)** — run the [Cloudflare Tunnel egg](../../applications/cloudflare-tunnel) and add a public hostname pointing to `http://<node IP>:<this server's port>`. You get HTTPS without opening ports.
- **Reverse proxy** — point Nginx/Caddy/Traefik on the node at the server's port.

---

## 📁 Files

| Path | Purpose |
| --- | --- |
| `.nimauria/start.sh` | Launcher (refreshed by *Reinstall Server*) |
| `.nimauria/static-server.mjs` | Built-in static file server |
| `.nimauria/*.stamp` | Change detection for dependencies and builds |
| `dist/` | Build output |
| `.pteroignore` | Backup exclusions |

---

## 🧰 Troubleshooting

| Symptom | Fix |
| --- | --- |
| `Could not clone the repository` | Check the URL and branch; for private repos set an access token with *read* access to contents |
| `Could not fast-forward` | Someone edited files on the server or force-pushed — set **Discard Local Changes** to `1` |
| Build killed / `JavaScript heap out of memory` | Give the server more RAM (large sites with image optimisation need 2 GB+) |
| Native module fails to build | Recent npm versions only run dependency install scripts that are allowed — add the package to `allowScripts` in `package.json`, or use pnpm `onlyBuiltDependencies` |
| `SSR mode needs the @astrojs/node adapter` | Add the Node adapter (see above) or set **Serve Mode** to `static` |
| Site shows old content | A build failed and the last good build is being served — read the console output above the warning |
| `launcher missing` | *Settings → Reinstall Server* (your files are kept) |

---

## 🏗️ Part of Nimauria Eggs

Production-grade Pterodactyl eggs by [Nimauria Hosting](https://hosting.nimauria.co.uk). MIT licensed — see [`LICENSE`](../../../LICENSE).
