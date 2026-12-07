const db = require('../db');

class Book {
  static async getAll(page = 1, limit = 10) {
    const offset = (page - 1) * limit;
    const books = await db('books')
      .join('authors', 'books.author_id', 'authors.id')
      .select('books.*', 'authors.name as author_name')
      .limit(limit)
      .offset(offset);
    
    const [{ count }] = await db('books').count('* as count');
    return { data: books, total: count, page, limit };
  }

  static async getById(id) {
    return db('books').where({ id }).first();
  }

  static async create(data) {
    const [id] = await db('books').insert(data);
    return this.getById(id);
  }

  static async update(id, data) {
    await db('books').where({ id }).update(data);
    return this.getById(id);
  }

  static async delete(id) {
    return db('books').where({ id }).del();
  }
}

module.exports = Book;
