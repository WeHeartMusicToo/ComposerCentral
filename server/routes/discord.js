const express = require('express');
const router = express.Router();
const db = require('../db');
const { authenticate } = require('../middleware/auth');

// GET /api/discord
router.get('/', async (req, res, next) => {
  try {
    const result = db.query('SELECT * FROM discord_servers WHERE is_verified = 1 ORDER BY member_count_estimate DESC', []);
    res.json({ data: result });
  } catch (err) {
    next(err);
  }
});

// POST /api/discord - Submit a server
router.post('/', authenticate, async (req, res, next) => {
  try {
    const { server_name, invite_link, member_count_estimate, focus_areas, description } = req.body;
    db.query(
      `INSERT INTO discord_servers (server_name, invite_link, member_count_estimate, focus_areas, description, submitted_by, is_verified)
       VALUES (?, ?, ?, ?, ?, ?, 0)`,
      [server_name, invite_link, member_count_estimate, focus_areas || [], description, req.user.id]
    );
    const result = db.query('SELECT * FROM discord_servers WHERE rowid = last_insert_rowid()', []);
    res.status(201).json(result[0]);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
