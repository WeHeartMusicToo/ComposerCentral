const cheerio = require('cheerio');
const db = require('../db');

class BaseScraper {
  constructor(name, sourceUrl) {
    this.name = name;
    this.sourceUrl = sourceUrl;
    this.results = [];
    this.startTime = null;
  }

  // Rate limiting - wait between requests
  async delay(ms = 2500) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  // Fetch a page with Cheerio (static HTML)
  async fetchPage(url) {
    const response = await fetch(url, {
      headers: {
        'User-Agent': 'ComposerCentral Bot (educational aggregator; contact@composercentral.com)',
        'Accept': 'text/html,application/xhtml+xml',
      },
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }

    const html = await response.text();
    return cheerio.load(html);
  }

  // Fetch with Puppeteer (JS-rendered pages)
  async fetchWithBrowser(url) {
    const puppeteer = require('puppeteer-core');
    const browser = await puppeteer.launch({
      headless: 'new',
      args: ['--no-sandbox', '--disable-setuid-sandbox'],
    });

    try {
      const page = await browser.newPage();
      await page.setUserAgent('ComposerCentral Bot (educational aggregator; contact@composercentral.com)');
      await page.goto(url, { waitUntil: 'networkidle2', timeout: 30000 });
      const html = await page.content();
      return cheerio.load(html);
    } finally {
      await browser.close();
    }
  }

  // Check robots.txt before scraping
  async checkRobotsTxt(baseUrl) {
    try {
      const response = await fetch(`${baseUrl}/robots.txt`);
      if (response.ok) {
        const text = await response.text();
        console.log(`[${this.name}] robots.txt found at ${baseUrl}`);
        return text;
      }
    } catch (err) {
      console.log(`[${this.name}] No robots.txt at ${baseUrl}`);
    }
    return null;
  }

  // Parse date strings into YYYY-MM-DD
  parseDate(dateStr) {
    if (!dateStr) return null;
    try {
      const date = new Date(dateStr);
      return isNaN(date.getTime()) ? null : date.toISOString().split('T')[0];
    } catch {
      return null;
    }
  }

  // Log scrape attempt to database
  async logScrapeStart() {
    this.startTime = Date.now();
    console.log(`[${this.name}] Starting scrape of ${this.sourceUrl}`);
  }

  async logScrapeComplete(itemsFound, itemsAdded, itemsUpdated) {
    const duration = Date.now() - this.startTime;
    try {
      await db.query(
        `INSERT INTO scrape_log (source_name, source_url, status, items_found, items_added, items_updated, duration_ms, completed_at)
         VALUES ($1, $2, 'success', $3, $4, $5, $6, NOW())`,
        [this.name, this.sourceUrl, itemsFound, itemsAdded, itemsUpdated, duration]
      );
    } catch (err) {
      console.error(`[${this.name}] Failed to log scrape:`, err.message);
    }
    console.log(`[${this.name}] Completed: ${itemsFound} found, ${itemsAdded} added, ${itemsUpdated} updated (${duration}ms)`);
  }

  async logScrapeError(error) {
    const duration = Date.now() - (this.startTime || Date.now());
    try {
      await db.query(
        `INSERT INTO scrape_log (source_name, source_url, status, error_message, duration_ms, completed_at)
         VALUES ($1, $2, 'error', $3, $4, NOW())`,
        [this.name, this.sourceUrl, error.message, duration]
      );
    } catch (err) {
      console.error(`[${this.name}] Failed to log error:`, err.message);
    }
    console.error(`[${this.name}] Error: ${error.message}`);
  }

  // Override in each scraper subclass
  async scrape() {
    throw new Error('scrape() must be implemented by subclass');
  }

  // Main entry point
  async run() {
    await this.logScrapeStart();
    try {
      const result = await this.scrape();
      return result;
    } catch (err) {
      await this.logScrapeError(err);
      throw err;
    }
  }
}

module.exports = BaseScraper;
