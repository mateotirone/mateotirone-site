-- D1 database for newsletter signups. Create with:
--   wrangler d1 create mateotirone-subscribers
--   wrangler d1 execute mateotirone-subscribers --remote --file=schema.sql
-- then bind it to the Pages project as DB.
CREATE TABLE IF NOT EXISTS subscribers (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  email TEXT NOT NULL UNIQUE,
  source TEXT,
  created_at TEXT NOT NULL
);
