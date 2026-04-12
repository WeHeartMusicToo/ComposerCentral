const express = require('express');
const router = express.Router();
const db = require('../db');
const { authenticate } = require('../middleware/auth');

// GET /api/jobs
router.get('/', async (req, res, next) => {
  try {
    const { position_type, location_state, search, sort = 'posting_date', order = 'DESC', page = 1, limit = 20 } = req.query;
    const offset = (page - 1) * limit;
    let query = 'SELECT * FROM jobs WHERE is_approved = 1';
    const params = [];
    let paramIndex = 1;

    if (position_type) {
      query += ` AND position_type = $${paramIndex}`;
      params.push(position_type);
      paramIndex++;
    }

    if (location_state) {
      query += ` AND location_state = $${paramIndex}`;
      params.push(location_state);
      paramIndex++;
    }

    if (search) {
      query += ` AND (title LIKE $${paramIndex} OR institution LIKE $${paramIndex} OR description LIKE $${paramIndex})`;
      params.push(`%${search}%`);
      paramIndex++;
    }

    const allowedSorts = ['posting_date', 'salary_max', 'deadline', 'title'];
    const sortCol = allowedSorts.includes(sort) ? sort : 'posting_date';
    const sortOrder = order.toUpperCase() === 'DESC' ? 'DESC' : 'ASC';
    query += ` ORDER BY ${sortCol} ${sortOrder}`;
    query += ` LIMIT $${paramIndex} OFFSET $${paramIndex + 1}`;
    params.push(limit, offset);

    const result = db.query(query, params);
    const countResult = db.query('SELECT COUNT(*) as count FROM jobs WHERE is_approved = 1');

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

// GET /api/jobs/:id
router.get('/:id', async (req, res, next) => {
  try {
    const result = db.query('SELECT * FROM jobs WHERE id = $1 AND is_approved = 1', [req.params.id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Job not found' });
    }
    res.json(result.rows[0]);
  } catch (err) {
    next(err);
  }
});

// POST /api/jobs - Submit a job (requires auth)
router.post('/', authenticate, async (req, res, next) => {
  try {
    const { title, institution, position_type, salary_min, salary_max, location_city, location_state, is_remote, deadline, description, required_qualifications, specialization, employment_type } = req.body;

    const result = db.query(
      `INSERT INTO jobs (title, institution, position_type, salary_min, salary_max, location_city, location_state, is_remote, posting_date, deadline, description, required_qualifications, specialization, employment_type, submitted_by, is_approved)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, datetime('now'), $9, $10, $11, $12, $13, $14, 0)
       RETURNING *`,
      [title, institution, position_type, salary_min, salary_max, location_city, location_state, is_remote ? 1 : 0, deadline, description, required_qualifications, specialization || [], employment_type, req.user.id]
    );

    res.status(201).json(result.rows[0]);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
