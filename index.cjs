const baileys = require('savage-baileys');
const { generateWAMessageFromContent, proto } = baileys;

const btn = {
    url: (text, url) => ({ name: 'cta_url', buttonParamsJson: JSON.stringify({ display_text: text, url: url, merchant_url: url }) }),
    copy: (text, code) => ({ name: 'cta_copy', buttonParamsJson: JSON.stringify({ display_text: text, copy_code: code }) }),
    call: (text, phone) => ({ name: 'cta_call', buttonParamsJson: JSON.stringify({ display_text: text, phone_number: phone }) }),
    reply: (text, id) => ({ name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: text, id: id }) })
};

async function sendButtons(sock, jid, options = {}) {
    const { title, text, footer, buttons, quoted, aimode = false } = options;

    if (!Array.isArray(buttons) || buttons.length === 0) {
        throw new Error('sendButtons requires at least one button');
    }

    const interactiveMessage = proto.Message.InteractiveMessage.create({
        header: title ? proto.Message.InteractiveMessage.Header.create({ title, hasMediaAttachment: false }) : undefined,
        body: proto.Message.InteractiveMessage.Body.create({ text }),
        footer: footer ? proto.Message.InteractiveMessage.Footer.create({ text: footer }) : undefined,
        nativeFlowMessage: proto.Message.InteractiveMessage.NativeFlowMessage.create({
            buttons: buttons,
            messageParamsJson: '',
            messageVersion: 3
        })
    });

    const msg = generateWAMessageFromContent(jid, {
        viewOnceMessage: {
            message: {
                messageContextInfo: {
                    deviceListMetadata: {},
                    deviceListMetadataVersion: 2
                },
                interactiveMessage: interactiveMessage
            }
        }
    }, {
        userJid: sock.user.id,
        quoted: quoted
    });

    // The exact binary nodes gifted-btns injects
    const additionalNodes = [
        {
            tag: 'biz',
            attrs: {},
            content: [
                {
                    tag: 'interactive',
                    attrs: { type: 'native_flow', v: '1' },
                    content: [
                        { tag: 'native_flow', attrs: { v: '9', name: 'mixed' } }
                    ]
                }
            ]
        }
    ];

    // Add the bot node for private chats (like .owner or .stats)
    if (jid.endsWith('@s.whatsapp.net') || jid.endsWith('@lid')) {
        additionalNodes.push({
            tag: 'bot',
            attrs: { biz_bot: aimode ? '1' : '0' },
            content: []
        });
    }

    await sock.relayMessage(jid, msg.message, {
        messageId: msg.key.id,
        additionalNodes: additionalNodes
    });

    return msg;
}

module.exports = { btn, sendButtons };
