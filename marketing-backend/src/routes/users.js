import express from 'express';
import { pool } from '../db.js';

const router = express.Router();

// GET /api/users - Return names of all users
router.get('/', async (req, res, next) => {
  try {
    const [rows] = await pool.query('SELECT id ,username , email FROM users');
    // Return id, username, and email for each user
    const users = rows.map(row => ({ id: row.id, username: row.username, email: row.email }));
    res.json({ users });
  } catch (err) {
    next(err);
  }
});

export default router;
