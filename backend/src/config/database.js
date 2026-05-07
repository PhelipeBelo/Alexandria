// src/config/database.js
const mysql = require('mysql2/promise');

const isTest = process.env.NODE_ENV === 'test';

const pool = mysql.createPool({
  host:     (isTest ? process.env.DB_HOST_TEST     : process.env.DB_HOST)     || 'localhost',
  port:     Number(isTest ? process.env.DB_PORT_TEST     : process.env.DB_PORT)     || 3306,
  user:     (isTest ? process.env.DB_USER_TEST     : process.env.DB_USER)     || 'root',
  password: (isTest ? process.env.DB_PASSWORD_TEST : process.env.DB_PASSWORD) || '',
  database: (isTest ? process.env.DB_NAME_TEST     : process.env.DB_NAME)     || (isTest ? 'alexandria_test' : 'alexandria'),
  charset: 'utf8mb4',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

module.exports = pool;