const db = require('../db');
const bcrypt = require('bcryptjs');

class User {
  // Создание пользователя (пароль хешируется)
  static async create(data) {
    const { email, password, role = 'user' } = data;
    const password_hash = await bcrypt.hash(password, 10); // 10 - сложность хеширования

    const [id] = await db('users').insert({ email, password_hash, role });
    return db('users').where({ id }).first();
  }

  // Поиск по email (нужно для логина)
  static async findByEmail(email) {
    return db('users').where({ email }).first();
  }

  // Поиск по ID
  static async findById(id) {
    return db('users').where({ id }).first();
  }

  // Проверка пароля (сравнивает введенный пароль с хешем в БД)
  static async validatePassword(plainPassword, hash) {
    return bcrypt.compare(plainPassword, hash);
  }
}

module.exports = User;
