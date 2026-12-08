// Middleware для проверки роли
const authorizeRole = (roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ error: 'Не авторизован' });
    }

    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ error: 'Доступ запрещен: недостаточно прав' });
    }

    next();
  };
};

module.exports = { authorizeRole };
