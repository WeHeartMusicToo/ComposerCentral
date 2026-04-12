# ComposerCentral — Project Plan

**A web portal for music composition majors at US conservatories and universities**

---

## Vision

ComposerCentral is the one-stop hub that music composition students don't have yet. Right now, finding scholarships, commissions, jobs, and community means visiting dozens of scattered websites, following niche social media accounts, and relying on word-of-mouth. This portal centralizes everything into a single, searchable, always-updated resource.

---

## Tech Stack

| Layer | Technology | Rationale |
|-------|-----------|-----------|
| Frontend | React (Vite) | Fast dev experience, component reusability across 9 sections |
| Backend | Node.js + Express | Shared JS ecosystem, excellent scraping libraries (Puppeteer, Cheerio) |
| Database | PostgreSQL | Relational structure fits the data well (scholarships, programs, jobs all have clear schemas) |
| Scraping | Puppeteer (JS-rendered sites) + Cheerio (static HTML) | Covers both dynamic and static targets |
| Job Scheduler | node-cron or Bull (Redis-backed) | Automated scraping on daily/weekly cadence |
| Auth | Passport.js + JWT | User accounts, saved favorites, profile management |
| Search | PostgreSQL full-text search (upgrade to Elasticsearch later) | Start simple, scale when needed |
| Deployment | Docker + Railway or Render | Fast to ship, easy to scale |

---

## Core Sections (10 Total)

### 1. Scholarships & Grants

Aggregates composition-specific financial aid from across the US.

**Scraping targets (by difficulty):**

*Easier (static HTML):*
- Fromm Music Foundation — frommfoundation.fas.harvard.edu — $12,000 commissions, 14/year
- NAFME Scholarships — nafme.org/student-opportunities/scholarships
- American Composers Orchestra / EarShot — americancomposers.org

*Moderate (database-driven):*
- ASCAP Foundation — ascapfoundation.org/programs/scholarships — Multiple programs
- American Composers Forum — composersforum.org/opportunities
- NewMusicUSA — newmusicusa.org
- CampusReel — campusreel.org/scholarships/category/art/music-composition-scholarships

*Harder (JS-rendered / gated):*
- BMI Foundation — bmifoundation.org/by-application — Dolly Parton Award ($20K), Lennon Award
- Musical America — musicalamerica.com — Subscription-gated; consider partnership

**Data schema:**
```
scholarships (
  id SERIAL PRIMARY KEY,
  organization VARCHAR(255),
  program_name VARCHAR(255),
  amount_min INT,
  amount_max INT,
  deadline DATE,
  eligibility TEXT,           -- undergrad/grad/DMA, citizenship, etc.
  degree_level VARCHAR(50)[],  -- array: ['undergrad', 'graduate', 'dma']
  application_url TEXT,
  award_frequency VARCHAR(50), -- annual, biannual, one-time
  discipline_focus TEXT,       -- composition, theory, film scoring, etc.
  source_url TEXT,
  last_scraped TIMESTAMP,
  is_active BOOLEAN DEFAULT true
)
```

**Filters for users:** Degree level, deadline (upcoming), amount range, discipline focus.

---

### 2. Meetups, Clubs & Mixers

Events and organizations for composition students across US colleges.

**Data sources:**
- Meetup.com API (public API available — best option, legal)
- Eventbrite API (public API available — legal)
- Individual college music department event pages (static HTML, decentralized)

**Strategy:** Use the Meetup and Eventbrite APIs as primary sources, filtered for keywords like "music composition," "new music," "contemporary classical," "composers." Supplement with manually curated college-level events. Build a submission form early for student orgs to list themselves.

