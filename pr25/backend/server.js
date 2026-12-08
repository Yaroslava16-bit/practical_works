require('dotenv').config(); // Загружаем переменные окружения
const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

// Настройка CORS для production (разрешаем запросы с нашего фронтенда)
const allowedOrigins = [
  process.env.FRONTEND_URL || 'http://localhost:3000',
  'http://localhost:3000'
];

app.use(cors({
  origin: function(origin, callback){
    // Разрешаем запросы без origin (например, Postman) или если origin в списке
    if (!origin) return callback(null, true);
    if (allowedOrigins.indexOf(origin) === -1){
      const msg = 'Политика CORS не позволяет доступ с данного источника.';
      return callback(new Error(msg), false);
    }
    return callback(null, true);
  }
}));

app.use(express.json());

let items = [
  { id: 1, title: "Купить молоко", description: "2 литра", completed: false, createdAt: new Date().toISOString() }
];
let nextId = 2;

app.get('/api/items', (req, res) => {
  res.json(items);
});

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

app.put('/api/items/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const itemIndex = items.findIndex(i => i.id === id);
  if (itemIndex === -1) return res.status(404).json({ error: "Элемент не найден" });

  items[itemIndex] = { ...items[itemIndex], ...req.body, id };
  res.json(items[itemIndex]);
});

app.delete('/api/items/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const itemIndex = items.findIndex(i => i.id === id);
  if (itemIndex === -1) return res.status(404).json({ error: "Элемент не найден" });

  items.splice(itemIndex, 1);
  res.json({ message: "Элемент удален" });
});

app.listen(PORT, () => {
  console.log(`Бэкенд запущен на порту ${PORT}`);
});
