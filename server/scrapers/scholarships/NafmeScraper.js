const BaseScraper = require('../BaseScraper');
const db = require('../../db');

/**
 * NAFME (National Association for Music Education) scholarships scraper
 * Source: https://nafme.org/student-opportunities/scholarships
 * Type: Static HTML, non-profit — lower legal risk
 */
class NafmeScraper extends BaseScraper {
  constructor() {
    super('nafme-scholarships', 'https://nafme.org/student-opportunities/scholarships');
  }

  async scrape() {
    let itemsFound = 0;
    let itemsAdded = 0;
    let itemsUpdated = 0;

    try {
      const $ = await this.fetchPage(this.sourceUrl);

      // TODO: Implement parsing based on live NAFME site structure
      console.log(`[${this.name}] Scraper template ready — implement selectors after inspecting live site`);
      await this.logScrapeComplete(itemsFound, itemsAdded, itemsUpdated);
    } catch (err) {
      await this.logScrapeError(err);
      throw err;
    }

    return { found: itemsFound, added: itemsAdded, updated: itemsUpdated };
  }
}

module.exports = NafmeScraper;
