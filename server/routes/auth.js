const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('../db');
const { authenticate } = require('../middleware/auth');

// POST /api/auth/register
router.post('/register', async (req, res, next) => {
  try {
    const { email, password, display_name, school, degree_program, graduation_year, interests } = req.body;

    // Check if email exists
    const existing = db.query('SELECT id FROM users WHERE email = ?', [email]);
    if (existing.length > 0) {
      return res.status(400).json({ error: 'Email already registered' });
    }

    const password_hash = await bcrypt.hash(password, 12);

    const result = db.query(
      `INSERT INTO users (email, password_hash, display_name, school, degree_program, graduation_year, interests)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [email, password_hash, display_name, school, degree_program, graduation_year, interests || []]
    );
    const user = db.query('SELECT id, email, display_name, school, degree_program, graduation_year, interests, created_at FROM users WHERE id = last_insert_rowid()', []);

    const token = jwt.sign({ id: user.id, email: user.email, is_admin: false }, process.env.JWT_SECRET, { expiresIn: '7d' });

    res.status(201).json({ user, token });
  } catch (err) {
    next(err);
  }
});

// POST /api/auth/login
router.post('/login', async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const user = db.query('SELECT * FROM users WHERE email = ?', [email]);
    if (user.length === 0) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    const userData = user[0];
    const validPassword = await bcrypt.compare(password, userData.password_hash);
    if (!validPassword) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    // Update last login
    db.query('UPDATE users SET last_login = datetime(\'now\') WHERE id = ?', [userData.id]);

    const token = jwt.sign({ id: userData.id, email: userData.email, is_admin: userData.is_admin }, process.env.JWT_SECRET, { expiresIn: '7d' });

    const { password_hash, ...userWithoutPassword } = userData;
    res.json({ user: userWithoutPassword, token });
  } catch (err) {
    next(err);
  }
});

// GET /api/auth/me - Get current user
router.get('/me', authenticate, async (req, res, next) => {
  try {
    const result = db.query(
      'SELECT id, email, display_name, school, degree_program, graduation_year, interests, is_admin, created_at, last_login FROM users WHERE id = ?',
      [req.user.id]
    );
    if (result.length === 0) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json(result[0]);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
