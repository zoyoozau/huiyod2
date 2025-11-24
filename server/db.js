const mysql = require('mysql2/promise');
require('dotenv').config();

const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'thaisum_moo',
  password: process.env.DB_PASSWORD || '********', // The user will need to provide the actual password or set it in .env
  database: process.env.DB_NAME || 'moo',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
};

// Create a pool instead of a single connection for better performance and error handling
const pool = mysql.createPool(dbConfig);

// Helper to check connection
async function checkConnection() {
  try {
    const connection = await pool.getConnection();
    console.log('Database connected successfully');
    connection.release();
    return true;
  } catch (error) {
    console.error('Database connection failed:', error.message);
    return false;
  }
}

module.exports = {
  pool,
  checkConnection
};