**Data schema:**
```
events (
  id SERIAL PRIMARY KEY,
  title VARCHAR(255),
  event_type VARCHAR(50),      -- meetup, workshop, concert, mixer, club_meeting
  host_organization VARCHAR(255),
  location_city VARCHAR(100),
  location_state VARCHAR(2),
  venue VARCHAR(255),
  event_date TIMESTAMP,
  registration_url TEXT,
  description TEXT,
  cost DECIMAL(10,2),          -- NULL = free
  source_platform VARCHAR(50), -- meetup, eventbrite, college_site, user_submitted
  source_url TEXT,
  last_scraped TIMESTAMP
)
```

---

### 3. Music Composition Jobs

Composition-adjacent positions: teaching, film/TV scoring, game audio, arranging, church music.

**Scraping targets:**

*API/Legal options:*
- Indeed has no public API, but consider using their job posting XML feeds if available
- Google Jobs structured data (aggregates from many sources)

*Moderate risk:*
- HigherEdJobs — higheredjobs.com — 758+ music positions
- Chronicle of Higher Education — jobs.chronicle.com/jobs/music

*Gated/Restricted (consider partnerships):*
- College Music Society MVL — mvl.music.org — Most comprehensive for academic jobs, but membership-required
- LinkedIn — Prohibited for scraping; use as a "link out" reference only

**Recommended approach:** Rather than scraping major job boards (most prohibit it), build an aggregator that:
1. Scrapes the smaller, niche boards that allow it (HigherEdJobs, college department pages)
2. Partners with College Music Society for an API or data-sharing agreement
3. Accepts user-submitted job postings from employers
4. Links out to Indeed/LinkedIn searches with pre-filled queries

**Data schema:**
```
jobs (
  id SERIAL PRIMARY KEY,
  title VARCHAR(255),
  institution VARCHAR(255),
  position_type VARCHAR(50),    -- faculty, adjunct, contract, freelance
  salary_min INT,
  salary_max INT,
  location_city VARCHAR(100),
  location_state VARCHAR(2),
  is_remote BOOLEAN,
  posting_date DATE,
  deadline DATE,
  description TEXT,
  required_qualifications TEXT,
  specialization VARCHAR(100)[], -- composition, theory, film_scoring, game_audio
  employment_type VARCHAR(50),   -- full-time, part-time, contract
  source_url TEXT,
  last_scraped TIMESTAMP
)
```

---

### 4. Commissions & Calls for Scores

This is the portal's biggest differentiator — no one aggregates this well.

**Scraping targets:**

*Easier:*
- American Composers Orchestra / EarShot — Static pages, non-profit
- Fromm Foundation commissions — Static HTML

*Moderate:*
- American Composers Forum — composersforum.org/opportunities — Curated database
- NewMusicUSA — newmusicusa.org — 6,000+ composers, 57,000+ works in their database
- Composerssite.com — User-submitted opportunities
- Musical Chairs — musicalchairs.info/composer/competitions
- Scorefolio — scorefol.io/opportunities
- PRXLUDES — prxludes.net/opportunities
- SoundPudding — soundpudding.com
- Society of Composers, Inc. — WordPress-based

**Data schema:**
```
commissions (
  id SERIAL PRIMARY KEY,
  organization VARCHAR(255),
  title VARCHAR(255),
  opportunity_type VARCHAR(50),  -- commission, call_for_scores, competition, residency
  deadline DATE,
  award_amount_min INT,
  award_amount_max INT,
  instrumentation TEXT,          -- orchestra, chamber, solo, choral, electronic
  eligibility TEXT,
  application_url TEXT,
  description TEXT,
  source_url TEXT,
  last_scraped TIMESTAMP,
  is_active BOOLEAN DEFAULT true
)
```

---

### 5. Discord Directory

A curated directory of composition-related Discord servers, plus a community server for the portal itself.

**Known servers to seed the directory:**
- Music Production Discord — 60,000+ members — discord.com/invite/musicproduction
- The Composers Network — 3,300+ members — discord.com/invite/EUxHYYh
- ArtsCoLab — Emerging composer feedback and collaboration
- Academic Music — Classical music study and composition discussion

