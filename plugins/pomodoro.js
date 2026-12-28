/* Pumb+ plugin: Помодоро-таймер */
Pumb.plugin({
  id: "pomodoro",
  name: "Помодоро-таймер",
  description: "25 минут работы и 5 минут отдыха. Таймер идёт, даже когда окно закрыто.",
  activate: function (api) {
    var left = 25 * 60, tid = 0, work = true, disp = null, label = null, btn = null;
    function fmt(s) { return ("0" + Math.floor(s / 60)).slice(-2) + ":" + ("0" + (s % 60)).slice(-2); }
    function paint() {
      if (disp) disp.textContent = fmt(left);
      if (label) label.textContent = work ? "Работа 25 минут" : "Перерыв 5 минут";
      if (btn) btn.textContent = tid ? "Пауза" : "Старт";
    }
    function tick() {
      left--;
      if (left <= 0) {
        clearInterval(tid); tid = 0; work = !work; left = (work ? 25 : 5) * 60;
        api.toast(work ? "Пора работать" : "Перерыв 5 минут");
      }
      paint();
    }
    api.onDisable(function () { clearInterval(tid); tid = 0; });
    api.addPanel("Помодоро-таймер", function (box) {
      disp = api.el("div", "", "");
      disp.style.cssText = "font-size:44px;text-align:center;margin:10px 0;font-variant-numeric:tabular-nums";
      label = api.el("div", "", "");
      btn = api.el("button", "iss", "", function () {
        if (tid) { clearInterval(tid); tid = 0; } else { tid = setInterval(tick, 1000); }
        paint();
      });
      box.appendChild(disp); box.appendChild(label); box.appendChild(btn);
      box.appendChild(api.el("button", "iss", "Сбросить", function () {
        clearInterval(tid); tid = 0; work = true; left = 25 * 60; paint();
      }));
      paint();
    });
  }
});
