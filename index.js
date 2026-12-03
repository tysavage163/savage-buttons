import { generateWAMessageFromContent, proto } from 'savage-baileys';

/**
 * Button Builder Helpers
 * Creates the correct protobuf structures for different button types.
 */
export const btn = {
    // Quick Reply Button
    reply: (text, id = `reply_${Date.now()}`) => ({
        name: "quick_reply",
        buttonParamsJson: JSON.stringify({
            display_text: text,
            id: id
        })
    }),

    // URL Button
    url: (text, url, useWebview = false) => ({
        name: "cta_url",
        buttonParamsJson: JSON.stringify({
            display_text: text,
            url: url,
            merchant_url: url,
            use_webview: useWebview
        })
    }),

    // Call Button
    call: (text, phoneNumber) => ({
        name: "cta_call",
        buttonParamsJson: JSON.stringify({
            display_text: text,
            phone_number: phoneNumber
        })
    }),

    // Copy to Clipboard Button
    copy: (text, copyCode) => ({
        name: "cta_copy",
        buttonParamsJson: JSON.stringify({
            display_text: text,
            id: `copy_${Date.now()}`,
            copy_code: copyCode
        })
    }),

    // Single Select List
    list: (text, sections) => ({
        name: "single_select",
        buttonParamsJson: JSON.stringify({
            title: text,
            sections: sections
        })
    })
};

/**
 * Send Interactive Buttons
 * 
 * @param {Object} sock - The savage-baileys socket connection
 * @param {String} jid - The WhatsApp JID to send the message to
 * @param {String} text - The main body text of the message
 * @param {String} footer - The footer text
 * @param {Array} buttons - Array of button objects created using the `btn` helper
 * @param {Object} quoted - Optional quoted message to reply to
 */
export async function sendButtons(sock, jid, text, footer, buttons, quoted = null) {
    if (!sock || !jid) throw new Error("Socket and JID are required.");
    if (!buttons || !Array.isArray(buttons)) throw new Error("Buttons must be an array.");

    // Construct the native flow message content
    const interactiveMessage = {
        body: { text: text },
        footer: { text: footer },
        nativeFlowMessage: {
            buttons: buttons,
            messageParamsJson: JSON.stringify({
                from: "api",
                templateId: "savage-tech-buttons"
            })
        }
    };

    // Generate the full WhatsApp message structure
    const msg = generateWAMessageFromContent(jid, {
        viewOnceMessage: {
            message: {
                interactiveMessage: interactiveMessage
            }
        }
    }, { userJid: sock.user.id, quoted: quoted });

    // Send the message using savage-baileys
    await sock.relayMessage(jid, msg.message, {
        messageId: msg.key.id
    });

    return msg;
}

export default {
    btn,
    sendButtons
};
