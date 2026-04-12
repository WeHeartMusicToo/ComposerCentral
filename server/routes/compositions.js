const express = require('express');
const router = express.Router();
const db = require('../db');
const { authenticate, optionalAuth } = require('../middleware/auth');

// GET /api/compositions
router.get('/', async (req, res, next) => {
  try {
    const { genre, instrumentation, featured, search, sort = 'created_at', order = 'DESC', page = 1, limit = 20 } = req.query;
    const offset = (page - 1) * limit;
    let query = 'SELECT c.*, u.display_name as composer_name, u.school FROM compositions c JOIN users u ON c.user_id = u.id WHERE 1=1';
    const params = [];
    let paramIndex = 1;

    if (genre) {
      query += ` AND c.genre_tags LIKE $${paramIndex}`;
      params.push(`%"${genre}"%`);
      paramIndex++;
    }

    if (instrumentation) {
      query += ` AND c.instrumentation LIKE $${paramIndex}`;
      params.push(`%"${instrumentation}"%`);
      paramIndex++;
    }

    if (featured === 'true') {
      query += ` AND c.is_featured = 1`;
    }

    if (search) {
      query += ` AND (c.title LIKE $${paramIndex} OR c.program_note LIKE $${paramIndex})`;
      params.push(`%${search}%`);
      paramIndex++;
    }

    const allowedSorts = ['created_at', 'like_count', 'view_count', 'title'];
    const sortCol = allowedSorts.includes(sort) ? sort : 'created_at';
    const sortOrder = order.toUpperCase() === 'DESC' ? 'DESC' : 'ASC';
    query += ` ORDER BY c.${sortCol} ${sortOrder}`;
    query += ` LIMIT $${paramIndex} OFFSET $${paramIndex + 1}`;
    params.push(limit, offset);

    const result = db.query(query, params);
    const countResult = db.query('SELECT COUNT(*) as count FROM compositions');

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

// GET /api/compositions/:id
router.get('/:id', optionalAuth, async (req, res, next) => {
  try {
    db.query('UPDATE compositions SET view_count = view_count + 1 WHERE id = $1', [req.params.id]);

    const result = db.query(
      `SELECT c.*, u.display_name as composer_name, u.school
       FROM compositions c JOIN users u ON c.user_id = u.id
       WHERE c.id = $1`,
      [req.params.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Composition not found' });
    }

    const feedback = db.query(
      `SELECT cf.*, u.display_name FROM composition_feedback cf
       JOIN users u ON cf.user_id = u.id
       WHERE cf.composition_id = $1 AND cf.is_approved = 1
       ORDER BY cf.created_at DESC`,
      [req.params.id]
    );

    let userLiked = false;
    if (req.user) {
      const likeCheck = db.query(
        'SELECT id FROM composition_likes WHERE composition_id = $1 AND user_id = $2',
        [req.params.id, req.user.id]
      );
      userLiked = likeCheck.rows.length > 0;
    }

    res.json({
      ...result.rows[0],
      feedback: feedback.rows,
      user_liked: userLiked,
    });
  } catch (err) {
    next(err);
  }
});

// POST /api/compositions - Submit a composition
router.post('/', authenticate, async (req, res, next) => {
  try {
    const { title, program_note, instrumentation, duration_seconds, year_composed, genre_tags, score_file_url, audio_url, video_url } = req.body;

    const result = db.query(
      `INSERT INTO compositions (user_id, title, program_note, instrumentation, duration_seconds, year_composed, genre_tags, score_file_url, audio_url, video_url)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
       RETURNING *`,
      [req.user.id, title, program_note, instrumentation || [], duration_seconds, year_composed, genre_tags || [], score_file_url, audio_url, video_url]
    );

    res.status(201).json(result.rows[0]);
  } catch (err) {
    next(err);
  }
});

// POST /api/compositions/:id/like - Toggle like
router.post('/:id/like', authenticate, async (req, res, next) => {
  try {
    const existing = db.query(
      'SELECT id FROM composition_likes WHERE composition_id = $1 AND user_id = $2',
      [req.params.id, req.user.id]
    );

    if (existing.rows.length > 0) {
      db.query('DELETE FROM composition_likes WHERE composition_id = $1 AND user_id = $2', [req.params.id, req.user.id]);
      db.query('UPDATE compositions SET like_count = like_count - 1 WHERE id = $1', [req.params.id]);
      res.json({ liked: false });
    } else {
      db.query('INSERT INTO composition_likes (composition_id, user_id) VALUES ($1, $2)', [req.params.id, req.user.id]);
      db.query('UPDATE compositions SET like_count = like_count + 1 WHERE id = $1', [req.params.id]);
      res.json({ liked: true });
    }
  } catch (err) {
    next(err);
  }
});

// POST /api/compositions/:id/feedback - Submit feedback
router.post('/:id/feedback', authenticate, async (req, res, next) => {
  try {
    const { comment } = req.body;
    const result = db.query(
      `INSERT INTO composition_feedback (composition_id, user_id, comment, is_approved)
       VALUES ($1, $2, $3, 0)
       RETURNING *`,
      [req.params.id, req.user.id, comment]
    );
    res.status(201).json({ message: 'Feedback submitted for moderation', feedback: result.rows[0] });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
