const config = require('../config');
const { cmd } = require('../command');
const { commandsByCategory, uptime, pktTime, box, textMenu } = require('../lib/menu-data');
const { proto, generateWAMessageFromContent, prepareWAMessageMedia } = require('@whiskeysockets/baileys');

// cards 2-6 (categories not listed here go to the last card)
const GROUPS = [
    ['⚙️ MAIN', ['main', 'menu', 'menu3', 'info', 'information', 'system']],
    ['📥 DOWNLOAD & MEDIA', ['download', 'downloader', 'search', 'news', 'audio', 'media', 'sticker', 'convert', 'img_edit', 'logo', 'wallpapers']],
    ['🎭 FUN & ANIME', ['fun', 'anime', 'r']],
    ['👥 GROUP', ['group', 'admin']],
    ['👑 OWNER & TOOLS', []]
];

// three commands per line keeps the card short
function rows(list, prefix) {
    const out = [];
    let size = 0;
    for (let i = 0; i < list.length; i += 3) {
        const row = list.slice(i, i + 3).map(n => prefix + n).join(' • ');
        if (size + row.length > 1500) {
            out.push(`+${list.length - i} more: ${prefix}menu`);
            break;
        }
        out.push(row);
        size += row.length;
    }
    return out;
}

function buildCards() {
    const { map, total } = commandsByCategory();
    const lists = GROUPS.map(() => []);
    const core = map.core || [];
    for (const [cat, names] of Object.entries(map)) {
        if (cat === 'core') continue;
        const i = GROUPS.findIndex(g => g[1].includes(cat));
        lists[i === -1 ? GROUPS.length - 1 : i].push(...names);
    }
    const p = config.PREFIX;
    const info = box('BOT INFO', [
        `👑 Owner: ${config.OWNER_NAME}`,
        `🕒 Time (PKT): ${pktTime()}`,
        `⏱ Uptime: ${uptime()}`,
        `📊 Total commands: ${total}`,
        `🔣 Prefix: ${p}`
    ]) + '\n\n👉 Swipe for commands';

    const cards = GROUPS.map((g, i) => box(g[0], rows(lists[i], p)));
    cards[0] = box('⭐ CORE', core.map(n => p + n)) + '\n' + cards[0];
    return [info, ...cards];
}

const button = (display_text, url) => ({
    name: 'cta_url',
    buttonParamsJson: JSON.stringify({ display_text, url, merchant_url: url })
});

cmd({
    pattern: "cmenu",
    use: '.cmenu',
    desc: "Swipe carousel menu",
    category: "core",
    react: "🎠",
    filename: __filename
},
async (conn, mek, m, { from, reply }) => {
    try {
        const media = await prepareWAMessageMedia(
            { image: { url: config.MENU_IMAGE_URL } },
            { upload: conn.waUploadToServer }
        );
        const bodies = buildCards();
        const buttons = [
            button('👑 Owner', `https://wa.me/${config.OWNER_NUMBER.split(',')[0].replace(/\D/g, '')}`),
            button('📢 WhatsApp Channel', config.CHANNEL_LINK)
        ];
        const cards = bodies.map((text, i) => ({
            header: { title: `Page ${i + 1}/${bodies.length}`, hasMediaAttachment: true, imageMessage: media.imageMessage },
            body: { text },
            footer: { text: config.POWERED_BY },
            nativeFlowMessage: { buttons }
        }));

        const msg = generateWAMessageFromContent(from, {
            interactiveMessage: proto.Message.InteractiveMessage.fromObject({
                body: { text: `${config.BOT_NAME} — Page 1/${bodies.length}` },
                footer: { text: config.POWERED_BY },
                carouselMessage: { cards, messageVersion: 1 }
            })
        }, { userJid: conn.user.id, quoted: mek });

        await conn.relayMessage(from, msg.message, {
            messageId: msg.key.id,
            additionalNodes: [{
                tag: 'biz',
                attrs: {},
                content: [{
                    tag: 'interactive',
                    attrs: { type: 'native_flow', v: '1' },
                    content: [{ tag: 'native_flow', attrs: { v: '9', name: 'mixed' } }]
                }]
            }]
        });
    } catch (e) {
        console.log('cmenu error:', e.message);
        await reply(textMenu(config));
    }
});
