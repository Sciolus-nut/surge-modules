# Surge modules

Personal [Surge](https://nssurge.com/) modules. Hosted here so iOS Surge can subscribe via a stable URL.

## Upstream / related

- [Surge](https://nssurge.com/) — the iOS proxy app these modules target
- This repo only publishes helper modules; it is not affiliated with Duolingo or Surge

## Modules

| Module | What it does |
| --- | --- |
| [duolingo-stay-web.sgmodule](duolingo-stay-web.sgmodule) | Auto-dismiss Duolingo's "continue in the app" overlay so the web lesson stays in the browser. Matches the bottom promo by structure (filled App CTA + web/browser secondary), not lesson buttons like Continue / Check. Works across UI languages. MITM only on `www.duolingo.com` / `www.duolingo.cn`. |

`duolingo-stay-web.js` is a Surge `http-response` script. URL-installed modules must use an **absolute** `script-path` (jsDelivr). Relative paths resolve against the Surge **profile directory**, not the module URL — they never load. A Body Rewrite also injects `duolingo-stay-page.js` as a page `<script src>` (no spaces in the replacement token) so HTML rewrite still works if Script does not.

## Subscribe (iOS Surge)

1. Surge → Modules → Install from URL
2. Paste:

```
https://cdn.jsdelivr.net/gh/Sciolus-nut/surge-modules@main/duolingo-stay-web.sgmodule
```

Fallback (GitHub raw, often slower in CN):

```
https://raw.githubusercontent.com/Sciolus-nut/surge-modules/main/duolingo-stay-web.sgmodule
```

Requires MITM enabled and the Surge CA trusted on the device.

## Other languages

- 简体中文：[README.zh-CN.md](README.zh-CN.md)
