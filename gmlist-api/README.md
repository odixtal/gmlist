# gmlist API

REST API коллекции «Мои игры» на NestJS и TypeORM. Клиент обращается к нему через прокси Vite. Данные хранятся в файле `gmlist.sqlite`.

## Запуск

Нужны Node.js 22.22.3+ из ветки 22 или Node.js 24.15+ из ветки 24 и npm.

```bash
npm ci
npm run start:dev
```

Сервер слушает порт `3000`. Переменная `PORT` позволяет задать другой порт.

| Метод | Путь | Действие |
| --- | --- | --- |
| GET | `/games` | Получить список игр |
| GET | `/games/:id` | Получить игру по ID |
| POST | `/games` | Создать игру |
| PUT | `/games/:id` | Заменить все редактируемые поля игры |
| PATCH | `/games/:id` | Обновить переданные поля |
| DELETE | `/games/:id` | Удалить игру |

```bash
curl http://localhost:3000/games \
  -H 'Content-Type: application/json' \
  -d '{"name":"Portal","rating":4.5,"released":"2007-10-10"}'
```

Для PUT передайте `name`, `rating`, `released` и `background_image`. Чтобы очистить дату выхода или обложку, передайте `null`. PUT и PATCH сохраняют существующий ID игры.

## Проверка лабораторной №9 через curl

### 1. Терминал 1 — запустить API

```bash
cd ~/front/gmlist/gmlist-api
npm ci
npm run build
PORT=3000 NODE_ENV=development npm run start:prod
```

Оставьте сервер запущенным. Если зависимости уже установлены, команду `npm ci` можно пропустить.

### 2. Терминал 2 — проверить GET и POST

```bash
curl -i http://localhost:3000/games
curl -i -X POST http://localhost:3000/games -H 'Content-Type: application/json' \
  -d '{"name":"Portal","rating":4.5,"released":"2007-10-10","background_image":"portal.jpg"}'
```

Первый запрос возвращает список со статусом `200`. Второй возвращает `201 Created` и JSON новой игры. Найдите в нём число `id` и введите его по приглашению:

```bash
read -r -p 'Введите ID из ответа POST: ' id
curl -i "http://localhost:3000/games/${id}"
```

### 3. Терминал 2 — выполнить PUT и проверить через GET

Продолжайте в том же терминале, где ввели ID.

```bash
curl -i -X PUT "http://localhost:3000/games/${id}" -H 'Content-Type: application/json' \
  -d '{"name":"Portal 2","rating":5,"released":null,"background_image":null}'
curl -i "http://localhost:3000/games/${id}"
```

Оба запроса возвращают `200`. В ответе GET проверьте новое название, рейтинг `5`, прежний ID и `null` в полях даты и обложки.

### 4. Терминал 2 — выполнить PATCH и проверить через GET

```bash
curl -i -X PATCH "http://localhost:3000/games/${id}" -H 'Content-Type: application/json' \
  -d '{"rating":4}'
curl -i "http://localhost:3000/games/${id}"
```

Оба запроса возвращают `200`. Проверьте, что рейтинг стал `4`, а остальные поля сохранились.

### 5. Показать 400 и 500 одной командой на каждый статус

Из корня API в обычном терминале WSL выполните команды по очереди.

```bash
cd ~/front/gmlist/gmlist-api
npm run demo:400
npm run demo:500
```

Каждая команда собирает проект, запускает отдельный временный API, отправляет запрос через `curl -i`, печатает ответ и останавливает сервер. Рабочий файл `gmlist.sqlite` остаётся на месте. Запускать API вручную для этих двух команд не нужно.

- `demo:400` использует порт `3300` и отправляет рейтинг `-1`. Ожидается `400 Bad Request` и сообщение «Рейтинг не может быть отрицательным».
- `demo:500` использует порт `3301` и отправляет рейтинг `4`. Вставка отклоняется триггером во временной SQLite. Ожидается `500 Internal Server Error` и сообщение «Не удалось создать игру».

Если порт занят, используйте, например, `DEMO_PORT=3302 npm run demo:500`. Если в журнале запуска появляется `listen EPERM`, запустите команду в терминале с доступом к локальным портам.
