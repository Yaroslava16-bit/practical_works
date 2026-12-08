const express = require('express');
const router = express.Router();
const { authenticateToken } = require('../middleware/auth');
const { authorizeRole } = require('../middleware/roles');

// Доступно только авторизованным пользователям
router.get('/protected', authenticateToken, (req, res) => {
  res.json({
    message: 'Вы получили доступ к защищенному ресурсу!',
    user: req.user
  });
});

// Доступно только администраторам
router.get('/admin', authenticateToken, authorizeRole(['admin']), (req, res) => {
  res.json({
    message: 'Добро пожаловать в панель администратора!',
    user: req.user
  });
});

module.exports = router;
