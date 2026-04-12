const BaseScraper = require('../BaseScraper');
const db = require('../../db');

/**
 * American Composers Orchestra / EarShot scraper
 * Source: https://www.americancomposers.org
 * Type: Static HTML (non-profit) — lower legal risk
 */
class ACOScraper extends BaseScraper {
  constructor() {
    super('aco-earshot', 'https://www.americancomposers.org');
  }

  async scrape() {
    let itemsFound = 0;
    let itemsAdded = 0;
    let itemsUpdated = 0;

    try {
      const $ = await this.fetchPage(`${this.sourceUrl}/earshot-composer-incubator/`);

      // TODO: Implement actual selectors after inspecting live site structure
      // Pattern: find opportunity listings on the page, extract title/deadline/description
      //
      // $('article.opportunity, .call-for-scores').each((i, el) => {
      //   const title = $(el).find('h2, h3').text().trim();
      //   const deadline = $(el).find('.deadline').text().trim();
      //   const description = $(el).find('p').text().trim();
      //   const link = $(el).find('a').attr('href');
      //
      //   if (title) {
      //     this.results.push({
      //       organization: 'American Composers Orchestra',
      //       title,
      //       opportunity_type: 'call_for_scores',
      //       deadline: this.parseDate(deadline),
      //       instrumentation: 'Orchestra',
      //       description,
      //       application_url: link?.startsWith('http') ? link : `${this.sourceUrl}${link}`,
      //       source_url: this.sourceUrl,
      //     });
      //     itemsFound++;
      //   }
      // });

      // Upsert results
      for (const item of this.results) {
        const existing = await db.query(
          'SELECT id FROM commissions WHERE organization = $1 AND title = $2',
          [item.organization, item.title]
        );

        if (existing.rows.length > 0) {
          await db.query(
            `UPDATE commissions SET deadline = $1, description = $2, application_url = $3,
             source_url = $4, last_scraped = NOW(), updated_at = NOW() WHERE id = $5`,
            [item.deadline, item.description, item.application_url, item.source_url, existing.rows[0].id]
          );
          itemsUpdated++;
        } else {
          await db.query(
            `INSERT INTO commissions (organization, title, opportunity_type, deadline, instrumentation, description, application_url, source_url, last_scraped)
             VALUES ($1, $2, $3, $4, $5, $6, $7, $8, NOW())`,
            [item.organization, item.title, item.opportunity_type, item.deadline, item.instrumentation, item.description, item.application_url, item.source_url]
          );
          itemsAdded++;
        }
        await this.delay(1000);
      }

      await this.logScrapeComplete(itemsFound, itemsAdded, itemsUpdated);
    } catch (err) {
      await this.logScrapeError(err);
      throw err;
    }

    return { found: itemsFound, added: itemsAdded, updated: itemsUpdated };
  }
}

module.exports = ACOScraper;
