/*
  Ziper 발표 · 공통 동작
  - 섹션 스크립트는 Ziper.section("11", function (el) { ... })로 등록한다.
    비활성 섹션(sections.js enabled=false)은 실행하지 않는다. 한 섹션이 실패해도 다른 섹션은 동작한다.
  - 스크롤을 막거나 가로채지 않는다(sticky와 passive scroll만 사용).
  - 기본 상태가 결말이다. [data-step]이 화면 70% 선(data-line으로 바꿀 수 있음)을 지나면 .is-reached가 붙고, 그때 안의 .rv가 나타난다.
    위로 올리면 되돌아간다. 11~14의 8단계(s03~s07b)는 data-state로 표시하고 html[data-demo-state]에 현재 단계를 쓴다.
  - 움직임 줄이기 설정이거나 자바스크립트가 없으면 html.motion이 없으므로 모든 내용이 처음부터 보인다.
*/
(function () {
  "use strict";
  var doc = document;
  var root = doc.documentElement;
  var reduceMQ = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : { matches: false };
  var registry = [];

  var Z = window.Ziper = {
    reduced: function () { return reduceMQ.matches; },
    reduceMQ: reduceMQ,
    hasIO: "IntersectionObserver" in window,
    $: function (sel, ctx) { return (ctx || doc).querySelector(sel); },
    $$: function (sel, ctx) { return Array.prototype.slice.call((ctx || doc).querySelectorAll(sel)); },
    section: function (id, init) { registry.push({ id: id, init: init }); },
    log: function (name, err) { if (window.console) console.error("[" + name + "]", err); }
  };

  function enabled(id) {
    return window.ZiperCopy ? window.ZiperCopy.isEnabled(id) : true;
  }

  /* 상단 목차: 화면 가운데의 섹션이 속한 묶음 표시 */
  function initNav() {
    var site = window.ZIPER_SITE || {};
    var groups = site.nav || [];
    var links = Z.$$(".topbar__nav a[data-nav]");
    var secs = Z.$$("main [data-section]:not([hidden])");
    if (!links.length || !secs.length || !Z.hasIO) return;
    var visible = {};
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { visible[e.target.getAttribute("data-section")] = e.isIntersecting; });
      var current = null;
      secs.forEach(function (s) { var id = s.getAttribute("data-section"); if (visible[id]) current = id; });
      links.forEach(function (a, i) {
        var g = groups[i];
        var on = g && current && g.sections.indexOf(current) >= 0;
        if (on) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
      });
    }, { rootMargin: "-50% 0px -50% 0px" });
    secs.forEach(function (s) { io.observe(s); });
  }

  /* 상단 목차: 내려가는 동안 숨기고, 올리거나 화면 위쪽에 마우스를 두거나 초점이 오면 보인다 */
  function initTopbar() {
    var bar = Z.$(".topbar");
    if (!bar) return;
    var lastY = window.scrollY, ticking = false;
    function show(on) { bar.classList.toggle("is-away", !on); }
    window.addEventListener("scroll", function () {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () {
        ticking = false;
        var y = window.scrollY;
        if (y < 80 || y < lastY - 4) show(true);
        else if (y > lastY + 4 && !bar.contains(doc.activeElement)) show(false);
        lastY = y;
      });
    }, { passive: true });
    doc.addEventListener("mousemove", function (e) { if (e.clientY < 72) show(true); }, { passive: true });
    bar.addEventListener("focusin", function () { show(true); });
  }

  /* 11~16 제품 시연 진행 표시(왼쪽 세로형)
     - 11 위쪽이 화면 가운데를 지나면 나타나고, 16 아래쪽이 화면 가운데를 지나면 사라진다(html.in-demo).
     - 화면 가운데에 걸친 섹션 하나만 aria-current="step"으로 강조한다. 어두운 섹션(14)에서는 .dnav--dark.
     - 이 구간에서는 상단 목차를 숨긴다(CSS). 스크롤 위치만 읽고 스크롤을 바꾸지 않는다. */
  function initDemoNav() {
    var nav = Z.$(".dnav");
    if (!nav) return;
    var items = Z.$$(".dnav__item", nav);
    var secs = items.map(function (a) { return doc.querySelector('[data-section="' + a.getAttribute("data-sec") + '"]'); });
    if (!secs.length || secs.some(function (s) { return !s; })) return;
    var ticking = false, last = "";
    function update() {
      ticking = false;
      var mid = window.innerHeight * 0.5;
      var on = secs[0].getBoundingClientRect().top <= mid && secs[secs.length - 1].getBoundingClientRect().bottom > mid;
      var cur = -1;
      if (on) secs.forEach(function (s, i) { var r = s.getBoundingClientRect(); if (r.top <= mid && r.bottom > mid) cur = i; });
      var key = on + ":" + cur;
      if (key === last) return;
      last = key;
      root.classList.toggle("in-demo", on);
      items.forEach(function (a, i) { if (i === cur) a.setAttribute("aria-current", "step"); else a.removeAttribute("aria-current"); });
      nav.classList.toggle("dnav--dark", cur >= 0 && secs[cur].getAttribute("data-theme") === "dark");
    }
    function request() { if (!ticking) { ticking = true; requestAnimationFrame(update); } }
    update();
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    window.addEventListener("load", request);
    if (doc.fonts && doc.fonts.ready) doc.fonts.ready.then(request);
  }

  /* 단계 공개: [data-step] 위치로만 정한다. 끝까지 내리면 모두 공개 */
  function initSteps() {
    var steps = Z.$$("[data-step]");
    var current = null, ticking = false;
    function update() {
      ticking = false;
      var vh = window.innerHeight, line = vh * 0.7;
      var atEnd = window.scrollY + vh >= root.scrollHeight - 4;
      var latest = null, latestStep = null;
      steps.forEach(function (el) {
        if (!el.getClientRects().length) return;
        var at = parseFloat(el.getAttribute("data-line")) || 0.7; // 화면 높이 대비 기준선
        var reached = atEnd || el.getBoundingClientRect().top < vh * at;
        if (reached !== el.classList.contains("is-reached")) el.classList.toggle("is-reached", reached);
        if (reached && el.hasAttribute("data-state")) latest = el.getAttribute("data-state");
        if (reached && el.classList.contains("step")) latestStep = el;
      });
      Z.$$(".step.is-current").forEach(function (el) { if (el !== latestStep) el.classList.remove("is-current"); });
      if (latestStep) latestStep.classList.add("is-current");
      if (latest !== current) {
        current = latest;
        root.setAttribute("data-demo-state", current || "");
        doc.dispatchEvent(new CustomEvent("ziper:state", { detail: { state: current } }));
      }
      doc.dispatchEvent(new CustomEvent("ziper:scroll", { detail: { line: line, vh: vh } }));
    }
    function request() { if (!ticking) { ticking = true; requestAnimationFrame(update); } }
    Z.updateSteps = update;
    update();
    function applyMotion() { root.classList.toggle("motion", !Z.reduced()); update(); }
    applyMotion();
    if (reduceMQ.addEventListener) reduceMQ.addEventListener("change", applyMotion);
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    if (doc.fonts && doc.fonts.ready) doc.fonts.ready.then(request);
    window.addEventListener("load", request);
  }

  /* 진입 강조 공통 */
  function initReveal() {
    var els = Z.$$("[data-fx]");
    if (!els.length || !Z.hasIO) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        var el = e.target;
        if (e.isIntersecting && e.intersectionRatio >= 0.35) {
          if (Z.reduced() || el.classList.contains("is-playing")) return;
          el.classList.add("is-playing");
          el.dispatchEvent(new CustomEvent("fx:play"));
        } else if (!e.isIntersecting) {
          el.classList.remove("is-playing"); // 화면 밖에서는 멈추고 결말 상태로 둔다
          el.dispatchEvent(new CustomEvent("fx:stop"));
        }
      });
    }, { threshold: [0, 0.35] });
    els.forEach(function (el) { io.observe(el); });
  }

  /* 데이터 대조: 합계는 저장하지 않고 계산해 화면 문구와 맞는지 콘솔에만 알린다 */
  function checkData() {
    var DEMO = window.ZIPER_DEMO || {};
    var SECS = window.ZIPER_SECTIONS || [];
    var ui = DEMO.ui || {}, sc = DEMO.scenes || {};
    var warn = function () { if (window.console) console.warn.apply(console, ["[data]"].concat([].slice.call(arguments))); };
    var log = DEMO.supportLog || [];
    var sum = function (list) { return list.reduce(function (a, e) { return a + (Number(e.hours) || 0); }, 0); };
    var total = sum(log), first = sum(log.slice(0, log.length - 1)), added = log.length ? Number(log[log.length - 1].hours) : 0;
    var repeat = log.filter(function (e) { return /정산 자료 추출/.test(e.work); });
    var rep = sum(repeat);
    var charged = log.reduce(function (a, e) { return a + (Number(e.additionalCharge) || 0); }, 0);
    var hours = DEMO.request && DEMO.request.estimatedHoursR3;
    function sec(id) {
      for (var i = 0; i < SECS.length; i++) if (SECS[i].section === id) { var s = SECS[i]; return [s.title, s.body].concat(s.extras || []).join(" "); }
      return "";
    }
    function has(where, text, t) { if (String(text).indexOf(t) < 0) warn(where + "에 '" + t + "' 없음 (계산값과 다름)"); }
    var flat = function (t) { return String(t).replace(/\s*\n\s*/g, " "); }; // 화면용 줄바꿈(\n)은 비교에서 뺀다
    function same(where, a, b) { if (flat(a) !== flat(b)) warn(where + " 문구가 시연 원문(scenes)과 다름"); }
    var strip = function (t) { return String(t).replace(/\{\{(.+?)\|\w+\}\}/g, "$1"); };
    has("02", sec("02"), total + "시간");
    var DET = window.ZIPER_DETAILS || {};
    if (DET["02"] && DET["02"].total) {
      has("02 기록 합계", DET["02"].total.count, log.length + "건");
      has("02 기록 합계", DET["02"].total.hours, total + "시간");
      has("02 기록 합계", DET["02"].total.charge, charged + "원");
    }
    has("19", sec("19"), total + "시간 중 " + rep + "시간");
    var s16 = ui.s16 && ui.s16.sum;
    if (s16) {
      has("16 합계식", s16.before, (log.length - 1) + "건 " + first + "시간");
      has("16 합계식", s16.add, added + "시간");
      has("16 합계식", s16.after, log.length + "건 " + total + "시간");
      has("16 합계식", s16.note, hours + "시간");
    }
    var s19 = ui.s19;
    if (s19) {
      has("19 요약", s19.summary.value, rep + "시간");
      has("19 요약", s19.summary.kicker, log.length + "건 " + total + "시간");
      has("19 기록 합계", s19.log.totals[0], repeat.length + "건 · " + rep + "시간");
      has("19 기록 합계", s19.log.totals[1], (log.length - repeat.length) + "건 · " + (total - rep) + "시간");
      has("19 기록 합계", s19.log.totals[2], log.length + "건 · " + total + "시간");
      if (s19.graph) has("19 누적 막대", s19.graph.head, log.length + "건 · " + total + "시간");
      var ids = repeat.map(function (e) { return e.id; }).join(",");
      if (s19.log.highlight.join(",") !== ids) warn("19 강조 행과 정산 자료 추출 행이 다름", ids);
    }
    if (ui.s14) has("14 상세", ui.s14.quote.note, log.length + "건 " + total + "시간");
    if (ui.s19) has("19 제안 초안", ui.s19.doc.record, total + "시간");
    has("14 본문", sec("14"), hours + "시간");
    if (charged !== 0) warn("추가 청구 합계가 0이 아님:", charged);
    if (DEMO.request && DEMO.request.quoteAmount !== null) warn("quoteAmount는 미산정(null)이어야 함");
    if (ui.s11 && sc.S02) same("11 메일", ui.s11.mail.lines.map(function (l) { return strip(l.text); }).join(" "), sc.S02.copy);
    if (ui.s12 && sc.S04) same("12-2 AI 답변", ui.s12.unknown.answer, sc.S04.copy);
    if (ui.s13 && sc.S05) same("13-1 확인 메일", ui.s13.compose.body.map(function (b) { return b.text; }).join(" "), sc.S05.copy);
    if (ui.s13 && sc.S06) same("13-2 발주사 답변", ui.s13.reply.text, sc.S06.copy);
    if (ui.s15 && sc.S08) same("15 추가 회신", ui.s15.band.text, sc.S08.copy);
    if (ui.s16 && sc.S10) same("16 PM 회신", ui.s16.reply.text, sc.S10.copy);
  }

  function start() {
    try { initNav(); } catch (e) { Z.log("nav", e); }
    try { initTopbar(); } catch (e) { Z.log("topbar", e); }
    try { initDemoNav(); } catch (e) { Z.log("demo-nav", e); }
    registry.forEach(function (r) {
      if (!enabled(r.id)) return;
      var el = doc.querySelector('section[data-section="' + r.id + '"]');
      if (!el) return;
      try { r.init(el); } catch (e) { Z.log("section " + r.id, e); }
    });
    try { initSteps(); } catch (e) { Z.log("steps", e); }
    try { initReveal(); } catch (e) { Z.log("reveal", e); }
    try { checkData(); } catch (e) { Z.log("check", e); }
    root.classList.add("js-ready");
  }

  if (doc.readyState === "loading") doc.addEventListener("DOMContentLoaded", start);
  else setTimeout(start, 0);
})();
