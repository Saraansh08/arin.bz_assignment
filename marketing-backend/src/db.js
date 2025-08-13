import mysql from 'mysql2/promise';
import dotenv from 'dotenv';

dotenv.config();

export const pool = mysql.createPool({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  timezone: 'Z'
});

export async function pingDB() {
  const conn = await pool.getConnection();
  try {
    await conn.ping();
  } finally {
    conn.release();
  }
}

// Ensure required tables exist if missing (auto-create)
export async function ensureTables() {
  const conn = await pool.getConnection();
  try {
    // Create users table
    await conn.query(`CREATE TABLE IF NOT EXISTS users (
      id INT AUTO_INCREMENT PRIMARY KEY,
      username VARCHAR(50) NOT NULL UNIQUE,
      email VARCHAR(100) NOT NULL UNIQUE,
      password VARCHAR(255) NOT NULL,
      created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
      INDEX idx_users_email (email),
      INDEX idx_users_username (username)
    ) ENGINE=InnoDB;`);

    // Create campaign_metrics table
    await conn.query(`CREATE TABLE IF NOT EXISTS campaign_metrics (
      id INT AUTO_INCREMENT PRIMARY KEY,
      campaign_name VARCHAR(100) NOT NULL,
      date DATE NOT NULL,
      impressions INT NOT NULL DEFAULT 0,
      clicks INT NOT NULL DEFAULT 0,
      conversions INT NOT NULL DEFAULT 0,
      user_id INT NOT NULL,
      created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
      CONSTRAINT fk_campaign_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
      INDEX idx_campaigns_user (user_id),
      INDEX idx_campaigns_name (campaign_name),
      INDEX idx_campaigns_date (date)
    ) ENGINE=InnoDB;`);
  } finally {
    conn.release();
  }
}