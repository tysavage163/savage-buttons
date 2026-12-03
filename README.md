<div align="center">
  <img src="https://files.catbox.moe/7to9pv.jpg" alt="Savage Baileys Logo" width="250" />
  <h1>Savage Baileys Buttons</h1>
  <p>A pure, transparent interactive-buttons helper for <strong>Savage Baileys</strong>.</p>
  <p>Created and maintained by <strong>Spencer (Savage Tech)</strong></p>
  
  [![npm version](https://img.shields.io/npm/v/savage-baileys-buttons.svg)](https://www.npmjs.com/package/savage-baileys-buttons)
  [![License](https://img.shields.io/npm/l/savage-baileys-buttons.svg)](https://github.com/tysavage163/Spencer-Btns/blob/main/LICENSE)
</div>

---

## What this package does — and does not do

**Does:**

- Provides a tiny helper (`sendButtons`, `btn.*`) that builds WhatsApp native-flow interactive button messages specifically for `savage-baileys`.
- Supports URL, reply, copy, call, and list buttons out of the box.
- Uses only the public `sendMessage` API from `savage-baileys` under the hood.

**Does NOT:**

- ❌ No `eval`, no `Function()` constructor, no dynamic code loading
- ❌ No string-table obfuscation — the entire `index.js` is plain readable JavaScript
- ❌ No tamper-checks, no environment sniffing
- ❌ No calls to any vendor backend or third-party API
- ❌ No telemetry, no analytics, no usage reporting
- ❌ No hidden `setTimeout` / `setInterval`
- ❌ No foreign dependencies (nothing except `savage-baileys`)

Every line is auditable in under five minutes. If you ever find a line that contradicts this README, open an issue at [https://github.com/tysavage163/Spencer-Btns/issues](https://github.com/tysavage163/Spencer-Btns/issues) — it will be treated as urgent.

---

## Install

```bash
npm install savage-baileys-buttons savage-baileys
