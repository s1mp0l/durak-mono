# Durak Web3 Server

WebSocket сервер для игры "Дурак" с поддержкой лобби и мультиплеера.

## 🚀 Быстрый старт

### Предварительные требования

- Node.js 18+
- PostgreSQL 12+
- Yarn 1.22+

### Установка

1. Установите зависимости (из корня монорепозитория):

```bash
yarn install
```

2. Настройте базу данных:

```bash
# Создайте базу данных PostgreSQL
createdb durak_web3

# Выполните SQL схему
psql durak_web3 < apps/web3-server/src/database/schema.sql
```

3. Настройте переменные окружения:

```bash
cp apps/web3-server/sample.env apps/web3-server/.env
# Отредактируйте .env файл с вашими настройками
```

4. Запустите сервер в режиме разработки:

```bash
# Из корня монорепозитория
yarn dev:web3-server

# Или из папки web3-server
yarn dev
```

## 📡 API

### REST API

Базовый URL: `http://localhost:3001/api`

#### Лобби endpoints

- `POST /lobbies` - Создание нового лобби
- `GET /lobbies` - Получение списка активных лобби
- `GET /lobbies/:pin` - Получение лобби по PIN
- `POST /lobbies/:pin/join` - Присоединение к лобби
- `POST /lobbies/:pin/leave` - Выход из лобби
- `PUT /lobbies/:pin/status` - Обновление статуса лобби

#### Примеры использования

**Создание лобби:**

```bash
curl -X POST http://localhost:3001/api/lobbies \
  -H "Content-Type: application/json" \
  -d '{"maxPlayers": 4, "settings": {"randomisePlayerOrder": true}}'
```

**Присоединение к лобби:**

```bash
curl -X POST http://localhost:3001/api/lobbies/ABC123/join \
  -H "Content-Type: application/json" \
  -d '{"playerName": "Player1", "playerId": "player_123"}'
```

**Получение лобби по PIN:**

```bash
curl http://localhost:3001/api/lobbies/ABC123
```

### WebSocket подключение

Подключение: `ws://localhost:3001/ws`

### События клиента → сервера

#### Лобби события

- `lobby:join` - Присоединение к лобби
- `lobby:leave` - Выход из лобби
- `lobby:message` - Отправка сообщения в чат
- `lobby:start` - Запуск игры

#### Игровые события

- `game:move` - Ход игрока
- `game:resign` - Сдача
- `game:pass` - Пас

### События сервера → клиента

#### Лобби события

- `lobby:joined` - Успешное присоединение к лобби
- `lobby:player_joined` - Новый игрок присоединился
- `lobby:player_left` - Игрок покинул лобби
- `lobby:message` - Сообщение в чате
- `lobby:game_started` - Игра началась

#### Игровые события

- `game:state_update` - Обновление состояния игры
- `game:move_result` - Результат хода
- `game:round_end` - Конец раунда
- `game:victory` - Победа

#### Системные события

- `error` - Ошибка
- `connection:close` - Закрытие соединения

## 🏗️ Архитектура

```
src/
├── config/          # Конфигурация
├── database/        # База данных и схемы
├── models/          # Типы и интерфейсы
├── services/        # Бизнес-логика
├── websocket/       # WebSocket сервер
│   ├── handlers/    # Обработчики событий
│   └── middleware/  # Middleware
└── utils/           # Вспомогательные функции
```

## 🛠️ Разработка

### Скрипты

**Из корня монорепозитория:**

- `yarn dev:web3-server` - Запуск в режиме разработки с hot reload
- `yarn workspace @durachok/web3-server build` - Сборка проекта
- `yarn workspace @durachok/web3-server start` - Запуск production версии

**Из папки web3-server:**

- `yarn dev` - Запуск в режиме разработки с hot reload
- `yarn build` - Сборка проекта
- `yarn start` - Запуск production версии
- `yarn lint` - Проверка кода

### Зависимости

Проект использует следующие workspace зависимости:

- `durak-engine` - Игровой движок (из packages/engine)
- `durak-transport` - Общие типы (из packages/transport)

### Логирование

Сервер использует простую систему логирования с уровнями:

- ERROR - Критические ошибки
- WARN - Предупреждения
- INFO - Информационные сообщения
- DEBUG - Отладочная информация (только в dev режиме)

### База данных

Используется PostgreSQL с следующими таблицами:

- `lobbies` - Лобби игр
- `lobby_players` - Игроки в лобби
- `games` - Активные игры

## 🔧 Конфигурация

Основные переменные окружения:

- `PORT` - Порт сервера (по умолчанию 3001)
- `DATABASE_URL` - URL подключения к PostgreSQL
- `NODE_ENV` - Режим работы (development/production)
- `ALLOWED_ORIGINS` - Разрешенные CORS origins
- `MAX_PLAYERS_PER_LOBBY` - Максимум игроков в лобби (по умолчанию 8)

## 📝 TODO

- [x] Реализация системы лобби
- [x] REST API для управления лобби
- [x] Автоматическая очистка неактивных лобби
- [ ] Интеграция с durak-engine
- [ ] WebSocket события для лобби
- [ ] Валидация ходов игроков
- [ ] Обработка race conditions
- [ ] Система переподключений
- [ ] Метрики и мониторинг
