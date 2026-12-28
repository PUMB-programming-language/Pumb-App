/* Pumb+ plugin: Шаблоны сайтов */
Pumb.plugin({
  id: "templates",
  name: "Шаблоны сайтов",
  description: "Готовые сайты на Pumb+: визитка, калькулятор, викторина и заметки. Открываются в новом файле.",
  activate: function (api) {
    var T = [
      { n: "Визитка", d: "страница о себе", f: "vizitka.pump", c: [
        '# Pump Plus — визитка', 'title "Моя визитка"', 'set name = "Твоё имя"',
        'h "{name}"', 'text "Разработчик на Pumb+"', 'style "opacity:.7"',
        'h "Обо мне"', 'text "Пишу сайты на своём языке программирования."',
        'h "Контакты"', 'link "GitHub", "https://github.com/"', 'link "Telegram", "https://t.me/"',
        'button "Нажми меня"', '  say "Спасибо, что заглянул!"', 'end'].join("\n") },
      { n: "Калькулятор", d: "два числа и четыре действия", f: "calc.pump", c: [
        '# Pump Plus — калькулятор', 'title "Калькулятор"', 'set a = ""', 'set b = ""', 'set res = 0',
        'h "Калькулятор"', 'row', '  input a "Число A"', '  input b "Число B"', 'end',
        'row', '  button "+"', '    set res = num(a) + num(b)', '  end',
        '  button "-"', '    set res = num(a) - num(b)', '  end',
        '  button "x"', '    set res = num(a) * num(b)', '  end',
        '  button "/"', '    if num(b) == 0', '      set res = "На ноль делить нельзя"', '    else',
        '      set res = num(a) / num(b)', '    end', '  end', 'end',
        'h "Результат: {res}"'].join("\n") },
      { n: "Викторина", d: "вопросы, ответы и счёт", f: "quiz.pump", c: [
        '# Pump Plus — викторина', 'title "Викторина"',
        'set questions = [{q: "Сколько будет 2 + 2?", a: ["3", "4", "5"], ok: 1}, {q: "Столица Франции?", a: ["Рим", "Париж", "Берлин"], ok: 1}, {q: "Сколько дней в неделе?", a: ["5", "7", "9"], ok: 1}]',
        'set i0 = 0', 'set score = 0',
        'fn qtext', '  if i0 >= len(questions)', '    return "Готово! Правильных ответов: " + score + " из " + len(questions)', '  end',
        '  return questions[i0].q', 'end',
        'fn answers', '  if i0 >= len(questions)', '    return []', '  end', '  return questions[i0].a', 'end',
        'h "Викторина"', 'text "{qtext()}"',
        'each ans in answers()', '  button "{ans}"', '    if i - 1 == questions[i0].ok', '      add 1 to score', '    end',
        '    add 1 to i0', '  end', 'end',
        'button "Начать заново"', '  set i0 = 0', '  set score = 0', 'end'].join("\n") },
      { n: "Заметки", d: "с сохранением и временем", f: "notes.pump", c: [
        '# Pump Plus — заметки', 'title "Заметки"', 'set notes = []', 'set draft = ""', 'keep notes',
        'h "Мои заметки"', 'input draft "Новая заметка"',
        'button "Сохранить"', '  if len(draft) > 0', '    push(notes, {t: draft, at: now()})', '    set draft = ""', '  end', 'end',
        'each n in notes', '  row', '    text "{n.at} — {n.t}"', '    button "x"', '      remove(notes, n)', '    end', '  end', 'end'].join("\n") }
    ];
    api.addPanel("Шаблоны сайтов", function (box) {
      box.appendChild(api.el("div", "", "Выбери шаблон, он откроется в новом файле."));
      T.forEach(function (t) {
        box.appendChild(api.el("button", "iss", t.n + " — " + t.d, function () { api.closePanel(); api.createFile(t.f, t.c); }));
      });
    });
  }
});
