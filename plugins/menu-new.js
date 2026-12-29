const fs = require('fs');
const path = require('path');
const config = require('../config');
const { cmd } = require('../command');
const { textMenu } = require('../lib/menu-data');

cmd({
    pattern: "menu",
    alias: ["zmenu"],
    use: '.menu',
    desc: "Show all bot commands",
    category: "core",
    react: "📜",
    filename: __filename
},
async (conn, mek, m, { from, reply }) => {
    const caption = textMenu(config);
    try {
        await conn.sendMessage(from, { image: { url: config.MENU_IMAGE_URL }, caption }, { quoted: mek });
    } catch (e) {
        console.log('Menu image error:', e.message);
        await reply(caption);
    }

    const audioPath = path.join(__dirname, '../assets/menu.m4a');
    if (fs.existsSync(audioPath)) {
        await conn.sendMessage(from, { audio: fs.readFileSync(audioPath), mimetype: "audio/mp4" }, { quoted: mek })
            .catch(e => console.log('Menu audio error:', e.message));
    }
});
