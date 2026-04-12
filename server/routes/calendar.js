const express = require('express');
const router = express.Router();
const db = require('../db');

// GET /api/calendar - Unified calendar feed
router.get('/', async (req, res, next) => {
  try {
    const { start_date, end_date } = req.query;
    const events = [];

    // Scholarship deadlines
    const scholarships = db.query(
      `SELECT id, program_name as title, deadline as date, 'scholarship_deadline' as type, organization as subtitle
       FROM scholarships WHERE is_active = 1 AND deadline IS NOT NULL
       ${start_date ? 'AND deadline >= ?' : ''}
       ${end_date ? `AND deadline <= ?` : ''}
       ORDER BY deadline`,
      [start_date, end_date].filter(Boolean)
    );
    events.push(...scholarships);

    // Commission deadlines
    const commissions = db.query(
      `SELECT id, title, deadline as date, 'commission_deadline' as type, organization as subtitle
       FROM commissions WHERE is_active = 1 AND deadline IS NOT NULL
       ${start_date ? 'AND deadline >= ?' : ''}
       ${end_date ? `AND deadline <= ?` : ''}
       ORDER BY deadline`,
      [start_date, end_date].filter(Boolean)
    );
    events.push(...commissions);

    // Events
    const eventsList = db.query(
      `SELECT id, title, event_date as date, 'event' as type, host_organization as subtitle, event_type
       FROM events WHERE is_approved = 1 AND event_date IS NOT NULL
       ${start_date ? 'AND event_date >= ?' : ''}
       ${end_date ? `AND event_date <= ?` : ''}
       ORDER BY event_date`,
      [start_date, end_date].filter(Boolean)
    );
    events.push(...eventsList);

    // Sort all by date
    events.sort((a, b) => new Date(a.date) - new Date(b.date));

    res.json({ data: events });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
