const express = require('express');
const router = express.Router();
const db = require('../db');

// GET /api/resources
router.get('/', async (req, res, next) => {
  try {
    const { category, search, page = 1, limit = 20 } = req.query;
    const offset = (page - 1) * limit;
    let query = 'SELECT * FROM resources WHERE 1=1';
    const params = [];

    if (category) {
      query += ` AND category = ?`;
      params.push(category);
    }

    if (search) {
      query += ` AND (title LIKE ? OR body LIKE ?)`;
      params.push(`%${search}%`, `%${search}%`);
    }

    query += ` ORDER BY published_date DESC`;
    query += ` LIMIT ? OFFSET ?`;
    params.push(limit, offset);

    const result = db.query(query, params);
    res.json({ data: result });
  } catch (err) {
    next(err);
  }
});

// GET /api/resources/:id
router.get('/:id', async (req, res, next) => {
  try {
    const result = db.query('SELECT * FROM resources WHERE id = ?', [req.params.id]);
    if (result.length === 0) {
      return res.status(404).json({ error: 'Resource not found' });
    }
    res.json(result[0]);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
