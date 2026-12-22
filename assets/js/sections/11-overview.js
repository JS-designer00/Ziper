/*
  11 도입 · #overview · 대표 제품 화면 (Figma 136:661)
  스크롤 위치(p 0~1)로만 진행한다. 멈추거나 기다리지 않고, 위로 올리면 되돌아간다.
    0.00–0.12  전체 제품 화면
    0.12–0.30  CR-042 선택 강조: 나머지를 흐리게, 선택 테두리 둘레를 넓힌다
    0.40–0.50  상세(메일과 분석)를 다시 밝힌다
    0.50–0.85  메일과 분석 영역으로 확대
    0.85–1.00  확대 상태로 머문 뒤 아래 11 시연이 이어진다
  - 확대는 transform(scale)만 쓴다. will-change를 주지 않아 멈추면 확대한 크기로 글자를 다시 그린다.
  - html.motion이 없으면(움직임 줄이기 · JS 없음) 아무것도 하지 않고 정지 화면으로 둔다.
  - #demo는 아래 11 실제 시연 시작이다. 왼쪽 시연 진행 표시는 11부터 나타나므로 이 장면과 겹치지 않는다.
*/
(function () {
  "use strict";
  var Z = window.Ziper;
  if (!Z) return;

  Z.section("11", function () {
    var ov = document.getElementById("overview");
    if (!ov) return;
    var root = document.documentElement;
    var stage = Z.$(".ov__stage", ov), screen = Z.$(".ovs", ov), cap = Z.$(".ov__cap", ov), focus = Z.$('[data-ov="focus"]', ov);
    if (!stage || !screen || !focus) return;

    function clamp(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
    function span(p, a, b) { return clamp((p - a) / (b - a)); }
    function inOut(u) { return u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2; }
    function lerp(a, b, t) { return a + (b - a) * t; }

    var geo = null, ticking = false, active = false;

    function reset() {
      if (!active) return;
      active = false;
      screen.style.transform = "";
      ["--dim", "--dimd", "--ring"].forEach(function (k) { screen.style.removeProperty(k); });
      if (cap) { cap.style.opacity = ""; cap.style.transform = ""; }
    }
    function measure() {
      screen.style.transform = "";
      var st = stage.getBoundingClientRect(), sr = screen.getBoundingClientRect(), fr = focus.getBoundingClientRect();
      geo = {
        x0: sr.left - st.left, y0: sr.top - st.top, w: sr.width, h: sr.height,
        fx: fr.left - sr.left + fr.width / 2, fy: fr.top - sr.top + fr.height / 2, fw: fr.width, fh: fr.height,
        capH: cap ? cap.getBoundingClientRect().height + 24 * sr.width / 1400 : 0
      };
    }
    function update() {
      ticking = false;
      if (!root.classList.contains("motion")) { reset(); geo = null; return; }
      var r = ov.getBoundingClientRect(), vh = window.innerHeight, vw = window.innerWidth;
      var dist = r.height - vh;
      if (dist <= 0) { reset(); return; }
      if (!geo) measure();
      active = true;
      var p = clamp(-r.top / dist);
      var dim = inOut(span(p, 0.12, 0.30));
      var dimd = dim * (1 - inOut(span(p, 0.40, 0.50)));
      var z = inOut(span(p, 0.50, 0.85));
      // 화면 높이가 낮으면(16:9보다 넓은 화면) 장면이 들어오도록 줄인다
      var fit = Math.min(1, (vh * 0.92) / (geo.h + geo.capH));
      var topbar = 64 * vw / 1920;
      var zoom = Math.min(2.2, (vw * 0.84) / geo.fw, ((vh - topbar) * 0.84) / geo.fh);
      var s = lerp(fit, Math.max(fit, zoom), z);
      var fx = lerp(geo.w / 2, geo.fx, z), fy = lerp(geo.h / 2, geo.fy, z);
      var vx = lerp(geo.x0 + geo.w / 2, vw / 2, z), vy = lerp(geo.y0 + geo.h / 2, topbar + (vh - topbar) / 2, z);
      var tx = vx - geo.x0 - s * fx, ty = vy - geo.y0 - s * fy;
      screen.style.transform = "translate(" + tx.toFixed(2) + "px," + ty.toFixed(2) + "px) scale(" + s.toFixed(4) + ")";
      screen.style.setProperty("--dim", dim.toFixed(3));
      screen.style.setProperty("--dimd", dimd.toFixed(3));
      screen.style.setProperty("--ring", dim.toFixed(3));
      if (cap) {
        cap.style.opacity = (1 - span(p, 0.45, 0.55)).toFixed(3);
        // 화면을 줄였으면(fit < 1) 분류명도 줄어든 화면 위끝을 따라 내려온다
        cap.style.transform = fit < 1 ? "translateY(" + ((1 - fit) * geo.h / 2).toFixed(2) + "px)" : "";
      }
    }
    function request() { if (!ticking) { ticking = true; requestAnimationFrame(update); } }
    function remeasure() { geo = null; if (active) screen.style.transform = ""; request(); }

    request();
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", remeasure);
    window.addEventListener("load", remeasure);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(remeasure);
    if (Z.reduceMQ.addEventListener) Z.reduceMQ.addEventListener("change", remeasure);
  });
})();
