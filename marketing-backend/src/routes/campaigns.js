import express from 'express';
import { pool } from '../db.js';
import { authenticate } from '../middleware/auth.js';
import { validationResult } from 'express-validator';
import {
  listCampaignsValidator,
  createCampaignValidator,
  updateCampaignValidator,
  idParamValidator
} from '../validators/campaignValidators.js';

const router = express.Router();

// All routes here are protected
router.use(authenticate);

// GET /api/campaigns?name=...
router.get('/', listCampaignsValidator, async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    const userId = req.user.id;
    const { name } = req.query;

    let sql = 'SELECT id, campaign_name, date, impressions, clicks, conversions, created_at, updated_at FROM campaign_metrics WHERE user_id = ?';
    const params = [userId];

    if (name) {
      sql += ' AND campaign_name LIKE ?';
      params.push(`%${name}%`);
    }

    sql += ' ORDER BY date DESC, id DESC';

    const [rows] = await pool.query(sql, params);
    res.json({ data: rows });
  } catch (err) { next(err); }
});

// POST /api/campaigns
router.post('/', createCampaignValidator, async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    const userId = req.user.id;
    const { campaign_name, date, impressions, clicks, conversions } = req.body;

    const [result] = await pool.query(
      `INSERT INTO campaign_metrics (campaign_name, date, impressions, clicks, conversions, user_id)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [campaign_name, date, impressions, clicks, conversions, userId]
    );

    const [rows] = await pool.query(
      'SELECT * FROM campaign_metrics WHERE id = ? AND user_id = ? LIMIT 1',
      [result.insertId, userId]
    );

    res.status(201).json({ message: 'Campaign metric created', data: rows[0] });
  } catch (err) { next(err); }
});

// PUT /api/campaigns/:id
router.put('/:id', updateCampaignValidator, async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    const userId = req.user.id;
    const { id } = req.params;
    const fields = ['campaign_name', 'date', 'impressions', 'clicks', 'conversions'];

    const updates = [];
    const params = [];

    for (const f of fields) {
      if (req.body[f] !== undefined) {
        updates.push(`${f} = ?`);
        params.push(req.body[f]);
      }
    }

    if (!updates.length) return res.status(400).json({ message: 'No valid fields to update' });

    params.push(id, userId);

    const [result] = await pool.query(
      `UPDATE campaign_metrics SET ${updates.join(', ')} WHERE id = ? AND user_id = ?`,
      params
    );

    if (result.affectedRows === 0) return res.status(404).json({ message: 'Campaign not found' });

    const [rows] = await pool.query(
      'SELECT * FROM campaign_metrics WHERE id = ? AND user_id = ? LIMIT 1',
      [id, userId]
    );

    res.json({ message: 'Campaign metric updated', data: rows[0] });
  } catch (err) { next(err); }
});

// DELETE /api/campaigns/:id
router.delete('/:id', idParamValidator, async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    const userId = req.user.id;
    const { id } = req.params;

    const [result] = await pool.query('DELETE FROM campaign_metrics WHERE id = ? AND user_id = ?', [id, userId]);
    if (result.affectedRows === 0) return res.status(404).json({ message: 'Campaign not found' });

    res.json({ message: 'Campaign metric deleted' });
  } catch (err) { next(err); }
});

// GET /api/campaigns/stats/total-campaigns
router.get('/stats/total-campaigns', async (req, res, next) => {
  try {
    const userId = req.user.id;
    const [rows] = await pool.query('SELECT COUNT(*) AS total FROM campaign_metrics WHERE user_id = ?', [userId]);
    res.json({ totalCampaigns: rows[0].total });
  } catch (err) { next(err); }
});

// GET /api/campaigns/stats/total-impressions
router.get('/stats/total-impressions', async (req, res, next) => {
  try {
    const userId = req.user.id;
    const [rows] = await pool.query('SELECT SUM(impressions) AS total FROM campaign_metrics WHERE user_id = ?', [userId]);
    res.json({ totalImpressions: rows[0].total || 0 });
  } catch (err) { next(err); }
});

// GET /api/campaigns/stats/total-clicks
router.get('/stats/total-clicks', async (req, res, next) => {
  try {
    const userId = req.user.id;
    const [rows] = await pool.query('SELECT SUM(clicks) AS total FROM campaign_metrics WHERE user_id = ?', [userId]);
    res.json({ totalClicks: rows[0].total || 0 });
  } catch (err) { next(err); }
});

// GET /api/campaigns/stats/total-conversions
router.get('/stats/total-conversions', async (req, res, next) => {
  try {
    const userId = req.user.id;
    const [rows] = await pool.query('SELECT SUM(conversions) AS total FROM campaign_metrics WHERE user_id = ?', [userId]);
    res.json({ totalConversions: rows[0].total || 0 });
  } catch (err) { next(err); }
});

export default router;