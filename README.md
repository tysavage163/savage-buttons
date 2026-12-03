# Savage Baileys Buttons

A small, fully transparent interactive-buttons helper for [savage-baileys](https://www.npmjs.com/package/savage-baileys).

---

## What this package does — and does not do

**Does:**

- Provides a tiny helper (`sendButtons`, `btn.*`) that builds WhatsApp native-flow interactive button messages for `savage-baileys`.
- Supports URL, reply, copy, call and list buttons out of the box.
- Uses only `savage-baileys`'s public `sendMessage` API under the hood.

**Does NOT:**

- ❌ No `eval`, no `Function()` constructor, no dynamic code loading
- ❌ No string-table obfuscation — the entire `index.js` is plain readable JavaScript
- ❌ No tamper-checks, no environment sniffing
- ❌ No calls to any vendor backend or third-party API
- ❌ No telemetry, no analytics, no usage reporting
- ❌ No hidden `setTimeout` / `setInterval`

Every line is auditable in under five minutes. If you ever find a line that contradicts this README, open an issue at [https://github.com/tysavage163/Spencer-Btns/issues](https://github.com/tysavage163/Spencer-Btns/issues) — it will be treated as urgent.

---

## Install

```bash
npm install savage-baileys-buttons savage-baileys
