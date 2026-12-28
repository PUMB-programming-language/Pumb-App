/* Pumb+ plugin: Линтер (проверка кода) */
Pumb.plugin({
  id: "linter",
  name: "Линтер",
  description: "Проверяет код: незакрытые блоки, лишние end, опечатки в командах и кавычки. Предупреждает при запуске.",
  activate: function (api) {
    var BL = /^(if|each|repeat|while|fn|button|row|page|every)$/;
    function dist(a, b) {
      var m = [], i, j;
      for (i = 0; i <= a.length; i++) m[i] = [i];
      for (j = 1; j <= b.length; j++) m[0][j] = j;
      for (i = 1; i <= a.length; i++)
        for (j = 1; j <= b.length; j++)
          m[i][j] = Math.min(m[i - 1][j] + 1, m[i][j - 1] + 1, m[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      return m[a.length][b.length];
    }
    function near(w, list) {
      var best = null, bd = 3;
      list.forEach(function (k) { var d = dist(w, k); if (d < bd) { bd = d; best = k; } });
      return best;
    }
    function lint(src) {
      var known = api.commandNames().concat(["end", "else", "elif"]), issues = [], stack = [];
      src.split("\n").forEach(function (raw, i) {
        var l = raw.trim(), n = i + 1;
        if (!l || l[0] === "#") return;
        var w = l.split(/\s+/)[0];
        var q = (l.replace(/\\"/g, "").match(/"/g) || []).length;
        if (q % 2) issues.push({ line: n, msg: "Незакрытая кавычка" });
        if (w === "end") {
          if (!stack.length) issues.push({ line: n, msg: "Лишний end без открытого блока" });
          else stack.pop();
          return;
        }
        if (w === "else" || w === "elif") {
          if (!stack.length || stack[stack.length - 1].w !== "if") issues.push({ line: n, msg: w + " вне блока if" });
          return;
        }
        if (BL.test(w)) stack.push({ w: w, line: n });
        if (known.indexOf(w) < 0 && !/^\w+\(/.test(l)) {
          var s = near(w, known);
          issues.push({ line: n, msg: "Неизвестная команда «" + w + "»" + (s ? ". Возможно, «" + s + "»" : "") });
        }
        if (w === "set" && !/^set\s+\w+\s*=/.test(l)) issues.push({ line: n, msg: "Нужно: set имя = значение" });
      });
      stack.forEach(function (b) { issues.push({ line: b.line, msg: "Блок «" + b.w + "» не закрыт, нужен end" }); });
      return issues.sort(function (a, b) { return a.line - b.line; });
    }
    api.on("run", function () {
      var is = lint(api.getCode());
      if (is.length) api.warn("Проблем: " + is.length + ". Первая: строка " + is[0].line + ", " + is[0].msg);
    });
    api.addPanel("Линтер: проверить код", function (box) {
      var is = lint(api.getCode());
      box.appendChild(api.el("div", "", is.length ? "Найдено проблем: " + is.length : "Проблем не найдено. Код выглядит хорошо."));
      is.forEach(function (x) {
        box.appendChild(api.el("button", "iss", "Строка " + x.line + ": " + x.msg, function () { api.closePanel(); api.goLine(x.line); }));
      });
    });
  }
});
