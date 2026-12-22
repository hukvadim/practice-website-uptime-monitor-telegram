# AGENTS.md — Якщо сайт клієнта впав — одразу знати в Telegram

Завдання DevGuide: https://devguide.com.ua/practice/website-uptime-monitor-telegram · starter v1.0.0 · категорія: automation

1. Спільні правила DevGuide (робота, перевірка, паспорт рішення, прев'ю, здача) — прочитай на початку,
   перед перевіркою і перед здачею:
   https://raw.githubusercontent.com/hukvadim/devguide-practice-standard/main/v1/AGENTS.md
   Якщо адреса недоступна: веди PROGRESS.md, наприкінці створи devguide/solution.json і
   devguide/media/preview.webp (справжній скриншот), не записуй секретів і приватних даних.
2. Вимоги цього завдання — README.md.
3. Перевірки для `checks` у devguide/solution.json (id → що перевірити):

- five-schedule: Усі п’ять сайтів перевіряються за розкладом.
- down: Один збій дає одне повідомлення з причиною.
- recovered: Відновлення дає одне повідомлення з тривалістю простою.
- persistent: Однаковий статус не породжує повторів, навіть після перезапуску.
- http-timeout: HTTP 200 та 301 вважаються доступними; таймаут обробляється окремо.
- safe-log: Тестові повідомлення локальні, секрети не зберігаються у коді.

Паспорт: `task.slug` = `website-uptime-monitor-telegram`, `task.version` = `1.0.0`.
