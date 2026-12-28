/* Pumb+ plugin: Эмодзи */
Pumb.plugin({
  id: "emoji",
  name: "Эмодзи",
  description: "Панель эмодзи: нажал на значок, и он вставился в код на место курсора.",
  activate: function (api) {
    var list = ["😀", "😎", "🔥", "⭐", "❤️", "👍", "🎉", "🚀", "💡", "✅", "❌", "⚡", "🎮", "🎵", "📌", "🌈", "🍀", "☀️", "🌙", "🐱", "🐶", "🦊", "🍕", "☕", "📷", "💻", "📱", "🔒", "🔔", "🎁", "🏆", "💎", "🌍", "🧩", "🎨", "📝", "🔍", "➕", "➖", "👋"];
    api.addPanel("Эмодзи", function (box) {
      var grid = api.el("div", "");
      grid.style.cssText = "display:grid;grid-template-columns:repeat(8,1fr);gap:4px";
      list.forEach(function (e) {
        var b = api.el("button", "", e, function () { api.insert(e); api.closePanel(); });
        b.style.cssText = "font-size:20px;padding:6px 0";
        grid.appendChild(b);
      });
      box.appendChild(grid);
    });
  }
});
