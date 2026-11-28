# 🟩 Node.js App

Run any Node.js application — Discord bots, APIs, Express/Fastify/Next.js servers, background workers — from Git or uploaded files.

| | |
| --- | --- |
| **Category** | Runtime |
| **Runtime images** | `ghcr.io/ptero-eggs/yolks:nodejs_24` (default), `nodejs_22`, `nodejs_25` |
| **Port** | Primary allocation, exported to your app as `PORT` (and `SERVER_PORT`) |
| **Egg file** | [`egg-nodejs-app.json`](./egg-nodejs-app.json) |

---

## ✨ Features

- **Git deploys** — public or private repositories, any branch, pulled on every start (token never written to disk)
- **npm, pnpm, yarn or bun** — auto-detected, with frozen lockfile installs
- **Fast restarts** — dependencies reinstall only when package files, the lockfile or the Node.js version change
- **Build step** — run `tsc`, `npm run build` or anything else before starting
- **Flexible start** — a custom command, the `start` script in `package.json`, or a main file
- **Graceful stops** — `SIGINT` goes straight to your process

---

## 📦 Installation

1. Import [`egg-nodejs-app.json`](./egg-nodejs-app.json). On 2.0, tag it `runtime`.
2. Create a server; set **Git Repository** or plan to upload your files.
3. Start it.

---

## 🔧 Variables

| Variable | Env | Default | Description |
| --- | --- | --- | --- |
| Git Repository | `GIT_ADDRESS` | *(blank)* | HTTPS URL; blank = upload files |
| Git Branch | `GIT_BRANCH` | *(blank)* | Blank = default branch |
| Git Username / Access Token | `GIT_USERNAME` / `GIT_ACCESS_TOKEN` | *(blank)* | For private repositories |
| Auto Update | `AUTO_UPDATE` | `1` | Pull on every start |
| Discard Local Changes | `GIT_FORCE_RESET` | `0` | Reset to the remote branch on update |
| Package Manager | `PACKAGE_MANAGER` | `auto` | `auto`, `npm`, `pnpm`, `yarn`, `bun` |
| Extra Packages | `NODE_PACKAGES` | *(blank)* | Extra npm packages, space-separated |
| Build Command | `BUILD_COMMAND` | *(blank)* | Run before every start |
| Start Command | `START_COMMAND` | *(blank)* | e.g. `node dist/bot.js` |
| Main File | `MAIN_FILE` | `index.js` | Used when there is no start command or script |
| Node Environment | `NODE_ENV` | `production` | `NODE_ENV` for the app |

**Start order:** Start Command → `package.json` `start` script → `node <Main File>`.

---

## 💡 Tips

- Put secrets in a `.env` file (untracked, so Git updates never overwrite it) and load it with `node --env-file=.env` in your start command.
- Web apps must listen on `0.0.0.0` and `process.env.PORT`.
- The panel shows **Running** as soon as your app is launched.

---

## 🧰 Troubleshooting

| Symptom | Fix |
| --- | --- |
| `Could not fast-forward` | Set **Discard Local Changes** to `1` |
| Native module install fails | Allow its install script (`allowScripts` in `package.json` for npm, `onlyBuiltDependencies` for pnpm) |
| App unreachable | Listen on `0.0.0.0:$PORT`, not `localhost` |
| `launcher missing` | *Settings → Reinstall Server* (files are kept) |

---

## 🏗️ Part of Nimauria Eggs

Production-grade Pterodactyl eggs by [Nimauria Hosting](https://hosting.nimauria.co.uk). MIT licensed — see [`LICENSE`](../../../LICENSE).
