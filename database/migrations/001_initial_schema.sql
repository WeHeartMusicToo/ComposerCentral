-- ComposerCentral Initial Schema (SQLite)
-- Arrays are stored as JSON text: '["value1","value2"]'
-- Booleans are 0/1 integers
-- Timestamps are ISO 8601 text strings

-- Users
CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  email TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  display_name TEXT,
  school TEXT,
  degree_program TEXT,
  graduation_year INTEGER,
  interests TEXT DEFAULT '[]',
  email_digest INTEGER DEFAULT 0,
  is_admin INTEGER DEFAULT 0,
  created_at TEXT DEFAULT (datetime('now')),
  updated_at TEXT DEFAULT (datetime('now')),
  last_login TEXT
);

-- Scholarships
CREATE TABLE IF NOT EXISTS scholarships (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  organization TEXT NOT NULL,
  program_name TEXT NOT NULL,
  amount_min INTEGER,
  amount_max INTEGER,
  deadline TEXT,
  eligibility TEXT,
  degree_level TEXT DEFAULT '[]',
  application_url TEXT,
  description TEXT,
  award_frequency TEXT,
  discipline_focus TEXT,
  source_url TEXT,
  last_scraped TEXT,
  is_active INTEGER DEFAULT 1,
  created_at TEXT DEFAULT (datetime('now')),
  updated_at TEXT DEFAULT (datetime('now'))
);

-- Commissions & Calls for Scores
CREATE TABLE IF NOT EXISTS commissions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  organization TEXT NOT NULL,
  title TEXT NOT NULL,
  opportunity_type TEXT,
  deadline TEXT,
  award_amount_min INTEGER,
  award_amount_max INTEGER,
  instrumentation TEXT,
  eligibility TEXT,
  application_url TEXT,
  description TEXT,
  source_url TEXT,
  last_scraped TEXT,
  is_active INTEGER DEFAULT 1,
  created_at TEXT DEFAULT (datetime('now')),
  updated_at TEXT DEFAULT (datetime('now'))
);

-- Jobs
CREATE TABLE IF NOT EXISTS jobs (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  institution TEXT,
  position_type TEXT,
  salary_min INTEGER,
  salary_max INTEGER,
  location_city TEXT,
  location_state TEXT,
  is_remote INTEGER DEFAULT 0,
  posting_date TEXT,
  deadline TEXT,
  description TEXT,
  required_qualifications TEXT,
  specialization TEXT DEFAULT '[]',
  employment_type TEXT,
  source_url TEXT,
  submitted_by INTEGER REFERENCES users(id),
  is_approved INTEGER DEFAULT 0,
  last_scraped TEXT,
  created_at TEXT DEFAULT (datetime('now')),
  updated_at TEXT DEFAULT (datetime('now'))
);

-- Events & Meetups
CREATE TABLE IF NOT EXISTS events (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  event_type TEXT,
  host_organization TEXT,
  location_city TEXT,
  location_state TEXT,
  venue TEXT,
  event_date TEXT,
  event_end_date TEXT,
  registration_url TEXT,
  description TEXT,
  cost REAL,
  source_platform TEXT,
  source_url TEXT,
  submitted_by INTEGER REFERENCES users(id),
  is_approved INTEGER DEFAULT 1,
  last_scraped TEXT,
  created_at TEXT DEFAULT (datetime('now')),
  updated_at TEXT DEFAULT (datetime('now'))
);

-- Programs / School Directory
CREATE TABLE IF NOT EXISTS programs (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  institution_name TEXT NOT NULL,
  location_city TEXT,
  location_state TEXT,
  institution_type TEXT,
  degree_levels TEXT DEFAULT '[]',
  is_nasm_accredited INTEGER DEFAULT 0,
  program_url TEXT,
  tuition_in_state INTEGER,
  tuition_out_of_state INTEGER,
  composition_faculty TEXT DEFAULT '[]',
  specializations TEXT DEFAULT '[]',
  audition_required INTEGER,
  application_deadline TEXT,
  financial_aid_url TEXT,
  description TEXT,
  created_at TEXT DEFAULT (datetime('now')),
  updated_at TEXT DEFAULT (datetime('now'))
);

