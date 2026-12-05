const baileys = require('savage-baileys');
const { generateWAMessageFromContent } = baileys;

const btn = {
    url: (display_text, url, merchant_url) => ({ name: 'cta_url', buttonParamsJson: JSON.stringify({ display_text, url, merchant_url: merchant_url || url }) }),
    copy: (display_text, copy_code) => ({ name: 'cta_copy', buttonParamsJson: JSON.stringify({ display_text, copy_code }) }),
    call: (display_text, phone_number) => ({ name: 'cta_call', buttonParamsJson: JSON.stringify({ display_text, phone_number }) }),
    reply: (display_text, id) => ({ name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text, id }) }),
    list: (list_button_text, sections) => ({ name: 'single_select', buttonParamsJson: JSON.stringify({ title: list_button_text, sections }) })
};

async function sendButtons(sock, jid, options = {}) {
    const { text = '', footer = '', title, subtitle, buttons, contextInfo, quoted } = options;
    const resolvedButtons = buttons || [];
    
    if (!Array.isArray(resolvedButtons) || resolvedButtons.length === 0) {
        throw new Error('sendButtons requires at least one button');
    }

    const bodyAndHeader = {
        header: { title: title || '', subtitle: subtitle || '', hasMediaAttachment: false },
        ...(text ? { body: { text } } : {}),
        ...(footer ? { footer: { text: footer } } : {})
    };
    
    if (contextInfo && typeof contextInfo === 'object') {
        bodyAndHeader.contextInfo = contextInfo;
    }

    const interactiveMessage = {
        ...bodyAndHeader,
        nativeFlowMessage: {
            buttons: resolvedButtons,
            messageParamsJson: ''
        }
    };

    // No viewOnceMessage wrapper -- interactiveMessage goes at the top level.
    const messageContent = { interactiveMessage };

    const interactiveStanzaNodes = [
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

    const fullMessage = generateWAMessageFromContent(jid, messageContent, {
        quoted,
        userJid: sock.user?.id
    });

    await sock.relayMessage(jid, fullMessage.message, {
        messageId: fullMessage.key.id,
        additionalNodes: interactiveStanzaNodes
    });

    return fullMessage;
}

module.exports = { sendButtons, sendInteractiveMessage: sendButtons, btn };
