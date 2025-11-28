/**
 * books: id, title, author, genre, year, is_top
 */
exports.up = async function(knex) {
    await knex.schema.createTable('books', (t) => {
        t.increments('id').primary();
        t.string('title').notNullable();
        t.string('author').notNullable();
        t.string('genre').notNullable();
        t.integer('year').notNullable();
        t.integer('is_top').notNullable().defaultTo(0);
    });
};

exports.down = async function(knex) {
    await knex.schema.dropTableIfExists('books');
};
