const { Pool } = require('pg');

const useSsl = String(process.env.DB_SSL ?? 'true').toLowerCase() === 'true';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: useSsl ? { rejectUnauthorized: false } : false,
  max: 10,
  idleTimeoutMillis: 30000,
});

pool.on('error', (err) => {
  console.error('[pg] idle client error:', err.message);
});

module.exports = { pool };