-- Discord Servers
CREATE TABLE IF NOT EXISTS discord_servers (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  server_name TEXT NOT NULL,
  invite_link TEXT,
  member_count_estimate INTEGER,
  focus_areas TEXT DEFAULT '[]',
  description TEXT,
  is_verified INTEGER DEFAULT 0,
  submitted_by INTEGER REFERENCES users(id),
  created_at TEXT DEFAULT (datetime('now')),
  updated_at TEXT DEFAULT (datetime('now'))
);

-- Resources / Articles
CREATE TABLE IF NOT EXISTS resources (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  category TEXT,
  content_type TEXT,
  author TEXT,
  body TEXT,
  external_url TEXT,
  tags TEXT DEFAULT '[]',
  published_date TEXT,
  is_featured INTEGER DEFAULT 0,
  created_at TEXT DEFAULT (datetime('now')),
  updated_at TEXT DEFAULT (datetime('now'))
);

-- Composition Showcase
CREATE TABLE IF NOT EXISTS compositions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  program_note TEXT,
  instrumentation TEXT DEFAULT '[]',
  duration_seconds INTEGER,
  year_composed INTEGER,
  genre_tags TEXT DEFAULT '[]',
  score_file_url TEXT,
  audio_url TEXT,
  video_url TEXT,
  is_featured INTEGER DEFAULT 0,
  view_count INTEGER DEFAULT 0,
  like_count INTEGER DEFAULT 0,
  created_at TEXT DEFAULT (datetime('now')),
  updated_at TEXT DEFAULT (datetime('now'))
);

-- Composition Feedback / Comments
CREATE TABLE IF NOT EXISTS composition_feedback (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  composition_id INTEGER REFERENCES compositions(id) ON DELETE CASCADE,
  user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
  comment TEXT NOT NULL,
  is_approved INTEGER DEFAULT 0,
  created_at TEXT DEFAULT (datetime('now'))
);

-- Composition Likes
CREATE TABLE IF NOT EXISTS composition_likes (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  composition_id INTEGER REFERENCES compositions(id) ON DELETE CASCADE,
  user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
  created_at TEXT DEFAULT (datetime('now')),
  UNIQUE(composition_id, user_id)
);

-- Saved / Bookmarked Items
CREATE TABLE IF NOT EXISTS saved_items (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
  item_type TEXT NOT NULL,
  item_id INTEGER NOT NULL,
  saved_at TEXT DEFAULT (datetime('now')),
  UNIQUE(user_id, item_type, item_id)
);

-- Scrape Log
CREATE TABLE IF NOT EXISTS scrape_log (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  source_name TEXT NOT NULL,
  source_url TEXT,
  status TEXT NOT NULL,
  items_found INTEGER DEFAULT 0,
  items_added INTEGER DEFAULT 0,
  items_updated INTEGER DEFAULT 0,
  error_message TEXT,
  duration_ms INTEGER,
  started_at TEXT DEFAULT (datetime('now')),
  completed_at TEXT
);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_scholarships_deadline ON scholarships(deadline);
CREATE INDEX IF NOT EXISTS idx_scholarships_active ON scholarships(is_active);
CREATE INDEX IF NOT EXISTS idx_commissions_deadline ON commissions(deadline);
CREATE INDEX IF NOT EXISTS idx_commissions_active ON commissions(is_active);
CREATE INDEX IF NOT EXISTS idx_commissions_type ON commissions(opportunity_type);
CREATE INDEX IF NOT EXISTS idx_jobs_posting_date ON jobs(posting_date);
CREATE INDEX IF NOT EXISTS idx_jobs_approved ON jobs(is_approved);
CREATE INDEX IF NOT EXISTS idx_events_date ON events(event_date);
CREATE INDEX IF NOT EXISTS idx_events_approved ON events(is_approved);
CREATE INDEX IF NOT EXISTS idx_programs_state ON programs(location_state);
CREATE INDEX IF NOT EXISTS idx_compositions_user ON compositions(user_id);
CREATE INDEX IF NOT EXISTS idx_compositions_featured ON compositions(is_featured);
CREATE INDEX IF NOT EXISTS idx_saved_items_user ON saved_items(user_id);
CREATE INDEX IF NOT EXISTS idx_scrape_log_source ON scrape_log(source_name);
