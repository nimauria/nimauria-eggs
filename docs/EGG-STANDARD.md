# Nimauria Egg Standard

The rules every egg in this repository follows. New eggs and changes are expected to meet them; `tools/validate-eggs.mjs` enforces the mechanical parts.

---

## 1. Layout

```text
eggs/<category>/<egg-name>/
├── egg-<egg-name>.json   # the egg (PTDL_v2, importable into Pterodactyl 1.x and 2.0)
└── README.md             # user documentation
```

- Categories: `web`, `databases`, `applications`, `games` (Minecraft lives in `games/minecraft`), `runtimes`.
- Folder and file names are lowercase kebab-case, with no spaces.
- `author` is `contact@nimauria.co.uk`.

## 2. Format

- `meta.version` is `PTDL_v2`.
- `docker_images` use readable labels (`"Node.js 24 (LTS)": "ghcr.io/ptero-eggs/yolks:nodejs_24"`), with the recommended image first.
- Prefer [ptero-eggs/yolks](https://github.com/ptero-eggs/yolks) runtime images and `ghcr.io/ptero-eggs/installers:debian` for install scripts.

## 3. Install scripts

- Start with `#!/bin/bash` and `set -euo pipefail`.
- **Idempotent:** running *Reinstall Server* must never delete or overwrite user data or config. Write default files only `if [ ! -f ... ]`.
- Print numbered steps (`[1/3] ...`) and a clear completion banner.
- Verify downloads with the checksum upstream publishes (SHA-256/512, SHA-1, MD5, or the GitHub asset digest). If there is none, say so in the output.
- Retry flaky downloads (SteamCMD: 3 attempts) and check the result exists. Wings does not check the exit code, so the log has to show the failure clearly.
- Write a `.pteroignore` (only if missing) that excludes caches, logs and anything re-downloadable.

## 4. Launchers (`.nimauria/start.sh`)

Eggs with non-trivial startup logic ship a launcher written by the install script, and the egg's startup command runs it:

```bash
if [ -f .nimauria/start.sh ]; then exec bash .nimauria/start.sh; else echo "Nimauria: launcher missing - use Settings, Reinstall Server to restore it. Your data is kept."; exit 1; fi
```

Launchers must:

- `exec` the final process (or trap `INT`/`TERM` and forward it) so the panel's stop action reaches the app.
- Print status with the `[Nimauria]` prefix: `info`, `warn`, and `fail` (which exits non-zero).
- Install language dependencies **inside the runtime image**, never in the installer, so native modules match the selected image. Track a stamp (version, Node ABI, Python version, lockfile hash) and only reinstall when it changes.
- Support `latest` or a pinned version. Auto-update must never cross a boundary the user can't undo (Minecraft versions, database majors) and must back up the database before changing versions.
- Size memory-hungry runtimes (JVM heap, Redis `maxmemory`, MongoDB cache, Meilisearch indexing) below `SERVER_MEMORY`.

## 5. Variables

- `UPPER_SNAKE_CASE` env names. Never use reserved names (`SERVER_MEMORY`, `SERVER_IP`, `SERVER_PORT`, `ENV`, `HOME`, `USER`, `STARTUP`, `SERVER_UUID`, `UUID`).
- On/off switches use `required|boolean` with `1`/`0`, which shows as a toggle in 2.0. Exception: values written verbatim into a game config may use `true`/`false` with `in:true,false`.
- Every variable has a description that says what it does and what values are valid.
- **No default passwords.** Secrets are `required` with an empty default, so the admin must set them at creation.
- Secrets are read from the environment by the launcher. Never put `{{SECRET}}` in the startup command, because the yolk entrypoint prints the startup line to the console.
- Internal variables (`SRCDS_APPID`, `WINDOWS_INSTALL`, …) are `user_viewable: false, user_editable: false` and locked with `in:`.

## 6. Startup and stop

- `config.startup.done` must match a line the app prints once it is **actually** ready.
- Prefer `^C` (SIGINT) when the app shuts down gracefully on it; otherwise use the app's own stop command (`stop`, `/quit`, `shutdown; exit;`).
- Use `config.files` parsers only for files the app reads. For JSON configs, make sure the file exists before the first start.

## 7. Documentation

Each README contains: an at-a-glance table (category, images, ports, recommended resources, egg file), features, installation (including the suggested 2.0 tag), a variables table, usage/connecting, important files, and troubleshooting.

## 8. Validation

```bash
node tools/validate-eggs.mjs eggs
```

CI also runs `bash -n` and ShellCheck on every install script.
