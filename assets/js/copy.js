/*
  Ziper 발표 · 문구 채우기와 섹션 노출
  - assets/content/의 sections.js · details.js · site.js · demo.js를 읽어 화면 자리에 넣는다.
      data-c="sec.02.title"          글자
      data-badge="demo.ui.….badge"   배지 { text, tone } → 글자와 badge--tone
      data-list="sec.02.extras"      배열 → 항목마다 <p class="data-list-class">
      data-href="det.05.sources.0.url"  링크 주소
      data-asset-src="heroSymbol"    site.assets의 이미지 경로
      data-suffix="시간"             숫자 뒤에 붙일 말
      data-split="sentence"          문장마다 줄을 나눈다
      data-em="det.20.emphasis"      배열에 있는 말을 강조한다
      data-unquote                   앞뒤 따옴표(“ ”)를 뺀다(말풍선)
      data-part="who" | "said"       ‘PM · “문장”’에서 말한 사람 또는 문장만 쓴다
  - 문구 규칙: {{글|r2}}는 R-2와 짝을 이루는 강조, {hours}는 request.estimatedHoursR3, \n은 줄바꿈.
  - sections.js의 enabled가 false인 섹션은 숨긴다. 주소에 ?enable=10 또는 ?disable=13을 붙여 바꿀 수 있다.
  - 레이아웃(index.html)과 문구(content)를 나누기 위한 스크립트. 다른 동작과 분리해
    core.js나 섹션 스크립트가 실패해도 문구는 채워진다. 규칙은 tools/bake_copy.py와 같다.
*/
(function () {
  "use strict";
  var site = window.ZIPER_SITE || {};
  var stores = {
    sec: window.ZIPER_SECTIONS || [],
    det: window.ZIPER_DETAILS || {},
    site: site,
    demo: window.ZIPER_DEMO || {}
  };
  var query = location.search;
  var TONES = ["neutral", "green", "orange", "blue"];

  function listParam(name) {
    var m = query.match(new RegExp("[?&]" + name + "=([^&]*)"));
    return m ? decodeURIComponent(m[1]).split(",").map(function (s) { return s.trim(); }).filter(Boolean) : [];
  }

  function findSection(id) {
    for (var i = 0; i < stores.sec.length; i++) if (stores.sec[i].section === id) return stores.sec[i];
    return null;
  }

  function resolve(key) {
    var dot = key.indexOf(".");
    var ns = dot < 0 ? key : key.slice(0, dot);
    var parts = dot < 0 ? [] : key.slice(dot + 1).split(".");
    var node = stores[ns];
    if (node == null) return undefined;
    if (ns === "sec" && parts.length) {
      node = findSection(parts.shift());
      if (!node) return undefined;
    }
    for (var j = 0; j < parts.length; j++) {
      if (node == null) return undefined;
      node = node[parts[j]];
    }
    return node;
  }

  function escapeHtml(s) {
    return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function render(value, opts) {
    opts = opts || {};
    var s = value == null ? "" : String(value);
    if (opts.part) {
      var at = s.indexOf(" · ");
      s = opts.part === "who" ? (at < 0 ? "" : s.slice(0, at)) : (at < 0 ? s : s.slice(at + 3));
    }
    if (opts.unquote || opts.part === "said") s = s.replace(/^[“"]+|[”"]+$/g, "");
    if (opts.suffix && s !== "") s += opts.suffix;
    var out = escapeHtml(s);
    var hours = stores.demo.request && stores.demo.request.estimatedHoursR3;
    if (hours != null) out = out.split("{hours}").join(String(hours));
    out = out.replace(/\{\{(.+?)\|(\w+)\}\}/g, function (_, text, key) {
      return '<mark class="hl" data-pair="' + key + '">' + text + "</mark>";
    });
    if (opts.em && opts.em.length) {
      opts.em.forEach(function (w) {
        var e = escapeHtml(String(w));
        if (e) out = out.split(e).join('<em class="em">' + e + "</em>");
      });
    }
    if (opts.split) out = out.replace(/([.?!])\s+/g, "$1\n");
    return out.replace(/\n/g, "<br>");
  }

  function optsOf(el) {
    var em = el.getAttribute("data-em");
    return {
      suffix: el.getAttribute("data-suffix") || "",
      split: el.getAttribute("data-split") === "sentence",
      em: em ? resolve(em) : null,
      unquote: el.hasAttribute("data-unquote"),
      part: el.getAttribute("data-part") || ""
    };
  }

  function setHtml(el, htmlText) {
    if (el.innerHTML !== htmlText) el.innerHTML = htmlText;
    if (htmlText === "") el.setAttribute("hidden", "");
    else el.removeAttribute("hidden");
  }

  function fill(root) {
    var scope = root || document;
    var missing = [];
    var nodes = scope.querySelectorAll("[data-c]");
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      var key = el.getAttribute("data-c");
      var value = resolve(key);
      if (value === undefined) { missing.push(key); continue; }
      setHtml(el, render(value, optsOf(el)));
    }
    var badges = scope.querySelectorAll("[data-badge]");
    for (var b = 0; b < badges.length; b++) {
      var be = badges[b];
      var v = resolve(be.getAttribute("data-badge"));
      if (!v) { missing.push(be.getAttribute("data-badge")); continue; }
      setHtml(be, render(v.text));
      TONES.forEach(function (t) { be.classList.toggle("badge--" + t, t === (v.tone || "neutral")); });
    }
    var links = scope.querySelectorAll("[data-href]");
    for (var h = 0; h < links.length; h++) {
      var url = resolve(links[h].getAttribute("data-href"));
      if (typeof url === "string" && /^https:\/\//.test(url)) links[h].setAttribute("href", url);
    }
    if (missing.length && window.console) console.warn("[copy] 찾지 못한 문구 키:", missing);
  }

  function fillLists(root) {
    var nodes = (root || document).querySelectorAll("[data-list]");
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      var items = resolve(el.getAttribute("data-list"));
      var cls = el.getAttribute("data-list-class") || "";
      var out = (Array.isArray(items) ? items : []).map(function (v) {
        return '<p class="' + cls + '">' + render(v) + "</p>";
      }).join("");
      setHtml(el, out);
    }
  }

  function isEnabled(id) {
    if (listParam("disable").indexOf(id) >= 0) return false;
    if (listParam("enable").indexOf(id) >= 0) return true;
    var s = findSection(id);
    return s ? s.enabled !== false : true;
  }
  function applyEnabled() {
    var nodes = document.querySelectorAll("section[data-section]");
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      if (isEnabled(el.getAttribute("data-section"))) el.removeAttribute("hidden");
      else el.setAttribute("hidden", "");
    }
  }

  // 브랜드 설정(brand.js): 심볼 · 워드마크 경로와 크기는 문서 전체(:root), 히어로 색과 워드마크 자리는 #hero에만 둔다
  var BRAND = window.ZIPER_BRAND || null;
  function brandVars(b) {
    var sy = b.symbol || {}, sz = sy.size || [], ce = sy.center || [], ft = sy.fingertip || [];
    var wm = (b.wordmark || {}).size || [], h = b.hero || {}, c = h.colors || {}, wb = h.wordmarkBox || [];
    return {
      root: {
        "--symbol-w": sz[0], "--symbol-h": sz[1], "--symbol-cx": ce[0], "--symbol-cy": ce[1],
        "--symbol-tipx": ft[0], "--symbol-tipy": ft[1], "--wordmark-w": wm[0], "--wordmark-h": wm[1]
      },
      hero: {
        "--c-hero-bg": c.background, "--bubble-l": c.messageLeft, "--bubble-l-text": c.messageLeftText,
        "--bubble-r": c.messageRight, "--bubble-r-text": c.messageRightText, "--tooth-l": c.toothLeft, "--tooth-r": c.toothRight,
        "--word-x": wb[0], "--word-y": wb[1], "--word-w": wb[2], "--word-h": wb[3]
      }
    };
  }
  function setVars(el, v) {
    if (!el) return;
    for (var k in v) if (v[k] !== undefined && v[k] !== null && v[k] !== "") el.style.setProperty(k, String(v[k]));
  }
  function applyBrand() {
    if (!BRAND) return;
    var v = brandVars(BRAND);
    setVars(document.documentElement, v.root);
    setVars(document.getElementById("hero"), v.hero);
  }

  // 에셋 교체: brand.js(심볼 · 워드마크)와 site.assets 경로가 있으면 그 파일을 쓴다(디자인 담당 SVG를 같은 이름으로 덮어써도 된다)
  function applyAssets() {
    var assets = {};
    var sa = site.assets || {};
    for (var key in sa) assets[key] = sa[key];
    if (BRAND && BRAND.symbol && BRAND.symbol.src) assets.heroSymbol = BRAND.symbol.src;
    if (BRAND && BRAND.wordmark && BRAND.wordmark.src) assets.wordmark = BRAND.wordmark.src;
    if (BRAND && BRAND.hero && BRAND.hero.wordmarkSrc) assets.heroWordmark = BRAND.hero.wordmarkSrc;
    var imgs = document.querySelectorAll("[data-asset-src]");
    for (var i = 0; i < imgs.length; i++) {
      var src = assets[imgs[i].getAttribute("data-asset-src")];
      if (src && imgs[i].getAttribute("src") !== src) imgs[i].setAttribute("src", src);
    }
    var ptrs = document.querySelectorAll('[data-asset="pointer"] img');
    for (var p = 0; p < ptrs.length; p++) if (assets.pointer) ptrs[p].setAttribute("src", assets.pointer);
    document.documentElement.classList.toggle("hide-numbers", site.showSectionNumbers === false);
  }

  window.ZiperCopy = { resolve: resolve, render: render, fill: fill, isEnabled: isEnabled, brand: BRAND, brandVars: brandVars };
  fillLists();
  fill();
  applyEnabled();
  applyBrand();
  applyAssets();
})();
