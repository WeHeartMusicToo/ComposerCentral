# ComposerCentral — Step-by-Step Implementation Plan

**Priority order: ship what makes the portal valuable first, polish later.**

---

## Priority Logic

The features that make this portal worth visiting are the ones where data is hardest to find elsewhere. A student can Google "composition jobs" and land on Indeed — but nobody aggregates commissions, calls for scores, or composition-specific scholarships in one place. Those come first. Community features (showcase, Discord, user accounts) come after there's content worth coming back to.

---

## Step 1: Project Setup & Database Foundation
**Timeline: ~3 days**

What we're building: The skeleton that everything else plugs into.

Tasks:
- Initialize the monorepo: React (Vite) client + Express server
- Set up PostgreSQL with Docker Compose for local development
- Create the full database schema — all 10 tables at once (scholarships, commissions, jobs, events, programs, discord_servers, resources, compositions, users, saved_items, composition_feedback)
- Set up database migrations (using node-pg-migrate or Knex)
- Build a basic Express API structure with route stubs for each section
- Set up the React app shell with routing (React Router) and the sidebar navigation
- Configure environment variables, .gitignore, ESLint, Prettier

**Deliverable:** A running app with empty pages you can click between, backed by a real database with all tables created.

---

## Step 2: Scraping Infrastructure
**Timeline: ~3 days**

What we're building: The engine that populates the portal with data.

Tasks:
- Install and configure Puppeteer (for JS-rendered sites) and Cheerio (for static HTML)
- Build a base scraper class with shared utilities: rate limiting (2-3 sec between requests), retry logic, error logging, robots.txt checking
- Set up a scraping job runner (node-cron for scheduled runs, or Bull + Redis for more control)
- Create a `scrape_log` table to track when each source was last scraped, success/failure, and error messages
- Build a simple admin endpoint to trigger scrapers manually during development

**Deliverable:** A reusable scraping framework where adding a new source means writing one file with a parse function.

---

## Step 3: Commissions & Calls for Scores (THE differentiator)
**Timeline: ~5 days**

Why first: This is the single most valuable section. Nobody else aggregates this. It's what will make people bookmark the site.

**Scrapers to build (in order of ease):**
1. American Composers Orchestra / EarShot — static HTML, straightforward
2. Fromm Foundation commissions — static HTML
3. American Composers Forum (composersforum.org/opportunities) — database-driven, may need Puppeteer
4. Composerssite.com — user-submitted opportunities
5. NewMusicUSA — mix of static and dynamic
6. Musical Chairs (musicalchairs.info/composer/competitions) — competitions
7. Scorefolio (scorefol.io/opportunities)
8. PRXLUDES (prxludes.net/opportunities)
9. Society of Composers, Inc. — WordPress site

**Frontend tasks:**
- Build the Commissions listing page with cards (type, org, deadline, award, instrumentation)
- Filter bar: All / Commissions / Calls for Scores / Competitions / Residencies
- Sort by: deadline (soonest first), award amount, date posted
- Search within commissions
- Individual commission detail page

**API tasks:**
- `GET /api/commissions` — list with filtering and pagination
- `GET /api/commissions/:id` — single commission detail

**Deliverable:** A fully functional Commissions page with real scraped data from 5+ sources.

---

## Step 4: Scholarships & Grants
**Timeline: ~5 days**

Why next: Second highest value. Composition-specific scholarships are scattered everywhere — centralizing them is a major draw.

**Scrapers to build:**
1. Fromm Foundation (already partially done from Step 3)
2. NAFME (nafme.org/student-opportunities/scholarships) — static, non-profit
3. ASCAP Foundation (ascapfoundation.org/programs/scholarships) — may need Puppeteer
4. American Composers Forum (reuse Step 3 scraper, filter for grants/fellowships)
5. CampusReel (campusreel.org) — database-driven
6. BMI Foundation (bmifoundation.org) — JS-rendered, harder

**Frontend tasks:**
- Scholarship listing page with cards (org, program name, amount, deadline, eligibility)
- Filter bar: degree level (Undergrad / Grad / DMA / Open), discipline focus
- Sort by: deadline, amount
- Search
- Detail page per scholarship

**API tasks:**
- `GET /api/scholarships` — list with filtering and pagination
- `GET /api/scholarships/:id` — detail

**Deliverable:** Scholarships page with real data, filterable by degree level and deadline.

---

## Step 5: School Directory / Program Finder
**Timeline: ~4 days**

