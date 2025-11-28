/**
 * reviews: id, user_id, book_id, rating, body, created_at
 */
exports.up = async function(knex) {
    await knex.schema.createTable('reviews', (t) => {
        t.increments('id').primary();
        t.integer('user_id').unsigned().notNullable()
            .references('id').inTable('users').onDelete('CASCADE');
        t.integer('book_id').unsigned().notNullable()
            .references('id').inTable('books').onDelete('CASCADE');
        t.integer('rating').notNullable(); // 1-5
        t.text('body').notNullable();
        t.timestamp('created_at').defaultTo(knex.fn.now());
    });
};

exports.down = async function(knex) {
    await knex.schema.dropTableIfExists('reviews');
};
