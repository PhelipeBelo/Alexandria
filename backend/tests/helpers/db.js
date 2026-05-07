// tests/helpers/db.js
import pool from '../../src/config/database.js'; // ✅ não databaseTest.js

export async function clearDatabase() {
    await pool.query('SET FOREIGN_KEY_CHECKS = 0');
    await pool.query('TRUNCATE TABLE loans');
    await pool.query('TRUNCATE TABLE books');
    await pool.query('TRUNCATE TABLE categories');
    await pool.query('TRUNCATE TABLE authors');
    await pool.query('TRUNCATE TABLE users');
    await pool.query('SET FOREIGN_KEY_CHECKS = 1');
}

export async function closeDatabase() {
    await pool.end();
}