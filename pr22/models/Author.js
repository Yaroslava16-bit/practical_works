const db = require('../db');

class Author {
  static async getAll() {
    return db('authors').select('*');
  }

  static async getByIdWithBooks(id) {
    const author = await db('authors').where({ id }).first();
    if (!author) return null;
    
    const books = await db('books').where({ author_id: id });
    return { ...author, books };
  }

  static async create(data) {
    const [id] = await db('authors').insert(data);
    return db('authors').where({ id }).first();
  }
}

module.exports = Author;
