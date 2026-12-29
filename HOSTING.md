# MANI MD BOT - hosting

Node.js 20 or newer. Start command: `node index.js`

## Railway
1. Upload the code to a PRIVATE GitHub repo, then New Project > Deploy from GitHub.
2. Add a Volume with mount path `/app/sessions` (otherwise you must pair again after each redeploy).
3. Optional variables: TELEGRAM_BOT_TOKEN, TELEGRAM_OWNER_ID.

## bot-hosting.net / other Node.js panels
1. Upload and extract the zip so index.js is in the main folder.
2. Node version 20+, main file `index.js`, then Start (packages install first).

## Koyeb / Heroku / VPS with Docker
The Dockerfile is used. Keep `sessions/` on persistent storage.

## Link WhatsApp
In your Telegram bot: `/pair 923406817434`
Enter the code MANI-XBOT in WhatsApp > Linked devices > Link with phone number instead.
