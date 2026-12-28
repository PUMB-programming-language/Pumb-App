/* Pumb+ plugin: Быстрые заготовки */
Pumb.plugin({
  id: "snippets",
  name: "Быстрые заготовки",
  description: "Добавляет в нижнюю панель кнопки: меню, форма, карточка, счётчик, случайное число и таймер.",
  activate: function (api) {
    api.addSnippet("меню", 'row\n  button "Главная"\n    go "home"\n  end\n  button "О нас"\n    go "about"\n  end\nend');
    api.addSnippet("форма", 'input name "Имя"\ninput email "Почта"\nbutton "Отправить"\n  say "Спасибо, {name}!"\nend');
    api.addSnippet("карточка", 'h "Заголовок карточки"\ntext "Описание карточки"\nstyle "padding:12px;border-radius:12px;background:#6c3df422"\nbutton "Подробнее"\n  say "Открыто"\nend');
    api.addSnippet("счётчик", 'set n = 0\nbutton "+1"\n  add 1 to n\nend\ntext "Счёт: {n}"');
    api.addSnippet("случайное", 'set r = 0\nbutton "Случайное число"\n  set r = random(100)\nend\ntext "Выпало: {r}"');
    api.addSnippet("таймер", 'set sec = 0\nevery 1\n  add 1 to sec\nend\ntext "Секунд: {sec}"');
  }
});
