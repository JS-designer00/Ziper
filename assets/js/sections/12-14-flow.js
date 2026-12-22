/*
  12~14 · 8단계 시연 보조 동작
  - 단계 공개(is-reached)와 현재 단계(html[data-demo-state])는 core.js가 스크롤 위치로 정한다.
  - 여기서는 진행 선 채우기, 12-1 출처 접기 버튼, 14 연결선 높이만 다룬다.
  - 스크롤을 막거나 기다리게 하지 않는다.
*/
(function () {
  "use strict";
  var Z = window.Ziper;
  if (!Z) return;

  function initSteps(sec) {
    var steps = Z.$$(".step", sec);
    function fill(e) {
      var line = e && e.detail ? e.detail.line : window.innerHeight * 0.7;
      for (var i = 0; i < steps.length - 1; i++) {
        var a = steps[i].querySelector(".step__dot").getBoundingClientRect();
        var b = steps[i + 1].querySelector(".step__dot").getBoundingClientRect();
        var from = a.top + a.height / 2, to = b.top + b.height / 2;
        var f = Math.max(0, Math.min(1, (line - from) / Math.max(1, to - from)));
        if (Z.reduced()) f = 1;
        steps[i].style.setProperty("--fill", f.toFixed(3));
      }
    }
    document.addEventListener("ziper:scroll", fill);
    fill();
  }

  Z.section("12", function (sec) {
    initSteps(sec);
    var btn = Z.$(".src-toggle", sec);
    if (!btn) return;
    var pane = btn.closest(".srcpane");
    var copy = window.ZiperCopy;
    btn.addEventListener("click", function () {
      var open = btn.getAttribute("aria-expanded") !== "true";
      btn.setAttribute("aria-expanded", String(open));
      pane.classList.toggle("is-closed", !open);
      var key = btn.getAttribute(open ? "data-close-label" : "data-open-label");
      if (copy && key) btn.textContent = copy.resolve(key) || btn.textContent;
    });
  });

  Z.section("13", initSteps);

  Z.section("14", function (sec) {
    var wrap = Z.$(".s14", sec), row = Z.$("[data-r3]", sec), link = Z.$(".s14__link", sec);
    if (!wrap || !row || !link) return;
    function place() {
      var w = wrap.getBoundingClientRect(), r = row.getBoundingClientRect();
      link.style.setProperty("--link-y", (r.top - w.top + r.height / 2 - 1).toFixed(1) + "px");
    }
    place();
    window.addEventListener("resize", place);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(place);
  });
})();
