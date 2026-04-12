const express = require('express');
const router = express.Router();
const db = require('../db');

// GET /api/commissions
router.get('/', async (req, res, next) => {
  try {
    const { opportunity_type, search, sort = 'deadline', order = 'ASC', page = 1, limit = 20 } = req.query;
    const offset = (page - 1) * limit;
    let query = 'SELECT * FROM commissions WHERE is_active = 1';
    const params = [];
    let paramIndex = 1;

    if (opportunity_type) {
      query += ` AND opportunity_type = $${paramIndex}`;
      params.push(opportunity_type);
      paramIndex++;
    }

    if (search) {
      query += ` AND (organization LIKE $${paramIndex} OR title LIKE $${paramIndex} OR description LIKE $${paramIndex})`;
      params.push(`%${search}%`);
      paramIndex++;
    }

    const allowedSorts = ['deadline', 'award_amount_max', 'created_at', 'organization'];
    const sortCol = allowedSorts.includes(sort) ? sort : 'deadline';
    const sortOrder = order.toUpperCase() === 'DESC' ? 'DESC' : 'ASC';
    query += ` ORDER BY ${sortCol} ${sortOrder}`;
    query += ` LIMIT $${paramIndex} OFFSET $${paramIndex + 1}`;
    params.push(limit, offset);

    const result = db.query(query, params);
    const countResult = db.query('SELECT COUNT(*) as count FROM commissions WHERE is_active = 1');

    res.json({
      data: result.rows,
      pagination: {
        total: parseInt(countResult.rows[0].count),
        page: parseInt(page),
        limit: parseInt(limit),
        totalPages: Math.ceil(countResult.rows[0].count / limit)
      }
    });
  } catch (err) {
    next(err);
  }
});

// GET /api/commissions/:id
router.get('/:id', async (req, res, next) => {
  try {
    const result = db.query('SELECT * FROM commissions WHERE id = $1', [req.params.id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Commission not found' });
    }
    res.json(result.rows[0]);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
