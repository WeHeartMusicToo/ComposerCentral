require('dotenv').config({ path: '../../.env' });
const { runAllScrapers } = require('../scrapers/scheduler');

runAllScrapers()
  .then(() => {
    console.log('Done.');
    process.exit(0);
  })
  .catch(err => {
    console.error('Fatal error:', err);
    process.exit(1);
  });