**Strategy:** Discord prohibits scraping, so this section will be:
1. Manually curated at launch
2. User-submitted additions via a form
3. Monitored via DISBOARD (disboard.org) for new composition servers
4. The portal's own Discord server as the community anchor

**Data schema:**
```
discord_servers (
  id SERIAL PRIMARY KEY,
  server_name VARCHAR(255),
  invite_link TEXT,
  member_count_estimate INT,
  focus_areas TEXT[],            -- composition, film_scoring, feedback, collaboration
  description TEXT,
  is_verified BOOLEAN DEFAULT false,
  submitted_by INT REFERENCES users(id),
  added_date DATE
)
```

---

### 6. School Directory / Program Finder

Searchable database of US music composition programs.

**Primary source:** NASM (National Association of Schools of Music) accredited institutions directory — nasm.arts-accredit.org/directory-lists/accredited-institutions/

**Supplementary sources:** Individual school program pages for enrichment data (faculty, audition requirements, notable alumni).

**Data schema:**
```
programs (
  id SERIAL PRIMARY KEY,
  institution_name VARCHAR(255),
  location_city VARCHAR(100),
  location_state VARCHAR(2),
  institution_type VARCHAR(50),  -- conservatory, university, liberal_arts
  degree_levels VARCHAR(50)[],   -- BA, BM, MM, DMA, PhD
  is_nasm_accredited BOOLEAN,
  program_url TEXT,
  tuition_in_state INT,
  tuition_out_of_state INT,
  composition_faculty TEXT[],
  specializations TEXT[],         -- orchestral, electronic, film, choral
  audition_required BOOLEAN,
  application_deadline DATE,
  financial_aid_url TEXT,
  last_updated TIMESTAMP
)
```

**Filters:** State/region, degree level, institution type, specialization, tuition range.

---

### 7. Resource Library

Guides, articles, and tutorials for composition students.

**Content categories:**
- Getting started (choosing programs, building a portfolio)
- Craft (orchestration tips, notation software guides, DAW workflows)
- Career (how to get commissions, freelancing, teaching career paths)
- Business (licensing, copyright, self-publishing, ASCAP/BMI membership)
- Technology (notation software comparisons, sample libraries, scoring tools)

**Strategy:** Start with 10-15 original articles written for the portal. Supplement with curated external links. Allow community blog submissions later.

**Data schema:**
```
resources (
  id SERIAL PRIMARY KEY,
  title VARCHAR(255),
  category VARCHAR(50),
  content_type VARCHAR(50),  -- article, guide, tutorial, external_link
  author VARCHAR(255),
  body TEXT,
  external_url TEXT,
  tags TEXT[],
  published_date DATE,
  is_featured BOOLEAN DEFAULT false
)
```

---

### 8. Event Calendar

A unified calendar pulling together deadlines, events, and meetups from all other sections.

**Implementation:** This is a view layer, not a separate data source. It pulls from:
- Scholarship deadlines (from scholarships table)
- Event dates (from events table)
- Commission deadlines (from commissions table)
- Application deadlines (from programs table)

**Frontend:** React calendar component (react-big-calendar or FullCalendar) with color-coded event types and filtering.

---

### 9. User Accounts & Profiles

**Features:**
- Email/password registration (Passport.js + JWT)
- Profile: name, school, degree program, year, interests
- Save/bookmark scholarships, jobs, commissions, events
- Submit listings (events, Discord servers, job postings) — moderated
- Email digest: weekly notification of new opportunities matching interests

**Data schema:**
```
users (
  id SERIAL PRIMARY KEY,
  email VARCHAR(255) UNIQUE,
  password_hash VARCHAR(255),
  display_name VARCHAR(100),
  school VARCHAR(255),
  degree_program VARCHAR(100),
  graduation_year INT,
  interests TEXT[],
  created_at TIMESTAMP,
  last_login TIMESTAMP
)

saved_items (
  id SERIAL PRIMARY KEY,
  user_id INT REFERENCES users(id),
  item_type VARCHAR(50),  -- scholarship, job, commission, event, program
  item_id INT,
  saved_at TIMESTAMP
)
```