Why now: Students choosing where to study is a high-intent use case. This section has the most stable data (programs don't change week-to-week) so it's lower maintenance once built.

**Data collection:**
- Scrape the NASM directory (nasm.arts-accredit.org) — public accreditation data, static HTML
- Enrich with manual data for top 20-30 programs (faculty, specializations, tuition, audition info) from individual school websites
- This is a one-time heavy scrape with periodic updates (monthly)

**Frontend tasks:**
- Program listing with cards (institution, location, degrees, specializations, NASM status)
- Filters: state/region, degree level, institution type (conservatory/university/liberal arts), specialization
- Map view (optional — nice to have, use Mapbox or Leaflet)
- Detail page per program with all enrichment data

**API tasks:**
- `GET /api/programs` — list with filtering
- `GET /api/programs/:id` — detail

**Deliverable:** Searchable directory of US composition programs with NASM data and enriched profiles for top schools.

---

## Step 6: Jobs Section
**Timeline: ~4 days**

Why here: Jobs are valuable but harder to scrape legally. We'll build a hybrid approach.

**Data strategy (legal-first):**
- Scrape niche boards that are more permissive: HigherEdJobs music faculty listings, college department career pages
- Build a "submit a job" form for employers/institutions to post directly
- Create pre-built search links that open Indeed/LinkedIn with composition-specific queries (not scraping — just linking out)
- Reach out to College Music Society about a data partnership (manual step, not code)

**Frontend tasks:**
- Job listing page with cards (title, institution, type, location, salary, posted date)
- Filters: position type (faculty/contract/freelance), location, specialization
- "Submit a Job" form
- "Search on Indeed" / "Search on LinkedIn" outbound link buttons

**API tasks:**
- `GET /api/jobs` — list with filtering
- `POST /api/jobs` — submit a job (goes to moderation queue)

**Deliverable:** Jobs page with scraped niche-board data, user submissions, and outbound links to major job boards.

---

## Step 7: Events & Meetups
**Timeline: ~4 days**

Why here: Events are time-sensitive and drive repeat visits. The APIs (Meetup, Eventbrite) are the most legal and reliable data sources we have.

**Data collection:**
- Integrate Meetup.com API — filter for music composition, new music, contemporary classical keywords
- Integrate Eventbrite API — same keyword filtering
- Scrape a handful of college music department event pages (static HTML)
- Build a "submit an event" form

**Frontend tasks:**
- Event listing with date badges, type indicators, location, attendee counts
- Filters: type (meetup/workshop/conference/concert), location/state
- Calendar view (react-big-calendar or FullCalendar) pulling from all sections (events + scholarship deadlines + commission deadlines + program application deadlines)
- "Submit an Event" form

**API tasks:**
- `GET /api/events` — list with filtering
- `POST /api/events` — submit (moderation queue)
- `GET /api/calendar` — unified feed across all deadline types

**Deliverable:** Events page + unified calendar view showing everything with a date across the whole portal.

---

## Step 8: User Accounts & Authentication
**Timeline: ~4 days**

Why now (not earlier): The portal needs content before user accounts matter. Nobody signs up for an empty site. By this point we have 5 data-rich sections.

**Tasks:**
- Set up Passport.js with local strategy (email/password) + JWT tokens
- User registration and login pages
- User profile page: name, school, degree program, graduation year, interests (tag picker)
- Password hashing (bcrypt), email verification flow
- Session management (JWT in httpOnly cookies)

**Bookmark/save system:**
- "Save" button on every scholarship, commission, job, event, and program card
- `GET /api/users/:id/saved` — list all saved items
- Saved items dashboard on profile page, grouped by type

**Deliverable:** Working auth system with profiles and the ability to save/bookmark any listing.

---

## Step 9: Composition Showcase
**Timeline: ~5 days**

Why here: This is the community-building feature. It requires user accounts (Step 8) and benefits from having existing content that draws people in first.

**Tasks:**
- Score upload: PDF upload to server (or S3/Cloudflare R2), store URL in database
- Audio/video embed: paste a SoundCloud/YouTube/Vimeo/Bandcamp link, extract embed code
- Submission form: title, program note, instrumentation tags, duration, year, genre tags, score PDF, audio/video links
- Browse page: grid of composition cards with score preview placeholder, play button, genre/instrumentation badges, view/like counts
- Filters: genre, instrumentation, school, featured
- Individual composition page: embedded player, score viewer (PDF.js), program note, composer info
- Like system (one like per user per composition)
- Featured flag (admin can mark compositions as featured)
- Moderation: feedback/comments go through approval queue

**API tasks:**
- `GET /api/compositions` — list with filtering
- `GET /api/compositions/:id` — detail
- `POST /api/compositions` — submit (requires auth)
- `POST /api/compositions/:id/like` — toggle like
- `POST /api/compositions/:id/feedback` — submit comment (moderation queue)

**Deliverable:** A working showcase where logged-in users can upload compositions with scores and audio, and anyone can browse and filter.

---

## Step 10: Discord Directory & Resource Library
**Timeline: ~3 days**

Why last among core features: These are the simplest sections. Discord is manually curated. Resources start as a small content library.

**Discord directory:**
- Seed with 10-15 known composition Discord servers (manually collected)
- Simple listing page with server name, description, member count, focus tags, invite link
- "Submit a Server" form for community additions
- No scraping needed — Discord prohibits it

**Resource library:**
- Write or curate 10 initial articles (can be done in parallel with development):
  - "How to get your first commission"
  - "Choosing a composition program: what to look for"
  - "Notation software compared: Dorico vs. Sibelius vs. MuseScore"
  - "Building a composition portfolio"
  - "ASCAP vs. BMI: which to join and why"
  - "How to write a program note"
  - "Freelancing as a composer: getting started"
  - "Film scoring careers: a practical guide"
  - "Grant writing for composers"
  - "Essential orchestration resources"
- Article listing page with category filters
- Individual article page (render markdown)

**Deliverable:** Both sections live with seed content and community submission forms.

---

## Step 11: Polish, SEO & Email Digest
**Timeline: ~4 days**

**Polish:**
- Mobile-responsive design pass across all pages
- Loading states and skeleton screens
- Error handling (scraper failures, empty states)
- Accessibility audit (keyboard navigation, screen reader support, color contrast)
- Performance: lazy loading images, pagination tuning, database query optimization

**SEO:**
- Server-side rendering or pre-rendering for key pages (consider migrating to Next.js, or add prerender middleware)
- Meta tags, Open Graph tags for social sharing
- Sitemap.xml generation
- Structured data (JSON-LD) for scholarships, jobs, events, programs

**Email digest:**
- Weekly email to users who opt in
- Matches new listings against user's saved interests (degree level, specializations, location)
- Uses a simple email service (SendGrid, Resend, or AWS SES)
- Unsubscribe link in every email

**Deliverable:** A polished, SEO-optimized portal with weekly email notifications.

---

## Step 12: Beta Launch & Feedback
**Timeline: ~3 days**

**Tasks:**
- Deploy to production (Railway, Render, or Vercel + separate API server)
- Set up monitoring (scraper health checks, uptime monitoring, error tracking with Sentry)
- Recruit 20-30 beta testers from composition programs (Reddit r/composer, Facebook groups, personal network)
- Collect feedback via a simple in-app feedback form
- Fix critical bugs and UX issues from beta feedback
- Soft launch — share on composition communities

**Deliverable:** Live portal with real users providing feedback.

---

## Post-Launch Roadmap (Future Steps)

These come after the core portal is stable and has users:

- **Community submission moderation dashboard** — Admin panel to approve/reject user-submitted jobs, events, Discord servers
- **Partnership outreach** — Contact ASCAP, BMI, College Music Society, NewMusicUSA for official data sharing
- **Competition tracker** — Dedicated filter/section for major competitions (Pulitzer, Rome Prize, Gaudeamus)
- **Faculty directory** — Cross-reference composition teachers across all programs
- **Mentorship matching** — Connect students with early-career composers
- **Notation software deals** — Student discounts for Dorico, Sibelius, MuseScore Pro
- **New music ensemble directory** — Groups that commission new works
- **Analytics dashboard** — Most searched programs, popular scholarships, trending compositions
- **Mobile app** — React Native, reuse API
- **Forum / discussion board** — Or lean into the Discord community instead

---

## Summary: What We're Building, In Order

| Step | Section | Timeline | Why This Order |
|------|---------|----------|----------------|
| 1 | Project setup & database | ~3 days | Foundation for everything |
| 2 | Scraping infrastructure | ~3 days | Engine that powers all data |
| 3 | **Commissions** | ~5 days | #1 differentiator — nobody else does this |
| 4 | **Scholarships** | ~5 days | #2 highest value for students |
| 5 | **Program Finder** | ~4 days | High-intent, stable data, low maintenance |
| 6 | **Jobs** | ~4 days | Valuable but harder to scrape; hybrid approach |
| 7 | **Events & Calendar** | ~4 days | Time-sensitive, drives repeat visits |
| 8 | User accounts | ~4 days | Portal has content now; accounts become useful |
| 9 | **Composition Showcase** | ~5 days | Community feature, needs accounts first |
| 10 | Discord + Resources | ~3 days | Simple sections, manual/curated content |
| 11 | Polish, SEO, email | ~4 days | Make it production-ready |
| 12 | Beta launch | ~3 days | Ship it |
| | **Total** | **~47 days** | |
