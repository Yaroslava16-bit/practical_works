const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 5000;

// Middleware
app.use(cors()); // Разрешаем запросы с фронтенда (React)
app.use(express.json()); // Парсинг JSON

// Модель данных (вместо БД)
let items = [
  { id: 1, title: "Купить молоко", description: "2 литра", completed: false, createdAt: new Date().toISOString() }
];
let nextId = 2;

// GET - получить все элементы
app.get('/api/items', (req, res) => {
  res.json(items);
});

// POST - создать элемент
app.post('/api/items', (req, res) => {
  const { title, description } = req.body;
  if (!title) return res.status(400).json({ error: "Поле title обязательно" });

  const newItem = {
    id: nextId++,
    title,
    description: description || "",
    completed: false,
    createdAt: new Date().toISOString()
  };
  items.push(newItem);
  res.status(201).json(newItem);
});

// PUT - обновить элемент
app.put('/api/items/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const itemIndex = items.findIndex(i => i.id === id);
  if (itemIndex === -1) return res.status(404).json({ error: "Элемент не найден" });

  items[itemIndex] = { ...items[itemIndex], ...req.body, id };
  res.json(items[itemIndex]);
});

// DELETE - удалить элемент
app.delete('/api/items/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const itemIndex = items.findIndex(i => i.id === id);
  if (itemIndex === -1) return res.status(404).json({ error: "Элемент не найден" });

  items.splice(itemIndex, 1);
  res.json({ message: "Элемент удален" });
});

app.listen(PORT, () => {
  console.log(`Бэкенд запущен на http://localhost:${PORT}`);
});
