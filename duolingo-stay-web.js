// Surge http-response: inject a page script that auto-dismisses
// Duolingo's "go to the app" overlay. Language-agnostic: matches
// the bottom promo (filled App CTA + web/browser secondary), not
// lesson buttons like Continue / 开始 / Check.

function pageScript() {
  if (window.__duoStayWeb) return;
  window.__duoStayWeb = 1;

  var WEB = /(网页版|继续使用网页|继续在网页|继续用网页|web version|on the web|in (the )?browser|with the web|stay on the web|versi[oó]n web|sur le web|version web|im web|webversion|ウェブ|ブラウザで|웹\s*버전|브라우저에서|vers[aã]o web|веб-верси|versione web|bản web|op het web)/i;
  var APP_BTN = /(转至应用|打开应用|前往应用|下载.*应用|go to (the )?app|continue in (the )?app|open (the )?app|get the app|download (the )?(duolingo )?app|ouvrir l['’]?appli|zur app|abrir (la )?app|アプリ)/i;
  var PROMO = /(下载.{0,16}(应用|app)|完美学习体验|download.{0,48}app|best learning experience|get the duolingo app|转至应用|go to the app to continue|continue in the app)/i;

  function txt(el) {
    return ((el && (el.innerText || el.textContent)) || "").replace(/\s+/g, " ").trim();
  }

  function tap(el) {
    if (!el) return;
    try {
      el.dispatchEvent(new PointerEvent("pointerdown", { bubbles: true, cancelable: true }));
      el.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true, view: window }));
    } catch (e) {}
    if (typeof el.click === "function") el.click();
  }

  function filled(el) {
    var bg = "";
    try { bg = getComputedStyle(el).backgroundColor || ""; } catch (e) { return false; }
    if (!bg || bg === "transparent") return false;
    return !/^rgba?\(\s*0\s*,\s*0\s*,\s*0\s*,\s*0\s*\)$/.test(bg);
  }

  function overlayOf(el) {
    var vh = innerHeight, vw = innerWidth;
    for (var n = el; n && n !== document.body; n = n.parentElement) {
      var st;
      try { st = getComputedStyle(n); } catch (e) { continue; }
      if (st.position !== "fixed" && st.position !== "absolute") continue;
      var r = n.getBoundingClientRect();
      if (r.width >= vw * 0.7 && r.height >= vh * 0.25) return n;
    }
    return el;
  }

  function bury(el) {
    if (!el || el === document.body || el === document.documentElement) return;
    try { el.style.setProperty("display", "none", "important"); } catch (e) {}
    try {
      document.body.style.removeProperty("overflow");
      document.documentElement.style.removeProperty("overflow");
      document.body.style.removeProperty("pointer-events");
    } catch (e2) {}
  }

  function ctas(root) {
    var list = root.querySelectorAll("button, a, [role='button']");
    var out = [];
    for (var i = 0; i < list.length; i++) {
      var t = txt(list[i]);
      if (t && t.length < 80) out.push(list[i]);
    }
    return out;
  }

  function dismissFromWebLabel() {
    var nodes = document.querySelectorAll("button, a, [role='button'], span, div, p");
    for (var i = 0; i < nodes.length; i++) {
      var t = txt(nodes[i]);
      if (!t || t.length > 60 || !WEB.test(t)) continue;
      var btn = nodes[i].closest("button, a, [role='button']") || nodes[i];
      var ov = overlayOf(btn);
      var blob = txt(ov);
      if (blob.length > 800) continue;
      if (PROMO.test(blob) || APP_BTN.test(blob) || WEB.test(blob)) {
        tap(btn);
        bury(ov);
        return true;
      }
    }
    return false;
  }

  function dismissFromStructure() {
    var all = document.querySelectorAll("body *");
    var vh = innerHeight, vw = innerWidth;
    for (var i = 0; i < all.length; i++) {
      var el = all[i];
      var st;
      try { st = getComputedStyle(el); } catch (e) { continue; }
      if (st.display === "none" || st.visibility === "hidden") continue;
      if (st.position !== "fixed" && st.position !== "absolute") continue;
      var r = el.getBoundingClientRect();
      if (r.width < vw * 0.7 || r.height < vh * 0.28 || r.bottom < vh * 0.75) continue;
      var blob = txt(el);
      if (!blob || blob.length > 800 || !PROMO.test(blob)) continue;
      var btns = ctas(el);
      var webBtn = null;
      var unfilled = null;
      for (var j = 0; j < btns.length; j++) {
        var t = txt(btns[j]);
        if (WEB.test(t)) webBtn = btns[j];
        else if (!APP_BTN.test(t) && !filled(btns[j]) && !unfilled) unfilled = btns[j];
      }
      tap(webBtn || unfilled);
      bury(el);
      return true;
    }
    return false;
  }

  function sweep() {
    if (dismissFromWebLabel()) return;
    dismissFromStructure();
  }

  var timer = 0;
  function kick() {
    if (timer) return;
    timer = setTimeout(function () { timer = 0; sweep(); }, 80);
  }

  sweep();
  try {
    new MutationObserver(kick).observe(document.documentElement, { childList: true, subtree: true });
  } catch (e) {}
  setInterval(sweep, 1500);
}

function contentType(headers) {
  if (!headers) return "";
  return String(headers["Content-Type"] || headers["content-type"] || "").toLowerCase();
}

var headers = $response.headers || {};
if (contentType(headers).indexOf("text/html") === -1) {
  $done({});
} else {
  var body = $response.body;
  if (typeof body !== "string" || body.indexOf("data-duo-stay-web") !== -1) {
    $done({});
  } else {
    var snip = '<script data-duo-stay-web="1">(' + pageScript.toString() + ")();</script>";
    if (body.indexOf("</head>") !== -1) body = body.replace("</head>", snip + "</head>");
    else if (body.indexOf("</body>") !== -1) body = body.replace("</body>", snip + "</body>");
    else body += snip;
    $done({ body: body });
  }
}
