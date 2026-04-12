const express = require('express');
const router = express.Router();
const db = require('../db');

// GET /api/scholarships - List all with filtering
router.get('/', async (req, res, next) => {
  try {
    const { degree_level, search, sort = 'deadline', order = 'ASC', page = 1, limit = 20 } = req.query;
    const offset = (page - 1) * limit;
    let query = 'SELECT * FROM scholarships WHERE is_active = 1';
    const params = [];
    let paramIndex = 1;

    if (degree_level) {
      query += ` AND degree_level LIKE $${paramIndex}`;
      params.push(`%"${degree_level}"%`);
      paramIndex++;
    }

    if (search) {
      query += ` AND (organization LIKE $${paramIndex} OR program_name LIKE $${paramIndex} OR description LIKE $${paramIndex})`;
      params.push(`%${search}%`);
      paramIndex++;
    }

    const allowedSorts = ['deadline', 'amount_max', 'created_at', 'organization'];
    const sortCol = allowedSorts.includes(sort) ? sort : 'deadline';
    const sortOrder = order.toUpperCase() === 'DESC' ? 'DESC' : 'ASC';
    query += ` ORDER BY ${sortCol} ${sortOrder}`;
    query += ` LIMIT $${paramIndex} OFFSET $${paramIndex + 1}`;
    params.push(limit, offset);

    const result = db.query(query, params);

    // Get total count
    let countQuery = 'SELECT COUNT(*) as count FROM scholarships WHERE is_active = 1';
    const countParams = [];
    let countIndex = 1;
    if (degree_level) {
      countQuery += ` AND degree_level LIKE $${countIndex}`;
      countParams.push(`%"${degree_level}"%`);
      countIndex++;
    }
    if (search) {
      countQuery += ` AND (organization LIKE $${countIndex} OR program_name LIKE $${countIndex} OR description LIKE $${countIndex})`;
      countParams.push(`%${search}%`);
    }
    const countResult = db.query(countQuery, countParams);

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

// GET /api/scholarships/:id
router.get('/:id', async (req, res, next) => {
  try {
    const result = db.query('SELECT * FROM scholarships WHERE id = $1', [req.params.id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Scholarship not found' });
    }
    res.json(result.rows[0]);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
