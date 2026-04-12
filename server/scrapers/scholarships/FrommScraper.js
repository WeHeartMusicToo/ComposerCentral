const BaseScraper = require('../BaseScraper');
const db = require('../../db');

/**
 * Fromm Music Foundation commissions & grants scraper
 * Source: https://frommfoundation.fas.harvard.edu
 * Type: Static HTML — easy to scrape
 */
class FrommScraper extends BaseScraper {
  constructor() {
    super('fromm-foundation', 'https://frommfoundation.fas.harvard.edu');
  }

  async scrape() {
    let itemsFound = 0;
    let itemsAdded = 0;
    let itemsUpdated = 0;

    try {
      const $ = await this.fetchPage(`${this.sourceUrl}/fromm-music-foundation-commissions`);

      // TODO: Implement parsing — Fromm awards $12,000 commissions, 14/year
      console.log(`[${this.name}] Scraper template ready — implement selectors after inspecting live site`);
      await this.logScrapeComplete(itemsFound, itemsAdded, itemsUpdated);
    } catch (err) {
      await this.logScrapeError(err);
      throw err;
    }

    return { found: itemsFound, added: itemsAdded, updated: itemsUpdated };
  }
}

module.exports = FrommScraper;
