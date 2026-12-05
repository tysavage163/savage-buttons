import baileys from 'savage-baileys';
const { generateWAMessageFromContent, proto } = baileys;
export 
const btn = {
    quick_reply: (text, id = `reply_${Date.now()}`) => ({ name: "quick_reply", buttonParamsJson: JSON.stringify({ display_text: text, id: id }) }),
    url: (text, url, useWebview = false) => ({ name: "cta_url", buttonParamsJson: JSON.stringify({ display_text: text, url: url, merchant_url: url, use_webview: useWebview }) }),
    call: (text, phoneNumber) => ({ name: "cta_call", buttonParamsJson: JSON.stringify({ display_text: text, phone_number: phoneNumber }) }),
    copy: (text, copyCode) => ({ name: "cta_copy", buttonParamsJson: JSON.stringify({ display_text: text, copy_code: copyCode }) }),
    list: (text, sections) => ({ name: "single_select", buttonParamsJson: JSON.stringify({ title: text, sections: sections }) })
};

export 
async function sendButtons(sock, jid, options) {
    const { title, text, footer, buttons, quoted } = options;
    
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

    const additionalNodes = [
        {
            tag: 'biz',
            attrs: {},
            content: [
                {
                    tag: 'interactive',
                    attrs: { type: 'native_flow', v: '1' },
                    content: [
                        {
                            tag: 'native_flow',
                            attrs: { v: '9', name: 'mixed' }
                        }
                    ]
                }
            ]
        }
    ];

    if (jid.endsWith('@s.whatsapp.net') || jid.endsWith('@lid')) {
        additionalNodes.push({
            tag: 'bot',
            attrs: { biz_bot: '1' },
            content: []
        });
    }

    await sock.relayMessage(jid, msg.message, { 
        messageId: msg.key.id,
        additionalNodes: additionalNodes
    });
    return msg;
}

export default { btn, sendButtons };
