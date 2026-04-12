const express = require('express');
const router = express.Router();
const db = require('../db');
const { authenticate } = require('../middleware/auth');

// GET /api/events
router.get('/', async (req, res, next) => {
  try {
    const { event_type, location_state, upcoming, search, page = 1, limit = 20 } = req.query;
    const offset = (page - 1) * limit;
    let query = 'SELECT * FROM events WHERE is_approved = 1';
    const params = [];
    let paramIndex = 0;

    if (upcoming === 'true') {
      query += ` AND event_date >= datetime('now')`;
    }

    if (event_type) {
      query += ` AND event_type = ?`;
      params.push(event_type);
    }

    if (location_state) {
      query += ` AND location_state = ?`;
      params.push(location_state);
    }

    if (search) {
      query += ` AND (title LIKE ? OR host_organization LIKE ?)`;
      params.push(`%${search}%`, `%${search}%`);
    }

    query += ` ORDER BY event_date ASC`;
    query += ` LIMIT ? OFFSET ?`;
    params.push(limit, offset);

    const result = db.query(query, params);
    const countResult = db.query('SELECT COUNT(*) as count FROM events WHERE is_approved = 1', []);

    res.json({
      data: result,
      pagination: {
        total: parseInt(countResult[0].count),
        page: parseInt(page),
        limit: parseInt(limit),
        totalPages: Math.ceil(countResult[0].count / limit)
      }
    });
  } catch (err) {
    next(err);
  }
});

// POST /api/events - Submit an event
router.post('/', authenticate, async (req, res, next) => {
  try {
    const { title, event_type, host_organization, location_city, location_state, venue, event_date, event_end_date, registration_url, description, cost } = req.body;

    db.query(
      `INSERT INTO events (title, event_type, host_organization, location_city, location_state, venue, event_date, event_end_date, registration_url, description, cost, source_platform, submitted_by, is_approved)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'user_submitted', ?, 0)`,
      [title, event_type, host_organization, location_city, location_state, venue, event_date, event_end_date, registration_url, description, cost, req.user.id]
    );

    const result = db.query('SELECT * FROM events WHERE rowid = last_insert_rowid()', []);
    res.status(201).json(result[0]);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
