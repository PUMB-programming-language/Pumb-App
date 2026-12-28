/* Pumb+ plugin: Палитра цветов */
Pumb.plugin({
  id: "colors",
  name: "Палитра цветов",
  description: "Выбирай цвет и вставляй его в код: просто код цвета или готовую строку style.",
  activate: function (api) {
    api.addPanel("Палитра цветов", function (box) {
      var cols = ["#6c3df4", "#e5252a", "#ff9800", "#ffd600", "#2e9e5b", "#1e88e5", "#00bcd4", "#d629b8", "#ffffff", "#9e9e9e", "#424242", "#000000"];
      var cur = "#6c3df4";
      var inp = document.createElement("input");
      inp.type = "color"; inp.value = cur;
      inp.style.cssText = "width:100%;height:44px;border:0;background:none";
      var out = api.el("div", "", "Выбрано: " + cur);
      inp.oninput = function () { cur = inp.value; out.textContent = "Выбрано: " + cur; };
      var grid = api.el("div", "");
      grid.style.cssText = "display:grid;grid-template-columns:repeat(6,1fr);gap:6px;margin:8px 0";
      cols.forEach(function (c) {
        var b = api.el("button", "", "", function () { cur = c; inp.value = c; out.textContent = "Выбрано: " + c; });
        b.style.cssText = "height:34px;background:" + c;
        grid.appendChild(b);
      });
      box.appendChild(inp); box.appendChild(grid); box.appendChild(out);
      box.appendChild(api.el("button", "iss", "Вставить цвет", function () { api.insert(cur); api.closePanel(); }));
      box.appendChild(api.el("button", "iss", "Вставить style с цветом", function () { api.insert('style "color:' + cur + '"'); api.closePanel(); }));
    });
  }
});
