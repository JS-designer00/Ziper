/*
  10 · #system · 선택 · 디자인 시스템 탭 (기본 비활성)
  실제 버튼. 클릭과 키보드(←, →, Home, End)를 지원한다. 탭을 바꿔도 영역 높이는 고정.
*/
Ziper.section("10", function (el) {
  "use strict";
  var demo = window.ZIPER_DEMO || {};
  var conf = (demo.ui && demo.ui.s10) || {};
  Ziper.$$("[role=tablist]", el).forEach(function (list) {
    var tabs = Ziper.$$("[role=tab]", list);
    function select(tab, focus) {
      tabs.forEach(function (t) {
        var on = t === tab;
        t.setAttribute("aria-selected", on ? "true" : "false");
        t.tabIndex = on ? 0 : -1;
        var panel = document.getElementById(t.getAttribute("aria-controls"));
        if (panel) panel.hidden = !on;
      });
      if (focus) tab.focus();
    }
    tabs.forEach(function (tab, i) {
      tab.addEventListener("click", function () { select(tab, false); });
      tab.addEventListener("keydown", function (e) {
        var n = null;
        if (e.key === "ArrowRight") n = tabs[(i + 1) % tabs.length];
        else if (e.key === "ArrowLeft") n = tabs[(i - 1 + tabs.length) % tabs.length];
        else if (e.key === "Home") n = tabs[0];
        else if (e.key === "End") n = tabs[tabs.length - 1];
        if (n) { e.preventDefault(); select(n, true); }
      });
    });
    select(tabs[conf.defaultTab || 0] || tabs[0], false);
  });
});
