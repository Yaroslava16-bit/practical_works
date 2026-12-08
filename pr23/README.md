# Практическая работа №23: Аутентификация и авторизация

## Описание
Реализация системы регистрации и входа с использованием JWT и хеширования паролей (bcryptjs).

## Установка и запуск
1. Установите зависимости: `npm install`
2. Выполните миграции: `npx knex migrate:latest`
3. Запустите сервер: `npm start`

## API Endpoints
- `POST /api/auth/register` — Регистрация нового пользователя (email, password, role).
- `POST /api/auth/login` — Авторизация, возвращает JWT токен.
- `GET /api/protected` — Защищенный маршрут (требует JWT в заголовке `Authorization: Bearer <token>`).
- `GET /api/admin` — Защищенный маршрут только для роли `admin`.
