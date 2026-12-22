/*
  11 · #demo · 메일 줄과 요청 행의 짝 표시
  - 메일의 R-2·R-3 줄이나 요청 목록 행에 마우스를 올리면 같은 항목을 함께 표시한다.
  - 공개 순서(업무 현황 → 메일 → 요청 행)는 core.js 단계 공개가 담당한다.
*/
(function () {
  "use strict";
  var Z = window.Ziper;
  if (!Z) return;
  Z.section("11", function (sec) {
    var items = Z.$$(".mline[data-pair], .prow[data-pair]", sec);
    function mark(key) {
      items.forEach(function (el) { el.classList.toggle("is-paired", !!key && el.getAttribute("data-pair") === key); });
    }
    items.forEach(function (el) {
      el.addEventListener("mouseenter", function () { mark(el.getAttribute("data-pair")); });
      el.addEventListener("mouseleave", function () { mark(null); });
    });
  });
})();
