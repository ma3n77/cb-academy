-- Preview only. Production uses db/schema.sql on MySQL.
CREATE TABLE IF NOT EXISTS applications (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  course TEXT, name TEXT NOT NULL, email TEXT NOT NULL, phone TEXT NOT NULL,
  city TEXT, background TEXT, experience TEXT, why TEXT, heard TEXT,
  lang TEXT NOT NULL DEFAULT 'en',
  status TEXT NOT NULL DEFAULT 'new',
  admin_note TEXT, ip_hash TEXT, user_agent TEXT
);
CREATE TABLE IF NOT EXISTS admins (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  username TEXT NOT NULL UNIQUE, password_hash TEXT NOT NULL, last_login TEXT
);
CREATE TABLE IF NOT EXISTS submit_log (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  ip_hash TEXT NOT NULL, created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
