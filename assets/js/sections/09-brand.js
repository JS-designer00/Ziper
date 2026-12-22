/*
  09 · #brand · 손끝(심볼 A1′)이 메일 한 줄의 ‘VIP 회원’을 가리킨다 (Figma 112:529)
  - 강조 글자의 가운데에 심볼을 맞춘다. 글자 크기가 바뀌면 다시 맞춘다.
  - 화면에 들어오면 손끝이 내려와 짚고, 강조 상자가 칠해진다(CSS). 움직임 줄이기면 마지막 모습만.
*/
(function () {
  "use strict";
  var Z = window.Ziper;
  if (!Z) return;
  Z.section("09", function (sec) {
    var ex = Z.$(".s09", sec), hl = Z.$(".s09__mail .hl", sec);
    if (!ex || !hl) return;
    function place() {
      var a = ex.getBoundingClientRect(), b = hl.getBoundingClientRect();
      ex.style.setProperty("--tip-x", (b.left - a.left + b.width / 2).toFixed(1) + "px");
    }
    place();
    window.addEventListener("resize", place);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(place);
  });
})();
