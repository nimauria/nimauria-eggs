# 🐍 Python App

Run any Python application — Discord/Telegram bots, FastAPI/Flask servers, workers and scripts — from Git or uploaded files.

| | |
| --- | --- |
| **Category** | Runtime |
| **Runtime images** | `ghcr.io/ptero-eggs/yolks:python_3.13` (default), `python_3.14`, `python_3.12`, `python_3.11` |
| **Port** | Primary allocation, exported to your app as `PORT` (and `SERVER_PORT`) |
| **Egg file** | [`egg-python-app.json`](./egg-python-app.json) |

---

## ✨ Features

- **Git deploys** — public or private repositories, any branch, pulled on every start (token never written to disk)
- **Isolated virtual environment** (`.venv`) — recreated automatically when you switch Python versions
- **Fast restarts** — requirements reinstall only when `requirements.txt`, `pyproject.toml` or the Python version change
- **Flexible start** — a main file or any command (`uvicorn`, `gunicorn`, `python -m mybot`)
- **Unbuffered output** — logs appear in the console immediately
- **Graceful stops** — `SIGINT` (KeyboardInterrupt) goes straight to your process

---

## 📦 Installation

1. Import [`egg-python-app.json`](./egg-python-app.json). On 2.0, tag it `runtime`.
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
| Requirements File | `REQUIREMENTS_FILE` | `requirements.txt` | Falls back to `pyproject.toml` |
| Extra Packages | `PY_PACKAGES` | *(blank)* | Extra pip packages, space-separated |
| Start Command | `START_COMMAND` | *(blank)* | e.g. `uvicorn app:app --host 0.0.0.0 --port $PORT` |
| Main File | `MAIN_FILE` | `main.py` | Used when there is no start command |

---

## 💡 Tips

- Keep secrets in a `.env` file and load them with `python-dotenv`; untracked files survive Git updates.
- Web apps must bind to `0.0.0.0` and `$PORT`.
- The panel shows **Running** as soon as your app is launched.

---

## 🧰 Troubleshooting

| Symptom | Fix |
| --- | --- |
| Package needs a compiler or system library | Prefer packages with wheels; the yolk includes common build tools |
| Changes to requirements not picked up | They are detected by file hash — make sure you edited the file named in **Requirements File** |
| `launcher missing` | *Settings → Reinstall Server* (files are kept) |

---

## 🏗️ Part of Nimauria Eggs

Production-grade Pterodactyl eggs by [Nimauria Hosting](https://hosting.nimauria.co.uk). MIT licensed — see [`LICENSE`](../../../LICENSE).
