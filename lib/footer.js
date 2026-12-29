// Adds the "Powered by" line under every command reply
function addFooter(content, footer) {
    if (!content || typeof content !== 'object' || content.edit || content.react || content.delete) return content;
    const join = (t) => (t && t.includes(footer)) ? t : (t ? `${t}\n\n${footer}` : footer);
    if (typeof content.text === 'string') return { ...content, text: join(content.text) };
    if (content.image || content.video || content.document) return { ...content, caption: join(content.caption) };
    return content;
}

// Plugins carry the old owner's "forwarded from channel" tag: point it at your channel
let channel = null;
async function loadChannel(conn, link, name) {
    try {
        const meta = await conn.newsletterMetadata('invite', link.split('/channel/')[1]);
        channel = { newsletterJid: meta.id, newsletterName: name, serverMessageId: 143 };
    } catch (e) {
        console.log('Channel lookup error:', e.message);
    }
}

function fixChannel(content) {
    const info = content?.contextInfo;
    if (!info?.forwardedNewsletterMessageInfo) return content;
    const contextInfo = { ...info };
    if (channel) contextInfo.forwardedNewsletterMessageInfo = channel;
    else {
        delete contextInfo.forwardedNewsletterMessageInfo;
        delete contextInfo.isForwarded;
        delete contextInfo.forwardingScore;
    }
    return { ...content, contextInfo };
}

function withFooter(conn, footer) {
    const wrapped = Object.create(conn);
    wrapped.sendMessage = (jid, content, options) => conn.sendMessage(jid, addFooter(fixChannel(content), footer), options);
    return wrapped;
}

module.exports = { withFooter, addFooter, loadChannel };
