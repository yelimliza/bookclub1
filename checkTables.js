const knex = require('./src/config/database');

(async () => {
    try {
        const result = await knex.raw("SELECT name FROM sqlite_master WHERE type='table'");
        console.log("Таблицы в базе:");
        result.forEach(row => console.log("-", row.name));
    } catch (err) {
        console.error("Ошибка:", err.message);
    } finally {
        process.exit(0);
    }
})();
