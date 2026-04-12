const express = require('express');
const router = express.Router();
const db = require('../db');

// GET /api/programs
router.get('/', async (req, res, next) => {
  try {
    const { location_state, degree_level, institution_type, specialization, search, page = 1, limit = 20 } = req.query;
    const offset = (page - 1) * limit;
    let query = 'SELECT * FROM programs WHERE 1=1';
    const params = [];
    let paramIndex = 1;

    if (location_state) {
      query += ` AND location_state = $${paramIndex}`;
      params.push(location_state);
      paramIndex++;
    }

    if (degree_level) {
      query += ` AND degree_levels LIKE $${paramIndex}`;
      params.push(`%"${degree_level}"%`);
      paramIndex++;
    }

    if (institution_type) {
      query += ` AND institution_type = $${paramIndex}`;
      params.push(institution_type);
      paramIndex++;
    }

    if (specialization) {
      query += ` AND specializations LIKE $${paramIndex}`;
      params.push(`%"${specialization}"%`);
      paramIndex++;
    }

    if (search) {
      query += ` AND (institution_name LIKE $${paramIndex} OR description LIKE $${paramIndex})`;
      params.push(`%${search}%`);
      paramIndex++;
    }

    query += ` ORDER BY institution_name ASC`;
    query += ` LIMIT $${paramIndex} OFFSET $${paramIndex + 1}`;
    params.push(limit, offset);

    const result = db.query(query, params);
    const countResult = db.query('SELECT COUNT(*) as count FROM programs');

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

// GET /api/programs/:id
router.get('/:id', async (req, res, next) => {
  try {
    const result = db.query('SELECT * FROM programs WHERE id = $1', [req.params.id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Program not found' });
    }
    res.json(result.rows[0]);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