---

### 10. Composition Showcase

A community space where students can share and discover original compositions.

**What users upload:**
- Score (PDF upload, stored directly — small files)
- Audio/video (embedded via SoundCloud, YouTube, Vimeo, or Bandcamp links — no self-hosting)
- Program note describing the piece
- Metadata: title, instrumentation, duration, year composed, genre tags

**Features:**
- Browse/search by instrumentation, genre, duration, school
- "Featured" system — staff picks or community upvotes surface strong work
- Constructive feedback/comments (moderated)
- Composer profile page aggregating all their showcased works
- Direct link between showcase and Commissions section — commissioners can discover composers

**Why this matters:** Creates a two-sided marketplace. Students find opportunities via Commissions/Jobs; commissioners and ensembles discover composers via Showcase. This feedback loop drives engagement and retention.

**Data schema:**
```
compositions (
  id SERIAL PRIMARY KEY,
  user_id INT REFERENCES users(id),
  title VARCHAR(255),
  program_note TEXT,
  instrumentation TEXT[],       -- flute, string_quartet, orchestra, electronic, etc.
  duration_seconds INT,
  year_composed INT,
  genre_tags TEXT[],            -- orchestral, chamber, choral, electronic, film, experimental
  score_file_url TEXT,          -- stored PDF
  audio_url TEXT,               -- SoundCloud/Bandcamp embed link
  video_url TEXT,               -- YouTube/Vimeo embed link
  is_featured BOOLEAN DEFAULT false,
  view_count INT DEFAULT 0,
  created_at TIMESTAMP,
  updated_at TIMESTAMP
)

composition_feedback (
  id SERIAL PRIMARY KEY,
  composition_id INT REFERENCES compositions(id),
  user_id INT REFERENCES users(id),
  comment TEXT,
  is_approved BOOLEAN DEFAULT false,  -- moderation gate
  created_at TIMESTAMP
)
```

**Moderation approach:** New feedback comments go into a moderation queue. Compositions themselves are published immediately but can be flagged by users.

---

## Phased Rollout

### Phase 1 — Foundation (Weeks 1-4)
- Set up React + Express + PostgreSQL boilerplate
- Design and implement database schema (all tables above)
- Build scraping infrastructure (Puppeteer + Cheerio + node-cron)
- Implement scrapers for the easiest targets first:
  - Fromm Foundation, NAFME, American Composers Orchestra
  - NASM directory for school program data
  - Meetup.com and Eventbrite APIs
- Build the landing page and navigation shell

### Phase 2 — Core Sections (Weeks 5-8)
- Build out Scholarships, Commissions, and School Directory UI
- Implement search and filtering across all sections
- Add scrapers for moderate-difficulty targets (ACF, NewMusicUSA, Scorefolio)
- Build the unified event calendar
- Seed the Discord directory manually
- Write the first 5 articles for the Resource Library

### Phase 3 — User System, Jobs & Showcase (Weeks 9-12)
- Implement user authentication and profiles
- Build save/bookmark functionality
- Build the Jobs section with niche board scrapers + user submissions
- Build the Composition Showcase (upload, browse, embed players)
- Add the Meetups & Events section with API integrations
- Implement submission forms (events, Discord servers, job postings)

### Phase 4 — Polish & Launch (Weeks 13-16)
- Weekly email digest for matching opportunities
- SEO optimization (composition students should find this via Google)
- Mobile-responsive polish
- Write remaining resource articles (10 total at launch)
- Beta test with composition students
- Launch

### Phase 5 — Scale (Post-launch)
- Community submissions with moderation queue
- Partnership outreach to ASCAP, BMI, College Music Society
- Analytics dashboard (most searched programs, popular scholarships)
- Forum or discussion board
- Mobile app (React Native)

