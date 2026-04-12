const cron = require('node-cron');

// Commission scrapers
const ACOScraper = require('./commissions/ACOScraper');
const ComposersForumScraper = require('./commissions/ComposersForumScraper');
const ScorefolioScraper = require('./commissions/ScorefolioScraper');
const NewMusicUSAScraper = require('./commissions/NewMusicUSAScraper');
const MusicalChairsScraper = require('./commissions/MusicalChairsScraper');

// Scholarship scrapers
const NafmeScraper = require('./scholarships/NafmeScraper');
const ASCAPScraper = require('./scholarships/ASCAPScraper');
const FrommScraper = require('./scholarships/FrommScraper');

// Event scrapers
const MeetupScraper = require('./events/MeetupScraper');
const EventbriteScraper = require('./events/EventbriteScraper');

// Job scrapers
const HigherEdJobsScraper = require('./jobs/HigherEdJobsScraper');

const scrapers = {
  commissions: [
    new ACOScraper(),
    new ComposersForumScraper(),
    new ScorefolioScraper(),
    new NewMusicUSAScraper(),
    new MusicalChairsScraper(),
  ],
  scholarships: [
    new NafmeScraper(),
    new ASCAPScraper(),
    new FrommScraper(),
  ],
  events: [
    new MeetupScraper(),
    new EventbriteScraper(),
  ],
  jobs: [
    new HigherEdJobsScraper(),
  ],
};

async function runScraperGroup(group) {
  const groupScrapers = scrapers[group];
  if (!groupScrapers) {
    console.error(`Unknown scraper group: ${group}`);
    return;
  }

  console.log(`\n=== Running ${group} scrapers ===`);
  for (const scraper of groupScrapers) {
    try {
      await scraper.run();
    } catch (err) {
      console.error(`[${scraper.name}] Failed:`, err.message);
    }
    // Respectful delay between scrapers
    await new Promise(resolve => setTimeout(resolve, 5000));
  }
  console.log(`=== ${group} scrapers complete ===\n`);
}

async function runAllScrapers() {
  console.log('\n========================================');
  console.log('  ComposerCentral — Running All Scrapers');
  console.log('========================================\n');

  const groups = ['commissions', 'scholarships', 'events', 'jobs'];
  for (const group of groups) {
    await runScraperGroup(group);
  }

  console.log('All scrapers complete.');
}

function startScheduler() {
  console.log('Starting scraper scheduler...');

  // Commissions: daily at 6 AM
  cron.schedule('0 6 * * *', () => {
    console.log('Scheduled run: commissions');
    runScraperGroup('commissions');
  });

  // Scholarships: daily at 7 AM
  cron.schedule('0 7 * * *', () => {
    console.log('Scheduled run: scholarships');
    runScraperGroup('scholarships');
  });

  // Events: twice daily at 8 AM and 6 PM
  cron.schedule('0 8,18 * * *', () => {
    console.log('Scheduled run: events');
    runScraperGroup('events');
  });

  // Jobs: daily at 9 AM
  cron.schedule('0 9 * * *', () => {
    console.log('Scheduled run: jobs');
    runScraperGroup('jobs');
  });

  console.log('Scraper schedule:');
  console.log('  Commissions:  daily at 6:00 AM');
  console.log('  Scholarships: daily at 7:00 AM');
  console.log('  Events:       twice daily at 8:00 AM & 6:00 PM');
  console.log('  Jobs:         daily at 9:00 AM');
}

module.exports = { startScheduler, runAllScrapers, runScraperGroup };
