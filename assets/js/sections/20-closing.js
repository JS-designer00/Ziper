/*
  20 · #closing · 마지막 연출 (스크롤 위치로만 장면이 바뀐다)
  1) 02의 처음 질문  2) 19 제안 초안의 ‘매월 한 번’ · ‘범위와 비용을 먼저 협의’ 강조  3) 문장이 사라지고 심볼과 제품명
  - 움직임 줄이기 또는 자바스크립트가 없으면 세 장면을 차례로 쌓아 모두 보인다.
  - 38시간을 절감 시간으로 바꾸거나 계약 완료로 표시하지 않는다.
*/
(function () {
  "use strict";
  var Z = window.Ziper;
  if (!Z) return;
  Z.section("20", function (sec) {
    var root = document.documentElement;
    function update() {
      if (!root.classList.contains("motion")) { sec.classList.remove("is-p2", "is-p3"); return; }
      var r = sec.getBoundingClientRect(), vh = window.innerHeight;
      var p = Math.max(0, Math.min(1, -r.top / Math.max(1, r.height - vh)));
      sec.classList.toggle("is-p2", p >= 0.28 && p < 0.62);
      sec.classList.toggle("is-p3", p >= 0.62);
    }
    document.addEventListener("ziper:scroll", update);
    update();
  });
})();