---

## Scraping Strategy: Legal & Practical

### Use APIs first (legal, reliable):
- **Meetup.com** — Public API with rate limits
- **Eventbrite** — Public API for event discovery

### Scrape static non-profit sites (lower risk):
- Fromm Foundation, NAFME, American Composers Orchestra
- NASM directory (public accreditation data)
- Individual college event pages

### Seek partnerships for gated data:
- **College Music Society** — Request API or data-sharing for job listings
- **ASCAP / BMI** — Explore partnership for scholarship data
- **Musical America** — Subscription database; partnership needed
- **NewMusicUSA** — Non-profit; may be open to data sharing for a good-faith aggregator

### Never scrape (prohibited, enforced):
- LinkedIn, Indeed, ZipRecruiter (explicit ToS prohibitions, legal precedent)
- Discord (API explicitly prohibits data scraping)

### Scraping best practices:
- Always check robots.txt before scraping any site
- Rate-limit requests (2-3 seconds between requests minimum)
- Cache aggressively to avoid redundant hits
- Provide clear attribution and source links for all aggregated data
- Include an "opt-out" process for any organization that doesn't want to be listed

---

## Suggested Additions (Beyond Your Original Scope)

1. **Competition Tracker** — Many composition competitions overlap with commissions but deserve their own filter (Pulitzer, Rome Prize, Gaudeamus, ISCM). Students actively track these.

2. **Faculty Directory** — Cross-reference composition faculty across programs. Students often choose schools based on who teaches there.

3. ~~**Portfolio Showcase**~~ — **Now a core section (#10: Composition Showcase)**

4. **Mentorship Matching** — Connect undergrads with grad students or early-career composers. Low-tech: just a form and a spreadsheet. High-value.

5. **Notation Software Deals** — Aggregate student discounts for Sibelius, Dorico, MuseScore Pro, etc. Easy to maintain, high utility.

6. **New Music Ensemble Directory** — Groups that regularly commission and perform new works (Alarm Will Sound, Eighth Blackbird, International Contemporary Ensemble). These are the primary clients for commissions.

---

## Project Structure (Proposed)

```
composercentral/
├── client/                     # React frontend
│   ├── src/
│   │   ├── components/         # Shared UI components
│   │   ├── pages/              # Route-level pages
│   │   │   ├── Home/
│   │   │   ├── Scholarships/
│   │   │   ├── Jobs/
│   │   │   ├── Commissions/
│   │   │   ├── Events/
│   │   │   ├── Programs/
│   │   │   ├── Discord/
│   │   │   ├── Resources/
│   │   │   ├── Calendar/
│   │   │   ├── Showcase/
│   │   │   └── Profile/
│   │   ├── hooks/
│   │   ├── utils/
│   │   └── App.jsx
│   └── package.json
├── server/                     # Express backend
│   ├── routes/                 # API routes
│   ├── models/                 # Database models
│   ├── middleware/              # Auth, validation
│   ├── scrapers/               # One file per source
│   │   ├── scholarships/
│   │   ├── jobs/
│   │   ├── commissions/
│   │   └── events/
│   ├── jobs/                   # Scheduled scraping tasks
│   ├── utils/
│   └── server.js
├── database/
│   ├── migrations/
│   └── seeds/
├── docker-compose.yml
└── package.json
```

---

## Key Risks & Mitigations

| Risk | Mitigation |
|------|-----------|
| Scraping targets change their HTML structure | Use resilient selectors; monitor for failures; alert system |
| Legal pushback from scraped sites | Prioritize APIs and partnerships; provide opt-out mechanism |
| Low initial data volume | Seed with manual curation; quality over quantity at launch |
| User adoption chicken-and-egg | Launch with strong scraped content first; community features second |
| Scope creep (9 sections is a lot) | Phased rollout; launch with 4-5 core sections, add rest iteratively |
