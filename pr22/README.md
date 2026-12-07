# Практическая работа №22: Работа с БД

## Описание
Проект демонстрирует работу с базой данных SQLite через Knex.js. Реализованы миграции, сиды (тестовые данные) и REST API для работы с книгами и авторами.

## Структура БД
- **authors** (id, name, bio, timestamps)
- **categories** (id, name, timestamps)
- **books** (id, title, author_id, category_id, year, isbn, available, timestamps)

## Инструкции по запуску
1. Установите зависимости: `npm install`
2. Выполните миграции (создание таблиц): `npx knex migrate:latest`
3. Наполните БД тестовыми данными: `npx knex seed:run`
4. Запустите сервер: `npm start`

## API Endpoints
- `GET /api/books?page=1&limit=10` — список книг с пагинацией
- `GET /api/books/:id` — книга по ID
- `POST /api/books` — создать книгу
- `PUT /api/books/:id` — обновить книгу
- `DELETE /api/books/:id` — удалить книгу
- `GET /api/authors` — список авторов
- `GET /api/authors/:id` — автор с его книгами
- `POST /api/authors` — создать автора
