/**
 * users: id, name, email (unique), password, role, created_at
 */
exports.up = async function(knex) {
    await knex.schema.createTable('users', (t) => {
        t.increments('id').primary();
        t.string('name').notNullable();
        t.string('email').notNullable().unique();
        t.string('password').notNullable();
        t.string('role').notNullable().defaultTo('user');
        t.timestamp('created_at').defaultTo(knex.fn.now());
    });
};

exports.down = async function(knex) {
    await knex.schema.dropTableIfExists('users');
};
