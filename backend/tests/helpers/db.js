// tests/helpers/db.js
import pool from '../../src/config/database.js';

export async function clearDatabase() {
  await pool.execute('DELETE FROM loans');
  await pool.execute('DELETE FROM books');
  await pool.execute('DELETE FROM users');
}

export async function closeDatabase() {
  await pool.end();
}