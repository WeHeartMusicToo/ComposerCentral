const express = require('express');
const router = express.Router();
const db = require('../db');
const { authenticate } = require('../middleware/auth');

// PUT /api/users/profile - Update profile
router.put('/profile', authenticate, async (req, res, next) => {
  try {
    const { display_name, school, degree_program, graduation_year, interests, email_digest } = req.body;

    db.query(
      `UPDATE users SET display_name = ?, school = ?, degree_program = ?, graduation_year = ?, interests = ?, email_digest = ?, updated_at = datetime('now')
       WHERE id = ?`,
      [display_name, school, degree_program, graduation_year, interests || [], email_digest, req.user.id]
    );

    const result = db.query('SELECT id, email, display_name, school, degree_program, graduation_year, interests, email_digest FROM users WHERE id = ?', [req.user.id]);
    res.json(result[0]);
  } catch (err) {
    next(err);
  }
});

// GET /api/users/saved - Get saved items
router.get('/saved', authenticate, async (req, res, next) => {
  try {
    const result = db.query(
      'SELECT * FROM saved_items WHERE user_id = ? ORDER BY saved_at DESC',
      [req.user.id]
    );
    res.json(result);
  } catch (err) {
    next(err);
  }
});

// POST /api/users/saved - Save an item
router.post('/saved', authenticate, async (req, res, next) => {
  try {
    const { item_type, item_id } = req.body;
    const result = db.query(
      'INSERT OR IGNORE INTO saved_items (user_id, item_type, item_id) VALUES (?, ?, ?)',
      [req.user.id, item_type, item_id]
    );
    const saved = db.query('SELECT * FROM saved_items WHERE user_id = ? AND item_type = ? AND item_id = ?', [req.user.id, item_type, item_id]);
    res.status(201).json(saved[0] || { message: 'Already saved' });
  } catch (err) {
    next(err);
  }
});

// DELETE /api/users/saved/:item_type/:item_id - Remove saved item
router.delete('/saved/:item_type/:item_id', authenticate, async (req, res, next) => {
  try {
    db.query(
      'DELETE FROM saved_items WHERE user_id = ? AND item_type = ? AND item_id = ?',
      [req.user.id, req.params.item_type, req.params.item_id]
    );
    res.json({ message: 'Removed' });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
