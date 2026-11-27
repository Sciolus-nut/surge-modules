# Surge 模块

个人用的 [Surge](https://nssurge.com/) 模块，放到 GitHub 上方便 iOS Surge 用固定 URL 订阅。

## 上游 / 相关

- [Surge](https://nssurge.com/) — 这些模块面向的 iOS 代理 App
- 本仓库只发布辅助模块，与多邻国、Surge 官方均无关联

## 模块

| 模块 | 作用 |
| --- | --- |
| [duolingo-stay-web.sgmodule](duolingo-stay-web.sgmodule) | 自动关掉多邻国底部「转至应用继续学习」，把课留在网页里。按按钮结构识别（实心「打开 App」+ 次级「网页版」），不会误点 Continue / 开始 / Check。中文、英文及其他界面语言通用。只解密 `www.duolingo.com` / `www.duolingo.cn`，避免伤到官方 App。 |

`duolingo-stay-web.js` 是 Surge `http-response` 脚本。从 URL 安装的模块必须写 **绝对** `script-path`（jsDelivr）。相对路径是相对 Surge **配置目录**，不是模块 URL，脚本根本不会下载。另外用 Body Rewrite 注入无空格的 `<script src=…duolingo-stay-page.js>`，Script 没跑时 HTML 改写仍能生效。

## 订阅（iOS Surge）

1. Surge → 模块 → 从 URL 安装
2. 填：

```
https://cdn.jsdelivr.net/gh/Sciolus-nut/surge-modules@main/duolingo-stay-web.sgmodule
```

备用（GitHub raw，国内经常慢）：

```
https://raw.githubusercontent.com/Sciolus-nut/surge-modules/main/duolingo-stay-web.sgmodule
```

需要已开启 MITM，并在设备上信任 Surge CA。

## Other languages

- English: [README.md](README.md)
