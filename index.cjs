const baileys = require('savage-baileys');
const generateWAMessageFromContent = baileys.generateWAMessageFromContent;
const proto = baileys.proto;

const btn = {
    quick_reply: (text, id = `reply_${Date.now()}`) => ({ name: "quick_reply", buttonParamsJson: JSON.stringify({ display_text: text, id: id }) }),
    url: (text, url, useWebview = false) => ({ name: "cta_url", buttonParamsJson: JSON.stringify({ display_text: text, url: url, merchant_url: url, use_webview: useWebview }) }),
    call: (text, phoneNumber) => ({ name: "cta_call", buttonParamsJson: JSON.stringify({ display_text: text, phone_number: phoneNumber }) }),
    copy: (text, copyCode) => ({ name: "cta_copy", buttonParamsJson: JSON.stringify({ display_text: text, copy_code: copyCode }) }),
    list: (text, sections) => ({ name: "single_select", buttonParamsJson: JSON.stringify({ title: text, sections: sections }) })
};

async function sendButtons(sock, jid, options) {
    if (typeof options === 'string') {
        options = { text: arguments[2], footer: arguments[3], buttons: arguments[4], quoted: arguments[5] };
    }
    
    const { text, footer, buttons, quoted, title } = options;
    
    if (!sock || !jid) throw new Error("Socket and JID are required.");
    if (!buttons || !Array.isArray(buttons)) throw new Error("Buttons must be an array.");

    const interactiveMessage = proto.Message.InteractiveMessage.create({
        header: title ? proto.Message.InteractiveMessage.Header.create({ title: title, hasMediaAttachment: false }) : undefined,
        body: proto.Message.InteractiveMessage.Body.create({ text: text }),
        footer: footer ? proto.Message.InteractiveMessage.Footer.create({ text: footer }) : undefined,
        nativeFlowMessage: proto.Message.InteractiveMessage.NativeFlowMessage.create({
            buttons: buttons,
            messageParamsJson: "{}",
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

    await sock.relayMessage(jid, msg.message, { 
        messageId: msg.key.id,
        additionalNodes: [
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
        ]
    });
    return msg;
}

module.exports = { btn, sendButtons };
