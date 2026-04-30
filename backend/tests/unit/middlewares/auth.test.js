// tests/helpers/auth.js
import request from 'supertest';
import app from '../../../server.js';
import pool from '../../../src/config/database.js';
import bcrypt from 'bcrypt';
// tests/unit/middlewares/auth.test.js
import { describe, test } from 'vitest';

describe('Auth Middleware', () => {
  test.todo('should verify token'); 
});


async function ensureUser(name, email, password, role) {
  const [rows] = await pool.execute('SELECT id FROM users WHERE email = ?', [email]);
  if (rows.length === 0) {
    const hash = await bcrypt.hash(password, 10);
    await pool.execute(
      'INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)',
      [name, email, hash, role]
    );
  }
  const res = await request(app).post('/api/auth/login').send({ email, password });
  return res.body.token;
}

export async function adminToken() {
  return ensureUser('Admin Test', 'admin@test.com', 'admin123', 'admin');
}

export async function userToken() {
  return ensureUser('User Test', 'user@test.com', 'user123', 'user');
}