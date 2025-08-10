
# Minecraft PE Bot (Bedrock) — Replit-ready

**What this is**
A ready-to-upload Replit project (Node.js) that demonstrates how to authenticate with Microsoft/Xbox/Minecraft (device code flow via `prismarine-auth`) and then connect to a Minecraft Bedrock (PE) server (protocol compatible with 1.21.100) using `bedrock-protocol`.

**Important — read this carefully**
- I CANNOT and WILL NOT log in to your Microsoft/Xbox account for you. You must authenticate yourself using the device-code flow described below.
- This project *does not* bypass any security; it uses standard authentication flows.
- Upload this project to Replit, set the Replit workspace to Node.js, then run.
- The first time you run, the script will prompt you to authenticate and will print a short URL + code. Open that URL on your phone/PC, sign in with your Microsoft account, and accept. The bot will then receive tokens and connect.

## Files
- `index.js` — main bot. Handles auth (with caching) and connects to the Bedrock server.
- `package.json` — dependencies.
- `start.sh` — installs deps and runs the bot.
- `.replit` — Replit config.

## How to use (quick)
1. Upload the project to Replit (or unzip locally).
2. Open a shell and run `npm install` (Replit will do this automatically).
3. Run `node index.js`. Follow the printed instructions to authenticate (device code).
4. After auth, the bot will attempt to connect to the server configured by the env vars below.

## Configuration (environment variables)
You can set these in Replit's Secrets / Environment variables, or create a `.env` file locally:

- `MC_HOST` — server host or IP (default `localhost`)
- `MC_PORT` — Bedrock port (default `19132`)
- `MC_USERNAME` — identifier used to cache tokens (example: `phuluu_bot`)
- `CACHE_DIR` — where prismarine-auth will cache tokens (default `./cache`)

You **do not** put your Microsoft password in environment variables; the device-code flow is interactive.

## Security notes
- Do not share the cached token files or .env publicly.
- If you have 2FA on your Microsoft account, device code may behave differently; consider using a secondary account for bots.

## Troubleshooting
- If auth fails, re-run and follow the device code URL again.
- If connection fails, ensure the Bedrock server accepts Xbox Live authenticated players (some servers require allowlist or special setup).

