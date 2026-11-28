# Changelog

## 2026-11-28 — Collection overhaul

### Added — 25 new eggs

- **Web:** Astro Website, Caddy, Directus, PocketBase, Meilisearch, Umami Analytics
- **Databases:** PostgreSQL, MariaDB, Redis, MongoDB
- **Applications:** Cloudflare Tunnel, Forgejo, n8n
- **Minecraft:** Paper, Purpur, Folia, Vanilla, Fabric, Forge, NeoForge, Velocity, Bedrock
- **Games:** Valheim, Factorio
- **Runtimes:** Node.js App, Python App
- `docs/EGG-STANDARD.md`, `tools/validate-eggs.mjs` and a GitHub Actions workflow that validates every egg

### Changed — existing eggs

**Uptime Kuma** (moved to `eggs/applications/uptime-kuma`)

- Fixed: the server never showed as *Running*. Uptime Kuma 2.x logs `Listening on:`, which the old done string didn't match.
- Fixed: re-running the installer failed, because `git pull` ran on the detached tag that `npm run setup` checks out.
- Fixed: native modules were built with the installer's Node.js, so they broke on a different runtime image. Dependencies are now installed by the runtime image.
- Fixed: Auto Update didn't actually update. It now follows the latest stable release (or a pinned version) and backs up `data/kuma.db` before each version change.
- Images: Node.js 24 and 22 (Node.js 20 is end-of-life).
- Removed the `GIT_ADDRESS`, `JS_FILE` and `NODE_ENV` variables.
- **Migration:** *Update From File*, then *Reinstall Server* on each server. `data/` is kept.

**Windrose** (moved to `eggs/games/windrose`)

- Fixed: `WINDOWS_INSTALL` was `true`, but the wine image only forces the Windows build when it is `1`.
- Fixed: `AUTO_UPDATE` was `true`/`false`, but the wine image only updates when it is `1`. It is now a 1/0 toggle.
- Fixed: stopping the server now forwards SIGINT to the game, so the world saves instead of being killed.
- Fixed: an empty `ServerDescription.json` (created by the panel before the first launch) is removed, so the game can generate a valid one.
- Install: SteamCMD retries and an install check.
- Backup rules: switched from a fragile allow-list to an explicit deny-list.
- Removed the unused `SERVER_EXECUTABLE` variable.

**The Lord of the Rings: Return to Moria**

- Fixed: the DLC variables were `required` with an empty default, which blocked server creation. They are now optional.
- Fixed: auto-update never ran (`true` instead of `1`), and the stop signal is now forwarded so the world saves.
- Fixed: the `.pteroignore` paths (`Saved/...` → `Moria/Saved/...`).
- Install script: removed six duplicated SteamCMD branches and added retries and an install check.
- Renamed the egg file to `egg-the-lord-of-the-rings-return-to-moria.json`.
