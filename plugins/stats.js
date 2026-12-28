/* Pumb+ plugin: Статистика кода */
Pumb.plugin({
  id: "stats",
  name: "Статистика кода",
  description: "Строки, символы, страницы, функции, кнопки и самые частые команды в текущем файле.",
  activate: function (api) {
    api.addPanel("Статистика кода", function (box) {
      var c = api.getCode(), lines = c.split("\n"), cmd = {}, code = 0, com = 0, blank = 0;
      lines.forEach(function (l) {
        var t = l.trim();
        if (!t) { blank++; return; }
        if (t[0] === "#") { com++; return; }
        code++;
        var w = t.split(/\s+/)[0];
        cmd[w] = (cmd[w] || 0) + 1;
      });
      function row(a, b) {
        var r = api.el("div", "hrow");
        r.appendChild(api.el("span", "", a));
        r.appendChild(api.el("b", "", String(b)));
        box.appendChild(r);
      }
      row("Файл", api.fileName());
      row("Строк всего", lines.length);
      row("Строк кода", code);
      row("Комментариев", com);
      row("Пустых строк", blank);
      row("Символов", c.length);
      row("Страниц", cmd.page || 0);
      row("Функций", cmd.fn || 0);
      row("Кнопок", cmd.button || 0);
      row("Полей ввода", cmd.input || 0);
      row("Циклов", (cmd.each || 0) + (cmd.repeat || 0) + (cmd["while"] || 0));
      var top = Object.keys(cmd).filter(function (k) { return k !== "end" && k !== "else" && k !== "elif"; })
        .sort(function (a, b) { return cmd[b] - cmd[a]; }).slice(0, 5)
        .map(function (k) { return k + " (" + cmd[k] + ")"; }).join(", ");
      if (top) row("Частые команды", top);
    });
  }
});
