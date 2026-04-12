const BaseScraper = require('../BaseScraper');
const db = require('../../db');

/**
 * American Composers Forum opportunities scraper
 * Source: https://composersforum.org/opportunities
 * Type: Database-driven — may need Puppeteer for JS rendering
 */
class ComposersForumScraper extends BaseScraper {
  constructor() {
    super('composers-forum', 'https://composersforum.org/opportunities');
  }

  async scrape() {
    let itemsFound = 0;
    let itemsAdded = 0;
    let itemsUpdated = 0;

    try {
      // Try static fetch first; fall back to Puppeteer if needed
      const $ = await this.fetchPage(this.sourceUrl);

      // TODO: Implement parsing based on live site structure
      // ACF lists: Commissions, Grants, Residencies, Fellowships, Calls for scores
      // Each listing has: title, organization, deadline, type, description

      console.log(`[${this.name}] Scraper template ready — implement selectors after inspecting live site`);
      await this.logScrapeComplete(itemsFound, itemsAdded, itemsUpdated);
    } catch (err) {
      await this.logScrapeError(err);
      throw err;
    }

    return { found: itemsFound, added: itemsAdded, updated: itemsUpdated };
  }
}

module.exports = ComposersForumScraper;
