const BaseScraper = require('../BaseScraper');
const db = require('../../db');

/**
 * Scorefolio opportunities scraper
 * Source: https://scorefol.io/opportunities
 * Type: Database-driven
 */
class ScorefolioScraper extends BaseScraper {
  constructor() {
    super('scorefolio', 'https://scorefol.io/opportunities');
  }

  async scrape() {
    let itemsFound = 0;
    let itemsAdded = 0;
    let itemsUpdated = 0;

    try {
      const $ = await this.fetchPage(this.sourceUrl);

      // TODO: Implement parsing after inspecting live site
      console.log(`[${this.name}] Scraper template ready — implement selectors after inspecting live site`);
      await this.logScrapeComplete(itemsFound, itemsAdded, itemsUpdated);
    } catch (err) {
      await this.logScrapeError(err);
      throw err;
    }

    return { found: itemsFound, added: itemsAdded, updated: itemsUpdated };
  }
}

module.exports = ScorefolioScraper;
