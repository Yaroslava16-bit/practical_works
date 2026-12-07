exports.up = function(knex) {
  return knex.schema.createTable('books', table => {
    table.increments('id').primary();
    table.string('title').notNullable();
    table.integer('author_id').unsigned().references('id').inTable('authors').onDelete('CASCADE');
    table.integer('category_id').unsigned().references('id').inTable('categories').onDelete('SET NULL');
    table.integer('year');
    table.string('isbn').unique();
    table.boolean('available').defaultTo(true);
    table.timestamps(true, true);
  });
};

exports.down = function(knex) {
  return knex.schema.dropTable('books');
};
