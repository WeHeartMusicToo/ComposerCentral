require('dotenv').config({ path: '../.env' });
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const path = require('path');
const { initDb } = require('./db');

// Import routes
const scholarshipsRouter = require('./routes/scholarships');
const commissionsRouter = require('./routes/commissions');
const jobsRouter = require('./routes/jobs');
const eventsRouter = require('./routes/events');
const programsRouter = require('./routes/programs');
const compositionsRouter = require('./routes/compositions');
const discordRouter = require('./routes/discord');
const resourcesRouter = require('./routes/resources');
const calendarRouter = require('./routes/calendar');
const authRouter = require('./routes/auth');
const usersRouter = require('./routes/users');
const scrapeRouter = require('./routes/scrape');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(helmet());
app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173', credentials: true }));
app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve uploaded files
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// API Routes
app.use('/api/scholarships', scholarshipsRouter);
app.use('/api/commissions', commissionsRouter);
app.use('/api/jobs', jobsRouter);
app.use('/api/events', eventsRouter);
app.use('/api/programs', programsRouter);
app.use('/api/compositions', compositionsRouter);
app.use('/api/discord', discordRouter);
app.use('/api/resources', resourcesRouter);
app.use('/api/calendar', calendarRouter);
app.use('/api/auth', authRouter);
app.use('/api/users', usersRouter);
app.use('/api/scrape', scrapeRouter);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Serve React app in production
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, '../client/dist')));
  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '../client/dist/index.html'));
  });
}

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.status || 500).json({
    error: {
      message: err.message || 'Internal Server Error',
      ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
    }
  });
});

// Initialize database then start server
initDb().then(() => {
  app.listen(PORT, () => {
    console.log(`ComposerCentral API running on port ${PORT}`);
    console.log(`Database: SQLite`);
  });
}).catch(err => {
  console.error('Failed to initialize database:', err);
  process.exit(1);
});

module.exports = app;
