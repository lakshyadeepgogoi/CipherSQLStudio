const mongoose = require('mongoose');
const { Pool } = require('pg');
require('dotenv').config();

const connectMongoDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI, {
      dbName: 'cipher_sql_studio',
    });
    console.log(` MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`MongoDB Connection Error: ${error.message}`);
    process.exit(1);
  }
};


const pgPool = new Pool({
  connectionString: process.env.POSTGRES_URI,
  max: 20,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 5000,
});

pgPool.on('connect', () => {
  console.log('PostgreSQL pool connection established');
});

pgPool.on('error', (err) => {
  console.error('PostgreSQL pool error:', err.message);
});

module.exports = { connectMongoDB, pgPool };
