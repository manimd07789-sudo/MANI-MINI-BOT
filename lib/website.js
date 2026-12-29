const esc = (v) => String(v).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

function website({ config, commands, online }) {
    return `<!doctype html>
<html>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(config.BOT_NAME)}</title>
<style>
  body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;background:#0b141a;color:#e9edef;font-family:system-ui,Arial;text-align:center;padding:16px;box-sizing:border-box}
  .card{background:#1f2c34;border-radius:18px;padding:24px;max-width:380px;width:100%}
  img{width:100%;border-radius:12px}
  a{display:block;margin:16px 0;padding:12px;border-radius:30px;background:#25d366;color:#0b141a;font-weight:700;text-decoration:none}
  footer{font-weight:700;color:#ffd166}
</style>
</head>
<body>
<div class="card">
  <img src="${esc(config.MENU_IMAGE_URL)}" alt="${esc(config.BOT_NAME)}">
  <h1>${esc(config.BOT_NAME)}</h1>
  <p>${online ? '✅ ONLINE' : '⏳ NOT CONNECTED'}</p>
  <p>Commands: <b>${commands}</b> &nbsp; Uptime: <b>${Math.floor(process.uptime() / 60)} min</b></p>
  <p>Owner: ${esc(config.OWNER_NAME)}</p>
  <a href="${esc(config.CHANNEL_LINK)}">📢 WhatsApp Channel</a>
  <footer>⚜ ${esc(config.POWERED_BY)} ⚜</footer>
</div>
</body>
</html>`;
}

module.exports = { website };
