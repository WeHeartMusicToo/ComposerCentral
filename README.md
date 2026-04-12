# ComposerCentral

A web portal for music composition majors at US conservatories and universities. Aggregates scholarships, commissions, jobs, events, programs, and community resources into one searchable hub.

## Tech Stack

- **Frontend:** React (Vite)
- **Backend:** Node.js + Express
- **Database:** SQLite (via better-sqlite3) — upgrade to PostgreSQL when scaling
- **Scraping:** Puppeteer + Cheerio
- **Auth:** JWT (jsonwebtoken + bcryptjs)

## Getting Started

### Prerequisites

- Node.js 18+
- npm

No Docker or external database required — SQLite stores everything in a single file.

### Setup

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/composercentral.git
   cd composercentral
   ```

2. Copy environment variables:
   ```bash
   cp .env.example .env
   ```

3. Install dependencies:
   ```bash
   npm install
   cd client && npm install
   cd ../server && npm install
   cd ..
   ```

4. Run database migrations (creates composercentral.db):
   ```bash
   npm run db:migrate
   ```

5. Seed initial data (optional):
   ```bash
   npm run db:seed
   ```

6. Start the development servers:
   ```bash
   npm run dev
   ```

The client runs on http://localhost:5173 and the API on http://localhost:3001.

## Project Structure

```
composercentral/
├── client/              # React frontend (Vite)
│   ├── src/components/  # Shared UI components
│   └── src/pages/       # Route-level pages (10 sections)
├── server/              # Express API server
│   ├── routes/          # API endpoints (12 modules)
│   ├── middleware/       # Auth middleware
│   ├── scrapers/        # Web scraping modules
│   └── jobs/            # Scheduled tasks
├── database/            # Migrations and seeds
└── composercentral.db   # SQLite database (created after migration)
```

## Sections

1. **Scholarships** — Composition-specific financial aid
2. **Commissions & Calls for Scores** — The portal's key differentiator
3. **Jobs** — Teaching, film scoring, game audio, arranging
4. **Composition Showcase** — Student-submitted works with scores and audio
5. **Program Finder** — NASM-accredited composition programs
6. **Events & Meetups** — Via Meetup/Eventbrite APIs + community submissions
7. **Calendar** — Unified deadlines across all sections
8. **Resource Library** — Guides and tutorials
9. **Discord Directory** — Curated composition communities
10. **User Accounts** — Profiles, bookmarks, submissions

## Scraping

Run all scrapers manually:
```bash
npm run scrape
```

Scrapers run automatically on a daily cron schedule when the server is running.

## Future: Migrating to PostgreSQL

The project is designed for an easy switch to PostgreSQL when you need:
- True array columns (currently stored as JSON strings)
- Full-text search with tsvector (currently uses LIKE queries)
- Better concurrent write performance
- Production deployment on Railway/Render/Supabase

The `docker-compose.yml` file is included for when you're ready to make the switch.

## License

MIT
