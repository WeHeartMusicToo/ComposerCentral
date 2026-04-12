const express = require('express');
const router = express.Router();
const { authenticate, requireAdmin } = require('../middleware/auth');

// POST /api/scrape/:source - Trigger a specific scraper (admin only)
router.post('/:source', authenticate, requireAdmin, async (req, res, next) => {
  try {
    const { source } = req.params;
    // TODO: Implement scraper triggering via Bull queue
    res.json({ message: `Scraper for ${source} queued`, status: 'queued' });
  } catch (err) {
    next(err);
  }
});

// GET /api/scrape/status - Get scraper status
router.get('/status', authenticate, requireAdmin, async (req, res, next) => {
  try {
    const db = require('../db');
    const result = db.query(
      'SELECT * FROM scrape_log ORDER BY started_at DESC LIMIT 50',
      []
    );
    res.json({ data: result });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
