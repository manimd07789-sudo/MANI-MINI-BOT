// Command list is read live from the loaded plugins
const { commands } = require('../command');

function commandsByCategory() {
    const seen = new Set();
    const map = {};
    for (const c of commands) {
        if (typeof c.pattern !== 'string' || c.dontAddCommandList || seen.has(c.pattern)) continue;
        seen.add(c.pattern);
        const cat = String(c.category || 'other').trim().toLowerCase();
        (map[cat] = map[cat] || []).push(c.pattern);
    }
    return { map, total: seen.size };
}

function uptime() {
    const s = Math.floor(process.uptime());
    return `${Math.floor(s / 86400)}d ${Math.floor(s / 3600) % 24}h ${Math.floor(s / 60) % 60}m ${s % 60}s`;
}

const pktTime = () => new Date().toLocaleString('en-GB', { timeZone: 'Asia/Karachi', hour12: true });

const box = (title, lines) => `╭──〔 *${title}* 〕\n${lines.map(l => `│ ${l}`).join('\n')}\n╰──────────────`;

function textMenu(config) {
    const { map, total } = commandsByCategory();
    const p = config.PREFIX;
    const head = box(config.BOT_NAME, [
        `👑 Owner: ${config.OWNER_NAME}`,
        `🕒 Time (PKT): ${pktTime()}`,
        `⏱ Uptime: ${uptime()}`,
        `📊 Commands: ${total}`,
        `🔣 Prefix: ${p}`
    ]);
    const cats = Object.keys(map).sort((a, b) => (b === 'core') - (a === 'core') || a.localeCompare(b));
    const body = cats.map(c => box(c.toUpperCase(), map[c].map(n => `◈ ${p}${n}`))).join('\n\n');
    return `${head}\n\n${body}\n\n📢 ${config.CHANNEL_LINK}\n\n${config.POWERED_BY}`;
}

module.exports = { commandsByCategory, uptime, pktTime, box, textMenu };
