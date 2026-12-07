exports.seed = async function(knex) {
  // Очищаем таблицы перед заполнением
  await knex('books').del();
  await knex('categories').del();
  await knex('authors').del();

  // Добавляем авторов
  await knex('authors').insert([
    { id: 1, name: 'Роберт Мартин', bio: 'Дядя Боб' },
    { id: 2, name: 'Дуглас Крокфорд', bio: 'JS Гуру' }
  ]);

  // Добавляем категории
  await knex('categories').insert([
    { id: 1, name: 'Программирование' },
    { id: 2, name: 'Веб-разработка' }
  ]);

  // Добавляем книги
  await knex('books').insert([
    { title: 'Чистый код', author_id: 1, category_id: 1, year: 2008, isbn: '111-222' },
    { title: 'JavaScript: Сильные стороны', author_id: 2, category_id: 2, year: 2008, isbn: '333-444' }
  ]);
};
