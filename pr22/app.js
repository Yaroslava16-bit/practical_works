const express = require('express');
const Book = require('./models/Book');
const Author = require('./models/Author');
const db = require('./db');

const app = express();
const PORT = 3000;

app.use(express.json());

// === МАРШРУТЫ ДЛЯ КНИГ ===

// Получить книги с пагинацией
app.get('/api/books', async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const result = await Book.getAll(page, limit);
    res.json(result);
  } catch (err) {
    next(err);
  }
});

// Получить книгу по ID
app.get('/api/books/:id', async (req, res, next) => {
  try {
    const book = await Book.getById(req.params.id);
    if (!book) return res.status(404).json({ error: 'Книга не найдена' });
    res.json(book);
  } catch (err) {
    next(err);
  }
});

// Создать книгу
app.post('/api/books', async (req, res, next) => {
  try {
    const { title, author_id, category_id, year, isbn } = req.body;
    if (!title || !author_id) {
      return res.status(400).json({ error: 'Поля title и author_id обязательны' });
    }
    const newBook = await Book.create({ title, author_id, category_id, year, isbn });
    res.status(201).json(newBook);
  } catch (err) {
    next(err);
  }
});

// Обновить книгу
app.put('/api/books/:id', async (req, res, next) => {
  try {
    const updated = await Book.update(req.params.id, req.body);
    if (!updated) return res.status(404).json({ error: 'Книга не найдена' });
    res.json(updated);
  } catch (err) {
    next(err);
  }
});

// Удалить книгу
app.delete('/api/books/:id', async (req, res, next) => {
  try {
    const deleted = await Book.delete(req.params.id);
    if (!deleted) return res.status(404).json({ error: 'Книга не найдена' });
    res.json({ message: 'Книга удалена' });
  } catch (err) {
    next(err);
  }
});

// === МАРШРУТЫ ДЛЯ АВТОРОВ ===

app.get('/api/authors', async (req, res, next) => {
  try {
    const authors = await Author.getAll();
    res.json(authors);
  } catch (err) {
    next(err);
  }
});

app.get('/api/authors/:id', async (req, res, next) => {
  try {
    const author = await Author.getByIdWithBooks(req.params.id);
    if (!author) return res.status(404).json({ error: 'Автор не найден' });
    res.json(author);
  } catch (err) {
    next(err);
  }
});

app.post('/api/authors', async (req, res, next) => {
  try {
    const { name, bio } = req.body;
    if (!name) return res.status(400).json({ error: 'Поле name обязательно' });
    const newAuthor = await Author.create({ name, bio });
    res.status(201).json(newAuthor);
  } catch (err) {
    next(err);
  }
});

// === ОБРАБОТКА ОШИБОК ===
app.use((err, req, res, next) => {
  console.error('Ошибка БД:', err);
  res.status(500).json({ error: 'Внутренняя ошибка сервера', details: err.message });
});

// Запуск
app.listen(PORT, () => {
  console.log(`Сервер запущен на порту ${PORT}`);
});
