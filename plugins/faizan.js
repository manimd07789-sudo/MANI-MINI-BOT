const { cmd } = require("../command");
const os = require("os");

cmd({
    pattern: "mani",
    alias: ["Malik"],
    desc: "𝑴𝑨𝑵𝑰 full introduction",
    category: "info",
    react: "👑",
    filename: __filename
}, async (conn, mek, m, { from }) => {
    try {

        const uptime = process.uptime();
        const h = Math.floor(uptime / 3600);
        const min = Math.floor((uptime % 3600) / 60);
        const sec = Math.floor(uptime % 60);

        const text = `
👑 ╔════════  👑  ════════╗ 👑
       ✨ 𝑴𝑨𝑵𝑰 ✨
👑 ╚════════  👑  ════════╝ 👑

🔥 ╭╼╼╼╼╼╼╼╼╼╼╼╼╼╼╼╼╼╼╼╼╼╼╼╮
   ┃ 👑 *KING'S IDENTITY*
   ┃ 📜 𝐍𝐚𝐦𝐞  : 𝑴𝑨𝑵𝑰
   ┃ 🎭 𝐍𝐢𝐜𝐤  :  𝙼𝙰𝙻𝙸𝙺 𝙺
   ┃ 🎂 𝐀𝐠𝐞   : 18
   ┃ 🧬 𝐂𝐚𝐬𝐭𝐞 : 𝙳𝚁𝙸𝚂𝙷𝙰𝙺 
   ┃ 🌍 𝐋𝐨𝐜   : ᴘᴀᴋɪsᴛᴀɴ (P.R.P)
   ╰╼╼╼╼╼╼╼╼╼╼╼╼╼╼╼╼╼╼╼╼╼╼╼╯

💎 ╭╼╼╼╼╼╼╼╼╼╼╼╼╼╼╼╼╼╼╼╼╼╼╼╮
   ┃ ⚔️ *BOT EMPIRE DETAILS*
   ┃ 🤖 𝐁𝐨𝐭   : 𝑴𝑨𝑵𝑰
   ┃ 👤 𝐎𝐰𝐧𝐞𝐫 : 𝑴𝑨𝑵𝑰
   ┃ 📞 𝐂𝐚𝐥𝐥  : +923406817434
   ┃ ⚙️ 𝐌𝐨𝐝𝐞  : ᴘᴜʙʟɪᴄ
   ┃ 🔌 𝐓𝐲𝐩𝐞  : ᴍᴜʟᴛɪ ᴅᴇᴠɪᴄᴇ
   ╰╼╼╼╼╼╼╼╼╼╼╼╼╼╼╼╼╼╼╼╼╼╼╼╯

🛡️ ╭╼╼╼╼╼╼╼╼╼╼╼╼╼╼╼╼╼╼╼╼╼╼╼╮
   ┃ ⚡ *SYSTEM STATUS*
   ┃ ⏳ 𝐔𝐩𝐭𝐢𝐦𝐞  : ${h}h ${min}m ${sec}s
   ┃ 💻 𝐏𝐥𝐚𝐭𝐟𝐨𝐫𝐦: ${os.platform()}
   ╰╼╼╼╼╼╼╼╼╼╼╼╼╼╼╼╼╼╼╼╼╼╼╼╯

   🚩 𝑷𝒐𝒘𝒆𝒓𝒆𝒅 𝒃𝒚 𝑴𝑨𝑵𝑰*
   🛡️ ━━━━━━━━━━━━━━━━━━━━ 🛡️

`;

        await conn.sendMessage(from, {
            text,
            contextInfo: {
                mentionedJid: [m.sender]
            }
        }, { quoted: mek });

    } catch (e) {
        console.log(e);
    }
});

