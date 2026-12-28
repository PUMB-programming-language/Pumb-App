/* Pumb+ plugin: История версий */
Pumb.plugin({
  id: "history",
  name: "История версий",
  description: "Сохраняет снимок кода при каждом запуске (до 20 версий на файл) и позволяет вернуться к любой.",
  activate: function (api) {
    function key() { return "h:" + api.fileName(); }
    function snap() {
      var c = api.getCode(), list = api.storage.get(key(), []);
      if (!c.trim() || (list.length && list[0].c === c)) return false;
      list.unshift({ t: Date.now(), c: c });
      api.storage.set(key(), list.slice(0, 20));
      return true;
    }
    function two(n) { return ("0" + n).slice(-2); }
    api.on("run", snap);
    api.addPanel("История версий", function (box) {
      var list = api.storage.get(key(), []);
      box.appendChild(api.el("div", "", list.length ? "Файл " + api.fileName() + ", версий: " + list.length : "Пока нет версий. Они появятся после запуска кода."));
      list.forEach(function (s) {
        var d = new Date(s.t), row = api.el("div", "hrow");
        row.appendChild(api.el("span", "", two(d.getDate()) + "." + two(d.getMonth() + 1) + " " + two(d.getHours()) + ":" + two(d.getMinutes()) + " · " + s.c.split("\n").length + " стр."));
        row.appendChild(api.el("button", "", "Вернуть", function () {
          api.setCode(s.c); api.closePanel(); api.toast("Версия восстановлена");
        }));
        box.appendChild(row);
      });
    });
    api.addCommand("История: сохранить версию сейчас", function () {
      api.toast(snap() ? "Версия сохранена" : "Изменений нет");
    });
  }
});
