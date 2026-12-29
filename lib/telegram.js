// Telegram bot that gives the WhatsApp pairing code (long polling, no extra package)
const axios = require('axios');

function startTelegram({ config, ownerNumber, status, isPaired, getConn }) {
    const token = config.TELEGRAM_BOT_TOKEN;
    if (!token) return console.log('⚠️ TELEGRAM_BOT_TOKEN missing, Telegram pairing is off');

    const api = (method, data, timeout = 20000) =>
        axios.post(`https://api.telegram.org/bot${token}/${method}`, data, { timeout }).then(r => r.data.result);
    const send = (chat_id, text) => api('sendMessage', { chat_id, text })
        .catch(e => console.log('Telegram send error:', e.response?.data?.description || e.message));

    let busy = false;

    async function handle(msg) {
        const chat = msg.chat.id;
        if (msg.chat.type !== 'private' || !msg.text) return;
        const userId = String(msg.from.id);
        const [command, ...rest] = msg.text.trim().split(/\s+/);
        const admin = config.TELEGRAM_OWNER_ID && userId === String(config.TELEGRAM_OWNER_ID);
        if (config.TELEGRAM_OWNER_ID && !admin) return send(chat, '❌ This bot is private.');

        if (command === '/start' || command === '/help') {
            return send(chat, `${config.BOT_NAME}\n\n/pair 92xxxxxxxxxx - WhatsApp pairing code\n/status - bot status\n\nYour Telegram ID: ${userId}\n\n${config.POWERED_BY}`);
        }
        if (command === '/status') {
            const state = status.open ? '✅ Connected' : isPaired() ? '🔄 Reconnecting' : '❌ Not linked';
            return send(chat, `${config.BOT_NAME}\nWhatsApp: ${state}\n\n${config.POWERED_BY}`);
        }
        if (command !== '/pair') return;

        const number = rest.join('').replace(/\D/g, '');
        if (number.length < 10 || number.length > 15) return send(chat, `Example: /pair ${ownerNumber[0]}`);
        if (!admin && !ownerNumber.includes(number)) return send(chat, '❌ Only the owner number can be paired.');
        if (isPaired()) return send(chat, '✅ WhatsApp is already linked. To link again, remove the device in WhatsApp > Linked devices first.');
        if (!status.ready) return send(chat, '⏳ WhatsApp is starting. Try /pair again in 20 seconds.');
        if (busy) return;

        busy = true;
        try {
            const code = await getConn().requestPairingCode(number, config.PAIRING_CODE);
            const pretty = code.match(/.{1,4}/g).join('-');
            await send(chat, `🔑 Pairing code: ${pretty}\n\nWhatsApp > Linked devices > Link a device > Link with phone number instead, then enter the code.\n\n${config.POWERED_BY}`);
        } catch (e) {
            console.log('Pairing error:', e.message);
            await send(chat, `❌ Pairing failed: ${e.message}\nTry again in a minute.`);
        } finally {
            busy = false;
        }
    }

    (async () => {
        let offset = 0;
        await api('deleteWebhook', {}).catch(() => {});
        console.log('🤖 Telegram pairing bot started');
        for (;;) {
            try {
                const updates = await api('getUpdates', { offset, timeout: 30, allowed_updates: ['message'] }, 40000);
                for (const u of updates) {
                    offset = u.update_id + 1;
                    if (u.message) await handle(u.message);
                }
            } catch (e) {
                console.log('Telegram error:', e.response?.data?.description || e.message);
                await new Promise(r => setTimeout(r, 5000));
            }
        }
    })();
}

module.exports = { startTelegram };
