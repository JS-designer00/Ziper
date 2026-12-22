/*
  01 · #hero · 브랜드 모션 (한 대의 카메라로 이어지는 약 9초)
  0.0  발주사 메시지 한 통(앞 1). 0.6초부터 아래 자리로 옮긴다
  1.1  나머지 메시지가 아래부터 쌓인다(앞 2). 카메라는 1.0초부터 물러나기 시작해 쌓임과 겹친다
  2.5  말풍선이 같은 이름의 이빨로 줄어들고, 나머지 이빨이 V자로 나타난다
  3.2  손잡이(심볼 A1′)가 화면 아래 밖에서 불투명한 채로 올라온다. 지나간 자리부터 이빨이 맞물린다
       올라오는 동안 카메라가 더 물러난다(배율 2 → 0.76)
  6.4  손잡이 중심이 화면 960, 540에 닿으며 부드럽게 멈춘다. 주변 이빨은 5.9~6.8초에 사라진다
  6.7  워드마크가 나타난다(0.5초). 7.2초부터 심볼과 워드마크가 함께 남는다(1.6초 이상, 이후 계속 = 약 9초)
  - 좌표와 이빨 식은 01-hero-frames.js(SVG 인수인계 v1 hero_states.json). 심볼 · 워드마크 · 결합 위치 · 색은 brand.js(hero)가 우선한다.
  - 스크롤을 막지 않는다. 재생 중에도 바로 내려갈 수 있다. 자동 스크롤 없음.
  - 움직임 줄이기 · 창 크기 변경 · 주소 이동 · 히어로를 지나 내려가면 바로 마지막 장면(CSS 기본 상태)으로 둔다.
  - 느린 기기에서 마지막 장면이 먼저 보이지 않도록 CSS가 장면을 숨겨 두고, 첫 장면을 그린 뒤 .is-ready로 보인다.
    스크립트가 늦게(3.5초 이후) 도착하면 재생하지 않고 마지막 장면만 보인다.
*/
(function () {
  "use strict";
  var Z = window.Ziper;
  if (!Z) { var h0 = document.getElementById("hero"); if (h0) h0.classList.add("is-ready"); return; }

  Z.section("01", function (sec) {
    var F = window.ZIPER_HERO_FRAMES;
    var scene = Z.$(".hero__scene", sec);
    var box = Z.$(".hero__teeth", sec);
    var handle = Z.$(".hero__handle", sec), word = Z.$(".hero__word", sec);
    function ready() { sec.classList.add("is-ready"); }
    if (!F || !F.zipper || !scene || !box || !handle || !word) { ready(); return; }
    var U = function (v) { return "calc(" + v + " * var(--u))"; };
    // 브랜드 설정(brand.js)이 있으면 지퍼 결합 위치와 색을 그 값으로 쓴다. 없으면 SVG 인수인계 v1 값
    var BR = (window.ZIPER_BRAND || {}).hero || {}, BZ = BR.zipper || {}, BC = BR.colors || {};
    var zp = {};
    for (var key in F.zipper) zp[key] = F.zipper[key];
    if (typeof BZ.joinLeft === "number") zp.jl = BZ.joinLeft;
    if (typeof BZ.joinRight === "number") zp.jr = BZ.joinRight;
    // 오른쪽 이빨 투명도 [열린 쪽, 결합 근처, 결합 아래]. 최종 1 · 0.95 · 0.9 (인수인계 v1 시기 1 · 0.7 · 0.4)
    var OPR = (BZ.toothRightOpacity && BZ.toothRightOpacity.length === 3) ? BZ.toothRightOpacity : [1, 0.95, 0.9];
    var COL = { bubbleL: BC.messageLeft || F.colors.bubbleL, L: BC.toothLeft || F.colors.L, bubbleR: BC.messageRight || F.colors.bubbleR, R: BC.toothRight || F.colors.R };

    // ---------- 시간표(초) ----------
    var T = {
      move1: [0.6, 0.7],       // 첫 메시지: 앞 1 → 앞 2 자리
      stack: [1.1, 0.12, 0.4], // 나머지 메시지: 시작, 간격, 길이
      zoom: [1.0, 6.4],        // 카메라: 배율 2 → 0.76
      text: [2.5, 0.3],        // 말풍선 글자 사라짐
      shrink: [2.5, 0.05, 0.9],// 말풍선 → 이빨: 시작, 간격, 길이
      teeth: [2.6, 0.8],       // 나머지 이빨 나타남
      rise: [3.2, 6.4],        // 손잡이 상승(끝에서 감속)
      fade: [5.9, 0.9],        // 주변 이빨 사라짐
      word: [6.7, 0.5],        // 워드마크
      end: 7.2                 // 이후 CSS 마지막 장면(심볼 + 워드마크)
    };

    // ---------- 요소 ----------
    var teeth = [], bubbleK = {};
    F.bubbles.forEach(function (b) { bubbleK[parseInt(b.n.slice(1), 10)] = true; });
    for (var k = zp.k[0]; k <= zp.k[1]; k++) {
      if (bubbleK[k]) continue; // 말풍선이 대신 이빨이 된다
      var el = document.createElement("span");
      el.className = "tooth tooth--" + (k % 2 === 0 ? "L" : "R");
      el.style.cssText = "left:0;top:0;width:" + U(zp.size[0]) + ";height:" + U(zp.size[1]) + ";border-radius:" + U(zp.size[2]) + ";transform-origin:0 0;opacity:0";
      box.appendChild(el);
      teeth.push({ k: k, el: el });
    }
    function placeBubble(el, f) {
      el.style.cssText = "left:" + U(f[0]) + ";top:" + U(f[1]) + ";width:" + U(f[2]) + ";height:" + U(f[3]) + ";border-radius:" + U(f[4]) + ";font-size:" + U(f[5]) + ";line-height:" + U(f[6]);
    }
    var bubbles = F.bubbles.map(function (b) {
      var el = Z.$('.hb[data-n="' + b.n + '"]', sec);
      if (el) placeBubble(el, b.f2);
      return { d: b, el: el, span: el ? el.firstElementChild : null, k: parseInt(b.n.slice(1), 10), side: b.side };
    });

    // ---------- 카메라 ----------
    var S0 = 2, S1 = F.handle.endScale, CY0 = 540, CY1 = F.handle.endY;
    var HY0 = 1000, HY1 = F.handle.endY; // 손잡이 세계 y: 화면 아래 밖 → 마지막 장면
    function clamp(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
    function inOut(u) { return u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2; }
    function out(u) { return 1 - Math.pow(1 - u, 3); }
    function rise(u) { return 1 - Math.pow(1 - u, 2.4); } // 손잡이: 빠르게 들어와 길게 감속
    function lerp(a, b, p) { return a + (b - a) * p; }
    function span(t, a, b) { return clamp((t - a) / (b - a)); }
    function camera(t) {
      var c = inOut(span(t, T.zoom[0], T.zoom[1]));
      var r = rise(span(t, T.rise[0], T.rise[1]));
      return { s: lerp(S0, S1, c), cy: lerp(CY0, CY1, c), h: lerp(HY0, HY1, r) };
    }
    function toothWorld(k, h) {
      var y = zp.y0 + zp.pitch * k, x, o = 1;
      if (k % 2 === 0) {
        x = zp.Lc - zp.slope * Math.max(0, (h - zp.jl) - y);
      } else {
        var jr = h - zp.jr;
        x = zp.Rc + zp.slope * Math.max(0, jr - y);
        o = y >= jr ? OPR[2] : (y >= jr - zp.dim ? OPR[1] : OPR[0]);
      }
      return { x: x, y: y, w: zp.size[0], h: zp.size[1], r: zp.size[2], o: o };
    }
    // 말풍선은 처음 카메라(배율 2, 중심 540)에서 앞 1 · 앞 2 위치에 보이도록 세계 좌표로 둔다
    function toWorld(f) { return { x: (f[0] - 960) / S0 + 960, y: (f[1] - 540) / S0 + CY0, w: f[2] / S0, h: f[3] / S0, r: f[4] / S0, fs: f[5] / S0, lh: f[6] / S0 }; }
    var KEYS = ["x", "y", "w", "h", "r", "fs", "lh"];
    bubbles.forEach(function (b) { b.w1 = b.d.f1 ? toWorld(b.d.f1) : null; b.w2 = toWorld(b.d.f2); });
    function rgb(hex) { return [1, 3, 5].map(function (i) { return parseInt(hex.substr(i, 2), 16); }); }
    // 말풍선 색 → 같은 쪽 이빨 색으로 (왼쪽 · 오른쪽 모두. 컬러 C처럼 메시지와 이빨 색이 다를 때도 이어지게)
    function mixer(a, b) {
      var c0 = rgb(a), c1 = rgb(b);
      return function (p) { return "rgb(" + c0.map(function (v, i) { return Math.round(v + (c1[i] - v) * p); }).join(",") + ")"; };
    }
    var mixL = mixer(COL.bubbleL, COL.L), mixR = mixer(COL.bubbleR, COL.R);

    // ---------- 한 장면 ----------
    var kpx = 1;
    function draw(t) {
      var cam = camera(t), s = cam.s;
      function sx(x) { return ((x - 960) * s + 960) * kpx; }
      function sy(y) { return ((y - cam.cy) * s + 540) * kpx; }
      var fade = 1 - span(t, T.fade[0], T.fade[0] + T.fade[1]);
      var appear = span(t, T.teeth[0], T.teeth[0] + T.teeth[1]);
      var i, w;
      for (i = 0; i < teeth.length; i++) {
        var tt = teeth[i];
        w = toothWorld(tt.k, cam.h);
        tt.el.style.transform = "translate(" + sx(w.x).toFixed(2) + "px," + sy(w.y).toFixed(2) + "px) scale(" + s.toFixed(4) + ")";
        tt.el.style.opacity = (w.o * appear * fade).toFixed(3);
      }
      var textO = (1 - span(t, T.text[0], T.text[0] + T.text[1])).toFixed(3);
      bubbles.forEach(function (b, n) {
        if (!b.el) return;
        var r = {}, o;
        if (b.w1) {
          var p = inOut(span(t, T.move1[0], T.move1[0] + T.move1[1]));
          KEYS.forEach(function (key) { r[key] = lerp(b.w1[key], b.w2[key], p); });
          o = 1;
        } else {
          var a0 = T.stack[0] + T.stack[1] * (n - 1);
          var ea = out(span(t, a0, a0 + T.stack[2]));
          KEYS.forEach(function (key) { r[key] = b.w2[key]; });
          r.y += (1 - ea) * 8;
          o = ea;
        }
        var m0 = T.shrink[0] + T.shrink[1] * n;
        var m = inOut(span(t, m0, m0 + T.shrink[2]));
        if (m > 0) {
          w = toothWorld(b.k, cam.h);
          KEYS.slice(0, 5).forEach(function (key) { r[key] = lerp(r[key], w[key], m); });
          o = lerp(o, w.o, m) * fade;
        }
        var st = b.el.style;
        st.left = sx(r.x).toFixed(2) + "px";
        st.top = sy(r.y).toFixed(2) + "px";
        st.width = (r.w * s * kpx).toFixed(2) + "px";
        st.height = (r.h * s * kpx).toFixed(2) + "px";
        st.borderRadius = (r.r * s * kpx).toFixed(2) + "px";
        st.fontSize = (r.fs * s * kpx).toFixed(2) + "px";
        st.lineHeight = (r.lh * s * kpx).toFixed(2) + "px";
        st.opacity = o.toFixed(3);
        st.backgroundColor = b.side === "L" ? mixL(m) : mixR(m);
        if (b.span) b.span.style.opacity = textO;
      });
      // 손잡이: 불투명한 채로 화면 아래 밖에서 올라와 중심 960, 540에서 멈춘다(CSS 자리 = 마지막 장면)
      handle.style.transform = "translate(0," + (sy(cam.h) - 540 * kpx).toFixed(2) + "px) scale(" + (s / S1).toFixed(4) + ")";
      var wp = out(span(t, T.word[0], T.word[0] + T.word[1]));
      word.style.opacity = wp.toFixed(3);
      word.style.transform = "translate(0," + (16 * (1 - wp) * kpx).toFixed(2) + "px)";
    }

    // ---------- 재생 ----------
    var raf = 0, start = 0, playing = false;
    function clear() {
      teeth.forEach(function (tt) { tt.el.style.transform = ""; tt.el.style.opacity = "0"; });
      bubbles.forEach(function (b) { if (b.el) placeBubble(b.el, b.d.f2); if (b.span) b.span.style.opacity = ""; });
      handle.style.transform = ""; word.style.transform = ""; word.style.opacity = "";
    }
    function stop() {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
      if (playing) { playing = false; clear(); sec.classList.remove("is-playing"); }
      ready();
    }
    function frame(now) {
      var t = (now - start) / 1000;
      if (t >= T.end) { stop(); return; }
      draw(t);
      raf = requestAnimationFrame(frame);
    }
    function shouldPlay() {
      if (Z.reduced() || !window.requestAnimationFrame) return false;
      if (location.hash && location.hash !== "#hero") return false;
      if (window.performance && performance.now() > 3500) return false; // 늦게 열리면 마지막 장면만
      var r = sec.getBoundingClientRect();
      return r.top > -window.innerHeight * 0.25 && r.top < window.innerHeight * 0.5;
    }
    function play(force) {
      if (raf) cancelAnimationFrame(raf);
      kpx = scene.getBoundingClientRect().width / 1920;
      playing = true;
      sec.classList.add("is-playing");
      draw(0);
      ready(); // 첫 장면을 그린 뒤에 보이게 한다
      start = performance.now();
      raf = requestAnimationFrame(frame);
    }

    if (shouldPlay()) {
      try { play(); } catch (e) { stop(); Z.log("hero", e); }
    } else {
      ready();
    }
    window.addEventListener("resize", stop);
    window.addEventListener("hashchange", stop);
    window.addEventListener("scroll", function () { if (playing && sec.getBoundingClientRect().bottom < 0) stop(); }, { passive: true });
    if (Z.reduceMQ.addEventListener) Z.reduceMQ.addEventListener("change", stop);
    Z.hero = {
      replay: function () { stop(); if (Z.reduced()) return; try { play(); } catch (e) { stop(); } },
      stop: stop,
      draw: function (t) { kpx = scene.getBoundingClientRect().width / 1920; playing = true; draw(t); ready(); }, // 확인용 정지 화면
      timeline: T
    };
  });
})();
